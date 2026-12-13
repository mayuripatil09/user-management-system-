\# User Management System



A full-stack User Management System built using Java Spring Boot, MySQL, HTML, CSS, and JavaScript.



\## Features



\- Add new users

\- View all registered users

\- Update existing user details

\- Delete users

\- Form validation

\- Unique email validation

\- Unique phone number validation

\- RESTful API integration

\- MySQL database connectivity

\- Admin dashboard with user statistics



\## Technologies Used



\### Backend

\- Java

\- Spring Boot

\- Spring Data JPA

\- MySQL

\- Maven

\- REST APIs



\### Frontend

\- HTML5

\- CSS3

\- JavaScript

\- Font Awesome



\## Project Structure



```text

user-management-system/

├── backend/

│   ├── src/

│   ├── pom.xml

│   ├── mvnw

│   ├── mvnw.cmd

│   └── .mvn/

├── frontend/

│   ├── index.html

│   ├── style.css

│   └── script.js

├── .gitignore

└── README.md

```



\## Database Configuration



1\. Create a MySQL database named `user\_management\_db`.

2\. Open `backend/src/main/resources/application.properties`.

3\. Configure your MySQL username and password.

4\. Start MySQL Server.



Do not upload your actual database password to GitHub.



\## How to Run the Project



\### 1. Run the Backend



Open a terminal in the backend folder:



```bash

cd backend

mvnw.cmd spring-boot:run

```



The Spring Boot application runs on:



```text

http://localhost:8080

```



\### 2. Run the Frontend



Open the `frontend/index.html` file using VS Code Live Server.



\### 3. REST API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/users` | Add a user |

| GET | `/api/users` | Get all users |

| GET | `/api/users/{id}` | Get user by ID |

| PUT | `/api/users/{id}` | Update user |

| DELETE | `/api/users/{id}` | Delete user |



\## Author



Mayuri Patil



Java Full Stack Developer

