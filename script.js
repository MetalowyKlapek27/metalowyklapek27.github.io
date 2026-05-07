const config = window.PROFILE_CONFIG || {};

const icons = {
  telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
  discord: "M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  link: "M10.59 13.41a1.996 1.996 0 0 0 2.82 0l3.59-3.59a2 2 0 1 0-2.83-2.83l-.88.88a1 1 0 1 1-1.41-1.41l.88-.88a4 4 0 1 1 5.66 5.66l-3.59 3.59a4 4 0 0 1-5.66 0 1 1 0 1 1 1.42-1.42Zm2.82-2.82a1.996 1.996 0 0 0-2.82 0L7 14.18a2 2 0 1 0 2.83 2.83l.88-.88a1 1 0 0 1 1.41 1.41l-.88.88a4 4 0 1 1-5.66-5.66l3.59-3.59a4 4 0 0 1 5.66 0 1 1 0 1 1-1.42 1.42Z",
  youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z",
  tiktok: "M19.6 6.3a5.7 5.7 0 0 1-3.4-1.1A5.8 5.8 0 0 1 14.1 2h-3.4v13.1a2.9 2.9 0 1 1-2-2.7V8.9a6.3 6.3 0 1 0 5.4 6.2V8.4a9.1 9.1 0 0 0 5.5 1.8V6.3z"
};

const iconImages = {
  stormconfig: "assets/logo-storm.svg"
};

const $ = (selector) => document.querySelector(selector);
const playPath = "M8 5v14l11-7z";
const pausePath = "M6 5h4v14H6zm8 0h4v14h-4z";
const introActiveOnLoad = document.body.classList.contains("intro-active");

function applyTheme() {
  const theme = config.theme || {};
  const root = document.documentElement;
  const values = {
    "--bg": theme.background,
    "--card-bg": theme.cardBackground,
    "--border": theme.border,
    "--text-main": theme.text,
    "--text-dim": theme.mutedText,
    "--spotlight": theme.spotlight,
    "--accent": theme.accent,
    "--font-family": theme.font
  };

  Object.entries(values).forEach(([key, value]) => {
    if (value) root.style.setProperty(key, value);
  });
}

function renderProfile() {
  document.title = config.pageTitle || config.name || "Profile";
  $("#profileName").textContent = config.name || "Profile";
  $("#profileBio").textContent = config.bio || "";

  const profile = config.profile || {};
  const avatar = $("#profileAvatar");
  const sparkles = $("#sparkles");
  document.documentElement.style.setProperty("--profile-glow", profile.glowColor || "#ff4fd8");
  avatar.src = profile.avatarUrl || "";
  avatar.alt = profile.avatarAlt || "Profile avatar";
  avatar.hidden = !profile.avatarUrl;
  sparkles.hidden = profile.sparkles === false;

  const banner = config.banner || {};
  const bannerImage = $("#bannerImage");
  bannerImage.src = banner.image || "";
  bannerImage.alt = banner.alt || "Profile banner";

  const links = $("#profileLinks");
  links.innerHTML = "";
  (config.links || []).forEach((item) => {
    const isCopyLink = Boolean(item.copyText);
    const link = document.createElement(isCopyLink ? "button" : "a");
    link.className = "link";
    if (isCopyLink) {
      link.type = "button";
      link.dataset.copyText = item.copyText;
      link.dataset.label = item.label || "Link";
    } else {
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.innerHTML = `
      ${iconTemplate(item.icon)}
      <span>${escapeHtml(item.label || "Link")}</span>
    `;
    if (isCopyLink) {
      link.addEventListener("click", () => copyProfileValue(link));
    }
    links.appendChild(link);
  });
}

function iconTemplate(iconName) {
  if (iconImages[iconName]) {
    return `<img class="link-icon-img" src="${escapeHtml(iconImages[iconName])}" alt="" aria-hidden="true" />`;
  }

  return `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="${icons[iconName] || icons.link}"></path>
    </svg>
  `;
}

async function copyProfileValue(button) {
  const text = button.dataset.copyText || "";
  const label = button.dataset.label || "Link";
  const labelNode = button.querySelector("span");

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      copyTextFallback(text);
    }

    labelNode.textContent = "Skopiowano";
    window.setTimeout(() => {
      labelNode.textContent = label;
    }, 1200);
  } catch (error) {
    labelNode.textContent = text;
    window.setTimeout(() => {
      labelNode.textContent = label;
    }, 1800);
  }
}

function copyTextFallback(text) {
  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.left = "-9999px";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
}

function renderMusic() {
  const panel = $("#musicPanel");
  const settings = config.music || {};

  if (!settings.enabled) {
    panel.remove();
    return;
  }

  const tracks = settings.tracks || [];
  const firstTrack = tracks[0] || {};
  panel.innerHTML = `
    <div class="music-player" id="musicPlayer">
      <div class="music-cover" id="musicCover">
        ${coverTemplate(firstTrack)}
      </div>
      <div class="music-now">
        <strong id="musicTitle">${escapeHtml(firstTrack.title || "Ladowanie piosenki")}</strong>
        <span id="musicArtist">${escapeHtml(firstTrack.artist || "")}</span>
        <div class="music-timeline">
          <span id="musicCurrent">0:00</span>
          <div class="music-progress" id="musicProgressTrack">
            <span id="musicProgress"></span>
          </div>
          <span id="musicDuration">0:00</span>
        </div>
      </div>
      <div class="music-controls">
        <button class="music-skip" id="musicPrev" type="button" aria-label="Poprzednia piosenka">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h2v12H6zm3 6 9 6V6z"></path></svg>
        </button>
        <button class="music-play" id="musicPlay" type="button" aria-label="Odtworz">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>
        </button>
        <button class="music-skip" id="musicNext" type="button" aria-label="Nastepna piosenka">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l9-6-9-6z"></path></svg>
        </button>
        <label class="music-volume" aria-label="Glosnosc">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12zm-1-8.66v2.06a8 8 0 0 1 0 13.2v2.06a10 10 0 0 0 0-17.32z"></path></svg>
          <input id="musicVolume" type="range" min="0" max="100" value="${Number(config.music?.volume ?? 70)}" />
        </label>
      </div>
    </div>
    <div class="music-list" id="musicList" aria-label="Lista piosenek">
      ${trackListTemplate(tracks)}
    </div>
    <div class="youtube-holder" id="youtubePlayer" aria-hidden="true"></div>
    <audio id="musicAudio" preload="metadata"></audio>
  `;

  setupMusicControls(tracks, settings);
}

async function renderGithub() {
  const panel = $("#githubPanel");
  const settings = config.github || {};

  if (!settings.enabled) {
    panel.remove();
    return;
  }

  const username = settings.username;
  if (!username) {
    panel.innerHTML = '<p class="github-error">Brak nazwy GitHuba w config.js.</p>';
    return;
  }

  try {
    const [userResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${settings.reposLimit || 6}`)
    ]);

    if (!userResponse.ok || !reposResponse.ok) {
      throw new Error("GitHub API error");
    }

    const user = await userResponse.json();
    const repos = await reposResponse.json();

    panel.innerHTML = `
      <div class="stats">
        ${stat(user.public_repos, "Repos")}
        ${stat(user.followers, "Followers")}
        ${stat(user.following, "Following")}
      </div>
      <div class="repos">
        <h2 class="repos-title">Recent Repositories</h2>
        <div class="repo-list">
          ${repos.map(repoTemplate).join("")}
        </div>
      </div>
      ${settings.showContributions ? contributionTemplate(username) : ""}
    `;
  } catch (error) {
    panel.innerHTML = '<p class="github-error">Nie udalo sie pobrac danych z GitHuba.</p>';
  }
}

function stat(value, label) {
  return `
    <div class="stat">
      <span class="stat-number">${Number(value || 0).toLocaleString("en-US")}</span>
      <span class="stat-label">${label}</span>
    </div>
  `;
}

function repoTemplate(repo) {
  return `
    <a class="repo" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
      <span class="repo-name">${escapeHtml(repo.name)}</span>
      <span class="repo-meta">
        <span>${escapeHtml(repo.language || "N/A")}</span>
        <span>* ${repo.stargazers_count || 0}</span>
      </span>
    </a>
  `;
}

function contributionTemplate(username) {
  return `
    <div class="contribution">
      <img src="https://ghchart.rshah.org/${encodeURIComponent(username)}" alt="GitHub contributions" loading="lazy" />
    </div>
  `;
}

function coverTemplate(track) {
  if (track.cover) {
    return `<img src="${escapeHtml(track.cover)}" alt="" loading="lazy" />`;
  }

  const youtubeId = track.youtubeId || extractYouTubeId(track.youtubeUrl || "");
  if (youtubeId) {
    return `<img src="https://i.ytimg.com/vi/${escapeHtml(youtubeId)}/hqdefault.jpg" alt="" loading="lazy" />`;
  }

  return `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3v10.55A4 4 0 1 1 10 10.1V6h10v4h-8V3z"></path>
    </svg>
  `;
}

function trackListTemplate(tracks) {
  return (tracks || [])
    .filter((track) => track.audioUrl || track.youtubeUrl || track.youtubeId)
    .map((track, index) => `
      <button class="music-track" type="button" data-track-index="${index}">
        <strong>${escapeHtml(track.title || "Untitled")}</strong>
        <span>${escapeHtml(track.artist || "")}</span>
      </button>
    `)
    .join("");
}

function setupMusicControls(tracks, settings) {
  const audio = $("#musicAudio");
  const title = $("#musicTitle");
  const artist = $("#musicArtist");
  const cover = $("#musicCover");
  const play = $("#musicPlay");
  const prev = $("#musicPrev");
  const next = $("#musicNext");
  const currentTime = $("#musicCurrent");
  const duration = $("#musicDuration");
  const progress = $("#musicProgress");
  const progressTrack = $("#musicProgressTrack");
  const volumeControl = $("#musicVolume");
  const youtubeHolder = $("#youtubePlayer");
  const trackList = $("#musicList");
  const playableTracks = tracks
    .map((track) => ({ ...track, youtubeId: track.youtubeId || extractYouTubeId(track.youtubeUrl || "") }))
    .filter((track) => track.audioUrl || track.youtubeId);
  let currentIndex = 0;
  let youtubePlayer = null;
  let activeSource = "audio";
  let resumeOnInteraction = false;

  if (!audio || !play || !prev || !next || !title || !cover) return;

  audio.volume = Math.max(0, Math.min(1, Number(settings.volume ?? 70) / 100));

  function selectTrack(index, shouldPlay = false) {
    if (!playableTracks.length) {
      title.textContent = "Dodaj linki YouTube w config.js";
      cover.innerHTML = coverTemplate({});
      play.disabled = true;
      prev.disabled = true;
      next.disabled = true;
      return;
    }

    currentIndex = (index + playableTracks.length) % playableTracks.length;
    const track = playableTracks[currentIndex];
    title.textContent = track.title || "Untitled";
    artist.textContent = track.artist || "";
    cover.innerHTML = coverTemplate(track);
    progress.style.width = "0";
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    updateActiveTrack();

    if (track.audioUrl) {
      activeSource = "audio";
      audio.src = track.audioUrl;
      stopYouTube();
      if (shouldPlay) playAudio(true);
      return;
    }

    activeSource = "youtube";
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    prepareYouTubeFrame(track.youtubeId, shouldPlay);
  }

  function playAudio(resumeIfBlocked = false) {
    audio.play().catch(() => {
      setPlaying(false);
      if (resumeIfBlocked) queueAutoplayResume();
    });
  }

  function toggleAudio() {
    if (!playableTracks.length) return;

    if (activeSource === "audio" && audio.src) {
      if (audio.paused) {
        playAudio();
      } else {
        audio.pause();
      }
      return;
    }

    if (activeSource === "youtube") {
      const iframe = youtubeHolder.querySelector("iframe");
      const isPlaying = play.classList.contains("playing");

      if (isPlaying) {
        stopYouTube();
      } else if (iframe) {
        iframe.src = youtubeEmbedSrc(playableTracks[currentIndex].youtubeId, true);
        setPlaying(true);
      } else {
        prepareYouTubeFrame(playableTracks[currentIndex].youtubeId, true);
      }
      return;
    }

    playAudio();
  }

  function move(step) {
    selectTrack(currentIndex + step, isPlayingNow());
  }

  play.addEventListener("click", toggleAudio);
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  trackList?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-track-index]");
    if (!button) return;

    selectTrack(Number(button.dataset.trackIndex), true);
  });
  document.addEventListener("profile:enter", () => {
    if (settings.autoplay) playSelectedTrack();
  }, { once: true });

  volumeControl.addEventListener("input", () => {
    const value = Math.max(0, Math.min(100, Number(volumeControl.value)));
    audio.volume = value / 100;
  });

  progressTrack.addEventListener("click", (event) => {
    if (activeSource === "youtube") return;

    if (!audio.duration) return;
    const rect = progressTrack.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    audio.currentTime = Math.max(0, Math.min(audio.duration, ratio * audio.duration));
  });

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);
    progress.style.width = `${audio.duration ? (audio.currentTime / audio.duration) * 100 : 0}%`;
  });

  audio.addEventListener("ended", () => {
    if (settings.random) {
      selectTrack(randomTrackIndex(currentIndex, playableTracks.length), true);
    } else {
      move(1);
    }
  });

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));

  const startIndex = settings.random ? randomTrackIndex(-1, playableTracks.length) : 0;
  const startTrack = playableTracks[startIndex];
  selectTrack(startIndex, Boolean(settings.autoplay && startTrack?.audioUrl && !introActiveOnLoad));

  function setPlaying(isPlaying) {
    play.classList.toggle("playing", isPlaying);
    play.querySelector("path").setAttribute("d", isPlaying ? pausePath : playPath);
  }

  function isPlayingNow() {
    if (activeSource === "youtube") {
      return play.classList.contains("playing");
    }

    return !audio.paused;
  }

  function playSelectedTrack() {
    if (!playableTracks.length) return;

    if (activeSource === "audio" && audio.src) {
      playAudio(true);
      return;
    }

    if (activeSource === "youtube") {
      prepareYouTubeFrame(playableTracks[currentIndex].youtubeId, true);
    }
  }

  function updateActiveTrack() {
    if (!trackList) return;

    trackList.querySelectorAll("[data-track-index]").forEach((button, index) => {
      const isActive = index === currentIndex;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  function prepareYouTubeFrame(youtubeId, shouldPlay) {
    if (!youtubeHolder) return;

    youtubePlayer = { youtubeId };
    youtubeHolder.innerHTML = `
      <iframe
        title="YouTube audio"
        src="${youtubeEmbedSrc(youtubeId, shouldPlay)}"
        allow="autoplay; encrypted-media"
        allowfullscreen>
      </iframe>
    `;
    setPlaying(Boolean(shouldPlay));
  }

  function stopYouTube() {
    if (!youtubeHolder) return;
    youtubeHolder.innerHTML = "";
    youtubePlayer = null;
    if (activeSource === "youtube") setPlaying(false);
  }

  function queueAutoplayResume() {
    if (resumeOnInteraction) return;
    resumeOnInteraction = true;

    const resume = () => {
      if (!resumeOnInteraction) return;
      resumeOnInteraction = false;
      document.removeEventListener("click", resume);
      document.removeEventListener("keydown", resume);

      if (activeSource === "audio" && audio.src && audio.paused) {
        playAudio();
      }
    };

    document.addEventListener("click", resume, { once: true });
    document.addEventListener("keydown", resume, { once: true });
  }
}

function setupIntroGate() {
  const gate = $("#introGate");
  if (!gate) return;

  const enter = () => {
    document.body.classList.remove("intro-active");
    document.dispatchEvent(new CustomEvent("profile:enter"));
  };

  gate.addEventListener("click", enter, { once: true });
}

function setupCursor() {
  if (!config.effects?.customCursor || window.matchMedia("(max-width: 540px)").matches) return;

  const dot = $("#cursorDot");
  const outline = $("#cursorOutline");
  let outlineX = 0;
  let outlineY = 0;
  let targetX = 0;
  let targetY = 0;

  document.body.classList.add("cursor-enabled");
  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    dot.style.opacity = "1";
    outline.style.opacity = "1";
    dot.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%, -50%)`;
  }, { passive: true });

  function animate() {
    outlineX += (targetX - outlineX) * 0.18;
    outlineY += (targetY - outlineY) * 0.18;
    outline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }

  animate();
}

function setupCardTilt() {
  if (!config.effects?.tiltCard) return;

  const card = $("#profileCard");
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = -((y / rect.height) - 0.5) * 8;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, { passive: true });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
}

function setupEffects() {
  $("#noiseLayer").style.display = config.effects?.noise === false ? "none" : "block";
  setupBackgroundVideo();
  setupCursor();
  setupCardTilt();
  setupRays();
}

function setupBackgroundVideo() {
  const video = $("#backgroundVideo");
  if (!video) return;

  video.src = config.effects?.backgroundVideo || "tlo/background.mp4";

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener("pointermove", (event) => {
    targetX = ((event.clientX / Math.max(window.innerWidth, 1)) - 0.5) * window.innerWidth * -0.18;
    targetY = ((event.clientY / Math.max(window.innerHeight, 1)) - 0.5) * window.innerHeight * -0.12;
  }, { passive: true });

  function animate() {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    video.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(1.18)`;
    requestAnimationFrame(animate);
  }

  video.play().catch(() => {});
  requestAnimationFrame(animate);
}

async function setupShaderBackground() {
  const canvas = $("#shaderBackground");
  if (!canvas) return;

  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "high-performance"
  });

  if (!gl) {
    canvas.style.background = "radial-gradient(circle at 72% 36%, #262626, #050505 48%, #000 100%)";
    return;
  }

  const shaderIds = ["shader-buffer-a", "shader-buffer-b", "shader-buffer-c", "shader-buffer-d", "shader-image"];
  const sources = shaderIds.map((id) => document.getElementById(id)?.textContent || "");

  if (sources.some((source) => !source.trim())) {
    console.error("Brakuje kodu shadera inline w index.html.");
    canvas.style.background = "radial-gradient(circle at 72% 36%, #262626, #050505 48%, #000 100%)";
    return;
  }

  const vertexSource = `#version 300 es
    in vec2 a_position;
    void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
  `;
  const fragmentSources = {
    a: wrapShadertoySource(sources[0]),
    b: wrapShadertoySource(sources[1]),
    c: wrapShadertoySource(sources[2]),
    d: wrapShadertoySource(sources[3]),
    image: wrapShadertoySource(sources[4])
  };
  const programs = {
    a: createProgram(gl, vertexSource, fragmentSources.a),
    b: createProgram(gl, vertexSource, fragmentSources.b),
    c: createProgram(gl, vertexSource, fragmentSources.c),
    d: createProgram(gl, vertexSource, fragmentSources.d),
    image: createProgram(gl, vertexSource, fragmentSources.image)
  };

  if (Object.values(programs).some((program) => !program)) {
    canvas.style.background = "radial-gradient(circle at 72% 36%, #262626, #050505 48%, #000 100%)";
    return;
  }

  const buffer = gl.createBuffer();
  const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
  const frame = { value: 0 };
  const noiseTexture = createNoiseTexture(gl, 256, 1);
  const dustTexture = createNoiseTexture(gl, 512, 2);
  const scale = 0.42;
  let targets = null;
  let width = 0;
  let height = 0;

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1,
    1, -1,
    -1, 1,
    -1, 1,
    1, -1,
    1, 1
  ]), gl.STATIC_DRAW);

  window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = height - event.clientY;
  }, { passive: true });

  window.addEventListener("resize", resize);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(2, Math.floor(width * dpr * scale));
    canvas.height = Math.max(2, Math.floor(height * dpr * scale));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    targets = createShaderTargets(gl, canvas.width, canvas.height);
  }

  function render(time) {
    if (!targets) return;

    const mouseX = mouse.x * (canvas.width / Math.max(width, 1));
    const mouseY = mouse.y * (canvas.height / Math.max(height, 1));
    renderPass(gl, programs.a, buffer, targets.a.write.framebuffer, canvas.width, canvas.height, time, frame.value, mouseX, mouseY, [
      noiseTexture,
      dustTexture,
      targets.a.read.texture,
      null
    ]);
    renderPass(gl, programs.b, buffer, targets.b.framebuffer, canvas.width, canvas.height, time, frame.value, mouseX, mouseY, [
      targets.a.write.texture,
      null,
      null,
      null
    ]);
    renderPass(gl, programs.c, buffer, targets.c.framebuffer, canvas.width, canvas.height, time, frame.value, mouseX, mouseY, [
      targets.b.texture,
      null,
      null,
      null
    ]);
    renderPass(gl, programs.d, buffer, targets.d.framebuffer, canvas.width, canvas.height, time, frame.value, mouseX, mouseY, [
      targets.c.texture,
      null,
      null,
      null
    ]);
    renderPass(gl, programs.image, buffer, null, canvas.width, canvas.height, time, frame.value, mouseX, mouseY, [
      targets.a.write.texture,
      null,
      null,
      targets.d.texture
    ]);
    [targets.a.read, targets.a.write] = [targets.a.write, targets.a.read];
    frame.value += 1;
    requestAnimationFrame(render);
  }

  resize();
  requestAnimationFrame(render);
}

function wrapShadertoySource(source) {
  return `#version 300 es
precision highp float;
precision highp int;

uniform vec3 iResolution;
uniform float iTime;
uniform float iTimeDelta;
uniform int iFrame;
uniform vec4 iMouse;
uniform sampler2D iChannel0;
uniform sampler2D iChannel1;
uniform sampler2D iChannel2;
uniform sampler2D iChannel3;
out vec4 outColor;

${source}

void main() {
  mainImage(outColor, gl_FragCoord.xy);
}
`;
}

function createShaderTargets(gl, width, height) {
  const ext = gl.getExtension("EXT_color_buffer_float");
  const useFloat = Boolean(ext);
  const textureOptions = useFloat
    ? { internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT }
    : { internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE };

  return {
    a: {
      read: createRenderTarget(gl, width, height, textureOptions),
      write: createRenderTarget(gl, width, height, textureOptions)
    },
    b: createRenderTarget(gl, width, height, textureOptions),
    c: createRenderTarget(gl, width, height, textureOptions),
    d: createRenderTarget(gl, width, height, textureOptions)
  };
}

function createRenderTarget(gl, width, height, options) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, options.internalFormat, width, height, 0, options.format, options.type, null);

  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  return { texture, framebuffer };
}

function renderPass(gl, program, buffer, framebuffer, width, height, time, frame, mouseX, mouseY, textures) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.viewport(0, 0, width, height);
  gl.useProgram(program);

  const positionLocation = gl.getAttribLocation(program, "a_position");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  gl.uniform3f(gl.getUniformLocation(program, "iResolution"), width, height, 1);
  gl.uniform1f(gl.getUniformLocation(program, "iTime"), time * 0.001);
  gl.uniform1f(gl.getUniformLocation(program, "iTimeDelta"), 1 / 60);
  gl.uniform1i(gl.getUniformLocation(program, "iFrame"), frame);
  gl.uniform4f(gl.getUniformLocation(program, "iMouse"), mouseX || width * 0.35, mouseY || height * 0.5, 0, 0);

  for (let index = 0; index < 4; index += 1) {
    gl.activeTexture(gl.TEXTURE0 + index);
    gl.bindTexture(gl.TEXTURE_2D, textures[index] || textures[0]);
    gl.uniform1i(gl.getUniformLocation(program, `iChannel${index}`), index);
  }

  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

function createNoiseTexture(gl, size, seed) {
  const data = new Uint8Array(size * size * 4);
  let state = seed * 747796405 + 2891336453;

  for (let index = 0; index < data.length; index += 4) {
    state = (state ^ (state << 13)) >>> 0;
    state = (state ^ (state >>> 17)) >>> 0;
    state = (state ^ (state << 5)) >>> 0;
    const value = state & 255;
    data[index] = value;
    data[index + 1] = (state >>> 8) & 255;
    data[index + 2] = (state >>> 16) & 255;
    data[index + 3] = 255;
  }

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);

  return texture;
}

function createProgram(gl, vertexSource, fragmentSource) {
  const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);

  if (!vertexShader || !fragmentShader) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    return null;
  }

  return program;
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    return null;
  }

  return shader;
}

function setupRays() {
  const canvas = $("#raysCanvas");
  const settings = typeof config.effects?.rays === "object"
    ? config.effects.rays
    : { enabled: Boolean(config.effects?.rays) };

  if (!settings.enabled) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let mouseX = 1;
  let mouseY = 0.35;
  const rayColor = hexToRgb(settings.color || "#ffffff");
  const speed = Number(settings.speed || 3);
  const spread = Number(settings.lightSpread || 2);
  const rayLength = Number(settings.rayLength || 3);
  const mouseInfluence = Number(settings.mouseInfluence ?? 0.1);
  const noiseAmount = Number(settings.noiseAmount ?? 0.22);
  const distortion = Number(settings.distortion ?? 0.4);
  const fadeDistance = Number(settings.fadeDistance ?? 1.3);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX / Math.max(width, 1);
    mouseY = event.clientY / Math.max(height, 1);
  }, { passive: true });

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    const fromRight = settings.origin !== "left";
    const baseX = fromRight ? width * 1.02 : width * -0.02;
    const baseY = height * 0.18;
    const originX = baseX + (mouseX - 0.5) * width * mouseInfluence;
    const originY = baseY + (mouseY - 0.5) * height * mouseInfluence;
    const rays = 22;

    for (let i = 0; i < rays; i += 1) {
      const progress = i / (rays - 1);
      const baseAngle = fromRight
        ? Math.PI * (0.52 + progress * 0.34 * spread)
        : Math.PI * (-0.02 + progress * 0.34 * spread);
      const wobble = Math.sin(time * 0.00025 * speed + i * 1.73) * 0.08 * distortion;
      const angle = baseAngle + wobble;
      const length = Math.max(width, height) * rayLength * fadeDistance;
      const endX = originX + Math.cos(angle) * length;
      const endY = originY + Math.sin(angle) * length;
      const gradient = ctx.createLinearGradient(originX, originY, endX, endY);
      const flicker = 0.75 + Math.sin(time * 0.001 * speed + i) * noiseAmount * 0.35;
      gradient.addColorStop(0, rgba(rayColor, 0.16 * flicker));
      gradient.addColorStop(0.32, rgba(rayColor, 0.052 * flicker));
      gradient.addColorStop(1, rgba(rayColor, 0));

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 22 + (i % 5) * 11;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }

    const glow = ctx.createRadialGradient(originX, originY, 0, originX, originY, Math.max(width, height) * 0.75);
    glow.addColorStop(0, rgba(rayColor, 0.13));
    glow.addColorStop(0.34, rgba(rayColor, 0.035));
    glow.addColorStop(1, rgba(rayColor, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    requestAnimationFrame(draw);
  }

  resize();
  requestAnimationFrame(draw);
}

function hexToRgb(hex) {
  const normalized = String(hex).replace("#", "").trim();
  const value = normalized.length === 3
    ? normalized.split("").map((char) => char + char).join("")
    : normalized;
  const number = Number.parseInt(value, 16);

  if (Number.isNaN(number)) {
    return { r: 255, g: 255, b: 255 };
  }

  return {
    r: (number >> 16) & 255,
    g: (number >> 8) & 255,
    b: number & 255
  };
}

function rgba(color, alpha) {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function pickRandom(items) {
  if (!items.length) return null;
  return items[Math.floor(Math.random() * items.length)];
}

function randomTrackIndex(currentIndex, length) {
  if (!length) return 0;
  if (length === 1) return 0;

  let nextIndex = Math.floor(Math.random() * length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * length);
  }

  return nextIndex;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

function extractYouTubeId(url) {
  if (!url) return "";

  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1);
    if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");

    const embedMatch = parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/);
    return embedMatch ? embedMatch[1] : "";
  } catch (error) {
    return "";
  }
}

function youtubeEmbedSrc(youtubeId, autoplay = false) {
  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    controls: "0",
    playsinline: "1",
    rel: "0"
  });

  return `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

applyTheme();
renderProfile();
renderMusic();
renderGithub();
setupIntroGate();
setupEffects();
