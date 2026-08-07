const lockModal = document.getElementById('lockUserModal');
let selectedEmail = null;

document.querySelectorAll('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedEmail = btn.dataset.email;
    lockModal.classList.remove('hidden');
  });
});

document.getElementById('cancelLockBtn').addEventListener('click', () => {
  lockModal.classList.add('hidden');
  selectedEmail = null;
});

document.getElementById('confirmLockBtn').addEventListener('click', () => {
  fetch('/admin/account/lock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: selectedEmail })
  }).then(() => location.reload());
});
