$ErrorActionPreference = 'Stop'

Push-Location $PSScriptRoot
try {
    Write-Host "--- Building blog with Hugo + Pagefind ---" -ForegroundColor Cyan

    Write-Host "[1/2] Building static pages..." -ForegroundColor Yellow
    hugo --config hugo.toml -D
    if ($LASTEXITCODE -ne 0) {
        throw "Hugo build failed with exit code $LASTEXITCODE."
    }

    Write-Host "[2/2] Creating the Pagefind search index..." -ForegroundColor Yellow
    npx pagefind --site "docs" --output-subdir "pagefind"
    if ($LASTEXITCODE -ne 0) {
        throw "Pagefind indexing failed with exit code $LASTEXITCODE."
    }

    Write-Host "Build complete. The static site is ready in docs/." -ForegroundColor Green
}
finally {
    Pop-Location
}
