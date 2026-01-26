<?php
include 'conexion.php';

try {
    $sql = "SELECT i.id, i.ip, i.modelo, 
            COALESCE(d.nombre_departamento, 'Sin departamento') as departamento 
            FROM impresoras i 
            LEFT JOIN departamentos d ON i.departamento_id = d.departamento_id 
            ORDER BY i.id";
    
    $resultado = $conexion->query($sql);
    
    if (!$resultado) {
        throw new Exception("Error en la consulta: " . $conexion->error);
    }
    
    $impresoras = array();
    while($fila = $resultado->fetch_assoc()) {
        $impresoras[] = $fila;
    }
    
    echo json_encode($impresoras, JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>