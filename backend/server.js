require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log(err));

app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => res.send('API Running!'));

app.listen(process.env.PORT, () => console.log(`Server started on ${process.env.PORT}`));
