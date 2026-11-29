import datetime as dt
from pydantic import BaseModel, ConfigDict


class WorkOrderIn(BaseModel):
    title: str
    description: str = ""
    asset_id: int | None = None
    technician_id: int | None = None
    priority: str = "medium"
    status: str = "open"


class WorkOrderOut(WorkOrderIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: dt.datetime
