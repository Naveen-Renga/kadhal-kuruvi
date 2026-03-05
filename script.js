// 💘 Category-wise song data
const categoryData = {
  committed: {
    songs: ['committed/committed1.mp3', 'committed/committed2.mp3', 'committed/committed3.mp3'],
    caption: 'உண்மை காதல் என்றென்றும் அழிவதில்லை!',
    tip: 'ஒருவரை நேசிப்பது மட்டும் போதாது, புரிந்துகொள்வதும் முக்கியம்.'
  },
  breakup: {
    songs: ['breakup/breakup1.mp3', 'breakup/breakup2.mp3', 'breakup/breakup3.mp3'],
    caption: 'விரிசல் ஏற்பட்ட காதலும் ஒரு பாடமே!',
    tip: 'இப்போ நம்ம ரதினத்தில இருக்குற real queens-ஐ பாத்துக்கலாம்பா!'
  },
  one_side: {
    songs: ['oneside/oneside1.mp3', 'oneside/oneside2.mp3', 'oneside/oneside3.mp3'],
    caption: 'நம்ம ரதினம் பசங்க எல்லாம் VIP!',
    tip: 'உன்னால் முடியாதது இல்லை; ஒருநாள் உணர்வாங்க.'
  }
};

// 🎵 Play random song for category
function playCategory(category) {
  const data = categoryData[category];
  const audio = document.getElementById('player');

  function playRandomSong() {
    const song = data.songs[Math.floor(Math.random() * data.songs.length)];
    audio.src = `/static/songs/${song}`;
    audio.play();
  }

  playRandomSong();
  audio.hidden = false;
  document.getElementById('caption').textContent = data.caption;
  document.getElementById('tip').textContent = data.tip;
  audio.onended = playRandomSong;
}

// 💘 Love % calculator
async function calculateLove() {
  const { boyName, girlName } = getNames();
  const resultDiv = document.getElementById('result');
  resultDiv.textContent = '';

  if (!boyName || !girlName) {
    alert('Please enter both names!');
    return;
  }

  try {
    const res = await fetch('/love_percentage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boy_name: boyName, girl_name: girlName })
    });

    const data = await res.json();
    resultDiv.textContent = res.ok
      ? `Love Percentage: ${data.percentage}% ❤️`
      : `Error: ${data.error || 'Unknown error'}`;
  } catch (err) {
    resultDiv.textContent = 'Error connecting to server.';
    console.error('Fetch error:', err);
  }
}

// 💌 Love letter generator
async function getLoveLetter() {
  const { girlName } = getNames();

  try {
    const res = await fetch(`/love_letter?name=${encodeURIComponent(girlName || 'Dear')}`);
    if (!res.ok) throw new Error('Network response was not ok');

    const letter = await res.json();
    document.getElementById('letter-title').textContent = letter.title;
    document.getElementById('letter-content').textContent = letter.content;
  } catch (error) {
    console.error('Error fetching love letter:', error);
    document.getElementById('letter-title').textContent = 'Oops!';
    document.getElementById('letter-content').textContent = 'Could not load love letter. Try again later.';
  }
}

// 💔 Love failure songs fetch
async function fetchLoveFailureSongs() {
  try {
    const res = await fetch('/love_failure_songs');
    if (!res.ok) throw new Error('Failed to fetch breakup songs');

    const data = await res.json();
    const songsList = document.getElementById('songs-list');
    songsList.innerHTML = '';

    data.songs.forEach(song => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = song.url;
      a.textContent = song.title;
      a.target = '_blank';
      li.appendChild(a);
      songsList.appendChild(li);
    });
  } catch (err) {
    alert('Could not load breakup songs. Please try again later.');
    console.error(err);
  }
}

// 🎁 Gift Suggestion (Random)
function suggestGift() {
  const gifts = [
    "💐 Fresh Flower Bouquet", "📖 Personalized Love Diary", "🎧 Custom Love Song Playlist",
    "🍫 Box of Chocolates with Notes", "📷 Scrapbook with Memories", "🎁 Handmade Photo Frame",
    "💌 Secret Love Letter with Perfume", "🐻 Cute Teddy Bear with Message",
    "🧁 Cupcakes with Love Tags", "🎮 Couple Matching Keychains"
  ];
  const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
  document.getElementById('tip').textContent = `🎁 Gift Suggestion: ${randomGift}`;
}

// 💞 Future Baby Name Generator
function generateBabyNames() {
  const { boyName, girlName } = getNames();
  const resultDiv = document.getElementById('baby-names');

  if (!boyName || !girlName) {
    resultDiv.textContent = "Please enter both names!";
    return;
  }

  const b = boyName.slice(0, 3).toLowerCase();
  const g = girlName.slice(0, 3).toLowerCase();
  const boyEndings = ['an', 'vith', 'esh', 'nith', 'ar'];
  const girlEndings = ['ya', 'shree', 'ni', 'vika', 'laya'];

  const boyNames = [...boyEndings.map(end => capitalize(b + end)), ...boyEndings.map(end => capitalize(g + end))];
  const girlNames = [...girlEndings.map(end => capitalize(g + end)), ...girlEndings.map(end => capitalize(b + end))];

  resultDiv.innerHTML = `
    <p>👦 Future Boy Names: ${boyNames.slice(0, 4).join(', ')}</p>
    <p>👧 Future Girl Names: ${girlNames.slice(0, 4).join(', ')}</p>
  `;
}

// 🛠️ Utility Functions
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getNames() {
  return {
    boyName: document.getElementById('boy_name').value.trim(),
    girlName: document.getElementById('girl_name').value.trim()
  };
}

// 🎯 Event Bindings
document.getElementById('love-failure-btn')?.addEventListener('click', fetchLoveFailureSongs);
