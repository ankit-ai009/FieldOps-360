import datetime as dt
from pydantic import BaseModel, ConfigDict


class MaintenanceIn(BaseModel):
    asset_id: int | None = None
    work_order_id: int | None = None
    notes: str = ""
    status: str = "completed"


class MaintenanceOut(MaintenanceIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: dt.datetime
