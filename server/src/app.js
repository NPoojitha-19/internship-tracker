import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Application, { STATUSES } from './model.js';

const app = express();
app.use(cors());
app.use(express.json());

const FIELDS = ['company', 'role', 'status', 'deadline', 'notes'];
// Only copy allowed fields, so clients cannot set _id or timestamps.
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter(f => f in body).map(f => [f, body[f]]));
const notFound = res => res.status(404).json({ message: 'Application not found' });

app.param('id', (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(400).json({ message: 'Invalid id' }));

app.get('/api/applications', async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = STATUSES.includes(status) ? { status } : {};
    res.json(await Application.find(filter).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
});
app.post('/api/applications', async (req, res, next) => {
  try { res.status(201).json(await Application.create(pick(req.body))); }
  catch (e) { next(e); }
});
app.put('/api/applications/:id', async (req, res, next) => {
  try {
    const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body),
      { new: true, runValidators: true });
    doc ? res.json(doc) : notFound(res);
  } catch (e) { next(e); }
});
app.delete('/api/applications/:id', async (req, res, next) => {
  try {
    const doc = await Application.findByIdAndDelete(req.params.id);
    doc ? res.status(204).end() : notFound(res);
  } catch (e) { next(e); }
});

app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name) || err.type === 'entity.parse.failed';
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Server error' });
});
export default app;
