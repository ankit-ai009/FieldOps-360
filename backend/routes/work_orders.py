from models import WorkOrder
from schemas.work_order import WorkOrderIn, WorkOrderOut
from routes.crud import crud_router

router = crud_router("work_orders", WorkOrder, WorkOrderIn, WorkOrderOut,
                     create=("admin", "dispatcher"), update=("admin", "dispatcher", "technician"))
