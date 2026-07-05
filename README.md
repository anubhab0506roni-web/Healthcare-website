# 🏥 AI Healthcare Website

An intelligent full-stack healthcare platform that helps patients receive personalized health guidance using AI and seamlessly book appointments with specialized doctors.

The system analyzes a patient's health information and symptoms, recommends the appropriate medical specialist, and allows patients to book appointments with doctors available in the database. Doctors can securely log in to view and manage their patient appointments through a dedicated dashboard.

## ✨ Key Features

### 👤 Patient Module
- Secure patient registration and login
- JWT authentication
- AI-powered health assistant
- Personalized health recommendations
- Specialist doctor recommendation based on symptoms
- Search doctors by specialization
- Book appointments with preferred date and time
- View all booked appointments
- Cancel appointments

### 👨‍⚕️ Doctor Module
- Secure doctor registration and login
- Add specialization, consultation fees, and location
- Doctor dashboard
- View patient appointments
- Access patient details including:
  - Name
  - Contact Number
  - Age
  - Appointment Date
  - Appointment Time

### 🤖 AI Assistant
- Powered by Groq AI API
- Collects patient information such as:
  - Age
  - Weight
  - Blood Sugar
  - Blood Pressure
  - Symptoms
- Provides:
  - Health precautions
  - Diet recommendations
  - Exercise suggestions
  - Sleep recommendations
  - Recommended medical specialist

### 📅 Appointment System
- Book appointments with specialist doctors
- Choose preferred consultation date
- Select available time slots
- Appointment history
- Appointment cancellation

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- EJS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcrypt

### AI Integration
- Groq API (Llama 3)

## 📂 Project Structure

```
Healthcare_website/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── public/
│   ├── css/
│   └── images/
├── routes/
├── services/
├── utils/
├── views/
├── app.js
├── package.json
└── README.md
```

## 🚀 Future Improvements

- Online payment gateway
- Video consultation
- Email/SMS appointment reminders
- Doctor approval/rejection system
- Medical report upload
- Patient medical history
- AI chatbot with conversation history
- Admin dashboard
- Prescription management

## 🎯 Project Highlights

- AI-based healthcare recommendation system
- Smart doctor recommendation
- Secure authentication using JWT
- Responsive user interface
- Full-stack web development
- MongoDB database integration
- RESTful architecture
- Appointment management system

## 📸 Screenshots

_Add screenshots of your application here._

## ⚙️ Installation

```bash
git clone <repository-url>

cd Healthcare_website

npm install

npm start
```

## 👨‍💻 Author

**Anubhab Dutta**

Computer Science Engineering Student

Passionate about Full Stack Web Development, AI, and Building Real-World Applications.

⭐ If you like this project, don't forget to star the repository!