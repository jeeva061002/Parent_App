from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class BaseResponse(BaseModel):
    success: bool
    message: str

class DriverLoginRequest(BaseModel):
    mobile: str
    password: str

class DriverLocationUpdate(BaseModel):
    busId: int
    latitude: float
    longitude: float
    speed: float

class DriverInfo(BaseModel):
    name: str
    mobile: str
    photo_url: Optional[str]
    experience: Optional[str]
    license_number: Optional[str]
    vehicle_number: str

class TransportInchargeInfo(BaseModel):
    name: str
    mobile: str
    email: Optional[str]

class RouteStop(BaseModel):
    stop_name: str
    arrival_time: str
    latitude: float
    longitude: float
    is_reached: bool = False

class RouteDetails(BaseModel):
    bus_number: str
    route_name: str
    stops: List[RouteStop]
    total_distance: str
    total_duration: str

class BusLocationInfo(BaseModel):
    latitude: float
    longitude: float
    speed: float
    updated_at: datetime
    next_stop: Optional[str]
    eta_mins: Optional[int]

class ETAInfo(BaseModel):
    eta: str
    next_stop: str
    distance_remaining: str
    reached_stops: int
    upcoming_stops: int
