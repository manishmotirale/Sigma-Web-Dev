console.log("Let's write JavaScript!");

let currentSong = new Audio();
let songs = [];
let currFolder;

// Convert seconds to "mm:ss" format
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

// Fetch songs from the server
async function getSongs(folder) {
    currFolder = folder;
    try {
        const response = await fetch(`/${folder}/`);
        const text = await response.text();
        const div = document.createElement("div");
        div.innerHTML = text;

        const anchors = div.getElementsByTagName("a");
        songs = Array.from(anchors)
            .filter(a => a.href.endsWith(".mp3"))
            .map(a => a.href.split(`/${folder}/`)[1]);

        // Display songs in the playlist
        const songUL = document.querySelector(".songList ul");
        songUL.innerHTML = songs.map(song => `
            <li>
                <img class="invert" width="34" src="img/music.svg" alt="">
                <div class="info">
                    <div>${song.replaceAll("%20", " ")}</div>
                    <div>Harry</div>
                </div>
                <div class="playnow">
                    <span>Play Now</span>
                    <img class="invert" src="img/play.svg" alt="">
                </div>
            </li>
        `).join("");

        // Attach event listeners to each song
        Array.from(songUL.getElementsByTagName("li")).forEach(li => {
            li.addEventListener("click", () => {
                const songName = li.querySelector(".info div").innerText.trim();
                playMusic(songName);
            });
        });

        return songs;
    } catch (error) {
        console.error("Failed to fetch songs:", error);
        return [];
    }
}

// Play or pause a song
function playMusic(track, pause = false) {
    currentSong.src = `/${currFolder}/` + track;
    if (!pause) {
        currentSong.play();
        document.querySelector("#play").src = "img/pause.svg";
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track);
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
}

// Display albums on the page
async function displayAlbums() {
    try {
        const response = await fetch(`/songs/`);
        const text = await response.text();
        const div = document.createElement("div");
        div.innerHTML = text;

        const cardContainer = document.querySelector(".cardContainer");
        const anchors = div.getElementsByTagName("a");

        Array.from(anchors).forEach(async anchor => {
            if (anchor.href.includes("/songs") && !anchor.href.includes(".htaccess")) {
                const folder = anchor.href.split("/").slice(-2)[0];
                const metadata = await fetch(`/songs/${folder}/info.json`).then(res => res.json());

                cardContainer.innerHTML += `
                    <div data-folder="${folder}" class="card">
                        <div class="play">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5" stroke-linejoin="round" />
                            </svg>
                        </div>
                        <img src="/songs/${folder}/cover.jpg" alt="">
                        <h2>${metadata.title}</h2>
                        <p>${metadata.description}</p>
                    </div>
                `;
            }
        });

        // Load playlist when a card is clicked
        Array.from(document.getElementsByClassName("card")).forEach(card => {
            card.addEventListener("click", async () => {
                songs = await getSongs(`songs/${card.dataset.folder}`);
                playMusic(songs[0]);
            });
        });
    } catch (error) {
        console.error("Failed to display albums:", error);
    }
}

// Display songs in the library (left sidebar)
function displayLibrary(songs) {
    const libraryUL = document.querySelector(".library .songList ul");
    libraryUL.innerHTML = songs.map(song => `
        <li>
            <img class="invert" width="34" src="img/music.svg" alt="">
            <div class="info">
                <div>${song.replaceAll("%20", " ")}</div>
                <div>Harry</div>
            </div>
            <div class="playnow">
                <span>Play Now</span>
                <img class="invert" src="img/play.svg" alt="">
            </div>
        </li>
    `).join("");

    // Attach event listeners to each song in the library
    Array.from(libraryUL.getElementsByTagName("li")).forEach(li => {
        li.addEventListener("click", () => {
            const songName = li.querySelector(".info div").innerText.trim();
            playMusic(songName);
        });
    });
}

// Main function to initialize the app
async function main() {
    // Get the list of all the songs
    await getSongs("VDO83/songs/ncs");
    playMusic(songs[0], true);

    // Display all the albums on the page
    await displayAlbums();

    // Display songs in the library (left sidebar)
    displayLibrary(songs);

    // Event listeners for play, next, and previous
    document.querySelector("#play").addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            document.querySelector("#play").src = "img/pause.svg";
        } else {
            currentSong.pause();
            document.querySelector("#play").src = "img/play.svg";
        }
    });

    // Update song time
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML = `
            ${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}
        `;
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    });

    // Seekbar functionality
    document.querySelector(".seekbar").addEventListener("click", e => {
        const percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    });

    // Hamburger menu
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    });

    // Close button
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%";
    });

    // Previous song
    document.querySelector("#previous").addEventListener("click", () => {
        const index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
        if (index - 1 >= 0) playMusic(songs[index - 1]);
    });

    // Next song
    document.querySelector("#next").addEventListener("click", () => {
        const index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
        if (index + 1 < songs.length) playMusic(songs[index + 1]);
    });

    // Volume control
    const volumeInput = document.querySelector(".range input");
    volumeInput.addEventListener("input", e => {
        currentSong.volume = parseFloat(e.target.value) / 100;
        if (currentSong.volume > 0) {
            document.querySelector(".volume img").src = "img/volume.svg";
        }
    });

    // Mute/unmute
    document.querySelector(".volume img").addEventListener("click", e => {
        if (currentSong.volume > 0) {
            currentSong.volume = 0;
            e.target.src = "img/mute.svg";
            volumeInput.value = 0;
        } else {
            currentSong.volume = 0.5; // Default volume
            e.target.src = "img/volume.svg";
            volumeInput.value = 50;
        }
    });
}

// Initialize the app
main();