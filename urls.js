const express = require('express');
const router = express.Router();
const { nanoid } = require('nanoid');
const db = require('../db');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// POST /shorten — create a short URL
router.post('/shorten', (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required.' });
  }

  // Basic URL validation
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Please enter a valid URL (include http:// or https://).' });
  }

  const shortCode = nanoid(6); // e.g. "aB3kR9"

  const query = 'INSERT INTO urls (original, short_code) VALUES (?, ?)';
  db.query(query, [url, shortCode], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error.' });
    }
    res.json({
      shortCode,
      shortUrl: `${BASE_URL}/${shortCode}`,
      original: url
    });
  });
});

// GET /urls — fetch all shortened URLs (for the dashboard)
router.get('/urls', (req, res) => {
  const query = 'SELECT id, original, short_code, clicks, created_at FROM urls ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error.' });
    }
    res.json(results);
  });
});

// DELETE /urls/:id — delete a URL
router.delete('/urls/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM urls WHERE id = ?', [id], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error.' });
    }
    res.json({ message: 'Deleted successfully.' });
  });
});

// GET /:code — redirect to original URL
router.get('/:code', (req, res) => {
  const { code } = req.params;

  db.query('SELECT original FROM urls WHERE short_code = ?', [code], (err, results) => {
    if (err || results.length === 0) {
      return res.status(404).send('Short URL not found.');
    }

    // Increment click count
    db.query('UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?', [code]);

    // Redirect to original URL
    res.redirect(results[0].original);
  });
});

module.exports = router;
