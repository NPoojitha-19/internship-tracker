import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
const { MONGO_URI, PORT = 5000 } = process.env;
try {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
} catch (e) {
  console.error('Could not connect to MongoDB:', e.message);
  process.exit(1);
}
