# Copia o banco (./dev.db) do HOST para o volume do Docker. Use depois de mexer
# nos dados rodando `pnpm dev` e quiser levar para o container. Mantém o volume
# nomeado (confiável p/ SQLite no Windows).
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$project = "fator-r" # nome do projeto compose = nome da pasta
$dbVol = "${project}_fator-r-db"

if (-not (Test-Path "$root\dev.db")) { Write-Error "Não achei $root\dev.db (rode `pnpm dev` primeiro)"; exit 1 }

Write-Host "Parando o container (se estiver no ar)..."
docker compose stop | Out-Null

Write-Host "Copiando banco host -> volume $dbVol ..."
docker run --rm -v "${dbVol}:/data" -v "${root}:/host" alpine sh -c "cp /host/dev.db /data/dev.db && touch /data/.seeded"

Write-Host "OK. Suba com:  pnpm docker:up   (ou docker compose up -d)" -ForegroundColor Green
