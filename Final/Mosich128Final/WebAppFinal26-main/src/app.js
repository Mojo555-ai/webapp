// app.js runs in the browser.
//
// The browser can't talk to the database directly. Instead, it uses fetch()
// to send a message to one of our Netlify Functions (in netlify/functions/),
// and the function talks to the database.
//
// "async" and "await" are needed whenever we talk to the server.
// "await" just means: wait for the server to answer before moving on.


// READ: get all the items from the server and show them on the page
async function loadItems() {
  const response = await fetch("/api/get-items");
  let items = await response.json();

  const searchInput = document.getElementById("search-input");
  const searchTerm = searchInput.value.toLowerCase();

  const genreFilter = document.getElementById("genre-filter").value.toLowerCase();
  if (genreFilter) {
    items = items.filter(item => item.genre.toLowerCase() === genreFilter);
  }
  const formatFilter = document.getElementById("format-filter").value.toLowerCase();
  if (formatFilter) {
    items = items.filter(item => item.format.toLowerCase() === formatFilter);
  }

  const list = document.getElementById("item-list");
  list.innerHTML = "";

  const artistList = document.getElementById("artist-list");
  artistList.innerHTML = "";

  const albumList = document.getElementById("album-list");
  albumList.innerHTML = "";

  const songList = document.getElementById("song-list");
  songList.innerHTML = "";

  const genreList = document.getElementById("genre-list");
  genreList.innerHTML = "";

  const formatList = document.getElementById("format-list");
  formatList.innerHTML = "";

  for (const item of items) {

    if (!item.artist.toLowerCase().includes(searchTerm) &&
        !item.title.toLowerCase().includes(searchTerm) &&
        !item.song.toLowerCase().includes(searchTerm) &&
        !item.genre.toLowerCase().includes(searchTerm) &&
        !item.format.toLowerCase().includes(searchTerm)) {
      continue; // Skip this item if it doesn't match the search term
    }

    artistList.innerHTML += `
      <li>
        <span>${item.artist}</span>
      </li>
    `;
  
    albumList.innerHTML += `
      <li>
        <span>${item.title}</span>
      </li>
    `;

    songList.innerHTML += `
      <li>
        <span>${item.song}</span>
      </li>
    `;

    genreList.innerHTML += `
      <li>
        <span>${item.genre}</span>
      </li>
    `;
    
    formatList.innerHTML += ` 
      <li>
        <span>${item.format}</span>
      </li>
    `;

    list.innerHTML += `
      <li>
        <span>${item.title}</span>
        <span>${item.artist}</span>
        <span>${item.song}</span>
        <span>${item.genre}</span>
        <span>${item.format}</span>
        <button onclick="editItem(${item.id})">Edit</button>
        <button onclick="deleteItem(${item.id})">Delete</button>
      </li>
    `;
  }
}


// CREATE: add a new item using the text in the input box
async function addItem() {
  // const input = document.getElementById("title-input");
  // const title = input.value;

  const artist = document.getElementById("artist-input").value;
  const title = document.getElementById("title-input").value;
  const song = document.getElementById("song-input").value;
  const genre = document.getElementById("genre-input").value;
  const format = document.getElementById("format-input").value;

  if (title === "" || artist === "" || song === "" || genre === "" || format === "") {
    alert("Please fill in all fields!");
    return;
  }

  await fetch("/api/add-item", {
    method: "POST",
      body: JSON.stringify({ 
      artist: artist,
      title: title,
      song: song,
      genre: genre,
      format: format
    }),
  });

  // input.value = "";

  document.getElementById("music-form").reset(); // Reset the form fields after submission

  loadItems();
}


// UPDATE: ask for a new title, then save it
async function editItem(id) {
  const newArtist = prompt("Enter the new artist:");
  const newTitle = prompt("Enter the new title:");
  const newSong = prompt("Enter the new song:");
  const newGenre = prompt("Enter the new genre:");
  const newFormat = prompt("Enter the new format:");

  if (!newArtist || !newTitle || !newSong || !newGenre || !newFormat) {
    return;
  }

  await fetch("/api/update-item", {
    method: "POST",
    body: JSON.stringify({ 
      id: id, 
      title: newTitle,
      artist: newArtist,
      song: newSong,
      genre: newGenre,
      format: newFormat
    }),
  });

  loadItems();
}


// DELETE: remove an item
async function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this?")) {
    return;
  }

  await fetch("/api/delete-item", {
    method: "POST",
    body: JSON.stringify({ id: id }),
  });

  loadItems();
}

  document.getElementById("music-form").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent the form from submitting normally
    addItem(); // Call the addItem function
  });

  document.getElementById("search-input").addEventListener("input", loadItems);
  document.getElementById("genre-filter").addEventListener("change", loadItems);
  document.getElementById("format-filter").addEventListener("change", loadItems);

// Show the items as soon as the page opens
loadItems();
