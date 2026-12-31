const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');
test('Express routes render their sample views and unknown route returns 404', async () => {
  const server = app.listen(0, '127.0.0.1');
  try {
    await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
    const base = 'http://127.0.0.1:' + server.address().port;
    for (const route of ['/', '/location', '/location/review/new', '/about', '/users']) {
      const result = await fetch(base + route);
      assert.equal(result.status, 200, route);
      assert.ok((await result.text()).length > 0, route);
    }
    assert.equal((await fetch(base + '/not-a-route')).status, 404);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
