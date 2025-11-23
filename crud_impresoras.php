<?php
include 'conexion.php';

header('Content-Type: application/json');

$accion = $_GET['accion'] ?? '';
$datos = json_decode(file_get_contents('php://input'), true);

try {
    // Función para verificar IP duplicada
    function verificarIpDuplicada($conexion, $ip, $idExcluir = null) {
        $sql = "SELECT COUNT(*) as count FROM impresoras WHERE ip = ?";
        $params = [$ip];
        
        if ($idExcluir) {
            $sql .= " AND id != ?";
            $params[] = $idExcluir;
        }
        
        $stmt = $conexion->prepare($sql);
        if ($idExcluir) {
            $stmt->bind_param(str_repeat("s", count($params)), ...$params);
        } else {
            $stmt->bind_param("s", $ip);
        }
        
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        
        return $row['count'] > 0;
    }

    switch($accion) {
        case 'crear':
            // Verificar si la IP ya existe
            if (verificarIpDuplicada($conexion, $datos['ip'])) {
                throw new Exception("La IP {$datos['ip']} ya está en uso por otra impresora");
            }
            
            $sql = "INSERT INTO impresoras (ip, modelo, departamento_id) VALUES (?, ?, ?)";
            $stmt = $conexion->prepare($sql);
            $departamento_id = !empty($datos['departamento_id']) ? $datos['departamento_id'] : null;
            $stmt->bind_param("ssi", $datos['ip'], $datos['modelo'], $departamento_id);
            break;
            
        case 'actualizar':
            // Verificar si la IP ya existe (excluyendo el registro actual)
            if (verificarIpDuplicada($conexion, $datos['ip'], $datos['id'])) {
                throw new Exception("La IP {$datos['ip']} ya está en uso por otra impresora");
            }
            
            $sql = "UPDATE impresoras SET ip=?, modelo=?, departamento_id=? WHERE id=?";
            $stmt = $conexion->prepare($sql);
            $departamento_id = !empty($datos['departamento_id']) ? $datos['departamento_id'] : null;
            $stmt->bind_param("ssii", $datos['ip'], $datos['modelo'], $departamento_id, $datos['id']);
            break;
            
        case 'eliminar':
            $sql = "DELETE FROM impresoras WHERE id=?";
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