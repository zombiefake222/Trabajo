<?php
include 'conexion.php';

header('Content-Type: application/json');

$tipo = $_GET['tipo'] ?? '';
$ip = $_GET['ip'] ?? '';
$excluir = $_GET['excluir'] ?? '';

try {
    $tabla = '';
    switch($tipo) {
        case 'camaras': $tabla = 'camaras'; break;
        case 'computadoras': $tabla = 'computadoras'; break;
        case 'impresoras': $tabla = 'impresoras'; break;
        default: throw new Exception("Tipo no válido");
    }
    
    $sql = "SELECT COUNT(*) as count FROM $tabla WHERE ip = ?";
    $params = [$ip];
    
    if (!empty($excluir)) {
        $sql .= " AND id != ?";
        $params[] = $excluir;
    }
    
    $stmt = $conexion->prepare($sql);
    if (!empty($excluir)) {
        $stmt->bind_param(str_repeat("s", count($params)), ...$params);
    } else {
        $stmt->bind_param("s", $ip);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    
    echo json_encode(['duplicada' => $row['count'] > 0]);
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>