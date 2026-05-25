$response = Invoke-WebRequest -Uri "https://inamigosfoundation.org.in/"
$images = $response.Images.src
$images | Where-Object { $_ -match "\.(jpg|jpeg|png)$" } | Select-Object -Unique > images.txt
