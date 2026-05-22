<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$api_key = "1b4692a3a32900771fb6ba979426fd6d";
$city = isset($_GET['city']) ? $_GET['city'] : 'Luanda';
$lang = isset($_GET['lang']) ? $_GET['lang'] : 'pt';

$url = "https://api.openweathermap.org/data/2.5/forecast?q=" . urlencode($city) . "&appid=" . $api_key . "&units=metric&lang=" . $lang;
$response = file_get_contents($url);
echo $response;
?>