import os

from fastapi import FastAPI
from pydantic import BaseModel
import requests
from fastapi.responses import PlainTextResponse


app = FastAPI()

## localhost or ollama
OLLAMA_URL = os.getenv("OLLAMA_URL","http://ollama:11434")

class PromptRequest(BaseModel):
    prompt: str


@app.get("/healthcheck")
async def home():
    return {"status": "Svetlane Up"}


@app.post("/generate")
def generate_message(request: PromptRequest):
    print("Body received")

    ollama_request = {
        "model": "qwen3.5:2b",
        "prompt": request.prompt,
        "stream": False, # don't show previous reasoning
        
        "think": False, # true, lasts longer
        "keep_alive":"30m", # default=5m, but ollama will keep model load on that period after a request.
        "options": {
            "num_predict":50,
            "num_ctx":4096
        }

    }

    response = requests.post(
        f"{OLLAMA_URL}/api/generate",
        json=ollama_request,
        timeout=300
    )

    response.raise_for_status()

    ollama_data = response.json()

    # Ollam returns text generated inside of "response"
    return  PlainTextResponse(ollama_data["response"])


