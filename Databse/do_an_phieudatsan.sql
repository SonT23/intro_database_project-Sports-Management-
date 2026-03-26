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
-- Table structure for table `phieudatsan`
--

DROP TABLE IF EXISTS `phieudatsan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `phieudatsan` (
  `MaPhieuDat` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `NgayLapPhieu` datetime NOT NULL,
  `TrangThai` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `MaKhachHang` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `MaNhanVien` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`MaPhieuDat`),
  KEY `MaKhachHang` (`MaKhachHang`),
  KEY `MaNhanVien` (`MaNhanVien`),
  CONSTRAINT `phieudatsan_ibfk_1` FOREIGN KEY (`MaKhachHang`) REFERENCES `khachhang` (`MaNguoiDung`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `phieudatsan_ibfk_2` FOREIGN KEY (`MaNhanVien`) REFERENCES `nhanvien` (`MaNguoiDung`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `phieudatsan`
--

LOCK TABLES `phieudatsan` WRITE;
/*!40000 ALTER TABLE `phieudatsan` DISABLE KEYS */;
INSERT INTO `phieudatsan` VALUES ('PD-001','2026-03-01 08:00:00','Đã thanh toán','KH01','NV02'),('PD-002','2026-03-02 09:30:00','Đã thanh toán','KH02','NV02'),('PD-003','2026-03-03 14:00:00','Đã cọc','KH03','NV01'),('PD-011','2026-01-10 09:00:00','Đã thanh toán','KH08','NV01'),('PD-012','2026-01-15 14:00:00','Đã thanh toán','KH09','NV02'),('PD-013','2026-02-05 10:30:00','Đã thanh toán','KH10','NV01'),('PD-014','2026-02-20 16:00:00','Đã thanh toán','KH08','NV02'),('PD-015','2026-03-20 08:00:00','Đã thanh toán','KH10','NV01'),('PD-016','2026-03-25 19:00:00','Đã cọc','KH09','NV02');
/*!40000 ALTER TABLE `phieudatsan` ENABLE KEYS */;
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
