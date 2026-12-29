import { supabase } from './Loginsuperbase.js';

const loader = document.getElementById('loadingScreen');
const loginWrapper = document.getElementById('loginWrapper');
const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const btnText = loginBtn ? loginBtn.querySelector('.btn-text') : null;
const messageEl = document.getElementById('auth-message');

// Optional elements (safe if your current login.html doesn't have them yet)
const tabs = document.querySelectorAll('.tab');
const signupFields = document.querySelectorAll('.signup-only');
let mode = 'login';

function setMessage(text, isSuccess = false) {
  if (!messageEl) return;
  messageEl.textContent = text;
  messageEl.classList.toggle('success', isSuccess);
}

function setLoading(isLoading, label = 'Log In') {
  if (!loginBtn) return;
  loginBtn.disabled = isLoading;
  loginBtn.classList.toggle('is-loading', isLoading);
  if (btnText) btnText.textContent = label;
}

// Reveal card after preloader
setTimeout(() => {
  if (loader) loader.classList.add('is-hidden');
  if (loginWrapper) loginWrapper.classList.add('is-visible');
}, 1400);

// If already signed in, skip straight to overview.html
const {
  data: { session },
} = await supabase.auth.getSession();
if (session) {
  window.location.href = './overview.html';
}

// Optional mode toggle if tabs are present
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    mode = tab.dataset.mode || 'login';
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    signupFields.forEach((el) => el.classList.toggle('hidden', mode !== 'signup'));
    if (btnText) btnText.textContent = mode === 'login' ? 'Log In' : 'Create Account';
    setMessage('');
  });
});

// Handle real Supabase sign-in (and signup if signup fields are added)
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    setMessage('');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const fullNameInput = document.getElementById('full-name');
    const departmentInput = document.getElementById('department');

    setLoading(true, mode === 'signup' ? 'Creating account...' : 'Signing in...');

    try {
      if (mode === 'signup') {
        const fullName = fullNameInput ? fullNameInput.value.trim() : '';
        const department = departmentInput ? departmentInput.value.trim() : '';

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName || 'Department Admin',
              department: department || null,
            },
          },
        });
        if (error) throw error;

        if (data.session) {
          window.location.href = './overview.html';
        } else {
          setMessage('Account created. Switch to Log In.', true);
          setLoading(false, 'Log In');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        window.location.href = './overview.html';
      }
    } catch (err) {
      setMessage(err.message || 'Authentication failed.');
      setLoading(false, mode === 'signup' ? 'Create Account' : 'Log In');
    }
  });
}
