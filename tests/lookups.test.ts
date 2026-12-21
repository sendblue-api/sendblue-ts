import SendblueAPI from 'sendblue';

const number = '+14155550100';
const from_number = '+14155550101';
const checked_at = '2026-12-21T03:42:13Z';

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

function error(status: number) {
  return Response.json({ status: 'ERROR' }, { status, headers: { 'retry-after-ms': '1' } });
}

describe('lookups', () => {
  test('combined lookup sends only the recipient by default and preserves a partial result', async () => {
    const { fetch, client } = fixture();
    const answer: SendblueAPI.LookupCheckCapabilitiesResponse = {
      number,
      from_number: null,
      checked_at,
      imessage: false,
      rcs: null,
    };
    fetch.mockResolvedValueOnce(Response.json(answer));
    expect(await client.lookups.checkCapabilities({ number })).toEqual(answer);
    expect(fetch).toHaveBeenCalledWith(
      'https://example.test/api/check-capabilities?number=%2B14155550100',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  test('combined lookup preserves the dedicated line and independent positive answers', async () => {
    const { fetch, client } = fixture();
    const query: SendblueAPI.LookupCheckCapabilitiesParams = { number, from_number };
    const answer = { ...query, checked_at, imessage: true, rcs: true };
    fetch.mockResolvedValueOnce(Response.json(answer));
    expect(await client.lookups.checkCapabilities(query)).toEqual(answer);
    const url = new URL(String(fetch.mock.calls[0]![0]));
    expect(url.pathname).toBe('/api/check-capabilities');
    expect(Object.fromEntries(url.searchParams)).toEqual(query);
  });

  test('RCS lookup requires a sender and preserves a negative answer', async () => {
    const { fetch, client } = fixture();
    const query: SendblueAPI.LookupCheckRcsAvailabilityParams = { number, from_number };
    const answer: SendblueAPI.LookupCheckRcsAvailabilityResponse = { ...query, available: false };
    fetch.mockResolvedValueOnce(Response.json(answer));
    expect(await client.lookups.checkRcsAvailability(query)).toEqual(answer);
    const [input, init] = fetch.mock.calls[0]!;
    const url = new URL(String(input));
    expect(init?.method).toBe('GET');
    expect(url.pathname).toBe('/api/check-rcs-availability');
    expect(Object.fromEntries(url.searchParams)).toEqual(query);
  });

  test.each([429, 502, 503])('propagates HTTP %i without automatic retries', async (status) => {
    const { fetch, client } = fixture();
    fetch.mockImplementation(async () => error(status));
    await expect(client.lookups.checkCapabilities({ number })).rejects.toMatchObject({ status });
    expect(fetch).toHaveBeenCalledTimes(1);
    await expect(client.lookups.checkRcsAvailability({ number, from_number })).rejects.toMatchObject({
      status,
    });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  test('callers can opt in to a retry on a specific request', async () => {
    const { fetch, client } = fixture();
    const answer = { number, from_number, available: true };
    fetch.mockResolvedValueOnce(error(502)).mockResolvedValueOnce(Response.json(answer));
    expect(await client.lookups.checkRcsAvailability({ number, from_number }, { maxRetries: 1 })).toEqual(
      answer,
    );
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  test('lookupNumber keeps the existing route, email input, response and retry policy', async () => {
    const { fetch, client } = fixture();
    const query: SendblueAPI.LookupLookupNumberParams = { number: 'recipient@example.com' };
    const answer: SendblueAPI.LookupLookupNumberResponse = { ...query, service: 'iMessage' };
    fetch.mockResolvedValueOnce(error(502)).mockResolvedValueOnce(Response.json(answer));
    expect(await client.lookups.lookupNumber(query)).toEqual(answer);
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(fetch).toHaveBeenCalledWith(
      'https://example.test/api/evaluate-service?number=recipient%40example.com',
      expect.objectContaining({ method: 'GET' }),
    );
  });
});
