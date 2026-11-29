from core import Base, Column, Integer, String, DateTime, ForeignKey, now


class Asset(Base):
    __tablename__ = "assets"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    serial = Column(String, default="")
    location = Column(String, default="")
    next_service = Column(String, default="")  # ISO date
    status = Column(String, default="active")
