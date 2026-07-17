from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import os

app = FastAPI()

origins = [
    "http://localhost:3000",
    os.environ.get("FRONTEND_URL", "https://your-app-name.vercel.app") 
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    adj_list = {node['id']: [] for node in pipeline.nodes}
    for edge in pipeline.edges:
        if edge['source'] in adj_list:
            adj_list[edge['source']].append(edge['target'])

    visited = {} 

    def has_cycle(node_id):
        if visited.get(node_id) == 1:
            return True 
        if visited.get(node_id) == 2:
            return False 
        
        visited[node_id] = 1 
        
        for neighbor in adj_list.get(node_id, []):
            if has_cycle(neighbor):
                return True
                
        visited[node_id] = 2 
        return False

    is_dag = True
    for node in pipeline.nodes:
        if visited.get(node['id']) != 2:
            if has_cycle(node['id']):
                is_dag = False
                break

    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }