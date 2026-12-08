
# Q4: AI-Assisted Test Generation and Correction

## 1. Objective
Use AI assistance to generate a Playwright API test, identify an issue in the generated code, correct it, and verify the final test execution.

## 2. AI Prompt
"Generate a Playwright API test using JavaScript to send a GET request to https://jsonplaceholder.typicode.com/posts/1. Validate the response status and verify the post ID, title, and body."

## 3. Initial AI-Generated Code
```javascript
const { test, expect } = require('@playwright/test');

test('AI-assisted API test - Verify post details', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(201);

  const post = await response.json();

  expect(post.id).toBe(1);
  expect(post.title).toBeTruthy();
  expect(post.body).toBeTruthy();
});
```

## 4. Issue Identified
The initial code expected HTTP status code 201.

However, the API returned status code 200 because the test performs a GET request to retrieve an existing post.

- Expected status: 201
- Actual status: 200
- Root cause: Incorrect expected HTTP status code.

## 5. Correction Made
Changed the status assertion from:

```javascript
expect(response.status()).toBe(201);
```

To:

```javascript
expect(response.status()).toBe(200);
```

The remaining assertions were retained to validate the post ID, title, and body.

## 6. Final Execution Result
Command:

```cmd
npx playwright test tests/aiAssistedTest.spec.js --project=chromium
```

Result: 1 passed.

## 7. Evidence Screenshots
- q4-ai-test-failure.png – Initial test failure.
- q4-ai-test-success.png – Corrected test execution passed.

## 8. Conclusion
AI assistance helped generate the initial Playwright API test. The incorrect status-code expectation was identified by analysing the actual API response and corrected. The final test executed successfully.
