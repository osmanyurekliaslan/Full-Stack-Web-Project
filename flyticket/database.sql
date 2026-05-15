-- MySQL dump 10.13  Distrib 8.0.38, for Win64 (x86_64)
--
-- Host: localhost    Database: flyticket
-- ------------------------------------------------------
-- Server version	8.0.39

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
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'admin','$2a$10$tJleWzqaEdG1.8kLMLlXB.O926snRk7HIeioVUMimG01TZKlJ8t1S');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cities`
--

DROP TABLE IF EXISTS `cities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cities` (
  `city_id` varchar(10) NOT NULL,
  `city_name` varchar(100) NOT NULL,
  PRIMARY KEY (`city_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cities`
--

LOCK TABLES `cities` WRITE;
/*!40000 ALTER TABLE `cities` DISABLE KEYS */;
INSERT INTO `cities` VALUES ('01','Adana'),('02','Adıyaman'),('03','Afyonkarahisar'),('04','Ağrı'),('05','Amasya'),('06','Ankara'),('07','Antalya'),('08','Artvin'),('09','Aydın'),('10','Balıkesir'),('11','Bilecik'),('12','Bingöl'),('13','Bitlis'),('14','Bolu'),('15','Burdur'),('16','Bursa'),('17','Çanakkale'),('18','Çankırı'),('19','Çorum'),('20','Denizli'),('21','Diyarbakır'),('22','Edirne'),('23','Elazığ'),('24','Erzincan'),('25','Erzurum'),('26','Eskişehir'),('27','Gaziantep'),('28','Giresun'),('29','Gümüşhane'),('30','Hakkari'),('31','Hatay'),('32','Isparta'),('33','Mersin'),('34','İstanbul'),('35','İzmir'),('36','Kars'),('37','Kastamonu'),('38','Kayseri'),('39','Kırklareli'),('40','Kırşehir'),('41','Kocaeli'),('42','Konya'),('43','Kütahya'),('44','Malatya'),('45','Manisa'),('46','Kahramanmaraş'),('47','Mardin'),('48','Muğla'),('49','Muş'),('50','Nevşehir'),('51','Niğde'),('52','Ordu'),('53','Rize'),('54','Sakarya'),('55','Samsun'),('56','Siirt'),('57','Sinop'),('58','Sivas'),('59','Tekirdağ'),('60','Tokat'),('61','Trabzon'),('62','Tunceli'),('63','Şanlıurfa'),('64','Uşak'),('65','Van'),('66','Yozgat'),('67','Zonguldak'),('68','Aksaray'),('69','Bayburt'),('70','Karaman'),('71','Kırıkkale'),('72','Batman'),('73','Şırnak'),('74','Bartın'),('75','Ardahan'),('76','Iğdır'),('77','Yalova'),('78','Karabük'),('79','Kilis'),('80','Osmaniye'),('81','Düzce');
/*!40000 ALTER TABLE `cities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `flights`
--

DROP TABLE IF EXISTS `flights`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `flights` (
  `flight_id` varchar(20) NOT NULL,
  `from_city` varchar(10) DEFAULT NULL,
  `to_city` varchar(10) DEFAULT NULL,
  `departure_time` datetime NOT NULL,
  `arrival_time` datetime NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `seats_total` int NOT NULL,
  `seats_available` int NOT NULL,
  PRIMARY KEY (`flight_id`),
  KEY `from_city` (`from_city`),
  KEY `to_city` (`to_city`),
  CONSTRAINT `flights_ibfk_1` FOREIGN KEY (`from_city`) REFERENCES `cities` (`city_id`),
  CONSTRAINT `flights_ibfk_2` FOREIGN KEY (`to_city`) REFERENCES `cities` (`city_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `flights`
--

LOCK TABLES `flights` WRITE;
/*!40000 ALTER TABLE `flights` DISABLE KEYS */;
INSERT INTO `flights` VALUES ('FLY-122E8E99','48','01','2026-04-07 14:00:00','2026-04-07 16:00:00',1000.00,100,99),('FLY-6F34A9EC','01','68','2026-05-15 12:00:00','2026-05-15 14:00:00',1000.00,120,120),('FLY-A17AE7E4','01','02','2026-04-05 15:25:00','2026-04-05 16:25:00',1000.00,100,96),('FLY-ABC5D5F7','48','06','2026-06-08 16:00:00','2026-06-08 18:00:00',1000.00,120,119),('FLY-DB896FCF','48','06','2026-04-17 22:00:00','2026-04-18 01:00:00',1000.00,100,98);
/*!40000 ALTER TABLE `flights` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tickets`
--

DROP TABLE IF EXISTS `tickets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tickets` (
  `ticket_id` varchar(20) NOT NULL,
  `passenger_name` varchar(100) NOT NULL,
  `passenger_surname` varchar(100) NOT NULL,
  `passenger_email` varchar(150) NOT NULL,
  `flight_id` varchar(20) DEFAULT NULL,
  `seat_number` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`ticket_id`),
  KEY `flight_id` (`flight_id`),
  CONSTRAINT `tickets_ibfk_1` FOREIGN KEY (`flight_id`) REFERENCES `flights` (`flight_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tickets`
--

LOCK TABLES `tickets` WRITE;
/*!40000 ALTER TABLE `tickets` DISABLE KEYS */;
INSERT INTO `tickets` VALUES ('TKT-16060B68','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-DB896FCF','1'),('TKT-1C309830','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-122E8E99','21'),('TKT-51D88073','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-A17AE7E4','1'),('TKT-67D4AB3D','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-A17AE7E4','3'),('TKT-747DBC3E','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-ABC5D5F7','1'),('TKT-9553DB93','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-A17AE7E4','4'),('TKT-C9884BC2','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-DB896FCF','4'),('TKT-F50B09E2','Osman','Yürekliaslan','osmanyurekliaslan2002@gmail.com','FLY-A17AE7E4','2');
/*!40000 ALTER TABLE `tickets` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-15 18:16:03
