const audioInput = document.getElementById('audioFileInput');
const audioPlayer = document.getElementById('audioPlayer');
const fileNameDisplay = document.getElementById('fileName');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const statusMessage = document.getElementById('statusMessage');
const dropArea = document.getElementById('dropArea');

/* ===============================
   LOAD SAVED DATA
================================ */
window.addEventListener('load', () => {
    const savedSong = localStorage.getItem('lastSongName');
    if (savedSong) {
        fileNameDisplay.textContent = `Last song: ${savedSong}`;
        statusMessage.textContent = 'Saved song loaded from storage';
    }
    checkOfflineStatus();
});

/* ===============================
   FILE SELECTION
================================ */
audioInput.addEventListener('change', () => {
    const file = audioInput.files[0];
    if (file) {
        audioPlayer.src = URL.createObjectURL(file);
        fileNameDisplay.textContent = file.name;
        localStorage.setItem('lastSongName', file.name);
        statusMessage.textContent = 'Song saved successfully';
    }
});

/* ===============================
   PLAY / PAUSE
================================ */
playBtn.addEventListener('click', () => {
    audioPlayer.play();
});

pauseBtn.addEventListener('click', () => {
    audioPlayer.pause();
});

/* ===============================
   DRAG & DROP
================================ */
dropArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropArea.classList.add('dragover');
});

dropArea.addEventListener('dragleave', () => {
    dropArea.classList.remove('dragover');
});

dropArea.addEventListener('drop', (e) => {
    e.preventDefault();
    dropArea.classList.remove('dragover');

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('audio')) {
        audioPlayer.src = URL.createObjectURL(file);
        fileNameDisplay.textContent = file.name;
        localStorage.setItem('lastSongName', file.name);
        statusMessage.textContent = 'Song loaded via drag & drop';
    }
});

/* ===============================
   GEOLOCATION
================================ */
const getLocationBtn = document.getElementById('getLocationBtn');
const locationDisplay = document.getElementById('locationDisplay');

getLocationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = Math.round(position.coords.latitude / 10) * 10;
                const lon = Math.round(position.coords.longitude / 10) * 10;
                locationDisplay.textContent = `Latitude: ${lat}, Longitude: ${lon}`;
            },
            () => {
                locationDisplay.textContent = 'Location access denied.';
            }
        );
    } else {
        locationDisplay.textContent = 'Geolocation not supported.';
    }
});

/* ===============================
   OFFLINE SUPPORT
================================ */
function checkOfflineStatus() {
    if (!navigator.onLine) {
        statusMessage.textContent = 'Application running in offline mode';
        statusMessage.classList.add('offline');
    }
}

window.addEventListener('offline', checkOfflineStatus);
window.addEventListener('online', () => {
    statusMessage.textContent = 'Back online';
    statusMessage.classList.remove('offline');
});




