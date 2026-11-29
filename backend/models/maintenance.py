from core import Base, Column, Integer, String, DateTime, ForeignKey, now


class Maintenance(Base):
    __tablename__ = "maintenance"
    id = Column(Integer, primary_key=True)
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=True)
    work_order_id = Column(Integer, ForeignKey("work_orders.id"), nullable=True)
    notes = Column(String, default="")
    status = Column(String, default="completed")
    created_at = Column(DateTime, default=now)
