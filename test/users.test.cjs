const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/app.module');

let app, url;
before(async () => {
  app = await NestFactory.create(AppModule, { logger: false });
  await app.listen(0, '127.0.0.1');
  url = (await app.getUrl()) + '/users';
});
after(() => app.close());

async function request(method, path, status, data) {
  const response = await fetch(url + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  assert.equal(response.status, status);
  if (status !== 204) return response.json();
}

const user = { name: 'Sam', email: 'sam@example.com' };

test('create, list, read, replace and delete a user', async () => {
  const created = await request('POST', '', 201, user);
  assert.deepEqual(created, { id: 1, ...user });
  assert.deepEqual(await request('GET', '', 200), [created]);
  assert.deepEqual(await request('GET', '/1', 200), created);
  const updated = { ...user, name: 'Alex' };
  assert.deepEqual(await request('PUT', '/1', 200, updated), { id: 1, ...updated });
  assert.deepEqual(await request('GET', '/1', 200), { id: 1, ...updated });
  await request('DELETE', '/1', 204);
  await request('GET', '/1', 404);
});

test('reject invalid bodies and IDs', async () => {
  await request('POST', '', 400, { ...user, name: ' ' });
  await request('POST', '', 400, { ...user, email: 'invalid' });
  await request('POST', '', 400, { ...user, id: 9 });
  await request('PUT', '/1', 400, { name: 'Sam' });
  await request('GET', '/abc', 400);
});

test('missing users cannot be replaced or deleted', async () => {
  await request('PUT', '/999', 404, user);
  await request('DELETE', '/999', 404);
});
