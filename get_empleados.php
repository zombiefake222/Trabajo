<?php
include 'conexion.php';

try {
    $sql = "SELECT e.empleados_id as id, e.nombre, e.email, e.telefono, e.departamento_id,
            COALESCE(d.nombre_departamento, 'Sin departamento') as departamento 
            FROM empleados e 
            LEFT JOIN departamentos d ON e.departamento_id = d.departamento_id 
            ORDER BY e.nombre";
    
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