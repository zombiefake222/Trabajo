<?php
include 'conexion.php';

header('Content-Type: application/json');

try {
    $sql = "SELECT DISTINCT Grabadora 
            FROM camaras 
            WHERE Grabadora IS NOT NULL AND Grabadora != '' 
            ORDER BY Grabadora";
    
    $resultado = $conexion->query($sql);
    
    if (!$resultado) {
        throw new Exception("Error en la consulta: " . $conexion->error);
    }
    
    $grabadoras = array();
    while($fila = $resultado->fetch_assoc()) {
        $grabadoras[] = $fila['Grabadora'];
    }
    
    echo json_encode($grabadoras, JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>