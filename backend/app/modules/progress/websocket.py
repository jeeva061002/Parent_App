from fastapi import WebSocket

class ProgressConnectionManager:
    def __init__(self):
        self.active_connections: dict[int, list[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, student_id: int):
        await websocket.accept()
        if student_id not in self.active_connections:
            self.active_connections[student_id] = []
        self.active_connections[student_id].append(websocket)

    def disconnect(self, websocket: WebSocket, student_id: int):
        if student_id in self.active_connections:
            self.active_connections[student_id].remove(websocket)
            if not self.active_connections[student_id]:
                del self.active_connections[student_id]

    async def send_update(self, student_id: int, message: dict):
        if student_id in self.active_connections:
            for connection in self.active_connections[student_id]:
                await connection.send_json(message)

manager = ProgressConnectionManager()
