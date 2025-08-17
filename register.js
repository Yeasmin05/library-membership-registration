// register.js

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const nameEl = document.querySelector('[name="your_name"]');
  const emailEl = document.querySelector('[name="email"]');
  const memberEl = document.querySelector('[name="member_type"]');
  const instEl = document.querySelector('[name="institution"]');
  const userEl = document.querySelector('[name="username"]');
  const passEl = document.querySelector('[name="password"]');
  const confirmEl = document.querySelector('[name="confirm_password"]');
  const photoEl = document.getElementById('photo');
  const filenameDisplay = document.getElementById('filename');

  form.addEventListener('submit', function (e) {
    let ok = true;
    let firstError = null;

    // clear previous errors
    document.querySelectorAll('.error').forEach(el => el.remove());

    // helpers
const showError = (input, message) => {
  const error = document.createElement('div');
  error.className = 'error';
  error.style.color = 'red';
  error.style.fontSize = '14px';
  error.style.marginTop = '6px';
  error.textContent = message;

  if (input.type === 'file') {
    // file input হলে কাস্টম বক্সের ভেতরে দেখাও
    const box = input.closest('.file-upload-box') || input.parentElement;
    box.appendChild(error);
  } else {
    input.insertAdjacentElement('afterend', error);
  }

  if (!firstError) firstError = input;
};



    // name
    if (!nameEl.value.trim()) {
      ok = false; showError(nameEl, 'Please enter your name.');
    }

    // email
    if (!emailEl.value.trim()) {
      ok = false; showError(emailEl, 'Please enter your email.');
    } else if (!/\S+@\S+\.\S+/.test(emailEl.value)) {
      ok = false; showError(emailEl, 'Please enter a valid email address.');
    }

    // member type
    if (!memberEl.value) {
      ok = false; showError(memberEl, 'Please select a member type.');
    }

    // institution
    if (!instEl.value) {
      ok = false; showError(instEl, 'Please select an institution.');
    }

    // username
    if (!userEl.value.trim()) {
      ok = false; showError(userEl, 'Please enter a username.');
    }

    // password rules
    const pw = passEl.value;
    if (!pw) {
      ok = false; showError(passEl, 'Please enter a password.');
    } else if (pw.length < 6) {
      ok = false; showError(passEl, 'Password must be at least 6 characters long.');
    } else if (!/[A-Z]/.test(pw)) {
      ok = false; showError(passEl, 'Password must contain at least 1 uppercase letter.');
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(pw)) {
      ok = false; showError(passEl, 'Password must contain at least 1 special character.');
    }

    // confirm password
    if (!confirmEl.value) {
      ok = false; showError(confirmEl, 'Please re-type your password.');
    } else if (confirmEl.value !== pw) {
      ok = false; showError(confirmEl, 'Passwords do not match.');
    }

    // photo
// photo
if (photoEl.files.length === 0) {
  ok = false; showError(photoEl, 'Please upload a photo.');
}



    // stop submit & focus first error
    if (!ok) {
      e.preventDefault();
      if (firstError) firstError.focus();
    }
  });

  // filename preview
  photoEl.addEventListener('change', function () {
    if (this.files && this.files.length > 0) {
      filenameDisplay.textContent = this.files[0].name;
    } else {
      filenameDisplay.textContent = 'No file chosen';
    }
  });
});
