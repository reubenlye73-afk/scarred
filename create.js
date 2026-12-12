import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  "https://yhiqknfwurzahfkrxbbe.supabase.co",
  "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP"
);

const form = document.querySelector("#create-form");
const status = document.querySelector("#status");
const uploadButton = document.querySelector("#upload-button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  status.textContent = "";

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    window.location.href = "login.html";
    return;
  }

  const gameName = new FormData(form).get("gameName").trim();
  const file = document.querySelector("#game-file").files[0];

  if (!file || !file.name.toLowerCase().endsWith(".scrd")) {
    status.textContent = "Choose a .scrd file to upload.";
    return;
  }

  const path = `${user.id}/${crypto.randomUUID()}.scrd`;

  uploadButton.disabled = true;
  status.textContent = "Uploading…";

  const { error } = await supabase.storage
    .from("scrd-games")
    .upload(path, file, {
      contentType: "application/octet-stream",
      upsert: false
    });

  uploadButton.disabled = false;

  if (error) {
    status.textContent = error.message;
    return;
  }

  status.textContent = `"${gameName}" uploaded successfully.`;
  form.reset();
});
