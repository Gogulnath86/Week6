class ApiClient {
  // Overload signatures (no body)
  async sendRequest(url: string): Promise<void>;
  async sendRequest(url: string, body: string, reqstatus: boolean): Promise<void>;

  // Single shared implementation
  async sendRequest(url: string, body?: string, reqstatus?: boolean): Promise<void> {
    if (body !== undefined && reqstatus !== undefined) {
      console.log(`Sending request to ${url} with body: ${body} and status: ${reqstatus}`);
    } else {
      console.log(`Sending request to ${url}`);
    }
  }
}

async function testApiClient(): Promise<void> {
  const client = new ApiClient();
  await client.sendRequest("https://example.com");
  await client.sendRequest("https://example.com", '{"name":"arun"}', true);
}

testApiClient();
