<?php
include 'conexion.php';

header('Content-Type: application/json');

try {
    $sql = "SELECT empleados_id as id, nombre, departamento_id 
            FROM empleados 
            ORDER BY nombre";
    
    $resultado = $conexion->query($sql);
    
    if (!$resultado) {
        throw new Exception("Error en la consulta: " . $conexion->error);
    }
    
    $empleados = array();
    while($fila = $resultado->fetch_assoc()) {
        $empleados[] = $fila;
    }
    
    echo json_encode($empleados, JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>