import datetime as dt
from pydantic import BaseModel, ConfigDict


class AssetIn(BaseModel):
    name: str
    serial: str = ""
    location: str = ""
    next_service: str = ""
    status: str = "active"


class AssetOut(AssetIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
