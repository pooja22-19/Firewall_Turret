-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: firewall
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `questions`
--
-- WHERE:  level<=5

LOCK TABLES `questions` WRITE;
/*!40000 ALTER TABLE `questions` DISABLE KEYS */;
INSERT INTO `questions` VALUES (2,'What does VPN stand for?','networking','easy','2026-07-31 10:01:36',1),(3,'What does DDoS stand for?','networking','easy','2026-07-31 10:02:12',1),(4,'Which port does HTTPS use by default?','networking','medium','2026-07-31 10:02:50',1),(5,'What does SQL injection exploit?','security','medium','2026-07-31 10:03:35',1),(6,'What is phishing?','security','easy','2026-07-31 10:04:06',1),(7,'What does SSL/TLS primarily provide?','security','medium','2026-07-31 10:04:46',1),(8,'What does a firewall primarily do?','security','easy','2026-07-31 10:05:22',1),(9,'What does IP stand for?','networking','easy','2026-07-31 10:05:55',1),(10,'What is a brute force attack?','security','medium','2026-07-31 10:06:26',1),(11,'What does malware short for \"malicious software\" typically do?','security','easy','2026-07-31 10:06:53',1),(12,'What is two-factor authentication (2FA)?','security','easy','2026-07-31 10:07:30',1),(15,'What does DNS stand for?','networking','easy','2026-07-31 15:36:00',2),(16,'What is malware short for?','security','easy','2026-07-31 15:36:35',2),(17,'What is two-factor authentication (2FA)?','security','easy','2026-07-31 15:37:06',2),(18,'What does URL stand for?','networking','easy','2026-07-31 15:37:32',2),(19,'What is a strong password practice?','security','easy','2026-07-31 15:37:59',2),(20,'Which port does HTTPS use by default?','networking','medium','2026-07-31 15:38:35',3),(21,'What does SQL injection exploit?','security','medium','2026-07-31 15:39:00',3),(22,'What does SSL/TLS primarily provide?','security','medium','2026-07-31 15:39:29',3),(23,'What is a brute force attack?','security','medium','2026-07-31 15:39:57',3),(24,'What does a VPN primarily do?','networking','medium','2026-07-31 15:40:25',3),(25,'What is a port scan used for?','networking','medium','2026-07-31 15:40:59',4),(26,'What does NAT stand for?','networking','medium','2026-07-31 15:41:23',4),(27,'What is a botnet?','security','medium','2026-07-31 15:41:48',4),(28,'What does a proxy server do?','networking','medium','2026-07-31 15:42:16',4),(29,'What is social engineering in a security context?','security','medium','2026-07-31 15:42:44',4),(30,'What is a zero-day vulnerability?','security','hard','2026-07-31 15:43:11',5),(31,'What does a man-in-the-middle attack do?','security','hard','2026-07-31 15:43:36',5),(32,'What is privilege escalation?','security','hard','2026-07-31 15:44:02',5),(33,'What does a buffer overflow attack exploit?','security','hard','2026-07-31 15:44:26',5),(34,'What is a rootkit designed to do?','security','hard','2026-07-31 15:44:48',5);
/*!40000 ALTER TABLE `questions` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2027-01-01 13:47:40
