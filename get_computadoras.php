<?php
include 'conexion.php';

header('Content-Type: application/json');

try {
    $sql = "SELECT c.id, c.ip, c.empleado_asignado_id, c.departamento_id,
                   e.nombre as empleado_asignado,
                   d.nombre_departamento
            FROM computadoras c
            LEFT JOIN empleados e ON c.empleado_asignado_id = e.empleados_id
            LEFT JOIN departamentos d ON c.departamento_id = d.departamento_id
            ORDER BY c.ip";
    
    $resultado = $conexion->query($sql);
    
    if (!$resultado) {
        throw new Exception("Error en la consulta: " . $conexion->error);
    }
    
    $computadoras = array();
    while($fila = $resultado->fetch_assoc()) {
        $computadoras[] = $fila;
    }
    
    echo json_encode($computadoras, JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>