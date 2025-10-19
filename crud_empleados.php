<?php
include 'conexion.php';

header('Content-Type: application/json');

$accion = $_GET['accion'] ?? '';
$datos = json_decode(file_get_contents('php://input'), true);

try {
    switch($accion) {
        case 'crear':
            $sql = "INSERT INTO empleados (nombre, email, telefono) VALUES (?, ?, ?)";
            $stmt = $conexion->prepare($sql);
            $stmt->bind_param("sss", $datos['nombre'], $datos['email'], $datos['telefono']);
            break;
            
        case 'actualizar':
            $sql = "UPDATE empleados SET nombre=?, email=?, telefono=? WHERE empleados_id=?";
            $stmt = $conexion->prepare($sql);
            $stmt->bind_param("sssi", $datos['nombre'], $datos['email'], $datos['telefono'], $datos['id']);
            break;
            
        case 'eliminar':
            $sql = "DELETE FROM empleados WHERE empleados_id=?";
            $stmt = $conexion->prepare($sql);
            $stmt->bind_param("i", $datos['id']);
            break;
            
        default:
            throw new Exception("Acción no válida");
    }
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        throw new Exception("Error en la operación: " . $stmt->error);
    }
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>