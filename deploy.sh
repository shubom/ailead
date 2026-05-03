#!/bin/bash
# AI Deal Intel - Deployment Initializer

echo "🚀 Starting AI Deal Intel SaaS Stack..."
docker-compose up -d

echo "🧠 Pulling LLaMA 3 model into Ollama..."
docker exec -it ai-deal-intel-ollama-1 ollama pull llama3

echo "✅ System is live!"
echo "Dashboard: http://localhost:5173"
echo "Backend API: http://localhost:5000"
echo "Vector DB: http://localhost:8000"
