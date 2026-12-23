const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// allow only our React app. If CLIENT_URL is not set, allow everyone (for local testing)
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB Atlas'))
  .catch((err) => console.error('DB Error:', err.message));

app.get('/', (req, res) => res.send('Sprint 10 API is running'));
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// errors like "file too large" come here, so React gets JSON instead of an HTML page
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT));
