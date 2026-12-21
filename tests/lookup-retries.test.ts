import SendblueAPI from 'sendblue';

const paths = ['/api/check-capabilities', '/api/check-rcs-availability'];
const query = { number: '+14155550100', from_number: '+14155550101' };

function fixture() {
  const fetch = jest.fn<Promise<Response>, Parameters<typeof globalThis.fetch>>();
  const client = new SendblueAPI({
    apiKey: 'test-key',
    apiSecret: 'test-secret',
    baseURL: 'https://example.test',
    fetch,
  });
  return { fetch, client };
}

function failure(status: number, headers = {}) {
  return Response.json({ status: 'ERROR' }, { status, headers: { 'retry-after-ms': '1', ...headers } });
}

describe.each(paths)('GET %s', (path) => {
  test.each([429, 502, 503])('does not retry HTTP %i by default', async (status) => {
    const { fetch, client } = fixture();
    fetch.mockImplementation(async () => failure(status));
    await expect(client.get(path, { query })).rejects.toMatchObject({ status });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  test('does not repeat a failed connection even when the client allows retries', async () => {
    const { fetch, client } = fixture();
    fetch.mockRejectedValue(new TypeError('connection reset'));
    await expect(client.withOptions({ maxRetries: 1 }).get(path, { query })).rejects.toBeInstanceOf(
      SendblueAPI.APIConnectionError,
    );
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  test('applies the same policy to inline queries and absolute URLs', async () => {
    const { fetch, client } = fixture();
    fetch.mockImplementation(async () => failure(502));
    for (const url of [path + '?number=%2B14155550100', 'https://example.test' + path + '/']) {
      await expect(client.get(url)).rejects.toMatchObject({ status: 502 });
    }
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  test('honors an explicit per-request retry', async () => {
    const { fetch, client } = fixture();
    fetch.mockImplementation(async () => failure(502));
    await expect(client.get(path, { query, maxRetries: 1 })).rejects.toMatchObject({ status: 502 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  test('obeys a server refusal even when retries are requested', async () => {
    const { fetch, client } = fixture();
    fetch.mockImplementation(async () => failure(502, { 'x-should-retry': 'false' }));
    await expect(client.get(path, { query, maxRetries: 1 })).rejects.toMatchObject({ status: 502 });
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

test('lookupNumber keeps the existing email input, response and default retries', async () => {
  const { fetch, client } = fixture();
  const number = 'recipient@example.com';
  const answer = { number, service: 'iMessage' };
  fetch
    .mockResolvedValueOnce(failure(502))
    .mockResolvedValueOnce(failure(502))
    .mockResolvedValueOnce(Response.json(answer));
  expect(await client.lookups.lookupNumber({ number })).toEqual(answer);
  expect(fetch).toHaveBeenCalledTimes(3);
});

test.each([
  ['get', '/api/check-capabilities/status'],
  ['get', '/api/check-rcs-availability-other'],
  ['post', '/api/check-capabilities'],
] as const)('%s %s keeps the standard retry policy', async (method, path) => {
  const { fetch, client } = fixture();
  fetch.mockImplementation(async () => failure(503));
  await expect(client[method](path)).rejects.toMatchObject({ status: 503 });
  expect(fetch).toHaveBeenCalledTimes(3);
});
