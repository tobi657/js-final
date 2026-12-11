// async function getAnime() {
//   const response = await fetch("https://kitsu.io/api/edge/anime");

//   const data = await response.json();

//   return data.data;
// }

// async function displayAnime() {
//   const anime = await getAnime();

//   console.log(anime);

//   animeWrapper.innerHTML = anime.map(anime => `
//     <div class="anime-card">
//     <img src="${anime.attributes.posterImage?.original}" alt="${anime.attributes.canonicalTitle}">
//       <h2>${anime.attributes.canonicalTitle}</h2>
//       <p>${anime.attributes.description}</p>
//     </div>
//   `).join("");
// }

// displayAnime();


const animeWrapper = document.querySelector(".anime-wrapper");
const searchInput = document.querySelector(".input-wrap input");
const searchBtn = document.querySelector(".search-wrapper");

async function getAnime(query = "") {
  const trimmed = query.trim();
  const url = trimmed
    ? `https://kitsu.io/api/edge/anime?filter[text]=${encodeURIComponent(trimmed)}`
    : "https://kitsu.io/api/edge/anime";

  const response = await fetch(url);
  const data = await response.json();
  return data.data;
}

async function displayAnime(query = "") {
  const anime = await getAnime(query);

  animeWrapper.innerHTML = anime
    .map(
      (item) => `
      <div class="anime-card">
        <img src="${item.attributes.posterImage?.original}" alt="${item.attributes.canonicalTitle}">
        <h2>${item.attributes.canonicalTitle}</h2>
        <p>${item.attributes.description}</p>
      </div>
    `
    )
    .join("");
}

function handleSearch() {
  displayAnime(searchInput.value);
}

searchBtn.addEventListener("click", handleSearch);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});

displayAnime();