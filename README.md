# ArogyaLens
Spring Boot + Thymeleaf + MySQL educational healthcare assistance project.

## Features
- Registration and login with Spring Security and BCrypt password hashing
- Separate dashboard, BMI, symptoms, reminders, voice, profile and emergency pages
- Adult BMI calculator with general wellness guidance
- Educational symptom guidance and emergency warnings
- Medicine reminder list stored in browser localStorage
- English, Telugu and Hindi browser speech interface
- Profile notes stored locally
- Responsive glassmorphism / aurora / mesh-inspired design

## Requirements
Java 17+, Maven 3.6+, MySQL 8+, VS Code or IntelliJ.

## Run
1. Extract the ZIP and open the `arogyalens` folder.
2. Create the database in MySQL: `CREATE DATABASE arogyalens;`
3. Edit `src/main/resources/application.properties`; replace `YOUR_MYSQL_PASSWORD`.
4. Run `ArogyaLensApplication.java` or execute `mvn spring-boot:run`.
5. Visit http://localhost:8080/
6. Register an account and log in.

## Notes
User accounts are stored in MySQL. Medicine reminders and profile notes are currently browser-local demo data, not synchronized to MySQL. Browser speech support varies by browser/device/language and may require internet and microphone permission. Before real deployment, add database-backed user-specific reminder/profile storage, robust validation, privacy controls, HTTPS, backups and clinical review.

ArogyaLens is educational software only. It does not diagnose, prescribe or replace professional medical care. Never use it to delay emergency care.
