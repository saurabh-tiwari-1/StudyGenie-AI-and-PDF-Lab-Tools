# Kaushal-Kumbh-Hackathon-Extravagant

This is my and my team first Hackathon.

# ✨ StudyGenie + PDF Lab

**An AI-Powered Learning Assistant & All-in-One PDF Management Platform**

StudyGenie is a web-based educational platform designed to make learning smarter and document management easier. It combines an AI-powered study assistant with a collection of PDF utilities in one convenient workspace.

Students can ask academic questions, select their learning level, and receive explanations tailored to their educational needs. The PDF Lab provides tools for managing, editing, converting, and organizing PDF documents.

---

## 🚀 Project Overview

StudyGenie brings two useful services together:

### 🧞 1. StudyGenie AI

An intelligent learning assistant that helps students understand academic concepts.

**Features:**

- AI-powered question and answer system.
- Class-wise learning levels from Class 6 to Class 12.
- JEE preparation support.
- Level-based explanations and examples.
- Conversation history.
- New chat and clear history options.
- Gemini API integration.

### 📄 2. PDF Lab

A collection of PDF management and document processing tools.

**Available PDF Tools:**

| Tool          | Function                                      |
| ------------- | --------------------------------------------- |
| Merge PDF     | Combine multiple PDF files                    |
| Split PDF     | Extract selected pages                        |
| Compress PDF  | Reduce PDF file size                          |
| PDF to Word   | Convert PDF into editable Word documents      |
| Word to PDF   | Convert Word documents into PDF               |
| Rotate PDF    | Rotate PDF pages                              |
| Watermark PDF | Add text or image watermarks                  |
| Unlock PDF    | Remove password protection with authorization |
| PDF to JPG    | Convert PDF pages into images                 |
| JPG to PDF    | Convert images into PDF                       |
| OCR PDF       | Extract text from scanned documents           |
| Page Numbers  | Add page numbers to PDF documents             |

_PDF tool processing capabilities are being implemented and tested. Individual tools should only be considered operational once their processing and download workflows have been completed._

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js
- REST API

### Artificial Intelligence

- Google Gemini API
- Google Gen AI SDK

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm

### Planned PDF Processing Libraries

- pdf-lib
- pdfjs-dist
- Multer
- Sharp
- Tesseract.js
- Mammoth
- DOCX

---

## 📂 Project Structure

```text
StudyGenie/
│
├── public/
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── server.js
├── test-api.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run StudyGenie locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd StudyGenie
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Get your API key from:

https://aistudio.google.com/api-keys

**Important:** Never upload your `.env` file or expose your API key publicly.

### 5. Start the Application

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:3000/
```

---

## 🎯 Project Objectives

- Make AI-assisted learning accessible to students.
- Provide educational explanations according to learning levels.
- Combine multiple PDF utilities into one platform.
- Reduce the need to switch between different websites.
- Build a practical full-stack web application.
- Explore the integration of AI APIs with web development.

---

## 🔮 Future Enhancements

- Complete PDF processing for all listed tools.
- Improved class-wise AI response generation.
- NEET preparation support.
- Interactive quizzes and practice questions.
- PDF summarization using AI.
- PDF question answering.
- User authentication and secure accounts.
- Responsive mobile-first interface.
- Cloud-based document storage.
- Download and processing history.

---

## 🔐 Security

- API keys are stored in environment variables.
- `.env` is excluded from Git tracking.
- File uploads should be validated before processing.
- Uploaded documents should be handled securely.
- Password-protected PDFs should only be processed with appropriate authorization.

---

## 👨‍💻 Developer

**Created by: Saurabh Tiwari**

B.Tech Computer Science & Engineering Student

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star ⭐ on GitHub.

**StudyGenie + PDF Lab: Learn Smarter. Manage Documents Better.**
