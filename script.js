
// Music Playlist Manager

let songs = [];
let artists = [];
let genres = [];
let favorites = [];

// Utility: Display output on page
function showOutput(message) {
    document.getElementById("output").textContent = message;
}


// STEP 1: Array Declaration

function declareArrays() {
    songs = ["Blinding Lights", "Shape of You", "Levitating", "Peaches", "Bad Guy"];
    artists = ["The Weeknd", "Ed Sheeran", "Dua Lipa", "Justin Bieber", "Billie Eilish"];
    genres = ["Pop", "R&B", "Dance", "Hip-Hop", "Alternative"];
    favorites = ["Blinding Lights", "Levitating"];

    showOutput("Arrays created!\nSongs: " + songs.join(", "));
}


// STEP 2: Array Access

function displaySelectedSongs() {
    if (songs.length === 0) return showOutput("Please run Step 1 first!");

    let first = songs[0];
    let middle = songs[Math.floor(songs.length / 2)];
    let last = songs[songs.length - 1];

    showOutput(
        "First Song: " + first +
        "\nMiddle Song: " + middle +
        "\nLast Song: " + last
    );
}


// STEP 3: Array Properties

function showMusicStats() {
    if (songs.length === 0) return showOutput("Please run Step 1 first!");

    showOutput(
        "Total Songs: " + songs.length +
        "\nTotal Artists: " + artists.length +
        "\nTotal Genres: " + genres.length +
        "\nFavorite Songs: " + favorites.length
    );
}


// STEP 4: Adding Items

function addSongToEnd() {
    let newSong = "New Song " + (songs.length + 1);
    songs.push(newSong);
    showOutput("Added to end: " + newSong + "\nUpdated Songs: " + songs.join(", "));
}

function addSongToStart() {
    let newSong = "Intro Song " + (songs.length + 1);
    songs.unshift(newSong);
    showOutput("Added to start: " + newSong + "\nUpdated Songs: " + songs.join(", "));
}


// STEP 5: Removing Items

function removeLastSong() {
    if (songs.length === 0) return showOutput("No songs to remove!");

    let removed = songs.pop();
    showOutput("Removed last song: " + removed + "\nUpdated Songs: " + songs.join(", "));
}

function removeFirstSong() {
    if (songs.length === 0) return showOutput("No songs to remove!");

    let removed = songs.shift();
    showOutput("Removed first song: " + removed + "\nUpdated Songs: " + songs.join(", "));
}


// STEP 6: Array Iteration

function displayAllSongsForEach() {
    if (songs.length === 0) return showOutput("Please run Step 1 first!");

    let list = "";
    songs.forEach((song, index) => {
        list += (index + 1) + ". " + song + "\n";
    });

    showOutput(list);
}

function createFormattedSongList() {
    if (songs.length === 0) return showOutput("Please run Step 1 first!");

    let formatted = songs.map((song, index) => {
        return `🎵 Song #${index + 1}: ${song}`;
    });

    showOutput(formatted.join("\n"));
}


// STEP 7: Array Searching

function searchSong() {
    if (songs.length === 0) return showOutput("Please run Step 1 first!");

    let searchTerm = prompt("Enter a song to search:");
    if (!searchTerm) return;

    let index = songs.indexOf(searchTerm);

    if (index === -1) {
        showOutput(`"${searchTerm}" was NOT found.`);
    } else {
        showOutput(`"${searchTerm}" found at position ${index + 1}.`);
    }
}

function checkIfSongExists() {
    if (songs.length === 0) return showOutput("Please run Step 1 first!");

    let searchTerm = prompt("Enter a song to check:");
    if (!searchTerm) return;

    let exists = songs.includes(searchTerm);

    showOutput(
        exists
            ? `"${searchTerm}" exists in the playlist.`
            : `"${searchTerm}" does NOT exist in the playlist.`
    );
}


// STEP 8: Array Destructuring

function destructureSongs() {
    if (songs.length < 3) return showOutput("Need at least 3 songs!");

    let [first, second, third, ...rest] = songs;

    showOutput(
        "First: " + first +
        "\nSecond: " + second +
        "\nThird: " + third +
        "\nRemaining Songs: " + rest.join(", ")
    );
}
