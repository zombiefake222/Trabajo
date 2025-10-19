<?php
include 'conexion.php';

header('Content-Type: application/json');

$accion = $_GET['accion'] ?? '';
$datos = json_decode(file_get_contents('php://input'), true);

try {
    switch($accion) {
        case 'crear':
            $sql = "INSERT INTO camaras (ip, Grabadora, Etiqueta, Modelo, MP, CH, Tipo) 
                    VALUES (?, ?, ?, ?, ?, ?, ?)";
            $stmt = $conexion->prepare($sql);
            $stmt->bind_param("ssssiis", 
                $datos['ip'], $datos['Grabadora'], $datos['Etiqueta'], 
                $datos['Modelo'], $datos['MP'], $datos['CH'], $datos['Tipo']
            );
            break;
            
        case 'actualizar':
            $sql = "UPDATE camaras SET ip=?, Grabadora=?, Etiqueta=?, Modelo=?, MP=?, CH=?, Tipo=? 
                    WHERE id=?";
            $stmt = $conexion->prepare($sql);
            $stmt->bind_param("ssssiisi", 
                $datos['ip'], $datos['Grabadora'], $datos['Etiqueta'], 
                $datos['Modelo'], $datos['MP'], $datos['CH'], $datos['Tipo'], $datos['id']
            );
            break;
            
        case 'eliminar':
            $sql = "DELETE FROM camaras WHERE id=?";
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