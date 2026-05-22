<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once '../../config/database.php';

$api_key = "1b4692a3a32900771fb6ba979426fd6d";
$city = isset($_GET['city']) ? $_GET['city'] : 'Luanda';
$lang = isset($_GET['lang']) ? $_GET['lang'] : 'pt';
$user_id = isset($_GET['user_id']) ? $_GET['user_id'] : null;

$url = "https://api.openweathermap.org/data/2.5/weather?q=" . urlencode($city) . "&appid=" . $api_key . "&units=metric&lang=" . $lang;
$response = file_get_contents($url);
$weather_data = json_decode($response, true);

if($weather_data['cod'] == 200) {
    if($user_id) {
        $database = new Database();
        $db = $database->getConnection();
        
        $query = "INSERT INTO searched_cities (user_id, city_name, country, latitude, longitude) 
                  VALUES (:user_id, :city_name, :country, :latitude, :longitude)";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user_id);
        $stmt->bindParam(':city_name', $weather_data['name']);
        $stmt->bindParam(':country', $weather_data['sys']['country']);
        $stmt->bindParam(':latitude', $weather_data['coord']['lat']);
        $stmt->bindParam(':longitude', $weather_data['coord']['lon']);
        $stmt->execute();
    }
    
    echo json_encode($weather_data);
} else {
    http_response_code(404);
    echo json_encode(["message" => "City not found"]);
}
?>