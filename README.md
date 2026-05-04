# Snip — URL Shortener

A full-stack URL shortener built with Node.js, Express, and MySQL. Paste any long URL and get a short shareable link. Tracks click counts for every link.

## Features

- Shorten any URL instantly
- Click tracking — see how many times each link was visited
- Delete links you no longer need
- Clean, responsive frontend
- REST API backend

## Tech Stack

- **Frontend** — HTML, CSS, JavaScript
- **Backend** — Node.js, Express.js
- **Database** — MySQL

## Project Structure

```
url-shortener/
├── public/
│   └── index.html       # Frontend
├── routes/
│   └── urls.js          # API routes
├── db.js                # MySQL connection
├── server.js            # Entry point
├── database.sql         # DB setup script
├── .env                 # Environment variables
└── package.json
```

## How to Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/your-username/url-shortener.git
cd url-shortener
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up the database
Open MySQL Workbench and run the contents of `database.sql`. This creates the database and table.

### 4. Configure environment variables
Edit the `.env` file:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=url_shortener
BASE_URL=http://localhost:3000
```

### 5. Start the server
```bash
npm start
```

Open `http://localhost:3000` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/shorten` | Create a short URL |
| GET | `/urls` | Get all URLs |
| DELETE | `/urls/:id` | Delete a URL |
| GET | `/:code` | Redirect to original URL |

## Example API Usage

**Shorten a URL:**
```bash
POST /shorten
Content-Type: application/json

{ "url": "https://example.com/very/long/link" }
```

**Response:**
```json
{
  "shortCode": "aB3kR9",
  "shortUrl": "http://localhost:3000/aB3kR9",
  "original": "https://example.com/very/long/link"
}
```
