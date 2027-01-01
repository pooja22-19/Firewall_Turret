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
-- Dumping data for table `answers`
--
-- WHERE:  question_id IN (SELECT id FROM questions WHERE level<=5)

LOCK TABLES `answers` WRITE;
/*!40000 ALTER TABLE `answers` DISABLE KEYS */;
INSERT INTO `answers` VALUES (1,2,'Virtual Private Network',1),(2,2,'Verified Public Node',0),(3,2,'Virtual Protocol Node',0),(4,2,'Variable Packet Network',0),(5,3,'Distributed Denial of Service',1),(6,3,'Direct Data over Sockets',0),(7,3,'Delayed Delivery of Service',0),(8,3,'Dynamic Domain Server',0),(9,4,'443',1),(10,4,'80',0),(11,4,'21',0),(12,4,'25',0),(13,5,'Unsanitized user input in database queries',1),(14,5,'Weak Wi-Fi encryption',0),(15,5,'Outdated browser cache',0),(16,5,'DNS record spoofing',0),(17,6,'Tricking someone into revealing sensitive info',1),(18,6,'Overloading a server with traffic',0),(19,6,'Intercepting packets on a LAN',0),(20,6,'Bypassing firewall rules',0),(21,7,'Encrypted communication between client and server',1),(22,7,'Faster DNS resolution',0),(23,7,'Load balancing across servers',0),(24,7,'Automatic firewall configuration',0),(25,8,'Filters incoming and outgoing network traffic',1),(26,8,'Compresses files for storage',0),(27,8,'Speeds up internet connections',0),(28,8,'Backs up data automatically',0),(29,9,'Internet Protocol',1),(30,9,'Internal Packet',0),(31,9,'Interface Path',0),(32,9,'Indexed Proxy',0),(33,10,'Trying many password combinations until one works',1),(34,10,'Flooding a server with fake DNS requests',0),(35,10,'Exploiting a buffer overflow',0),(36,10,'Cloning a MAC address',0),(37,11,'Damages, disrupts, or gains unauthorized access to systems',1),(38,11,'Speeds up software updates',0),(39,11,'Encrypts backups for safekeeping',0),(40,11,'Manages network bandwidth',0),(41,12,'Verifying identity with two different proof methods',1),(42,12,'Using two passwords for the same account',0),(43,12,'Encrypting data twice',0),(44,12,'Logging in from two devices at once',0),(53,15,'Domain Name System',1),(54,15,'Direct Network Server',0),(55,15,'Data Node Sync',0),(56,15,'Domain Network Security',0),(57,16,'Malicious software',1),(58,16,'Managed local ware',0),(59,16,'Mainframe alert ware',0),(60,16,'Multi-layer archive',0),(61,17,'Verifying identity with two different proof methods',1),(62,17,'Using two passwords for the same account',0),(63,17,'Encrypting data twice',0),(64,17,'Logging in from two devices at once',0),(65,18,'Uniform Resource Locator',1),(66,18,'Universal Router Link',0),(67,18,'User Redirect Log',0),(68,18,'Unified Retrieval Layer',0),(69,19,'Using a mix of letters, numbers, and symbols',1),(70,19,'Using your birthdate',0),(71,19,'Reusing the same password everywhere',0),(72,19,'Using only lowercase letters',0),(73,20,'443',1),(74,20,'80',0),(75,20,'21',0),(76,20,'25',0),(77,21,'Unsanitized user input in database queries',1),(78,21,'Weak Wi-Fi encryption',0),(79,21,'Outdated browser cache',0),(80,21,'DNS record spoofing',0),(81,22,'Encrypted communication between client and server',1),(82,22,'Faster DNS resolution',0),(83,22,'Load balancing across servers',0),(84,22,'Automatic firewall configuration',0),(85,23,'Trying many password combinations until one works',1),(86,23,'Flooding a server with fake DNS requests',0),(87,23,'Exploiting a buffer overflow',0),(88,23,'Cloning a MAC address',0),(89,24,'Creates an encrypted tunnel over a public network',1),(90,24,'Blocks all incoming traffic',0),(91,24,'Caches website content locally',0),(92,24,'Translates domain names to IPs',0),(93,25,'Finding open ports on a system',1),(94,25,'Speeding up downloads',0),(95,25,'Compressing files',0),(96,25,'Encrypting messages',0),(97,26,'Network Address Translation',1),(98,26,'Node Access Ticket',0),(99,26,'Network Authentication Token',0),(100,26,'Native Address Table',0),(101,27,'A network of compromised devices controlled remotely',1),(102,27,'A backup server cluster',0),(103,27,'A type of load balancer',0),(104,27,'An automated firewall script',0),(105,28,'Acts as an intermediary between client and server requests',1),(106,28,'Encrypts hard drive contents',0),(107,28,'Speeds up CPU processing',0),(108,28,'Manages database backups',0),(109,29,'Manipulating people into giving up confidential info',1),(110,29,'Designing user-friendly software',0),(111,29,'Building online communities',0),(112,29,'Automating network configuration',0),(113,30,'A flaw unknown to the vendor with no patch yet',1),(114,30,'An attack that happens exactly at midnight',0),(115,30,'A virus that deletes itself after one day',0),(116,30,'A firewall rule with zero exceptions',0),(117,31,'Secretly intercepts and relays communication between two parties',1),(118,31,'Overloads a server with traffic',0),(119,31,'Guesses passwords by brute force',0),(120,31,'Spoofs a DNS record',0),(121,32,'Gaining higher access rights than intended',1),(122,32,'Upgrading server hardware',0),(123,32,'Renewing an SSL certificate',0),(124,32,'Increasing bandwidth limits',0),(125,33,'Writing more data to memory than it can hold',1),(126,33,'A weak Wi-Fi password',0),(127,33,'An expired SSL certificate',0),(128,33,'A misconfigured DNS record',0),(129,34,'Hide malicious access deep in a system, evading detection',1),(130,34,'Speed up boot time',0),(131,34,'Manage user permissions',0),(132,34,'Encrypt outgoing emails',0);
/*!40000 ALTER TABLE `answers` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2027-01-01 13:57:58
