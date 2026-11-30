
# Book Library Application

A Node.js and Express-based Book Library
Management Application.

## Features

- Add new books
- View all books
- View individual book details
- Update book reading status
- Delete books
- Filter read and unread books
- JSON-based data storage
- Input validation and error handling
- EJS frontend

## Technologies Used

- Node.js
- Express.js
- EJS
- JavaScript
- HTML
- CSS
- JSON

## Project Setup

### 1. Clone the project

git clone YOUR_REPOSITORY_URL

### 2. Navigate to the project

cd book-library

### 3. Install dependencies

npm install

### 4. Start the application

npm run dev

### 5. Open in browser

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/books | Get all books |
| POST | /api/books | Create a book |
| GET | /api/books/:id | Get a book |
| PATCH | /api/books/:id/status | Update status |
| DELETE | /api/books/:id | Delete a book |
| GET | /api/books?status=read | Filter books |

## Data Storage

Book information is stored in:

data/books.json

## Author

Your Name
