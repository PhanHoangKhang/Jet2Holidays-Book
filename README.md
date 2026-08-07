[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/sn4HlWYG)
## Overview

Jet2Holidays Bookstore is an online bookstore designed for customers, especially students and lecturers in universities who want a simple and smooth shopping experience. The platform allows users to easily browse books, search by title or category, view detailed information, add items to a shopping cart, and complete their purchases through a clear and user-friendly interface.
### Demo Website
Link: https://group-project-wps-2025c-jet2holidays.onrender.com

### Demo Presentation
Link: https://www.youtube.com/watch?v=pITxNT2Qqrg

### Tech Stack

- **Frontend:** EJS, HTML, CSS, JavaScript  

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![EJS](https://img.shields.io/badge/EJS-8A2BE2?style=for-the-badge)

- **Backend:** Node.js, Express.js (ESM)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) 

- **Database:** MongoDB

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)  

- **Authentication & Authorization:**  
  - Session-based authentication  
  - Google OAuth (Google Login) 

- **Payment Integration:**  
  - VietQR – QR-based online payment solution  

- **Email Service:**  
  - Nodemailer – sending automated email notifications (e.g., password change confirmation)  

- **File Upload & Media Storage:**  
  - Multer – handling image uploads  
  - Cloudinary – cloud-based image storage and management  

- **Deployment:** Render.com  

### Application Modules

#### Shopping Cart Module
- Allows users to add books to their shopping cart.
- Supports updating item quantities and removing products.
- Displays an order summary before checkout.
- Provides a flexible and convenient shopping experience.

---

#### Review & Rating Module
- Enables users to submit ratings for purchased books.
- Allows customers to write and share reviews.
- Helps other users make informed purchasing decisions.
- Increases trust and user engagement on the platform.

---

#### Discussion Forum Module
- Provides a community space for book-related discussions.
- Allows users to create new discussion topics.
- Supports commenting and interaction between users.
- Encourages engagement and knowledge sharing among customers.

## How to set up the project

### 1. Clone repository:
```bash
git clone https://github.com/PhanHoangKhang/Jet2Holidays-Book.git
```
### 2. Install Dependencies:
```bash
cd Jet2Holidays
npm install
```
### 3. Environment Variables
Create a .env file in the Jet2Holidays directory and add these variables to run the website locally:
```bash
PORT = 

SESSION_SECRET = 

MONGO_URL = 

GOOGLE_CLIENT_ID = 
GOOGLE_CLIENT_SECRET = 
GOOGLE_CALLBACK_URL =

SMTP_HOST =
SMTP_PORT =
SMTP_SECURE =
SMTP_USER =
SMTP_PASS =
SMTP_FROM =

VIETQR_BANK =
VIETQR_ACCOUNT =
VIETQR_NAME =

CLOUDINARY_NAME = 
CLOUDINARY_SECRET_KEY = 
CLOUDINARY_API_KEY =   
```
### 4. Run the project:
```bash
npm run dev
```



