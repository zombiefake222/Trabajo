-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 14-08-2025 a las 21:52:42
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gestion_dispositivos`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `area`
--

CREATE TABLE `area` (
  `area_id` int(11) NOT NULL,
  `nombre_area` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `area`
--

INSERT INTO `area` (`area_id`, `nombre_area`) VALUES
(1, 'nave 1'),
(2, 'nave 2'),
(3, 'nave 3'),
(4, 'nave 4'),
(5, 'RH'),
(6, 'Sistemas'),
(7, 'Oficinas Administracion'),
(8, 'PT'),
(9, 'Vigilancia'),
(10, 'Bascula'),
(11, 'Pasillo Oficina'),
(12, 'Medico'),
(13, 'Aduana'),
(14, 'Seguridad e Higiene'),
(15, 'Mantenimineto'),
(16, 'ItalSuper'),
(17, 'Calidad'),
(18, 'Refacciones'),
(19, 'Aduana Empaque'),
(20, 'Trafico'),
(21, 'Administracion'),
(22, 'Monitoreo'),
(23, 'Empaque'),
(24, 'Produccion');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `camaras`
--

CREATE TABLE `camaras` (
  `id` int(11) NOT NULL,
  `area_id` int(11) NOT NULL,
  `ip` varchar(15) NOT NULL,
  `modelo` varchar(100) NOT NULL,
  `resolucion` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `computadoras`
--

CREATE TABLE `computadoras` (
  `id` int(11) NOT NULL,
  `area_id` int(11) NOT NULL,
  `modelo` varchar(100) NOT NULL,
  `marca` varchar(100) NOT NULL,
  `procesador` varchar(100) NOT NULL,
  `ram_gb` int(11) NOT NULL,
  `ip` varchar(15) NOT NULL,
  `empleado_asignado_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `departamentos`
--

CREATE TABLE `departamentos` (
  `departamento_id` int(11) NOT NULL,
  `nombre_departamento` varchar(100) NOT NULL COMMENT '"RH", "Monitoreo", "Tecnología"'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `departamentos`
--

INSERT INTO `departamentos` (`departamento_id`, `nombre_departamento`) VALUES
(1, 'RH'),
(2, 'Oficinas'),
(3, 'Oficinas Administracion'),
(4, 'PT'),
(5, 'Vigilancia'),
(6, 'Bascula'),
(7, 'Pasillo Oficina'),
(8, 'Medico'),
(9, 'Aduana'),
(10, 'Seguridad e Higiene'),
(11, 'Mantenimineto'),
(12, 'ItalSuper'),
(13, 'Calidad'),
(14, 'Refacciones'),
(15, 'Aduana Empaque'),
(16, 'Trafico'),
(17, 'Administracion'),
(18, 'Monitoreo'),
(19, 'Empaque'),
(20, 'Produccion');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empleados`
--

CREATE TABLE `empleados` (
  `empleados_id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `departamento_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `empleados`
--

INSERT INTO `empleados` (`empleados_id`, `nombre`, `email`, `telefono`, `departamento_id`) VALUES
(1, 'Gonzales Romero Esteban Rene', 'rene_gonzalez@laitaliana.com.mx', '', 20),
(2, 'Ramirez Guitierrez Angelica', 'angelica_ramirez@laitaliana.com.mx', '', 16),
(3, 'Barbosa Garcia Jorge', 'jorge_barbosa@laitaliana.com.mx', '', 16),
(4, 'Carbajal Pacheco Alverto', 'rfir@laitaliana.com.mx', '', 14),
(5, 'Rodriguez Laguna Lorena Yadira', 'lorena_rodriguez@laitaliana.com.mx', '', 20),
(6, 'Robles Saldaña Elizabeth', 'elizabeth_robles@laitaliana.com.mx', '', 4),
(7, 'Bejarano Patiño Hector Eduardo', 'hector_bejarano@laitaliana.com.mx', '', 20),
(8, 'Hernandes Ortiz Angel Eduardo', 'eduardo_hernandez@laitaliana.com.mx', '', 16),
(9, 'Rodriguez Escobar Alejandra', 'alejandra_rodriguez@laitaliana.com.mx', '', 3),
(10, 'Zarate Valtierra Martha Jackeline', 'recursos_bajio@laitaliana.com.mx', '', 1),
(11, 'Salazar Ruiz Adriana Karina', 'adriana_salazar@laitaliana.com.mx', '', 1),
(12, 'AVelasco Duran Oscar Joaquin', 'seleccion_bajio@laitaliana.com.mx', '', 1),
(13, 'Ramirez Perez Monica', 'monica_ramirez@laitaliana.com.mx', '', 14),
(14, 'Morales Tellez Aurora', 'aurora_morales@laitaliana.com.mx', '', 14),
(15, 'Garduño Barrientos Gibran', 'gibran_garduño@laitaliana.com.mx', '', 10),
(16, 'Regalado Rangel Edwin Ivan', 'calidadir@laitaliana.com.mx', '', 13),
(17, 'Reyes Guzman Luis Antonio', 'luis_reyes@laitaliana.com.mx', '', 4),
(18, 'Gaspar Bolas Marcos', 'gasparb@laitaliana.com.mx', '', 4),
(19, 'Zavala Rocha Diana Fernanda', 'diana_zavala@laitaliana.com.mx', '', 4),
(20, 'Vazqauez Ramirez Salvador', 'meir@laitaliana.com.mx', '', 20),
(21, 'Lopez Martinez Miguel Angel', 'miguel_lopez@laitaliana.com.mx', '', 4),
(22, 'Servantes Rosales Elian Efrain', 'calidadir@laitaliana.com.mx', '', 13);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `impresoras`
--

CREATE TABLE `impresoras` (
  `id` int(11) NOT NULL,
  `area_id` int(11) NOT NULL,
  `ip` varchar(15) NOT NULL,
  `modelo` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `telefonos`
--

CREATE TABLE `telefonos` (
  `id` int(11) NOT NULL,
  `area_id` int(11) NOT NULL,
  `modelo` varchar(100) NOT NULL,
  `marca` varchar(100) NOT NULL,
  `ip` varchar(15) NOT NULL,
  `numero_telefono` varchar(20) NOT NULL,
  `empleado_asignado_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `area`
--
ALTER TABLE `area`
  ADD PRIMARY KEY (`area_id`);

--
-- Indices de la tabla `camaras`
--
ALTER TABLE `camaras`
  ADD PRIMARY KEY (`id`),
  ADD KEY `area_id` (`area_id`);

--
-- Indices de la tabla `computadoras`
--
ALTER TABLE `computadoras`
  ADD PRIMARY KEY (`id`),
  ADD KEY `area_id` (`area_id`),
  ADD KEY `fk_empleado_computadora` (`empleado_asignado_id`);

--
-- Indices de la tabla `departamentos`
--
ALTER TABLE `departamentos`
  ADD PRIMARY KEY (`departamento_id`);

--
-- Indices de la tabla `empleados`
--
ALTER TABLE `empleados`
  ADD PRIMARY KEY (`empleados_id`),
  ADD KEY `fk_empleado_departamento` (`departamento_id`);

--
-- Indices de la tabla `impresoras`
--
ALTER TABLE `impresoras`
  ADD PRIMARY KEY (`id`),
  ADD KEY `area_id` (`area_id`);

--
-- Indices de la tabla `telefonos`
--
ALTER TABLE `telefonos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `numero_telefono` (`numero_telefono`),
  ADD KEY `area_id` (`area_id`),
  ADD KEY `fk_empleado_telefono` (`empleado_asignado_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `area`
--
ALTER TABLE `area`
  MODIFY `area_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT de la tabla `camaras`
--
ALTER TABLE `camaras`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `computadoras`
--
ALTER TABLE `computadoras`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `departamentos`
--
ALTER TABLE `departamentos`
  MODIFY `departamento_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `empleados`
--
ALTER TABLE `empleados`
  MODIFY `empleados_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT de la tabla `impresoras`
--
ALTER TABLE `impresoras`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `telefonos`
--
ALTER TABLE `telefonos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `camaras`
--
ALTER TABLE `camaras`
  ADD CONSTRAINT `camaras_ibfk_2` FOREIGN KEY (`area_id`) REFERENCES `area` (`area_id`);

--
-- Filtros para la tabla `computadoras`
--
ALTER TABLE `computadoras`
  ADD CONSTRAINT `computadoras_ibfk_2` FOREIGN KEY (`area_id`) REFERENCES `area` (`area_id`),
  ADD CONSTRAINT `fk_empleado_computadora` FOREIGN KEY (`empleado_asignado_id`) REFERENCES `empleados` (`empleados_id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `empleados`
--
ALTER TABLE `empleados`
  ADD CONSTRAINT `fk_empleado_departamento` FOREIGN KEY (`departamento_id`) REFERENCES `departamentos` (`departamento_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Filtros para la tabla `impresoras`
--
ALTER TABLE `impresoras`
  ADD CONSTRAINT `impresoras_ibfk_2` FOREIGN KEY (`area_id`) REFERENCES `area` (`area_id`);

--
-- Filtros para la tabla `telefonos`
--
ALTER TABLE `telefonos`
  ADD CONSTRAINT `fk_empleado_telefono` FOREIGN KEY (`empleado_asignado_id`) REFERENCES `empleados` (`empleados_id`) ON DELETE SET NULL,
  ADD CONSTRAINT `telefonos_ibfk_2` FOREIGN KEY (`area_id`) REFERENCES `area` (`area_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
