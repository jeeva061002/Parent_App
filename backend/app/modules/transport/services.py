from sqlalchemy.orm import Session
from fastapi import HTTPException
from datetime import datetime
from .models import Driver, Bus, TransportIncharge, BusRoute, StudentBusMapping, LiveBusLocation, PickupDropLog, GeoFenceLog
from .schemas import DriverLocationUpdate
from .websocket import manager

class TransportService:
    def __init__(self, db: Session):
        self.db = db

    def get_student_bus_mapping(self, student_id: int):
        mapping = self.db.query(StudentBusMapping).filter(StudentBusMapping.student_id == student_id).first()
        if not mapping:
            raise HTTPException(status_code=404, detail="Student not assigned to any bus")
        return mapping

    def get_driver_info(self, student_id: int):
        mapping = self.get_student_bus_mapping(student_id)
        bus = self.db.query(Bus).filter(Bus.bus_id == mapping.bus_id).first()
        driver = self.db.query(Driver).filter(Driver.driver_id == bus.driver_id).first()
        
        return {
            "name": driver.name,
            "mobile": driver.mobile,
            "photo_url": driver.photo_url,
            "experience": driver.experience,
            "license_number": driver.license_number,
            "vehicle_number": bus.vehicle_number
        }

    def get_incharge_info(self, student_id: int):
        incharge = self.db.query(TransportIncharge).first()
        if not incharge:
            raise HTTPException(status_code=404, detail="Transport Incharge not found")
        return {
            "name": incharge.name,
            "mobile": incharge.mobile,
            "email": incharge.email
        }

    def get_route_details(self, student_id: int):
        mapping = self.get_student_bus_mapping(student_id)
        bus = self.db.query(Bus).filter(Bus.bus_id == mapping.bus_id).first()
        stops = self.db.query(BusRoute).filter(BusRoute.bus_id == mapping.bus_id).order_by(BusRoute.stop_order).all()
        
        # Determine reached stops based on current location and logic
        # For mock purposes, we set some stops as reached
        route_stops = []
        for stop in stops:
            route_stops.append({
                "stop_name": stop.stop_name,
                "arrival_time": stop.arrival_time,
                "latitude": stop.latitude,
                "longitude": stop.longitude,
                "is_reached": stop.stop_order <= 3 # Mock logic
            })
            
        return {
            "bus_number": bus.bus_number,
            "route_name": bus.route_name,
            "stops": route_stops,
            "total_distance": "12.5 km",
            "total_duration": "40 mins"
        }

    def get_live_location(self, student_id: int):
        mapping = self.get_student_bus_mapping(student_id)
        location = self.db.query(LiveBusLocation).filter(LiveBusLocation.bus_id == mapping.bus_id).first()
        
        if not location:
            # Fallback mock location if driver hasn't sent any updates yet
            return {
                "latitude": 13.0827,
                "longitude": 80.2707,
                "speed": 0,
                "updated_at": datetime.utcnow().isoformat(),
                "next_stop": "Anna Nagar",
                "eta_mins": 10
            }
            
        return {
            "latitude": location.latitude,
            "longitude": location.longitude,
            "speed": location.speed,
            "updated_at": location.updated_at.isoformat(),
            "next_stop": "Anna Nagar", # Mock next stop logic
            "eta_mins": 10
        }

    async def update_driver_location(self, payload: DriverLocationUpdate):
        location = self.db.query(LiveBusLocation).filter(LiveBusLocation.bus_id == payload.busId).first()
        if not location:
            location = LiveBusLocation(bus_id=payload.busId)
            self.db.add(location)
            
        location.latitude = payload.latitude
        location.longitude = payload.longitude
        location.speed = payload.speed
        location.updated_at = datetime.utcnow()
        self.db.commit()

        # Broadcast via WebSocket
        ws_payload = {
            "busId": payload.busId,
            "latitude": payload.latitude,
            "longitude": payload.longitude,
            "speed": payload.speed,
            "updated_at": location.updated_at.isoformat()
        }
        await manager.broadcast_location(payload.busId, ws_payload)
        
        return {"success": True, "message": "Location updated and broadcasted"}
