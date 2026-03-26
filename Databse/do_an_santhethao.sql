-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: do_an
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `santhethao`
--

DROP TABLE IF EXISTS `santhethao`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `santhethao` (
  `MaSan` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `TenSan` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `MaLoaiSan` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `TrangThaiHoatDong` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`MaSan`),
  KEY `MaLoaiSan` (`MaLoaiSan`),
  CONSTRAINT `santhethao_ibfk_1` FOREIGN KEY (`MaLoaiSan`) REFERENCES `loaisan` (`MaLoaiSan`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `santhethao`
--

LOCK TABLES `santhethao` WRITE;
/*!40000 ALTER TABLE `santhethao` DISABLE KEYS */;
INSERT INTO `santhethao` VALUES ('SAN01','Sân Bóng Chảo Lửa A1','LS02',1),('SAN02','Sân Bóng Chảo Lửa A2','LS01',1),('SAN03','Sân Cầu Lông VIP 1','LS03',1),('SAN04','Sân Tennis Vô Địch','LS04',1),('SAN05','Sân Cầu Lông Tiêu Chuẩn','LS03',1);
/*!40000 ALTER TABLE `santhethao` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-26 22:12:37
