// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import KnockMgmt from '@knocklabs/mgmt';

const client = new KnockMgmt({
  serviceToken: 'My Service Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource channels', () => {
  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.channels.retrieve('channel_key');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.channels.update('channel_key', { channel: {} });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: required and optional params', async () => {
    const response = await client.channels.update('channel_key', {
      channel: {
        description: 'Receipts and password resets',
        environment_settings: {
          development: {
            channel_settings: { from_address: 'bar', from_name: 'bar' },
            conditions: {
              all: [
                {
                  operator: 'equal_to',
                  variable: 'recipient.email_opt_in',
                  argument: 'true',
                },
              ],
            },
            is_sandbox: true,
            provider_settings: { foo: 'bar' },
          },
        },
        name: 'Transactional email',
        provider: 'email_sendgrid',
        visible_in: ['workflow', 'broadcast'],
      },
    });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.channels.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.channels.list(
        {
          id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          after: 'after',
          before: 'before',
          include: ['environment_settings'],
          limit: 0,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(KnockMgmt.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.channels.delete('channel_key');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('analytics', async () => {
    const responsePromise = client.channels.analytics('channel_key');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('analytics: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.channels.analytics(
        'channel_key',
        {
          branch: 'feature-branch',
          ending_at: '2019-12-27T18:11:19.117Z',
          environment: 'development',
          starting_at: '2019-12-27T18:11:19.117Z',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(KnockMgmt.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('validate: only required params', async () => {
    const responsePromise = client.channels.validate('channel_key', { channel: {} });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('validate: required and optional params', async () => {
    const response = await client.channels.validate('channel_key', {
      channel: {
        description: 'Receipts and password resets',
        environment_settings: {
          development: {
            channel_settings: { from_address: 'bar', from_name: 'bar' },
            conditions: {
              all: [
                {
                  operator: 'equal_to',
                  variable: 'recipient.email_opt_in',
                  argument: 'true',
                },
              ],
            },
            is_sandbox: true,
            provider_settings: { foo: 'bar' },
          },
        },
        name: 'Transactional email',
        provider: 'email_sendgrid',
        visible_in: ['workflow', 'broadcast'],
      },
    });
  });
});
