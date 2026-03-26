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
-- Table structure for table `chitietdatsan`
--

DROP TABLE IF EXISTS `chitietdatsan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chitietdatsan` (
  `MaPhieuDat` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `MaSan` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `MaKhungGio` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `NgaySuDung` date NOT NULL,
  `DonGiaThueThucTe` decimal(10,2) NOT NULL,
  PRIMARY KEY (`MaPhieuDat`,`MaSan`,`MaKhungGio`,`NgaySuDung`),
  KEY `MaSan` (`MaSan`),
  KEY `MaKhungGio` (`MaKhungGio`),
  CONSTRAINT `chitietdatsan_ibfk_1` FOREIGN KEY (`MaPhieuDat`) REFERENCES `phieudatsan` (`MaPhieuDat`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chitietdatsan_ibfk_2` FOREIGN KEY (`MaSan`) REFERENCES `santhethao` (`MaSan`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `chitietdatsan_ibfk_3` FOREIGN KEY (`MaKhungGio`) REFERENCES `khunggio` (`MaKhungGio`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chitietdatsan`
--

LOCK TABLES `chitietdatsan` WRITE;
/*!40000 ALTER TABLE `chitietdatsan` DISABLE KEYS */;
INSERT INTO `chitietdatsan` VALUES ('PD-001','SAN01','KG02','2026-03-02',1500000.00),('PD-002','SAN04','KG02','2026-03-05',1800000.00),('PD-003','SAN01','KG04','2026-03-06',1600000.00),('PD-011','SAN01','KG01','2026-01-12',800000.00),('PD-012','SAN02','KG03','2026-01-18',400000.00),('PD-013','SAN01','KG02','2026-02-07',800000.00),('PD-013','SAN02','KG02','2026-02-07',400000.00),('PD-014','SAN03','KG04','2026-02-22',150000.00),('PD-015','SAN04','KG02','2026-03-22',500000.00),('PD-015','SAN04','KG03','2026-03-22',500000.00),('PD-016','SAN05','KG03','2026-03-27',150000.00);
/*!40000 ALTER TABLE `chitietdatsan` ENABLE KEYS */;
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
