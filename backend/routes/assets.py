from models import Asset
from schemas.asset import AssetIn, AssetOut
from routes.crud import crud_router

router = crud_router("assets", Asset, AssetIn, AssetOut,
                     create=("admin", "dispatcher"), update=("admin", "dispatcher"))
