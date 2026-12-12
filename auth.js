import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://yhiqknfwurzahfkrxbbe.supabase.co";
const supabaseKey = "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP";

const supabase = createClient(supabaseUrl, supabaseKey);

const signupForm = document.querySelector("#signup-form");
const loginForm = document.querySelector("#login-form");
const status = document.querySelector("#status");

if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Creating your account…";

    const form = new FormData(signupForm);
    const { data, error } = await supabase.auth.signUp({
      email: form.get("email").trim(),
      password: form.get("password"),
      options: {
        emailRedirectTo: `${window.location.origin}/login.html`,
        data: {
          username: form.get("username").trim(),
          birthday: form.get("birthday")
        }
      }
    });

    if (error) {
      status.textContent = error.message;
    } else if (!data.session) {
      status.textContent = "Check your email for a confirmation link, then log in.";
    } else {
      window.location.href = "home.html";
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Logging in…";

    const form = new FormData(loginForm);
    const { error } = await supabase.auth.signInWithPassword({
      email: form.get("email").trim(),
      password: form.get("password")
    });

    if (error) {
      status.textContent = error.message;
    } else {
      window.location.href = "home.html";
    }
  });
}
