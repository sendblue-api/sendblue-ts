// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import SendblueAPI from 'sendblue';

const client = new SendblueAPI({
  apiKey: 'My API Key',
  apiSecret: 'My API Secret',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource lookups', () => {
  // Mock server tests are disabled
  test.skip('checkCapabilities: only required params', async () => {
    const responsePromise = client.lookups.checkCapabilities({ number: '+14155550100' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('checkCapabilities: required and optional params', async () => {
    const response = await client.lookups.checkCapabilities({
      number: '+14155550100',
      from_number: '+14155550101',
    });
  });

  // Mock server tests are disabled
  test.skip('checkRcsAvailability: only required params', async () => {
    const responsePromise = client.lookups.checkRcsAvailability({
      from_number: '+14155550101',
      number: '+14155550100',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('checkRcsAvailability: required and optional params', async () => {
    const response = await client.lookups.checkRcsAvailability({
      from_number: '+14155550101',
      number: '+14155550100',
    });
  });

  // Mock server tests are disabled
  test.skip('lookupNumber: only required params', async () => {
    const responsePromise = client.lookups.lookupNumber({ number: '+19999999999' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('lookupNumber: required and optional params', async () => {
    const response = await client.lookups.lookupNumber({ number: '+19999999999' });
  });
});
