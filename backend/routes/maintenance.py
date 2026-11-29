from models import Maintenance
from schemas.maintenance import MaintenanceIn, MaintenanceOut
from routes.crud import crud_router

router = crud_router("maintenance", Maintenance, MaintenanceIn, MaintenanceOut,
                     create=("admin", "dispatcher", "technician"),
                     update=("admin", "dispatcher", "technician"))
