from core import Base, Column, Integer, String, DateTime, ForeignKey, now


class WorkOrder(Base):
    __tablename__ = "work_orders"
    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(String, default="")
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=True)
    technician_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    priority = Column(String, default="medium")
    status = Column(String, default="open")
    created_at = Column(DateTime, default=now)
