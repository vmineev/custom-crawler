import subprocess
import json
from fastapi import FastAPI


app = FastAPI()

@app.get("/crawl/{team_name}")
async def get_kbo_news(team_name: str):
    process = subprocess.run(
        ["node", "crawler.mjs", team_name],
        capture_output=True,
        text=True,
        encoding='utf-8'
    )

    if process.returncode != 0:
        return {"error":"JS Crawler failed", "details":process.stderr}
    
    try:
        data = json.loads(process.stdout)
        return {"status": "success","team":team_name,"news":data}
    except json.JSONDecodeError:
        return{"error": "Failed to parse JS output", "raw":process.stdout}