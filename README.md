# Criminal Face Detection System 🚔🧠

A web-based intelligent system designed to assist law enforcement agencies by detecting, recognizing, and managing criminal and missing person data using **AI-based face recognition** and **Spring Boot backend services**.

---

## 📖 Project Overview

The **Criminal Face Detection System** leverages artificial intelligence and computer vision to:

- Detect human faces from images and videos  
- Recognize criminals using stored facial data  
- Manage criminal records and missing person information  
- Analyze uploaded media for AI-generated or manipulated content  
- Provide secure role-based access for authorized users  

This project aims to improve investigation efficiency and reduce manual effort in criminal identification.

---

## 🎯 Key Features

- 🔐 User Authentication & Role Management  
- 🧑‍⚖️ Criminal & Missing Person Database  
- 📷 Face Detection & Recognition  
- 🧠 AI-based Face Matching with Confidence Score  
- 📁 Image & Video Upload Handling  
- 🚨 Complaint Management Module  
- 📊 Audit Logging & Activity Tracking  
- 🛡️ Secure REST APIs (Spring Security)  

---

## 🏗️ System Architecture

- **Backend:** Spring Boot (Java)
- **Frontend:** React (Vite) *(planned / integrated separately)*
- **Database:** MySQL
- **AI / Computer Vision:** OpenCV, Face Recognition Models
- **Build Tool:** Maven
- **Version Control:** Git & GitHub

---

## 📂 Project Structure

Criminal-Face-Detection/
│── src/
│ └── main/
│ └── java/
│ └── com.project.criminalfacedetection/
│ ├── config/
│ ├── controller/
│ ├── service/
│ ├── repository/
│ └── model/
│── pom.xml
│── README.md
│── .gitignore


---

## 🔑 Modules Implemented

- Authentication Module  
- Criminal Management Module  
- Missing Person Management Module  
- Face Detection Module  
- File Upload Module  
- Complaint Management Module  
- AI Analysis Module  

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven
- MySQL
- IntelliJ IDEA / VS Code
- Git

---

### Backend Setup

```bash
git clone https://github.com/your-username/Criminal-Face-Detection.git
cd Criminal-Face-Detection
mvn clean install
mvn spring-boot:run

🔐 Security

Role-based access control

Secure REST API endpoints

Password encryption

Audit logging

📌 Future Enhancements

Live camera face detection

Deepfake / AI-generated content detection

Real-time alert system

Dashboard & analytics

Cloud deployment
