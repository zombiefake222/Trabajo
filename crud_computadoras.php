<?php
include 'conexion.php';

header('Content-Type: application/json');

$accion = $_GET['accion'] ?? '';
$datos = json_decode(file_get_contents('php://input'), true);

try {
    switch($accion) {
        case 'crear':
            $sql = "INSERT INTO computadoras (ip, empleado_asignado_id, departamento_id) VALUES (?, ?, ?)";
            $stmt = $conexion->prepare($sql);
            $empleado_id = !empty($datos['empleado_asignado_id']) ? $datos['empleado_asignado_id'] : null;
            $departamento_id = !empty($datos['departamento_id']) ? $datos['departamento_id'] : null;
            $stmt->bind_param("sii", $datos['ip'], $empleado_id, $departamento_id);
            break;
            
        case 'actualizar':
            $sql = "UPDATE computadoras SET ip=?, empleado_asignado_id=?, departamento_id=? WHERE id=?";
            $stmt = $conexion->prepare($sql);
            $empleado_id = !empty($datos['empleado_asignado_id']) ? $datos['empleado_asignado_id'] : null;
            $departamento_id = !empty($datos['departamento_id']) ? $datos['departamento_id'] : null;
            $stmt->bind_param("siii", $datos['ip'], $empleado_id, $departamento_id, $datos['id']);
            break;
            
        case 'eliminar':
            $sql = "DELETE FROM computadoras WHERE id=?";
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