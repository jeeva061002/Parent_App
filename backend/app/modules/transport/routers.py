from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from app.config.db import get_db
from .services import TransportService
from .schemas import DriverInfo, TransportInchargeInfo, RouteDetails, BusLocationInfo, BaseResponse, DriverLocationUpdate
from .websocket import manager

router = APIRouter(prefix="/api/v1/transport", tags=["Transport Tracking"])
driver_router = APIRouter(prefix="/api/v1/driver", tags=["Driver App Integration"])

@router.get("/driver/{student_id}", response_model=DriverInfo)
def get_driver(student_id: int, db: Session = Depends(get_db)):
    return TransportService(db).get_driver_info(student_id)

@router.get("/incharge/{student_id}", response_model=TransportInchargeInfo)
def get_incharge(student_id: int, db: Session = Depends(get_db)):
    return TransportService(db).get_incharge_info(student_id)

@router.get("/routes/{student_id}", response_model=RouteDetails)
def get_routes(student_id: int, db: Session = Depends(get_db)):
    return TransportService(db).get_route_details(student_id)

@router.get("/location/{student_id}", response_model=BusLocationInfo)
def get_location(student_id: int, db: Session = Depends(get_db)):
    return TransportService(db).get_live_location(student_id)

@router.websocket("/ws/{bus_id}")
async def websocket_endpoint(websocket: WebSocket, bus_id: int):
    await manager.connect(websocket, bus_id)
    try:
        while True:
            data = await websocket.receive_text()
            # Keep connection alive
    except WebSocketDisconnect:
        manager.disconnect(websocket, bus_id)

@driver_router.post("/location", response_model=BaseResponse)
async def update_driver_location(payload: DriverLocationUpdate, db: Session = Depends(get_db)):
    return await TransportService(db).update_driver_location(payload)
