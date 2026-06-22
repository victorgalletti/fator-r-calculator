# Copia o banco do volume do Docker DE VOLTA para o host (./dev.db). Use quando
# criou dados rodando no Docker e quer continuar com eles no `pnpm dev`.
# ATENÇÃO: sobrescreve o ./dev.db local.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$project = "fator-r"
$dbVol = "${project}_fator-r-db"

Write-Host "Parando o container (se estiver no ar)..."
docker compose stop | Out-Null

Write-Host "Copiando banco volume $dbVol -> host ./dev.db ..."
docker run --rm -v "${dbVol}:/data" -v "${root}:/host" alpine sh -c "cp /data/dev.db /host/dev.db"

Write-Host "OK. Agora `pnpm dev` usa os dados que estavam no Docker." -ForegroundColor Green
