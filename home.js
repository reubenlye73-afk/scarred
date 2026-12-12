import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  "https://yhiqknfwurzahfkrxbbe.supabase.co",
  "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP"
);

const gamesList = document.querySelector("#my-games");
const gamesStatus = document.querySelector("#games-status");

const { data: { user }, error: authError } = await supabase.auth.getUser();

if (authError || !user) {
  window.location.replace("login.html");
} else {
  const { data: games, error } = await supabase
    .from("games")
    .select("id, name, storage_path, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    gamesStatus.textContent = error.message;
  } else if (!games.length) {
    gamesStatus.textContent = "You haven’t uploaded any games yet.";
  } else {
    for (const game of games) {
      const card = document.createElement("article");
      card.className = "game-card";

      const title = document.createElement("h3");
      title.textContent = game.name;

      const openLink = document.createElement("a");
      openLink.textContent = "Download .scrd";
      openLink.href = "#";

      openLink.addEventListener("click", async (event) => {
        event.preventDefault();
        openLink.textContent = "Preparing download…";

        const { data, error: urlError } = await supabase.storage
          .from("scrd-games")
          .createSignedUrl(game.storage_path, 60);

        if (urlError) {
          openLink.textContent = "Could not open file";
          return;
        }

        window.location.href = data.signedUrl;
        openLink.textContent = "Download .scrd";
      });

      card.append(title, openLink);
      gamesList.append(card);
    }
  }
}
