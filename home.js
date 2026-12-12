import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  "https://yhiqknfwurzahfkrxbbe.supabase.co",
  "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP"
);

const gamesList = document.querySelector("#my-games");
const gamesStatus = document.querySelector("#games-status");

if (gamesList && gamesStatus) {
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
    } else if (!games || games.length === 0) {
      gamesStatus.textContent = "You haven’t uploaded any games yet.";
    } else {
      gamesStatus.textContent = "";

      for (const game of games) {
        const card = document.createElement("article");
        card.className = "game-card";

        const title = document.createElement("h3");
        title.textContent = game.name;

        const downloadLink = document.createElement("a");
        downloadLink.href = "#";
        downloadLink.textContent = "Download .scrd";

        downloadLink.addEventListener("click", async (event) => {
          event.preventDefault();
          downloadLink.textContent = "Preparing download…";

          const { data, error: linkError } = await supabase.storage
            .from("scrd-games")
            .createSignedUrl(game.storage_path, 60);

          if (linkError) {
            downloadLink.textContent = "Download failed";
            gamesStatus.textContent = linkError.message;
            return;
          }

          window.location.href = data.signedUrl;
          downloadLink.textContent = "Download .scrd";
        });

        card.append(title, downloadLink);
        gamesList.append(card);
      }
    }
  }
}

