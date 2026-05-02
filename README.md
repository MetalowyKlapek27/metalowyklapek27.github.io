# Strona glowna profilu

Prosta strona profilowa pod GitHub Pages, zrobiona w stylu plikow, ktore byly w folderze: ciemne tlo, szklana karta, banner, linki, statystyki GitHuba i wykres aktywnosci.

## Jak ustawic swoje dane

Wszystko zmieniasz w pliku `config.js`.

Najwazniejsze pola:

- `pageTitle` - tytul karty w przegladarce.
- `name` - glowny nick na stronie.
- `bio` - krotki opis pod nickiem.
- `profile.avatarUrl` - link do profilowego z Discorda.
- `profile.glowColor` - kolor poswiaty i kropek przy nicku.
- `banner.image` - link do obrazka albo GIF-a w banerze.
- `music.enabled` - wlacza panel muzyki.
- `music.provider` - ustaw `custom`, jezeli chcesz wlasny panel jak odtwarzacz.
- `music.spotifyUrl` - link do playlisty, albumu albo utworu Spotify.
- `music.autoplay` - strona sprobuje wlaczyc muzyke po wejsciu.
- `music.random` - losuje piosenke z playlisty.
- `music.tracks` - lista piosenek z informacjami i sciezkami do plikow `.mp3` w folderze `piosenki`.
- `github.username` - twoj login GitHub.
- `github.enabled` - ustaw `false`, jezeli nie chcesz sekcji GitHuba.
- `github.reposLimit` - ile ostatnio aktualizowanych repozytoriow pokazac.
- `links` - lista przyciskow z linkami.
- `theme` - kolory, font i wyglad strony.
- `effects` - wlaczanie/wylaczanie efektow kursora, szumu, promieni i pochylenia karty.

Przyklad linku:

```js
{
  label: "GitHub",
  url: "https://github.com/twoj-login",
  icon: "github"
}
```

Dostepne ikony wbudowane: `telegram`, `discord`, `github`, `link`.

## Profilowe z Discorda

W `config.js` ustaw:

```js
profile: {
  avatarUrl: "LINK_DO_AVATARA_Z_DISCORDA",
  avatarAlt: "Discord avatar",
  glowColor: "#ff4fd8",
  sparkles: true
}
```

Najprosciej zdobyc link tak:

1. Otworz Discorda w przegladarce albo aplikacji.
2. Wejdz w swoj profil.
3. Kliknij prawym na avatar i wybierz `Kopiuj adres obrazu`, jezeli Discord to pokazuje.
4. Wklej link do `profile.avatarUrl`.

Link zwykle wyglada podobnie do:

```txt
https://cdn.discordapp.com/avatars/TWOJE_ID/HASH_AVATARA.png?size=256
```

## Muzyka

Pasek muzyki ustawiasz w `music` w `config.js`.

```js
music: {
  enabled: true,
  provider: "custom",
  spotifyUrl: "https://open.spotify.com/playlist/TWOJA_PLAYLISTA",
  spotifyTheme: "dark",
  autoplay: false,
  random: true,
  volume: 70,
  tracks: [
    {
      title: "Nazwa piosenki",
      artist: "Autor",
      youtubeId: "",
      audioUrl: "",
      cover: "https://link-do-okladki.png"
    }
  ]
}
```

Custom panel odtwarza muzyke z bezposrednich plikow audio w `audioUrl`, np. `.mp3`. Pliki trzymaj w folderze `piosenki`, a w configu wpisuj sciezki wzgledne:

```js
{
  artist: "VKIE",
  title: "NIEMILO",
  youtubeUrl: "https://www.youtube.com/watch?v=ID_FILMU",
  audioUrl: "piosenki/VKIE - NIEMIŁO prod. LEENY (VISUALIZER).mp3"
}
```

`youtubeUrl` jest opcjonalny, ale przydaje sie do miniaturki i informacji. Dzwiek idzie z lokalnego `audioUrl`.

`music.autoplay: true` sprawia, ze strona sprobuje wlaczyc muzyke po wejsciu. Czesc przegladarek blokuje automatyczny dzwiek, wiec wtedy odtwarzanie ruszy po pierwszym kliknieciu albo nacisnieciu klawisza.

## Bannery

Zeby zmienic banner, skopiuj wybrany URL z kolumny `URL do config.js` i wklej go w `config.js` tutaj:

```js
banner: {
  image: "TU_WKLEJ_LINK",
  alt: "Profile banner"
}
```

| Klimat | Podglad | URL do config.js | Zrodlo |
| --- | --- | --- | --- |
| Obecny banner | ![Obecny banner](https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2F6Z284Y3J5ZmpxN2I3N3phZ2Jpc3loMWZnZHV5bWl4NGFiZzMycyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RyrAgBKLtNdGU/giphy.gif) | `https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2F6Z284Y3J5ZmpxN2I3N3phZ2Jpc3loMWZnZHV5bWl4NGFiZzMycyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RyrAgBKLtNdGU/giphy.gif` | Aktualny config |
| Glitch / VHS | ![Glitch VHS](https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTRlZXRsdW41NHp0MTc0M3J3OXNlb3c3dW9iZGwyM3VyNG93cXMyZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fSShqHRbHyRivhH21N/giphy.gif) | `https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTRlZXRsdW41NHp0MTc0M3J3OXNlb3c3dW9iZGwyM3VyNG93cXMyZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fSShqHRbHyRivhH21N/giphy.gif` | [GIPHY](https://giphy.com/gifs/glitch-aesthetic-static-fSShqHRbHyRivhH21N) |
| Dark vaporwave | ![Dark vaporwave](https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGptdmFyMzI5eTN5M2piMHAzNjFkbHZjbXUwMmpibWU2ZGVpdmRhcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/tHjHlQXMktlhwuZJun/giphy.gif) | `https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGptdmFyMzI5eTN5M2piMHAzNjFkbHZjbXUwMmpibWU2ZGVpdmRhcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/tHjHlQXMktlhwuZJun/giphy.gif` | [GIPHY](https://giphy.com/gifs/glitch-aesthetic-vaporwave-tHjHlQXMktlhwuZJun) |
| Techno glitch | ![Techno glitch](https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDJnbXEzd2R1bHRhaHc0bjRpZXdpcXZiZjdsbjV1Zm1pcDd1Mnd1NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o752bOBJWuNGRQAUM/giphy.gif) | `https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDJnbXEzd2R1bHRhaHc0bjRpZXdpcXZiZjdsbjV1Zm1pcDd1Mnd1NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o752bOBJWuNGRQAUM/giphy.gif` | [GIPHY](https://giphy.com/gifs/techno-glitch-aesthetic-nico-roxe-3o752bOBJWuNGRQAUM) |
| Cyber security | ![Cyber security](https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHd6NWphdHF1cjd5aG81NmYyMG9rOXR5NGthOGhtMWY2YTMwOTg0dyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26u4iAWHVEtq3KLao/giphy.gif) | `https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHd6NWphdHF1cjd5aG81NmYyMG9rOXR5NGthOGhtMWY2YTMwOTg0dyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26u4iAWHVEtq3KLao/giphy.gif` | [GIPHY](https://giphy.com/gifs/glitch-aesthetic-encryption-cyber-security-26u4iAWHVEtq3KLao) |

## Tlo shaderowe

Tlo dziala lokalnie przez WebGL canvas `#shaderBackground` w `index.html` i funkcje `setupShaderBackground()` w `script.js`.

Kod shadera jest wklejony bezposrednio do `index.html` jako bloki `script type="x-shader/x-fragment"`, wiec tlo dziala tez po otwarciu `index.html` z dysku bez lokalnego serwera. Folder `tlo` zostaje jako kopia zrodlowa shaderow.

Zwykly link `https://www.shadertoy.com/view/lstSRS` nie zadziala jako obrazek w CSS. Embed Shadertoy moze tez byc blokowany w iframe, dlatego ta wersja ma shader bezposrednio w HTML i dziala na GitHub Pages bez zewnetrznego tla.

## Jak wrzucic na GitHuba

1. Stworz repozytorium o nazwie `twoj-login.github.io`, gdzie `twoj-login` to twoj login GitHub.
2. Wrzuc do niego pliki: `index.html`, `style.css`, `script.js`, `config.js`, `README.md`, `.gitignore` oraz folder `piosenki`.
3. Wejdz w `Settings` -> `Pages`.
4. W `Build and deployment` wybierz branch `main` i folder `/ (root)`.
5. Po chwili strona bedzie pod adresem `https://twoj-login.github.io`.

Mozesz tez uzyc dowolnego repozytorium i GitHub Pages z folderu `/ (root)`; wtedy adres bedzie zwykle `https://twoj-login.github.io/nazwa-repo/`.
