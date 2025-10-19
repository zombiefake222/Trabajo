<?php
include 'conexion.php';

try {
    // Quitamos el LEFT JOIN con departamentos ya que no lo usamos
    $sql = "SELECT c.id, c.ip, c.Grabadora, c.Etiqueta, c.Modelo, c.MP, c.CH, c.Tipo 
            FROM camaras c 
            ORDER BY c.id";
    
    $resultado = $conexion->query($sql);
    
    if (!$resultado) {
        throw new Exception("Error en la consulta: " . $conexion->error);
    }
    
    $camaras = array();
    while($fila = $resultado->fetch_assoc()) {
        $camaras[] = $fila;
    }
    
    echo json_encode($camaras, JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
} finally {
    if (isset($conexion)) {
        $conexion->close();
    }
}
?>