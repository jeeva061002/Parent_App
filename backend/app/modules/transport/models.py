from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.config.db import Base

class Driver(Base):
    __tablename__ = "drivers"
    driver_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    mobile = Column(String(20), nullable=False)
    photo_url = Column(String(255))
    license_number = Column(String(50))
    experience = Column(String(50))

class Bus(Base):
    __tablename__ = "buses"
    bus_id = Column(Integer, primary_key=True, index=True)
    bus_number = Column(String(50), nullable=False)
    vehicle_number = Column(String(50), nullable=False)
    route_name = Column(String(100))
    driver_id = Column(Integer, ForeignKey("drivers.driver_id"))

    driver = relationship("Driver")

class TransportIncharge(Base):
    __tablename__ = "transport_incharge"
    incharge_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    mobile = Column(String(20), nullable=False)
    email = Column(String(100))

class BusRoute(Base):
    __tablename__ = "bus_routes"
    route_id = Column(Integer, primary_key=True, index=True)
    bus_id = Column(Integer, ForeignKey("buses.bus_id"))
    stop_name = Column(String(100), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    stop_order = Column(Integer, nullable=False)
    arrival_time = Column(String(20)) # e.g. "08:00 AM"

    bus = relationship("Bus")

class StudentBusMapping(Base):
    __tablename__ = "student_bus_mapping"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    bus_id = Column(Integer, ForeignKey("buses.bus_id"))
    pickup_stop = Column(String(100))
    drop_stop = Column(String(100))

    bus = relationship("Bus")

class LiveBusLocation(Base):
    __tablename__ = "live_bus_location"
    id = Column(Integer, primary_key=True, index=True)
    bus_id = Column(Integer, ForeignKey("buses.bus_id"), unique=True)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    speed = Column(Float, default=0)
    heading = Column(Float, default=0)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class PickupDropLog(Base):
    __tablename__ = "pickup_drop_logs"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    bus_id = Column(Integer, ForeignKey("buses.bus_id"))
    status = Column(String(50)) # 'PickedUp', 'Dropped'
    timestamp = Column(DateTime, default=datetime.utcnow)

class GeoFenceLog(Base):
    __tablename__ = "geo_fence_logs"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    event_type = Column(String(50)) # 'Entered', 'Exited'
    timestamp = Column(DateTime, default=datetime.utcnow)
