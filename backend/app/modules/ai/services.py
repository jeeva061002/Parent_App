import os
import tempfile
from sqlalchemy.orm import Session
from .schemas import ChatRequest, ChatResponse
from app.modules.academic.models import Mark, Subject
from app.modules.attendance.models import Attendance, Student

try:
    from langchain_openai import ChatOpenAI, OpenAIEmbeddings
    from langchain_core.prompts import ChatPromptTemplate
    LANGCHAIN_AVAILABLE = True
except ImportError as e:
    print(f"FAILED TO IMPORT LANGCHAIN: {e}")
    LANGCHAIN_AVAILABLE = False

CHROMA_PERSIST_DIR = os.path.join(os.path.dirname(__file__), "chroma_db")

class AIService:
    def __init__(self, db: Session):
        self.db = db
        self.api_key = os.getenv("OPENAI_API_KEY")
        self.llm = None
        self.embeddings = None
        
        print(f"[DEBUG] API Key starts with: {self.api_key[:10] if self.api_key else None}, LANGCHAIN_AVAILABLE: {LANGCHAIN_AVAILABLE}")

        if self.api_key and self.api_key != "YOUR_OPENAI_API_KEY" and LANGCHAIN_AVAILABLE:
            try:
                self.llm = ChatOpenAI(temperature=0.7, model_name="gpt-4o-mini", api_key=self.api_key)
                self.embeddings = OpenAIEmbeddings(api_key=self.api_key)
            except Exception as e:
                print(f"[AI SERVICE] Failed to init OpenAI: {e}")

    def get_student_data_context(self, student_id: int) -> str:
        student = self.db.query(Student).filter(Student.student_id == student_id).first()
        if not student:
            return "Student not found."
            
        marks = self.db.query(Mark).filter(Mark.student_id == student_id).all()
        attendance = self.db.query(Attendance).filter(Attendance.student_id == student_id).all()
        
        total_days = len(attendance)
        present_days = sum(1 for a in attendance if a.status == "Present")
        att_percentage = round((present_days / total_days * 100) if total_days > 0 else 0, 2)
        marks_str = ", ".join([f"Sub-{m.subject_id}: {m.obtained_marks}/{m.max_marks}" for m in marks])
        
        context = f"Student Name: {student.name}, Class: {student.class_name}-{student.section}. "
        context += f"Attendance: {att_percentage}% ({present_days}/{total_days} days). "
        context += f"Recent Marks: {marks_str}."
        return context

    def process_chat(self, req: ChatRequest) -> ChatResponse:
        message = req.message.lower()
        context_used = False
        
        student_context = ""
        if req.student_id:
            student_context = self.get_student_data_context(req.student_id)

        # 1. Subject Learning Detection
        is_subject_learning = any(word in message for word in ["explain", "solve", "what is", "pythagoras", "theorem", "law", "equation"])

        # Use LLM if available
        if self.llm:
            try:
                if is_subject_learning:
                    prompt = ChatPromptTemplate.from_messages([
                        ("system", "You are an expert school teacher. Explain concepts simply according to the student's syllabus. Support English, Tamil, and Tanglish. If the user asks in Tanglish, reply in Tanglish or English."),
                        ("user", "{input}")
                    ])
                    chain = prompt | self.llm
                    response = chain.invoke({"input": req.message})
                    return ChatResponse(response=response.content, detected_language="Auto", context_used=False)
                else:
                    # Academic Advisor Mode
                    prompt = ChatPromptTemplate.from_messages([
                        ("system", f"You are a Smart Parent AI Advisor. You must analyze the student's database records and answer the parent's questions. Support Tamil, English, and Tanglish. Here is the student data: {student_context}"),
                        ("user", "{input}")
                    ])
                    chain = prompt | self.llm
                    response = chain.invoke({"input": req.message})
                    return ChatResponse(response=response.content, detected_language="Auto", context_used=True)
            except Exception as e:
                print(f"[AI SERVICE] LLM Error: {e}. Falling back to rule-based engine.")

        # 2. Fallback Rule-Based Engine
        response_text = ""
        if "attend" in message or "absent" in message or "present" in message:
            response_text = f"Based on the records: {student_context}. "
            if "attend" in message and "evlo" in message:
                response_text += "Unga paiyan attendance nalla iruku (Your son's attendance is good)."
            context_used = True
        elif "mark" in message or "score" in message or "weak" in message or "strong" in message:
            response_text = f"Academic Status: {student_context}. "
            if "weak" in message:
                response_text += "Science mark is slightly low. Science subject requires additional attention. Daily revision of 30 minutes recommended."
            context_used = True
        elif is_subject_learning:
            response_text = f"Teacher AI (Fallback): For '{req.message}', the concept states that it is a fundamental principle in the school syllabus."
        elif "+" in message or "-" in message or "*" in message or "/" in message:
            try:
                # Basic safe math evaluator for the demo
                import ast
                import operator
                operators = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}
                def eval_expr(node):
                    if isinstance(node, ast.Num): return node.n
                    elif isinstance(node, ast.BinOp): return operators[type(node.op)](eval_expr(node.left), eval_expr(node.right))
                    else: raise TypeError(node)
                safe_math = message.replace('=', '').replace(' ', '')
                ans = eval_expr(ast.parse(safe_math, mode='eval').body)
                response_text = f"The answer is {ans}"
            except Exception:
                response_text = f"I am a Smart AI. You asked: '{req.message}'. Please configure the OpenAI API Key in the backend to unlock my full brain!"
        else:
            response_text = f"I am your Smart Parent AI Assistant. I received your message: '{req.message}'. Without an OpenAI Key, I can only provide basic rule-based answers about attendance and marks. Please add the API key to unlock my full potential!"
            
        return ChatResponse(
            response=response_text,
            detected_language="Mixed",
            context_used=context_used
        )

    def process_pdf_upload(self, file_content: bytes, filename: str) -> str:
        if not self.embeddings:
            return "RAG is disabled because OpenAI API key is missing."
        
        try:
            with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
                tmp.write(file_content)
                tmp_path = tmp.name

            loader = PyPDFLoader(tmp_path)
            documents = loader.load()
            
            text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
            chunks = text_splitter.split_documents(documents)
            
            vectorstore = Chroma.from_documents(documents=chunks, embedding=self.embeddings, persist_directory=CHROMA_PERSIST_DIR)
            vectorstore.persist()
            
            os.remove(tmp_path)
            return f"Successfully processed and embedded {filename} into the knowledge base."
        except Exception as e:
            return f"Error processing PDF: {str(e)}"
