
const { test, expect } = require('@playwright/test');

test('AI-assisted API test - Verify post details', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  // Initial AI-generated expectation
  expect(response.status()).toBe(200);

  const post = await response.json();

  expect(post.id).toBe(1);
  expect(post.title).toBeTruthy();
  expect(post.body).toBeTruthy();
});
