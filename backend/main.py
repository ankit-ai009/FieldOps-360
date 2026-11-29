import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core import Base, engine
import models  # noqa: F401  (registers tables)
from routes.auth import auth_router
from routes.assets import router as assets
from routes.work_orders import router as work_orders
from routes.maintenance import router as maintenance

app = FastAPI(title="FieldOps 360 API")
app.add_middleware(CORSMiddleware, allow_origins=os.getenv("CORS_ORIGINS", "*").split(","),
                   allow_methods=["*"], allow_headers=["*"])
Base.metadata.create_all(engine)

# roles: admin, dispatcher (plans work), technician (updates work, logs maintenance)
app.include_router(auth_router("technician", ("admin", "dispatcher", "technician")))
for r in (assets, work_orders, maintenance):
    app.include_router(r)

@app.get("/health")
def health():
    return {"ok": True}
