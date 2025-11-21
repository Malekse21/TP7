const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/bibliotheque', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB (Docker)!"))
.catch((err) => console.error("Mongo DB connection error:", err));
