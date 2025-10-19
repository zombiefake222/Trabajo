<?php
header('Content-Type: application/json; charset=utf-8');

$servidor = "127.0.0.1";
$usuario = "root";
$password = "";  // Si tienes contraseña, ponla aquí
$basedatos = "gestordedispositivos";  // Asegúrate que este nombre coincida

try {
    $conexion = new mysqli($servidor, $usuario, $password, $basedatos);
    
    if ($conexion->connect_error) {
        throw new Exception("Error de conexión: " . $conexion->connect_error);
    }
    
    $conexion->set_charset("utf8");
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
    exit;
}
?>