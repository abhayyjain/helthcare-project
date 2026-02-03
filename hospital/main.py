from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import uvicorn

app = FastAPI(
    title="Rajasthan Hospital Search API",
    description="Search hospitals by city (POST method)",
    version="1.0"
)

# -------------------- CORS --------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------- LOAD CSV DATA --------------------
# CSV columns required:
# Hospital Name | City | Address
df = pd.read_csv("goverment_data.csv")
df = df.fillna("")

# -------------------- REQUEST MODEL --------------------
class CityRequest(BaseModel):
    city: str

# -------------------- SEARCH API --------------------
@app.post("/search")
def search_hospital(request: CityRequest):
    city = request.city.strip().lower()

    filtered_df = df[df["City"].str.lower() == city]

    if filtered_df.empty:
        return []

    return filtered_df.to_dict(orient="records")

# -------------------- RUN SERVER --------------------
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8001,
        reload=True
    )