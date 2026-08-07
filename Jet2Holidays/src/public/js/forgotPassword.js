// Forgot Password Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const emailForm = document.getElementById('emailForm');
    const verificationForm = document.getElementById('verificationForm');
    const newPasswordForm = document.getElementById('newPasswordForm');
    const successMessage = document.getElementById('successMessage');
    const resendCodeLink = document.getElementById('resendCode');

    let userEmail = '';
    let verificationCode = '';

    // Step 1: Email Form Submission
    if (emailForm) {
        emailForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            userEmail = email;

            // Generate a random 6-digit verification code
            verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

            // In a real application, these data will be send to a server
            console.log('Verification code sent to:', email);
            console.log('Verification code:', verificationCode);

            // Simulate sending email
            alert('A verification code has been sent to ' + email + '\n\n(For demo: Your code is ' + verificationCode + ')');

            // Hide email form and show verification form
            emailForm.classList.remove('active');
            verificationForm.classList.add('active');
        });
    }

    // Step 2: Verification Form Submission
    if (verificationForm) {
        verificationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const enteredCode = document.getElementById('verificationCode').value;

            // Verify the code
            if (enteredCode === verificationCode) {
                // Hide verification form and show new password form
                verificationForm.classList.remove('active');
                newPasswordForm.classList.add('active');
            } else {
                alert('Invalid verification code. Please try again.');
                document.getElementById('verificationCode').value = '';
            }
        });
    }

    // Resend Code
    if (resendCodeLink) {
        resendCodeLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Generate new code
            verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
            
            console.log('New verification code:', verificationCode);
            alert('A new verification code has been sent to ' + userEmail + '\n\n(For demo: Your new code is ' + verificationCode + ')');
        });
    }

    // Step 3: New Password Form Submission
    if (newPasswordForm) {
        newPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Validate passwords
            if (newPassword.length < 8) {
                alert('Password must be at least 8 characters long.');
                return;
            }

            if (newPassword !== confirmPassword) {
                alert('Passwords do not match. Please try again.');
                return;
            }

            // In a real application, these data will be send to server
            console.log('Password reset for:', userEmail);
            console.log('New password set');

            // Hide form and show success message
            newPasswordForm.classList.remove('active');
            successMessage.classList.add('active');
        });
    }
});
