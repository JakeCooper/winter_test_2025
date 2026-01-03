#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

# Install deps if node_modules missing
if [ ! -d "node_modules" ] || [ ! -d "backend/node_modules" ] || [ ! -d "frontend/node_modules" ]; then
  echo "Installing dependencies..."
  bun install
  cd backend && bun install && cd ..
  cd frontend && bun install && cd ..
fi

echo "Starting dev servers..."
echo "  Backend:  http://localhost:3001"
echo "  Frontend: http://localhost:3000"
echo ""

bun run dev
