# E-COMMERCE API TEST SCRIPT
# Run this after starting the backend server

Write-Host "===============================================" -ForegroundColor Green
Write-Host "E-COMMERCE API TESTING" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green
Write-Host ""

$baseUrl = "http://localhost:8080/api"

Write-Host "[1/6] Testing Health Endpoint..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "$baseUrl/actuator/health" -Method GET
    Write-Host "✓ Health Status: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "✗ Health check failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "[2/6] Testing Get All Products..." -ForegroundColor Yellow
try {
    $products = Invoke-RestMethod -Uri "$baseUrl/v1/products" -Method GET
    Write-Host "✓ Found $($products.data.Count) products" -ForegroundColor Green
    if ($products.data.Count -gt 0) {
        Write-Host "   Sample product: $($products.data[0].name)" -ForegroundColor Cyan
    }
} catch {
    Write-Host "✗ Get products failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "[3/6] Testing Get Categories..." -ForegroundColor Yellow
try {
    $categories = Invoke-RestMethod -Uri "$baseUrl/v1/products/categories" -Method GET
    Write-Host "✓ Found $($categories.data.Count) categories: $($categories.data -join ', ')" -ForegroundColor Green
} catch {
    Write-Host "✗ Get categories failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "[4/6] Testing Search Products..." -ForegroundColor Yellow
try {
    $searchResults = Invoke-RestMethod -Uri "$baseUrl/v1/products/search?keyword=apple" -Method GET
    Write-Host "✓ Search found $($searchResults.data.Count) products matching 'apple'" -ForegroundColor Green
} catch {
    Write-Host "✗ Search failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "[5/6] Testing Create Product..." -ForegroundColor Yellow
try {
    $newProduct = @{
        name = "Test Product $(Get-Date -Format 'yyyyMMdd-HHmmss')"
        description = "A test product created via API"
        price = 99.99
        stock_quantity = 10
        category = "Electronics"
        brand = "TestBrand"
        sku = "TEST-$(Get-Date -Format 'HHmmss')"
        image_url = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300"
    } | ConvertTo-Json
    
    $created = Invoke-RestMethod -Uri "$baseUrl/v1/products" -Method POST -Body $newProduct -ContentType "application/json"
    Write-Host "✓ Created product with ID: $($created.data.id)" -ForegroundColor Green
    $testProductId = $created.data.id
} catch {
    Write-Host "✗ Create product failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "[6/6] Testing Get Single Product..." -ForegroundColor Yellow
if ($testProductId) {
    try {
        $product = Invoke-RestMethod -Uri "$baseUrl/v1/products/$testProductId" -Method GET
        Write-Host "✓ Retrieved product: $($product.data.name)" -ForegroundColor Green
    } catch {
        Write-Host "✗ Get single product failed: $($_.Exception.Message)" -ForegroundColor Red
    }
} else {
    Write-Host "⚠ Skipping - no test product ID available" -ForegroundColor DarkYellow
}

Write-Host ""
Write-Host "===============================================" -ForegroundColor Green
Write-Host "API TESTING COMPLETE" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend URL: http://localhost:4200" -ForegroundColor Cyan
Write-Host "Backend API: http://localhost:8080/api" -ForegroundColor Cyan
Write-Host "API Docs: http://localhost:8080/api/v1/products" -ForegroundColor Cyan
