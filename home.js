import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  "https://yhiqknfwurzahfkrxbbe.supabase.co",
  "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP"
);

const welcome = document.querySelector("#welcome");
const logoutButton = document.querySelector("#logout");

const { data: { session } } = await supabase.auth.getSession();

if (!session) {
  window.location.replace("login.html");
} else {
  const username = session.user.user_metadata?.username;
  welcome.textContent = username ? `Hi, ${username}` : "Welcome";
}

logoutButton.addEventListener("click", async () => {
  await supabase.auth.signOut();
  window.location.replace("login.html");
});
