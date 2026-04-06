# Update Admin Credentials

This plan outlines the steps to update the admin login credentials as requested.

## 1. Update Login Credentials in AdminLoginForm
- Modify `src/components/auth/AdminLoginForm.tsx`:
    - Change state variable `email` to `username`.
    - Update the input field label from "Email Address" to "Username".
    - Update the input field type from "email" to "text".
    - Update the placeholder to "amen".
    - Update the `handleSubmit` logic to check for `username === "amen"` and `password === "2020"`.
    - Ensure `sonner` toast messages remain for feedback.

## 2. Verification
- Verify that entering "amen" and "2020" successfully logs the user in.
- Verify that incorrect credentials show an error message.
