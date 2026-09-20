-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: cliniq_db
-- ------------------------------------------------------
-- Server version	8.0.46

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
-- Table structure for table `appointment_services`
--

DROP TABLE IF EXISTS `appointment_services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointment_services` (
  `Appointment_Service_ID` int NOT NULL AUTO_INCREMENT,
  `Appointments_Appointment_ID` int NOT NULL,
  `Services_Service_ID` int NOT NULL,
  PRIMARY KEY (`Appointment_Service_ID`,`Appointments_Appointment_ID`,`Services_Service_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointment_services`
--

LOCK TABLES `appointment_services` WRITE;
/*!40000 ALTER TABLE `appointment_services` DISABLE KEYS */;
INSERT INTO `appointment_services` VALUES (1,1,1),(2,2,2),(3,3,3),(4,4,4),(5,5,5),(6,6,6),(7,7,7),(8,8,8),(9,9,9),(10,10,10),(11,11,1),(12,11,2);
/*!40000 ALTER TABLE `appointment_services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `appointments`
--

DROP TABLE IF EXISTS `appointments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointments` (
  `Appointment_ID` int NOT NULL AUTO_INCREMENT,
  `Status` enum('Scheduled','Completed','Cancelled','No-show','Rescheduled') NOT NULL DEFAULT 'Scheduled',
  `Doctors_Doctor_ID` int NOT NULL,
  `Locations_Location_ID` int NOT NULL,
  `Patients_Patient_ID1` int NOT NULL,
  `Appointment_Date` date DEFAULT NULL,
  `Start_Time` time DEFAULT NULL,
  PRIMARY KEY (`Appointment_ID`,`Doctors_Doctor_ID`,`Locations_Location_ID`,`Patients_Patient_ID1`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointments`
--

LOCK TABLES `appointments` WRITE;
/*!40000 ALTER TABLE `appointments` DISABLE KEYS */;
INSERT INTO `appointments` VALUES (1,'Cancelled',1,1,1,'2026-07-15','10:00:00'),(2,'Completed',2,2,2,'2026-07-15','10:00:00'),(3,'Completed',3,3,3,'2026-07-15','10:00:00'),(4,'Scheduled',4,1,4,'2026-07-15','10:00:00'),(5,'Cancelled',5,2,5,'2026-07-15','10:00:00'),(6,'Completed',1,1,6,'2026-07-15','10:00:00'),(7,'Scheduled',2,2,7,'2026-07-15','10:00:00'),(8,'Scheduled',3,3,8,'2026-07-15','10:00:00'),(9,'Completed',4,1,9,'2026-07-15','10:00:00'),(10,'Scheduled',5,2,10,'2026-07-15','10:00:00'),(11,'Completed',1,1,12,'2026-07-15','10:00:00'),(15,'Completed',1,1,1,'2026-07-20','09:00:00'),(16,'Scheduled',2,1,2,'2026-07-20','10:30:00'),(17,'Scheduled',2,1,1,'2026-07-20','14:00:00'),(18,'Cancelled',10,1,1,'2026-07-21','12:30:00'),(19,'Scheduled',9,1,1,'2026-07-27','12:00:00'),(20,'Scheduled',1,1,1,'2026-07-13','09:00:00'),(21,'Scheduled',1,1,9,'2026-07-14','10:30:00'),(22,'Scheduled',2,1,11,'2026-07-15','14:00:00'),(23,'Rescheduled',9,1,3,'2026-07-25','14:00:00');
/*!40000 ALTER TABLE `appointments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `departments`
--

DROP TABLE IF EXISTS `departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `departments` (
  `Department_ID` int NOT NULL AUTO_INCREMENT,
  `Department_Name` varchar(100) NOT NULL,
  `Description` text,
  PRIMARY KEY (`Department_ID`),
  UNIQUE KEY `Department_Name` (`Department_Name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `departments`
--

LOCK TABLES `departments` WRITE;
/*!40000 ALTER TABLE `departments` DISABLE KEYS */;
INSERT INTO `departments` VALUES (1,'General Medicine','General consultation and diagnosis'),(2,'Cardiology','Heart and cardiovascular care'),(3,'Dermatology','Skin, hair and nail treatment'),(4,'Orthopedics','Bone and joint treatment'),(5,'Pediatrics','Child healthcare');
/*!40000 ALTER TABLE `departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctor_schedules`
--

DROP TABLE IF EXISTS `doctor_schedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctor_schedules` (
  `Schedule_ID` int NOT NULL AUTO_INCREMENT,
  `Day_of_Week` enum('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday') DEFAULT NULL,
  `Start_Time` datetime NOT NULL,
  `End_Time` datetime NOT NULL,
  `Doctors_Doctor_ID` int NOT NULL,
  `Locations_Location_ID` int NOT NULL,
  PRIMARY KEY (`Schedule_ID`,`Doctors_Doctor_ID`,`Locations_Location_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctor_schedules`
--

LOCK TABLES `doctor_schedules` WRITE;
/*!40000 ALTER TABLE `doctor_schedules` DISABLE KEYS */;
INSERT INTO `doctor_schedules` VALUES (1,'Monday','2026-07-06 09:00:00','2026-07-06 13:00:00',1,1),(2,'Wednesday','2026-07-08 09:00:00','2026-07-08 13:00:00',1,1),(3,'Tuesday','2026-07-07 10:00:00','2026-07-07 16:00:00',2,2),(4,'Thursday','2026-07-09 10:00:00','2026-07-09 16:00:00',2,2),(5,'Monday','2026-07-06 09:30:00','2026-07-06 14:30:00',3,3),(6,'Friday','2026-07-10 09:30:00','2026-07-10 14:30:00',3,3),(7,'Tuesday','2026-07-07 08:30:00','2026-07-07 12:30:00',4,1),(8,'Saturday','2026-07-11 08:30:00','2026-07-11 12:30:00',4,1),(9,'Wednesday','2026-07-08 11:00:00','2026-07-08 17:00:00',5,2),(10,'Friday','2026-07-10 11:00:00','2026-07-10 17:00:00',5,2);
/*!40000 ALTER TABLE `doctor_schedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctors`
--

DROP TABLE IF EXISTS `doctors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctors` (
  `Doctor_ID` int NOT NULL AUTO_INCREMENT,
  `First_Name` varchar(45) NOT NULL,
  `Last_Name` varchar(45) NOT NULL,
  `Department_ID` int DEFAULT NULL,
  PRIMARY KEY (`Doctor_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctors`
--

LOCK TABLES `doctors` WRITE;
/*!40000 ALTER TABLE `doctors` DISABLE KEYS */;
INSERT INTO `doctors` VALUES (1,'Amit','Sharma',1),(2,'Priya','Nair',2),(3,'Rahul','Shetty',3),(4,'Sneha','Rao',4),(5,'Kiran','Pai',5),(6,'Ramesh','Kulkarni',1),(7,'Anjali','Menon',2),(8,'Vivek','Bhat',3),(9,'Deepa','Shetty',4),(10,'Arjun','Naik',5);
/*!40000 ALTER TABLE `doctors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invoices`
--

DROP TABLE IF EXISTS `invoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invoices` (
  `Invoice_ID` int NOT NULL AUTO_INCREMENT,
  `Total_Amount` decimal(10,2) unsigned NOT NULL,
  `Status` varchar(45) NOT NULL,
  `Appointments_Appointment_ID` int NOT NULL,
  `Appointments_Doctors_Doctor_ID` int NOT NULL,
  `Appointments_Locations_Location_ID` int NOT NULL,
  PRIMARY KEY (`Invoice_ID`,`Appointments_Appointment_ID`,`Appointments_Doctors_Doctor_ID`,`Appointments_Locations_Location_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invoices`
--

LOCK TABLES `invoices` WRITE;
/*!40000 ALTER TABLE `invoices` DISABLE KEYS */;
INSERT INTO `invoices` VALUES (1,500.00,'Paid',1,1,1),(2,800.00,'Paid',2,2,2),(3,600.00,'Paid',3,3,3),(4,700.00,'Pending',4,4,1),(5,450.00,'Cancelled',5,5,2),(6,200.00,'Paid',6,1,1),(7,1500.00,'Pending',7,2,2),(8,1200.00,'Paid',8,3,3),(9,900.00,'Paid',9,4,1),(10,650.00,'Pending',10,5,2);
/*!40000 ALTER TABLE `invoices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `locations`
--

DROP TABLE IF EXISTS `locations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `locations` (
  `Location_ID` int NOT NULL AUTO_INCREMENT,
  `Location_Name` varchar(45) NOT NULL,
  `Address` varchar(45) DEFAULT NULL,
  `Phone_Number` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`Location_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `locations`
--

LOCK TABLES `locations` WRITE;
/*!40000 ALTER TABLE `locations` DISABLE KEYS */;
INSERT INTO `locations` VALUES (1,'Main Clinic','MG Road, Mangalore','9876543201'),(2,'City Branch','Kankanady, Mangalore','9876543202'),(3,'North Branch','Surathkal, Mangalore','9876543203');
/*!40000 ALTER TABLE `locations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `medical_records`
--

DROP TABLE IF EXISTS `medical_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `medical_records` (
  `Record_ID` int NOT NULL AUTO_INCREMENT,
  `Diagnosis` varchar(100) DEFAULT NULL,
  `Prescription` varchar(100) DEFAULT NULL,
  `Notes` varchar(100) DEFAULT NULL,
  `Appointments_Appointment_ID` int NOT NULL,
  `Appointments_Doctors_Doctor_ID` int NOT NULL,
  `Appointments_Locations_Location_ID` int NOT NULL,
  PRIMARY KEY (`Record_ID`,`Appointments_Appointment_ID`,`Appointments_Doctors_Doctor_ID`,`Appointments_Locations_Location_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `medical_records`
--

LOCK TABLES `medical_records` WRITE;
/*!40000 ALTER TABLE `medical_records` DISABLE KEYS */;
INSERT INTO `medical_records` VALUES (1,'Common Cold','Paracetamol','Rest for 3 days',1,1,1),(2,'Hypertension','Amlodipine','Reduce salt intake',2,2,2),(3,'Skin Allergy','Cetirizine','Avoid allergens',3,3,3),(4,'Minor Fracture','Pain killers','Wear cast for 4 weeks',4,4,1),(5,'Routine Checkup','None','Healthy condition',5,5,2),(6,'Viral Fever','Paracetamol','Hydration advised',6,1,1),(7,'Chest Pain','ECG Recommended','Further evaluation',7,2,2),(8,'Acne','Topical Cream','Follow-up after 2 weeks',8,3,3),(9,'Back Pain','Physiotherapy','Exercise regularly',9,4,1),(10,'Vaccination','Completed','Next dose after 6 months',10,5,2);
/*!40000 ALTER TABLE `medical_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `patients`
--

DROP TABLE IF EXISTS `patients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `patients` (
  `Patient_ID` int NOT NULL AUTO_INCREMENT,
  `First_Name` varchar(45) NOT NULL,
  `Date_of_Birth` date DEFAULT NULL,
  `Phone_Number` varchar(45) NOT NULL,
  `Email` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`Patient_ID`),
  UNIQUE KEY `Email_UNIQUE` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `patients`
--

LOCK TABLES `patients` WRITE;
/*!40000 ALTER TABLE `patients` DISABLE KEYS */;
INSERT INTO `patients` VALUES (1,'Aarav','2001-03-12','9876500001','aarav@gmail.com'),(2,'Diya','1999-11-21','9876500002','diya@gmail.com'),(3,'Rohan','1998-07-15','9876500003','rohan@gmail.com'),(4,'Meera','2002-01-18','9876500004','meera@gmail.com'),(5,'Nikhil','1997-05-30','9876500005','nikhil@gmail.com'),(6,'Ananya','2000-09-10','9876500006','ananya@gmail.com'),(7,'Varun','1996-12-19','9876500007','varun@gmail.com'),(8,'Keerthi','2003-04-08','9876500008','keerthi@gmail.com'),(9,'Aditya','1995-06-14','9876500009','aditya@gmail.com'),(10,'Pooja','2001-08-24','9876500010','pooja@gmail.com'),(11,'Alice','1990-01-01','1234567890','alice@clinic.com'),(12,'Neha Kumar','1995-06-15','9876543210','neha.patient@example.com'),(13,'Mukasshaf Ahmed','2005-09-12','9897638462','mukashafahmed9990@gmail.com');
/*!40000 ALTER TABLE `patients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `Role_ID` int NOT NULL AUTO_INCREMENT,
  `Role_Name` varchar(50) NOT NULL,
  PRIMARY KEY (`Role_ID`),
  UNIQUE KEY `Role_Name` (`Role_Name`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Admin'),(2,'Doctor'),(4,'Patient'),(3,'Receptionist');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `Service_ID` int NOT NULL AUTO_INCREMENT,
  `Service_Name` varchar(100) NOT NULL,
  `Description` varchar(45) DEFAULT NULL,
  `Price` decimal(10,2) unsigned NOT NULL,
  `Department_ID` int DEFAULT NULL,
  PRIMARY KEY (`Service_ID`),
  UNIQUE KEY `Service_Name_UNIQUE` (`Service_Name`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES (1,'General Consultation','Doctor consultation',500.00,1),(2,'ECG','Heart diagnosis',800.00,2),(3,'Skin Consultation','Dermatology visit',600.00,3),(4,'X-Ray Review','Bone assessment',700.00,4),(5,'Child Checkup','Routine pediatric visit',450.00,5),(6,'Blood Pressure Check','Vitals',200.00,1),(7,'Heart Screening','Advanced screening',1500.00,2),(8,'Allergy Test','Skin allergy test',1200.00,3),(9,'Fracture Consultation','Orthopedic consultation',900.00,4),(10,'Vaccination','Child vaccination',650.00,5);
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `time_off`
--

DROP TABLE IF EXISTS `time_off`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `time_off` (
  `TimeOff_ID` int NOT NULL AUTO_INCREMENT,
  `Start_Datetime` datetime NOT NULL,
  `End_Datetime` datetime NOT NULL,
  `Reason` varchar(45) DEFAULT NULL,
  `Doctors_Doctor_ID` int NOT NULL,
  PRIMARY KEY (`TimeOff_ID`,`Doctors_Doctor_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `time_off`
--

LOCK TABLES `time_off` WRITE;
/*!40000 ALTER TABLE `time_off` DISABLE KEYS */;
INSERT INTO `time_off` VALUES (1,'2026-07-20 09:00:00','2026-07-22 18:00:00','Medical Conference',1),(2,'2026-07-25 09:00:00','2026-07-26 18:00:00','Personal Leave',2),(3,'2026-08-01 09:00:00','2026-08-03 18:00:00','Vacation',3),(4,'2026-08-10 09:00:00','2026-08-11 18:00:00','Medical Leave',4),(5,'2026-08-15 09:00:00','2026-08-17 18:00:00','Training',5),(6,'2026-07-20 00:00:00','2026-07-21 00:00:00','sick leave',1),(7,'2026-07-21 00:00:00','2026-07-21 00:00:00','',10),(10,'2026-07-18 00:00:00','2026-07-19 00:00:00','',9);
/*!40000 ALTER TABLE `time_off` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_roles`
--

DROP TABLE IF EXISTS `user_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_roles` (
  `User_Role_ID` int NOT NULL AUTO_INCREMENT,
  `User_ID` int NOT NULL,
  `Role_ID` int NOT NULL,
  PRIMARY KEY (`User_Role_ID`),
  UNIQUE KEY `uq_user_role` (`User_ID`,`Role_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=57 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_roles`
--

LOCK TABLES `user_roles` WRITE;
/*!40000 ALTER TABLE `user_roles` DISABLE KEYS */;
INSERT INTO `user_roles` VALUES (2,2,4),(3,3,4),(4,4,4),(5,5,4),(6,6,4),(7,7,4),(8,8,4),(9,9,4),(10,10,4),(11,11,4),(23,13,2),(24,14,2),(25,15,2),(26,16,2),(27,17,2),(28,18,2),(29,19,2),(30,20,2),(31,21,2),(32,22,2),(33,23,4),(44,24,4),(56,25,4);
/*!40000 ALTER TABLE `user_roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `User_ID` int NOT NULL AUTO_INCREMENT,
  `Email` varchar(100) NOT NULL,
  `Password_Hash` varchar(255) NOT NULL,
  `Patient_ID` int DEFAULT NULL,
  `Doctor_ID` int DEFAULT NULL,
  PRIMARY KEY (`User_ID`),
  UNIQUE KEY `Email` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (2,'aarav@gmail.com','$2b$10$q1nFkz2n/e7Id1DU1hh8teeRQoUXkMpJLBfPoE4GzxDPCvV9z5e/O',1,NULL),(3,'diya@gmail.com','$2b$10$Oeu.U9KBoiS6To/JCVhnCu7e46o.MNQRhw4SPNDmnLP7CMC1ige3i',2,NULL),(4,'rohan@gmail.com','$2b$10$RKuXaSzZTSfRVnk.m84gJuLbSIANHSGkFgL.NA5yzSJlLkZyg6v9S',3,NULL),(5,'meera@gmail.com','$2b$10$ScGSVmlrErDXjGP.RzGDhu4IA/1EYbA4KE1H1BQQm1KeWnPape90O',4,NULL),(6,'nikhil@gmail.com','$2b$10$YonoHeSFHOzJn677vdeW6O7b9acfTy1eXotRbkQvSBRdeXHxUeA6S',5,NULL),(7,'ananya@gmail.com','$2b$10$4VPA2Lj/F5XpedEAndbIou0sT96ReGiLs1Qxlbhh8RnwIqh3ff31i',6,NULL),(8,'varun@gmail.com','$2b$10$MovBWqVw.19OdOhNq/gEC.H6hvAnWUg2JS1dwmhX9oMB5fLZRFNZK',7,NULL),(9,'keerthi@gmail.com','$2b$10$wlTf98OHpYtq2BlgXQdJOuY504oUQ41A5lZBHoiG1LfMB5ebv/wgO',8,NULL),(10,'aditya@gmail.com','$2b$10$gd/lmTxD12Ge8GPGyFRd2OM6/z8TOK924LevIXLs32xsjJ/OMoz5.',9,NULL),(11,'pooja@gmail.com','$2b$10$FYR4dz6DkW/8RFel5C.7V./GxDt7KA8aJ1qHT80xNuMZv4a1U.TG6',10,NULL),(13,'amit.sharma@clinic.com','$2b$10$FUAMo/H1oUWDggeoqBoFIuKwnR76byqwhgOXejY5o1DtulxrBGhpC',NULL,1),(14,'priya.nair@clinic.com','$2b$10$XAtbP2zj6F9h3qNLk5dWCei4ImqSrdH4M8VurtRMmICDfJ9j2Y4oW',NULL,2),(15,'rahul.shetty@clinic.com','$2b$10$ApAqpP2nblMZqtucWiUtIuJcV578AZ88FWgvwUF/EoBK2mLZzuUL6',NULL,3),(16,'sneha.rao@clinic.com','$2b$10$jaVjvXhl.w7g.0gohqUVNuINCm/Sm1wSw2kuAv/asvmyL3jZE9aLC',NULL,4),(17,'kiran.pai@clinic.com','$2b$10$dK54yKCaqk.Np6PBXCiuBOogVG6yNjxdOfxfI20SNPAAgIPM5BCgC',NULL,5),(18,'ramesh.kulkarni@clinic.com','$2b$10$tep23tBfaX2Tr1K97vUiqOcABGvSb2XjKwXCxF9jDPilCAhInxMd.',NULL,6),(19,'anjali.menon@clinic.com','$2b$10$BPNsLkCpq9XmGlsT2GV36uJ5rq4pUh7XQqoI7xCuLWM3.XKNUcwIq',NULL,7),(20,'vivek.bhat@clinic.com','$2b$10$zWAHLdlp20xqRnAXSfN1MebUQoDE/LOpRuXkgTQk3WBhor1KGsGgW',NULL,8),(21,'deepa.shetty@clinic.com','$2b$10$jNslME4NrL5xkAJ14om5Xu0pSS7QM/ZHkQdpS66FGGWGKZpus5yKK',NULL,9),(22,'arjun.naik@clinic.com','$2b$10$bxi3eiT6dkJQbJikfusSP.ie6ABRhkOvwy9WmT2ImcQDPeaGSb.Qi',NULL,10),(23,'neha.patient@example.com','$2b$10$dNIgOVAooRkxOOq8gbYU3uh6LVTH0/XLG2MUycMY11fnqjbW/6MsC',12,NULL),(24,'alice@clinic.com','$2b$10$Ihhyi4CW0ucAQH26t.8SveSm9UxnQTFDCa0F5HPtSA6Z3d8AF/EkG',11,NULL),(25,'mukashafahmed9990@gmail.com','$2b$10$9bInN.gt2TYfJRyYPt6ezeOp/gMw7qAz4bRO9P3BXFSyTBZEfQV2W',13,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

-- Demo staff accounts for local/AWS demonstration
INSERT IGNORE INTO `users` (`Email`, `Password_Hash`) VALUES
  ('receptionist@clinic.com', '$2b$10$T9GUr3TAWQtoaHb0W43CVuv72dUNFKYh23MzAWvakCqTGDPglIr8K'),
  ('admin@clinic.com', '$2b$10$T9GUr3TAWQtoaHb0W43CVuv72dUNFKYh23MzAWvakCqTGDPglIr8K');

INSERT IGNORE INTO `user_roles` (`User_ID`, `Role_ID`)
SELECT u.`User_ID`, r.`Role_ID`
FROM `users` u
JOIN `roles` r ON r.`Role_Name` = CASE
  WHEN u.`Email` = 'receptionist@clinic.com' THEN 'Receptionist'
  WHEN u.`Email` = 'admin@clinic.com' THEN 'Admin'
END
WHERE u.`Email` IN ('receptionist@clinic.com', 'admin@clinic.com');
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-12  1:51:18
