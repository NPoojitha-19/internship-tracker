import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';
let db;
before(async () => { db = await MongoMemoryServer.create(); await mongoose.connect(db.getUri()); });
after(async () => { await mongoose.disconnect(); await db.stop(); });

test('create, filter, update, delete', async () => {
  const made = await request(app).post('/api/applications').send({ company: 'Acme', role: 'Intern' }).expect(201);
  const url = `/api/applications/${made.body._id}`;
  await request(app).put(url).send({ status: 'Interview' }).expect(200);
  const list = await request(app).get('/api/applications?status=Interview').expect(200);
  assert.equal(list.body.length, 1);
  await request(app).delete(url).expect(204);
  await request(app).delete(url).expect(404);
});
test('rejects bad input', async () => {
  await request(app).post('/api/applications').send({ role: 'Intern' }).expect(400);
  await request(app).put('/api/applications/abc').send({}).expect(400);
});
