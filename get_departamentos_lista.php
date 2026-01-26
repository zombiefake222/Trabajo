<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "gestordedispositivos";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(['error' => 'Connection failed: ' . $conn->connect_error]));
}

$sql = "SELECT departamento_id, nombre_departamento FROM departamentos ORDER BY nombre_departamento";
$result = $conn->query($sql);

$departamentos = [];
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $departamentos[] = $row;
    }
}

$conn->close();
echo json_encode($departamentos);
?>