const express = require('express');
const pool = require('./db');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

//delete route
app.delete('/notes/:id', async (req, res) => {
  try{
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM notes WHERE id = $1 RETURNING *', [id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to delete in database.');
  }
});

//put route
app.put('/notes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const result = await pool.query(
      'UPDATE notes SET title = $1, content = $2 WHERE id = $3 RETURNING *', [title, content, id]
    );

    if (result.rows.length > 0) {
      res.json(result.rows[0]);
    } else {
      res.status(404).send('Note not found or not updated.');
    }

  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to update content in database.');
  }
});

//get route
app.get('/notes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM notes');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

//post route
app.post('/notes', async (req, res) => {
  try {
    const { title, content } = req.body;

    const result = await pool.query(
      'INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *', [title, content]
    );

    res.status(210).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database insert failed' });
  }
});

//start server
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000')
});