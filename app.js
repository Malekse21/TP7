const express = require('express');
const bodyParser = require('body-parser');
const Livre = require('./models/Livre');
require('./database');

const app = express();
const port = 3000;

app.use(bodyParser.json());

/* ----------------------
   CREATE A BOOK (POST)
---------------------- */
app.post('/livres', async (req, res) => {
  try {
    const livre = new Livre(req.body);
    await livre.save();
    res.status(201).json({ message: "Book added successfully", livre });
  } catch (err) {
    res.status(500).json({ message: "Error adding book", error: err.message });
  }
});

/* ----------------------
   GET ALL BOOKS (GET)
---------------------- */
app.get('/livres', async (req, res) => {
  try {
    const livres = await Livre.find();
    res.status(200).json(livres);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving books", error: err.message });
  }
});

/* ----------------------
   UPDATE A BOOK (PUT)
---------------------- */
app.put('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!livre) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book updated", livre });
  } catch (err) {
    res.status(500).json({ message: "Error updating book", error: err.message });
  }
});

/* ----------------------
   DELETE A BOOK (DELETE)
---------------------- */
app.delete('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);
    if (!livre) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting book", error: err.message });
  }
});

/* ----------------------
   START SERVER
---------------------- */
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
