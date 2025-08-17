import express from 'express';
import connectDB from './database.config.js';
import Notes from './models/notesModels.js';
import notesRoutes from './routes/notes.route.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(express.json());

connectDB();

app.use('/api/notes', notesRoutes)

app.listen(8080, () => {
    console.log('Server is running on port 8080');
  });