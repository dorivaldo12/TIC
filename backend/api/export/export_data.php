<?php
header("Access-Control-Allow-Origin: *");
require_once '../../config/database.php';

$user_id = $_GET['user_id'];
$format = $_GET['format'] ?? 'csv';

$database = new Database();
$db = $database->getConnection();

$query = "SELECT * FROM searched_cities WHERE user_id = :user_id ORDER BY last_searched DESC";
$stmt = $db->prepare($query);
$stmt->bindParam(':user_id', $user_id);
$stmt->execute();
$data = $stmt->fetchAll(PDO::FETCH_ASSOC);

if($format == 'csv') {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="weather_history.csv"');
    
    $output = fopen('php://output', 'w');
    fputcsv($output, ['City', 'Country', 'Latitude', 'Longitude', 'Searches', 'Last Searched']);
    
    foreach($data as $row) {
        fputcsv($output, [
            $row['city_name'],
            $row['country'],
            $row['latitude'],
            $row['longitude'],
            $row['search_count'],
            $row['last_searched']
        ]);
    }
    fclose($output);
}
?>