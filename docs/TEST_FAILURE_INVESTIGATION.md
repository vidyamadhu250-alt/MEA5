
# Q5: Test Failure Investigation and Resolution

## 1. Objective
Investigate a Playwright test failure, identify its root cause, apply the necessary correction, and verify the successful execution.

## 2. Test Details
Test name: AI-assisted API test - Verify post details

API endpoint:
https://jsonplaceholder.typicode.com/posts/1

Test command:
```cmd
npx playwright test tests/aiAssistedTest.spec.js --project=chromium
```

## 3. Failure Observed

The initial test execution failed.

Failure message:
```text
Error: expect(received).toBe(expected)

Expected: 201
Received: 200
```

The failure occurred at the HTTP status assertion.

## 4. Root Cause Analysis

The test sent a GET request to retrieve an existing post.

The initial assertion incorrectly expected HTTP status code 201 (Created).

The API correctly returned HTTP status code 200 (OK).

Root cause: Incorrect expected status code in the test assertion.

## 5. Fix Applied

Updated the assertion from:

```javascript
expect(response.status()).toBe(201);
```

To:

```javascript
expect(response.status()).toBe(200);
```

No changes were required to the API endpoint or the remaining validation steps.

## 6. Successful Rerun

Executed the test again using:

```cmd
npx playwright test tests/aiAssistedTest.spec.js --project=chromium
```

Final result:

```text
Running 1 test using 1 worker

✓ AI-assisted API test - Verify post details

1 passed (1.5s)
```

## 7. Evidence

- q4-ai-test-failure.png – Screenshot of the initial failure.
- q4-ai-test-success.png – Screenshot of the successful rerun.

These screenshots document the same failure investigation also discussed in the Q4 AI-assisted testing evidence.

## 8. Conclusion

The test failure was caused by an incorrect expected HTTP status code. After analysing the actual API response, the assertion was corrected from 201 to 200. The test was executed again and passed successfully.
