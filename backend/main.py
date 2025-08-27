from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse
import asyncio
import json

app = FastAPI()

@app.post("/ask")
async def ask(req: Request):
    data = await req.json()
    query = data.get("query", "")

    async def event_stream():
        for ch in f"Answer to: {query} ":
            yield f'data: {json.dumps({{"event": "token", "text": ch}})}\n\n'
            await asyncio.sleep(0.05)
        cite = {"event": "cite", "id": "1", "title": "Example", "url": "https://example.com"}
        yield f'data: {json.dumps(cite)}\n\n'
        yield 'data: {"event":"done"}\n\n'

    return StreamingResponse(event_stream(), media_type="text/event-stream")
