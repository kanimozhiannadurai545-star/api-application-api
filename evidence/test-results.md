# Task 02 – API Testing Results

## Test Case 1: Create Application
- Input: Valid application details (APP006).
- Expected Result: Application should be created successfully.
- Observed Result: APP006 created successfully.
- Status: PASS
- Evidence: POST API response.

## Test Case 2: List Applications
- Input: GET `/api/applications`
- Expected Result: All application records should be displayed.
- Observed Result: Six application records displayed.
- Status: PASS
- Evidence: Browser API response.

## Test Case 3: Check Application Status
- Input: GET `/api/applications/APP006/status`
- Expected Result: Application ID and status should be displayed.
- Observed Result: APP006 status returned as Applied.
- Status: PASS
- Evidence: Browser API response.

## Test Case 4: CSV Persistence
- Input: Create APP006 and restart the server.
- Expected Result: APP006 should remain in the CSV and API list.
- Observed Result: APP006 remained after restart.
- Status: PASS
- Evidence: CSV file and API response.

## Test Case 5: Missing Field Validation
- Input: POST request without reviewer_role.
- Expected Result: 400 error – All fields are required.
- Observed Result: Correct error returned.
- Status: PASS
- Evidence: PowerShell error response.

## Test Case 6: Invalid Status Validation
- Input: Status = Pending.
- Expected Result: 400 error – Invalid application status.
- Observed Result: Correct error returned.
- Status: PASS
- Evidence: PowerShell error response.

## Test Case 7: Duplicate ID Validation
- Input: Existing application ID APP006.
- Expected Result: 409 error – Application ID already exists.
- Observed Result: Correct error returned.
- Status: PASS
- Evidence: PowerShell error response.

## Overall Result
All seven test cases passed successfully. The API correctly handles valid requests, data persistence, and invalid inputs.