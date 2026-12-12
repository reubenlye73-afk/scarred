import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  "https://yhiqknfwurzahfkrxbbe.supabase.co",
  "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP"
);

const form = document.querySelector("#create-form");
const status = document.querySelector("#status");
const uploadButton = document.querySelector("#upload-button");
const fileInput = document.querySelector("#game-file");

if (form && status && uploadButton && fileInput) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      window.location.href = "login.html";
      return;
    }

    const formData = new FormData(form);
    const gameName = String(formData.get("gameName") || "").trim();
    const file = fileInput.files?.[0];

    if (!gameName) {
      status.textContent = "Enter a game name.";
      return;
    }

    if (!file || !file.name.toLowerCase().endsWith(".scrd")) {
      status.textContent = "Choose a .scrd file to upload.";
      return;
    }

    const path = `${user.id}/${crypto.randomUUID()}.scrd`;

    uploadButton.disabled = true;
    status.textContent = "Uploading…";

    const { error: uploadError } = await supabase.storage
      .from("scrd-games")
      .upload(path, file, {
        contentType: "application/octet-stream",
        upsert: false
      });

    if (uploadError) {
      uploadButton.disabled = false;
      status.textContent = uploadError.message;
      return;
    }

    const { error: saveError } = await supabase
      .from("games")
      .insert({
        user_id: user.id,
        name: gameName,
        storage_path: path
      });

    uploadButton.disabled = false;

    if (saveError) {
      status.textContent =
        `The file uploaded, but its listing could not be saved: ${saveError.message}`;
      return;
    }

    status.textContent = `"${gameName}" uploaded successfully.`;
    form.reset();
  });
}
