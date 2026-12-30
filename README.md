<p align="center">
  <img src="docs/brand/homo-discens_logo_512.png" alt="The Homo Discens logo: a woodcut letter H from an old book, with a man standing in it and branches of arts and crafts growing from his hands" width="140">
</p>

<h1 align="center">Homo Discens - Human Skill Tree</h1>

<p align="center">
  <b>See everything you know grow out of a human body.</b><br>
  Answer about twenty questions and get your own map on a Renaissance engraving:<br>
  what you know, what has gone rusty and what is within reach.
</p>

<p align="center">
  <a href="https://github.com/CrisLottz/homo-discens/tags"><img alt="Version" src="https://img.shields.io/github/v/tag/CrisLottz/homo-discens?label=version&style=flat-square&color=8C1D33"></a>
  <a href="https://github.com/CrisLottz/homo-discens/actions/workflows/ci.yml"><img alt="Checks" src="https://img.shields.io/github/actions/workflow/status/CrisLottz/homo-discens/ci.yml?branch=main&label=checks&style=flat-square"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/CrisLottz/homo-discens?style=flat-square&color=8C1D33"></a>
  <img alt="Opens in a browser" src="https://img.shields.io/badge/opens%20in-a%20browser-8C1D33?style=flat-square">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-8C1D33?style=flat-square">
  <img alt="Obsidian 1.7.2 or later" src="https://img.shields.io/badge/Obsidian-1.7.2%2B-8C1D33?style=flat-square">
  <a href="https://community.obsidian.md/plugins/human-skill-tree"><img alt="Obsidian community: listed" src="https://img.shields.io/badge/Obsidian%20community-listed-8C1D33?style=flat-square"></a>
</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-2A2E35?style=for-the-badge&logo=javascript&logoColor=ECE7DC">
  <img alt="Canvas" src="https://img.shields.io/badge/Canvas-2A2E35?style=for-the-badge&logo=html5&logoColor=ECE7DC">
  <img alt="SVG" src="https://img.shields.io/badge/SVG-2A2E35?style=for-the-badge&logo=svg&logoColor=ECE7DC">
  <img alt="No dependencies" src="https://img.shields.io/badge/no%20dependencies-2A2E35?style=for-the-badge">
</p>

<p align="center">
  <a href="https://crislottz.github.io/homo-discens/"><b>Open the map</b></a> ·
  <a href="https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens.html"><b>Download it</b></a> ·
  <a href="#use-it">Use it</a> ·
  <a href="#in-obsidian">In Obsidian</a> ·
  <a href="#your-data">Your data</a> ·
  <a href="#take-part">Take part</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <b>English</b> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <a href="https://crislottz.github.io/homo-discens/"><img src="docs/media/demo.webp" alt="Pointing at parts of the engraved body makes their skills grow out of it; then the map shows only what the person knows, and what is within reach"></a>
</p>

<p align="center"><em>The map of Bruno, an invented person.</em></p>

A skill tree like the ones in role-playing games, for real life: 158 skills in 14 parts of the body and 304 connections between them, each with its reason. What nearly everyone does grows next to the body, and the more specialized a skill is, the farther out it sits. Programming grows out of the brain, languages out of the mouth, pottery out of the palm of the hand.

## Use it

- **Online:** open [crislottz.github.io/homo-discens](https://crislottz.github.io/homo-discens/), on a computer or a phone. There is no account and nothing to install. It opens in English or Spanish, whichever your browser asks for, and *Options* changes it.
- **On your own computer:** download [`homo-discens.html`](https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens.html) and open it with your browser. It is one file and works with no internet.
- **In Obsidian:** as a plugin, with your map saved in your vault. [How to install it](#in-obsidian).

Then:

1. **Answer the questions.** The interview asks 19 to 25, chosen by what you already answered, and sometimes guesses a skill. You can also skip it and fill in the map by hand.
2. **Add what is missing** in your own words (“play the ukulele, speak Russian”). It joins the map, which grows when there is no room.
3. **Raise your levels with proof.** Each skill has five tests, things you can show you did, and your level is how many you have passed, in any order. What you learned and dropped can be marked as rusty.
4. **Look around.** Point at a part of the body and its skills grow out of it; point at a skill to see what it connects to and why.
5. **Filter it:** what you know, what is within reach (you don't know it yet, but it connects to two or more things you do), what is still to learn, by level, part of the body or name.
6. **Save it as an image** to share it.

| Old paper | Dark |
|---|---|
| ![Bruno's whole map on old paper](docs/media/map-paper.jpg) | ![The same map in the dark version](docs/media/map-dark.jpg) |

To see a full map without filling in yours, download [`examples/bruno.json`](examples/bruno.json) and open it with *Options → Open data*. That replaces the map on screen, so save yours first with *Save data*.

### In Obsidian

The map also comes as a plugin for [Obsidian](https://obsidian.md). It opens in its own tab, apart from your notes, and your answers are saved in a file of your vault, so they sync and back up with everything else.

![Bruno's map open in a tab of Obsidian, with the skills of one hand growing out of it](docs/media/obsidian.jpg)

1. Open [its page in Obsidian's community directory](https://community.obsidian.md/plugins/human-skill-tree) and press **Add to Obsidian**, or search for *Human Skill Tree*, its name there, in *Settings → Community plugins → Browse*.
2. Install it and enable it.
3. Click the small person in the left bar, or run the command *Open your map*.

- **Your map is `homo-discens.json`,** in the root of the vault. The plugin's settings change its name and folder. To bring the map you made in your browser, use *Save data* there and *Open data* here.
- **It has no access to your notes or the internet.** The page runs isolated and the plugin reads and writes only that file; pictures and files you save go to your downloads. [A check](scripts/check-plugin.mjs) fails the build if the plugin could connect to a server.
- **Obsidian tells you when there is a new version.** To install it by hand, unpack [`homo-discens-obsidian.zip`](https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens-obsidian.zip) into the `.obsidian/plugins/` folder of your vault.
- **For computers only:** it has not been tested on a phone.

### Man or woman

*Options* also changes the figure, and can darken its private parts. The figure changes a little of the map too:

- **Three skills belong to each one:** masculinity, chivalry and being a good father; femininity, sisterhood and being a good mother. The rest are the same for both.
- **Strength and running tests are as hard for both.** Bench press, pull-ups and dips follow the [Strength Level](https://strengthlevel.com/strength-standards) standards, where a woman who presses half her weight is as strong for her sex as a man who presses all of his. The 10 km goes from 60 to 70 minutes, the 16 % between the [average times of men and women](https://marathonhandbook.com/how-long-does-it-take-to-run-10k/).

What you mark on one figure is kept if you switch to the other.

## Your data

What you answer stays in your browser, or in your vault if you use the Obsidian plugin. There is no server, account, analytics or AI, and the page's own security policy makes the browser refuse any connection; [a check](scripts/check-page.mjs) fails the build if that ever changes.

- **Clearing your browser's data erases the map.** *Save data* saves it as a file, and *Open data* brings it back, also on another device.
- The online map, the downloaded one and the one in Obsidian don't share data. Take it from one to another with those two buttons.
- The questions about intimacy come last and can be skipped, and that part stays out of the saved image unless you turn it on.

## Take part

- **A skill is missing, or a test or a connection is wrong?** [Open an issue](https://github.com/CrisLottz/homo-discens/issues), in English or Spanish.
- **Want to change it yourself?** Fork it and send a pull request. It needs Node 20 or later, and there is nothing to install:

```bash
node build.mjs    # dist/homo-discens.html
npm run check     # the catalogue, the interview played by invented people, the built page and the plugin
npm ci --prefix lint && npm run lint    # Obsidian's rules for plugins; only this one downloads packages
```

**To add a skill:**

1. Write one line in `src/skills.js`: its id, how specialized it is (1 to 5) and its icon.
2. Write its name, role, five tests someone can prove they did, and connections in **each** file of `src/lang/`.
3. Put it in one topic of `src/questions.js`.
4. Run `node icons.mjs <icons.json>` (from the npm package `@iconify-json/game-icons`), then `node layout.mjs` to find its place, and `npm run check`, which says what is missing.

**To add a language,** copy `src/lang/en.js` with its new code, translate it, and add its button in `src/index.html`. The check compares it with the English one, key by key.

## How it works

- **The interview** (`src/questions.js`) has 34 topics. Each has a probability of "yes" that moves with your answers through the connections between skills. It asks the topic worth most, guesses a skill when most of its neighbours are known, and stops when the rest is probably a "no". `src/quiz.js` draws it.
- **Your own skills** are matched with the catalogue first (other names, typing mistakes). The rest goes to the closest free place beside its part of the body, guessed from a few key words. English and Spanish names both work, whatever the language of the page.
- **The map** (`src/app.js`) draws branches and connections on a canvas and skills in SVG. `src/filters.js` holds the filters and `src/figures.js` the engravings.
- **The old sheet** (`src/sheet.js`) draws the stains, folds, chart frame, Vitruvian circle and square, wind rose and mirror writing. `tools/paper.py` makes the grain of the paper.
- **The languages** (`src/lang/`) hold every sentence of the page. `src/speak.js` chooses one and writes it into the catalogue.
- **The order** comes from `layout.mjs`: it gives the places next to the body to common skills and the far ones to specialized ones, keeps connected skills together, and leaves room for the names in every language.
- `src/icons.js` and `src/layout.js` are written by the tools, not by hand.
- **A map built in:** a file in `profiles/` gets its own page in `dist/`. Git ignores both folders, so personal maps are never published.
- **The Obsidian plugin** (`obsidian/`) puts the finished page in a sandboxed frame and stands in for the browser's storage, so the page is the same one as the website. `build.mjs` writes it to `dist/obsidian/human-skill-tree/`.

## Credits

- **Male figure:** Andreas Vesalius, *De Humani Corporis Fabrica Epitome*, [Wellcome Collection L0048809](https://commons.wikimedia.org/wiki/File:Vesalius,_%27De_Humani_Corporis_Fabrica_Epitome%27_Wellcome_L0048809.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cut out and recoloured.
- **Female figure:** Gérard de Lairesse for Govert Bidloo, *Ontleding des menschelyken lichaams* (1690), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bidloo_Ontleding_1690_02.jpg), public domain. Cut out and recoloured.
- **Icons:** [game-icons.net](https://game-icons.net), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- **Logo:** made from the male figure and the icons above, with the same licenses.
- **Fonts:** IM Fell English, Alegreya, Alegreya Sans, Cormorant and Meddon, [SIL Open Font License](assets/fonts/OFL.txt).

## More projects

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://github.com/CrisLottz/vaultscapes"><img src="https://raw.githubusercontent.com/CrisLottz/vaultscapes/main/docs/brand/vaultscapes_social_preview.jpg" alt="Vaultscapes"></a><br>
      <a href="https://github.com/CrisLottz/vaultscapes"><b>Vaultscapes</b></a><br>
      Your Obsidian vault as a galaxy, a brain or a synoptic chart.
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/CrisLottz/obsidian-claude-second-brain"><img src="https://raw.githubusercontent.com/CrisLottz/obsidian-claude-second-brain/main/docs/brand/obsidian-claude-second-brain_social_preview.jpg" alt="Obsidian + Claude Second Brain"></a><br>
      <a href="https://github.com/CrisLottz/obsidian-claude-second-brain"><b>Obsidian + Claude Second Brain</b></a><br>
      A ready-made second brain for Obsidian that your AI can read and keep in order.
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/CrisLottz/tiktok-video-skill"><img src="https://raw.githubusercontent.com/CrisLottz/tiktok-video-skill/main/docs/brand/tiktok-video-skill_social_preview.jpg" alt="TikTok Video Skill"></a><br>
      <a href="https://github.com/CrisLottz/tiktok-video-skill"><b>TikTok Video Skill</b></a><br>
      Your AI agent turns an explanation into a narrated vertical video.
    </td>
  </tr>
</table>

## License

The code is [MIT](LICENSE). The engravings, icons and fonts keep the licences listed in [Credits](#credits).
