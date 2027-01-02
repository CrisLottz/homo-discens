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
  <a href="#the-thirty-branches">Branches</a> ·
  <a href="#in-obsidian">In Obsidian</a> ·
  <a href="#your-data">Your data</a> ·
  <a href="#take-part">Take part</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <b>English</b> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <a href="https://crislottz.github.io/homo-discens/"><img src="docs/media/demo.webp" alt="Pointing at the mouth of the engraved body makes its skills grow out of it. Then the camera follows the branch of Law from the edge of the sheet to a painted night sky, a feat turns a skill golden with three stars, the engraving of Justice lights up, and the whole plane is seen with its thirty branches"></a>
</p>

<p align="center"><em>The map of Irene, an invented jurist.</em></p>

A skill tree like the ones in role-playing games, for real life: 158 skills in 14 parts of the body and 343 connections between them, each with its reason. On the sheet is what any person on Earth has at hand: saying sorry comes out of the mouth, fixing things out of the palm of the hand, wondering out of the brain. Anyone can begin, and becoming a Master takes years.

Beyond the sheet, thirty branches of knowledge grow from those skills, such as Mathematics from doing sums, and travel from the old paper to a painted sky, where each one ends in an ascension. Nine are written: [Law](#the-thirty-branches), with 104 skills, [Computing](#computing), with 142, [People skills](#people-skills), with 108, [Health](#health), with 144, [the Body](#the-body), with 177, [Languages](#languages), with 195, [Psychology](#psychology), with 190, [Philosophy](#philosophy), with 181, and [Religion](#religion), with 178. Another six have begun, with trades such as welding, animation or 3D modeling.

## Use it

- **Online:** open [crislottz.github.io/homo-discens](https://crislottz.github.io/homo-discens/), on a computer or a phone. There is no account and nothing to install. It opens in English or Spanish, whichever your browser asks for, and *Options* changes it.
- **On your own computer:** download [`homo-discens.html`](https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens.html) and open it with your browser. It is one file and works with no internet.
- **In Obsidian:** as a plugin, with your map saved in your vault. [How to install it](#in-obsidian).

Then:

1. **Answer the questions.** The interview asks 19 to 25, chosen by what you already answered, and sometimes guesses a skill. You can also skip it and fill in the map by hand.
2. **Add what is missing** in your own words ("play the ukulele, speak Frisian"). It joins the map, which grows when there is no room.
3. **Raise your levels with proof.** Each skill has five tests, things you can show you did, and your level is how many you have passed, in any order. What you learned and dropped can be marked as rusty.
4. **Look around.** Point at a part of the body and its skills grow out of it; point at a skill to see what it connects to and why.
5. **Filter it:** what you know, what is within reach (you don't know it yet, but it connects to two or more things you do), what is still to learn, by level, part of the body or name.
6. **Save it as an image** to share it.
7. **Follow a branch.** The signs around the sheet are the branches: click one to travel along it. *Open plane* shows them all at once.

| Old paper | Dark |
|---|---|
| ![Bruno's whole map on old paper](docs/media/map-paper.jpg) | ![The same map in the dark version](docs/media/map-dark.jpg) |

To see a full map without filling in yours, download [`examples/bruno.json`](examples/bruno.json) and open it with *Options → Open data*. That replaces the map on screen, so save yours first with *Save data*.

### How to read the map

- **The part of the body** is the one that puts in the most: what you understand comes out of the brain, what you carry out of the shoulders, what you feed others out of the stomach.
- **Near or far** says how many people do it, not how much it is worth. What nearly everyone has done grows next to the body, and what takes years or a teacher sits farther out.
- **Inside the frame** is what anyone can learn in life, whatever their job or their country: walking, telling a story, keeping accounts, learning another language.
- **Outside the frame** is what belongs to one place, one taste or one trade, in thirty branches: each language, each sport, each science. Point at a sign and the part of the body it comes from lights up, with the whole way to it.

The idea is older than the web. Renaissance scholars called the human being a little world, and the [Zodiac Man](https://en.wikipedia.org/wiki/Zodiac_Man) of their almanacs tied each part of the body to a sign of the sky.

![Teo's map, with the way to Computing lit in red: from the brain, through Digital life, to the sign outside the frame](docs/media/way.jpg)

### The thirty branches

They go from Law, Health or Computing to Dance, Cooking or the Farm. Each one starts at a general skill of the sheet, which comes out of a part of the body, then opens into smaller branches and ends in an engraving of the 15th to 19th century.

![The open plane: the sheet with the body at the centre, thirty branches leaving it, and a blue sky with gold stars, a sun and a moon around them](docs/media/plane.jpg)

**Law is the first one:** 104 skills in 12 smaller branches, from legal theory to the bailiff's work, so whoever works with the law anywhere finds a place in it: codes, precedent, Islamic, Jewish, canon, Hindu and customary law; judges, prosecutors and public defenders, but also paralegals, court reporters, interpreters, notaries and mediators. The 21 still being written show their blank places and their ascension, and six of them already hold a few trades, each with its tests and its two feats. Another 48 skills, such as Guitar or Carpentry, wait on the sheet until the branch they belong to is written.

![The branch of Law with the names of its skills, from the paper on the right to the sky on the left, where Justice shines](docs/media/law.jpg)

**Master.** Passing the five tests makes you an expert. Above that, each skill has two feats. In a branch, roughly one in a hundred people of the trade have them, such as freeing an innocent person who had already been convicted. On the sheet they need no trade, such as crossing a country on foot. One of the two is enough: the skill gets three stars and a golden glow. Only the 48 that wait for their branch have no feats yet.

**It can be done.** Under its feats, each skill names two real people known for something like them: Grandma Gatewood under Walking, Grace Hopper under COBOL, Bass Reeves under Enforcement officer. So does the ascension of each written branch. Every name opens its article on Wikipedia, in your language when there is one.

**The ascension.** The engraving at the end of a branch lights up when all its conditions are met at once, and gives a title that goes on your map. Justice has eight:

| Condition | What it takes |
|---|---|
| The trunk | Law at Expert |
| The reasons | Legal reasoning at Expert and Legal ethics at Advanced |
| A tradition | One legal tradition at Advanced |
| A subject | Master in what a case is about, such as Criminal law or Patents |
| A craft | Master in what you do with it, such as Oral trial, Notary or The bench |
| A second subject | Another at Expert, from a different branch |
| The breadth | Practitioner in four of the seven branches of subjects |
| The voice | Legal writing at Advanced, and Teaching, Writing and Debate at Practitioner |

A great trial lawyer who never taught, or one who only knows criminal law, doesn't reach it. A skill marked as rusty stops counting until it is practised again, so an ascension can also go out.

![Justice lit up: the engraving on a golden glow, and beside it the conditions that were met](docs/media/justice.jpg)

### Computing

142 skills in 14 smaller branches, for whoever works with computers anywhere, with or without a degree:

| | |
|---|---|
| **What everyone stands on** | Foundations · The machine |
| **What the program is about** | Screens · Data · Intelligence · Things · Networks · Calculation · Worlds · The organization |
| **What you do with it** | The workshop · The watch · The wall · People |

A kernel developer finds a place in it, and so do those who repair phones, lay fiber, keep a bank's COBOL alive, label data, moderate a forum, look after a spreadsheet or teach the first program. The trades were checked against the lists of several countries, such as [ESCO](https://esco.ec.europa.eu/) in Europe, [SFIA](https://sfia-online.org/), and Japan's, Germany's and India's.

![The branch of Computing with the names of its skills, from the paper on the right to the sky on the left, where the Book Wheel shines](docs/media/computing.jpg)

Its ascension is the Book Wheel, drawn in 1588 to jump from one book to another without getting up: the hyperlink, four centuries early. It also asks for eight conditions, among them being a Master of one subject and one craft, Expert in programming and debugging, Advanced in something of the machine underneath, and Practitioner in four of the eight branches of subjects.

### People skills

108 skills in 13 smaller branches, for treating people well at home, on the street and at work. Another 12 that anyone has at hand, such as Apologizing or Empathy, are on the sheet and count for it. More than half of them are nobody's trade: a good friend, someone who apologizes or someone who visits prisoners can reach Master too.

| | |
|---|---|
| **How you treat anyone** | Manners · The word |
| **Who is in front of you, or what moment you share** | Your own · The ones next to you · Strangers · When it hurts · Occasions |
| **What you do with it** | Leading a group · Making peace · Service · Care · Understanding people · A cause |

Its map is the chapter on relationships of the [International Classification of Functioning](https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health) of the World Health Organization, from strangers to family, plus the trades that live from people: waiters, tour guides, social workers, event producers, negotiators, sociologists.

<p align="center"><img src="docs/media/people.jpg" width="420" alt="The branch of People skills with the names of its skills, from the paper at the top left to the sky at the bottom right, where Saint Martin shines"></p>

Its ascension is Saint Martin, who cut his cloak in two to share it with a beggar. Among its eight conditions are being an Expert in conversation and empathy, Master with someone and Master of something you do for others, and being Practitioner with four kinds of people or moments: the best host in town doesn't reach it by leaving when it hurts. It also asks for limits, so that whoever cares for others doesn't end up without a cloak.

### Health

144 skills in 16 smaller branches, for whoever looks after people's health in any country, and for whoever only wants to take good care of themselves:

| | |
|---|---|
| **What everyone stands on** | Self-care · The sciences · Judgment |
| **What you treat, or whose age it is** | The organs · The head · The senses · The bones · The defenses · The ages |
| **What you do about it** | The bedside · The emergency · The operating room · Seeing inside · Moving again · The remedies · Everyone's health |

A heart surgeon finds a place in it, and so do those who answer the emergency phone, clean the instruments, make a prosthetic leg, read an X-ray, deliver babies, keep the water of a town clean or cure with Chinese, Ayurvedic or their people's own medicine. What is treated follows the chapters of the [International Classification of Diseases](https://icd.who.int/), and the trades follow the [classification of health workers](https://www.who.int/publications/m/item/classifying-health-workers) of the World Health Organization.

<p align="center"><img src="docs/media/health.jpg" width="560" alt="The branch of Health with the names of its skills, from the paper at the bottom to the sky at the top, where the Thinking Skeleton shines"></p>

Its ascension is the Thinking Skeleton, from the book of 1543 that also gave the map its body. Its eight conditions can be met by a nurse, a dentist or a midwife as well as by a doctor: Expert in vital signs, emergencies, anatomy and clinical reasoning, Master of one part of the body and of one trade, and Practitioner in four of the six branches of what is treated. It also asks for listening and for knowing how to give bad news.

The map says what can be learned, and doesn't replace a doctor. Traditional medicines have their place as trades that millions of people practice and study, and their tests ask to know what has been proven and when to send someone to a hospital.

### The Body

177 skills in 16 smaller branches, for whoever moves, competes, teaches or works in sport, and for whoever only wants to walk every day without pain:

| | |
|---|---|
| **What everyone stands on** | Moving · Training · Nerve |
| **What your body does** | Strength · Athletics · Acrobatics · Combat · The team · Aim · The water · The snow · The heights · The wheels · The wild |
| **What you do for others with it** | The bench · The stadium |

A sprinter finds a place in it, and so do those who play goalball without seeing, wrestle in the style of their people, throw darts on Fridays, light a fire in the rain, design a shoe, look after the grass of a field or give gym class to people of ninety. Its sports come from the [Paralympic Games](https://www.paralympic.org/sports), the [federations the Olympic Committee recognizes](https://www.olympics.com/ioc/recognised-international-federations) and the traditional games of many peoples; its trades, from group 342 of the [International Standard Classification of Occupations](https://ilostat.ilo.org/methods/concepts-and-definitions/classification-occupation/). Dance has a branch of its own.

<p align="center"><img src="docs/media/body.jpg" width="560" alt="The branch of the Body with the names of its skills, from the paper at the top to the sky at the bottom, where the Farnese Hercules shines"></p>

Its ascension is the Farnese Hercules, resting on his club after his labours. Nobody has to be a champion to reach it: a mountain guide, the teacher of a village school or a wheelchair racer can. Among its eight conditions are being an Expert in consistency, planning and grit, Master of one sport and of one trade of sport, and Practitioner in four of the eleven branches of what a body does. It also asks for rest and for fair play: one who wins by cheating doesn't get there.

### Languages

195 skills in 20 smaller branches, for whoever learns, translates, interprets, teaches or saves a language, and for whoever only wants to understand their grandparents:

| | |
|---|---|
| **How a language is learned, works and is written** | Learning · Inside language · Writing |
| **Which language** | Daughters of Latin · The Germanic ones · Slavic and Baltic · Going their own way · From Arabia to the steppe · The subcontinent · East Asia · The ones of the sea · Africa · First of the Americas · Signs · The ancient ones · The new ones |
| **What you do with it for others** | The page · The booth · The classroom · The archive |

A conference interpreter finds a place in it, and so do those who translate the bank's letters for their parents, sign for a concert, subtitle films, read cuneiform, write a dictionary of a language with ten speakers left or invent one of their own. There are around seven thousand languages, so these are only some, chosen so that every continent finds its own; add yours with your own words. [Glottolog](https://glottolog.org/) keeps the whole list. The trades are those of group 2643 of the [International Standard Classification of Occupations](https://ilostat.ilo.org/methods/concepts-and-definitions/classification-occupation/), translators, interpreters and other linguists, plus those who teach. Legal translation is in Law, and software in many languages in Computing.

![The branch of Languages with the names of its skills, from the paper on the left to the sky on the right, where the Tower of Babel shines](docs/media/languages.jpg)

Its ascension is the Tower of Babel, drawn in 1679 for a scholar who wanted to know where every language came from, and its title is Dragoman, the interpreter of the old courts and ports of the East. Collecting languages is not enough: among its eight conditions are being an Expert in two languages of different families, Practitioner in a third, Master of a trade that puts them at the service of others, and looking after your own. Your mother tongue counts as one of the two. No condition asks to hear or to speak aloud, so a deaf teacher can reach it too.

### Psychology

190 skills in 17 smaller branches, for whoever studies the mind, sees patients, does research or looks after a school, and for whoever only wants to understand themselves better:

| | |
|---|---|
| **What it stands on** | Knowing yourself · The foundations |
| **What is studied, and what hurts** | The mind · Brain and body · The ages · Mood and fear · The wounds · Body and mind · Different minds · Other views |
| **What you do with it for others** | The laboratory · The consulting room · Changing by practice · Changing by talking · The school · Work and the market · The law and the street |

A psychoanalyst finds a place in it, and so do those who measure memory in a laboratory, treat panic, guide a school, design a cockpit, accompany witnesses in a trial, sit with a village after an earthquake or heal as their people always have. Depression, autism or hearing voices are skills because there are people who live with them, people who stand by them and people who treat them, and the tests are for all three. Nearly all of the 54 [divisions of the American Psychological Association](https://www.apa.org/about/division) have a place here or next door: sport is in the Body, couples and families in People skills, and psychiatry and sleep in Health.

<p align="center"><img src="docs/media/psychology.jpg" width="760" alt="The branch of Psychology with the names of its skills, from the paper at the bottom left to the sky at the top right, where Melancholy shines"></p>

Its ascension is Melancholy, engraved by Dürer in 1514: a figure with wings and every tool who can't move. Its title is Psychagogue, in Greek the guide of souls. A therapist, a researcher who never had patients, a school psychologist or someone who came back from psychosis and helps others back can reach it. Among its eight conditions are being Master of one field and of one trade, and Practitioner in four of the eight branches of what is studied. Nobody gets there without looking at themselves first, at what they feel and at their own biases, nor on faith alone: it also asks for reading a study with a critical eye.

The map diagnoses nobody and doesn't replace a professional. The tests that treat someone ask for training, and a therapy whose evidence is disputed says so. If you or someone close needs help today, [Find a Helpline](https://findahelpline.com/) lists crisis lines by country.

### Philosophy

181 skills in 17 smaller branches, for whoever reads, writes, teaches or argues philosophy in any tradition, and for whoever never opened a book of it and can't stop asking why:

| | |
|---|---|
| **For everyone** | Thinking well · Living |
| **What is thought about** | Being · Knowing · Logic and language · Ethics · Politics · Art and beauty · Science and mind · From Greece to the Renaissance · Modern schools · Asia · Islam, Africa and the Americas |
| **What you do with it for others** | The study · The classroom · The square · Advice |

A professor of logic finds a place in it, and so do those who keep a table for strangers in a cafe, sit on the ethics committee of a hospital, think with six-year-olds, translate Sanskrit, teach in a prison, practice Stoicism before breakfast or carry the proverbs of their people. Greece and Germany are there, and so are China, India, Japan, Korea, Tibet, Islam, Africa, the Andes and the Mexica. Faith itself has its own branch, [Religion](#religion); here it is an argument, for and against.

<p align="center"><img src="docs/media/philosophy.jpg" width="460" alt="The branch of Philosophy with the names of its skills, from the paper at the bottom to the sky at the top, where Diogenes shines"></p>

Its ascension is Diogenes, who lived in a jar and looked for an honest person with a lamp in broad daylight, in the woodcut Ugo da Carpi made about 1525. Its title is Scholarch, the head of a school in ancient Athens. No condition asks for a degree or a chair. Among its eight are being Master of one question and of one trade, Practitioner in five of the eleven branches of what is thought about, Advanced in looking for the best objection to your own ideas, and one exercise of living that you practice, not just read about.

No test asks what you think, only for your reasons and the best case against them. Two people who disagree about God, the market or free will can reach the same place.

### Religion

178 skills in 18 smaller branches, for whoever prays, doubts, serves or studies in any tradition, for whoever left one, and for whoever never had any:

| | |
|---|---|
| **For everyone** | Believing and doubting · The practice |
| **What is believed, or studied** | Judaism · The Bible · Christianity · Islam · India · Buddhism · East and North Asia · Africa and its diaspora · The Americas and Oceania · Myths · Other ways · Studying religion |
| **What you do for others** | The temple · Standing by · Sacred art · The meeting |

A parish priest finds a place in it, and so do those who memorize the Quran, sit with the dying in a hospital, ring the bells of a village, look after an altar of the orishas, grind maize for the Day of the Dead, paint icons, read the tarot, study why people believe or are atheists. Zeus, Odin and Isis are there too, with those who tell them today.

**No test asks you to believe, nor to stop believing.** A monk, a scholar and an atheist can all reach Master, each by their own road. A tradition closed to outsiders is told through those who keep it, and sometimes the test is to know what isn't yours to tell. What historians or believers dispute says so.

<p align="center"><img src="docs/media/religion.jpg" width="640" alt="The branch of Religion with the names of its skills, from the paper at the top left to the sky at the bottom right, where Saint Michael shines"></p>

Its ascension is Saint Michael, whom Martin Schongauer engraved about 1475 with his foot on the dragon. Its title is Hierophant, who showed the sacred things to those who came to Eleusis. No condition asks for a faith, an office or a degree. Among the eight are being Master of one tradition and of one service, Expert in one practice, Practitioner in five of the twelve branches of what is believed or studied, and Advanced both in understanding another's faith and in doubting: nobody gets there knowing only their own.

To look around with a full branch, open [`examples/irene.json`](examples/irene.json), [`examples/teo.json`](examples/teo.json), [`examples/nora.json`](examples/nora.json), [`examples/ciro.json`](examples/ciro.json), [`examples/vera.json`](examples/vera.json), [`examples/elio.json`](examples/elio.json), [`examples/alma.json`](examples/alma.json), [`examples/otto.json`](examples/otto.json) or [`examples/salma.json`](examples/salma.json) with *Options → Open data*, after saving your own map.

### In Obsidian

The map also comes as a plugin for [Obsidian](https://obsidian.md). It opens in its own tab, apart from your notes, and your answers are saved in a file of your vault, so they sync and back up with everything else.

![Teo's map open in a tab of Obsidian, with the thirty branches around the body and Computing lit](docs/media/obsidian.jpg)

1. Open [its page in Obsidian's community directory](https://community.obsidian.md/plugins/human-skill-tree) and press **Add to Obsidian**, or search for *Human Skill Tree*, its name there, in *Settings → Community plugins → Browse*.
2. Install it and enable it.
3. Click the small person in the left bar, or run the command *Open your map*.

- **Your map is `homo-discens.json`,** in the root of the vault. The plugin's settings change its name and folder. To bring the map you made in your browser, use *Save data* there and *Open data* here.
- **It has no access to your notes or the internet.** The page runs isolated and the plugin reads and writes only that file; pictures and files you save go to your downloads. A link of the map opens in your browser, and only if it goes to Wikipedia or to this repository. [A check](scripts/check-plugin.mjs) fails the build if the plugin could connect to a server.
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
2. Write its name, role, five tests someone can prove they did, two feats, two real people and connections in **each** file of `src/lang/`.
3. Put it in one topic of `src/questions.js`.
4. Run `node icons.mjs <icons.json>` (from the npm package `@iconify-json/game-icons`), then `node layout.mjs` to find its place, and `npm run check`, which says what is missing.

**To write a branch,** follow Law:

1. `src/fields/leyes.js` holds its smaller branches, the id and icon of each skill, and the conditions of its ascension. A skill that grew on the body and belongs to the branch moves to it with the id it had (`kept`) and leaves the `WAITING` list, so nobody loses what they saved. One that anyone has at hand stays on the sheet and still counts for the branch (`guests`). A branch can start with a few skills and no conditions, like `musica.js`: the page shows it as being written until it has a `summit`. `leyes.en.js` and `leyes.es.js` hold the names, roles, tests, feats, connections and real people, and explain their format. `node scripts/check-people.mjs` asks Wikipedia whether their articles are still there.
2. Run `node icons.mjs <icons.json>` and `node plane-map.mjs`, which places the skills without names touching.
3. Add to `check.mjs` who should reach the ascension and who shouldn't, and run `npm run check`.

**To add a language,** copy `src/lang/en.js` with its new code, translate it, and add its button in `src/index.html`. The check compares it with the English one, key by key.

## How it works

- **The interview** (`src/questions.js`) has 40 topics. Each has a probability of "yes" that moves with your answers through the connections between skills. It asks the topic worth most, guesses a skill when most of its neighbours are known, and stops when the rest is probably a "no". `src/quiz.js` draws it.
- **Your own skills** are matched with the catalogue first (other names, typing mistakes). The rest goes to the closest free place beside its part of the body, guessed from a few key words. English and Spanish names both work, whatever the language of the page.
- **The map** (`src/app.js`) draws branches and connections on a canvas and skills in SVG. `src/filters.js` holds the filters and `src/figures.js` the engravings.
- **The old sheet** (`src/sheet.js`) draws the stains, folds, chart frame, Vitruvian circle and square, wind rose and mirror writing. `tools/paper.py` makes the grain of the paper.
- **The open plane** (`src/plane.js`) draws the branches, medals and engravings on one canvas under the sheet, only what is on screen. `src/sky.js` paints the paper turning into sky, `src/branches.js` writes the panels, and `src/fields.js` reads the branches and decides when an ascension lights up.
- **The languages** (`src/lang/`, and `src/fields/` for the branches) hold every sentence of the page. `src/speak.js` chooses one and writes it into the catalogue.
- **The order** comes from `layout.mjs`: it gives the places next to the body to common skills and the far ones to specialized ones, keeps connected skills together, and leaves room for the names in every language.
- `src/icons.js`, `src/layout.js` and `src/plane-map.js` are written by the tools, not by hand.
- **A map built in:** a file in `profiles/` gets its own page in `dist/`. Git ignores both folders, so personal maps are never published.
- **The Obsidian plugin** (`obsidian/`) puts the finished page in a sandboxed frame and stands in for the browser's storage, so the page is the same one as the website. `build.mjs` writes it to `dist/obsidian/human-skill-tree/`.

## Credits

- **Male figure:** Andreas Vesalius, *De Humani Corporis Fabrica Epitome*, [Wellcome Collection L0048809](https://commons.wikimedia.org/wiki/File:Vesalius,_%27De_Humani_Corporis_Fabrica_Epitome%27_Wellcome_L0048809.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cut out and recoloured.
- **Female figure:** Gérard de Lairesse for Govert Bidloo, *Ontleding des menschelyken lichaams* (1690), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bidloo_Ontleding_1690_02.jpg), public domain. Cut out and recoloured.
- **Engravings of the ascensions:** from the 15th to the 19th century, all in the public domain or CC0. The page recolours them.

  <details><summary>The thirty engravings, with author and source</summary>

| Branch | Ascension | Author | Source |
|---|---|---|---|
| Law | Justice | Master of the Tarocchi, about 1465 | [Cleveland Museum of Art, 1924.432.37](https://clevelandart.org/art/1924.432.37) |
| Computing | The Book Wheel | Agostino Ramelli, 1588 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Le_diverse_et_artificiose_machine_del_Capitano_Agostino_Ramelli_Figure_CLXXXVIII.jpg) |
| Physics | Archimedes | Remondini | [Wellcome Collection, whsuvgfz](https://wellcomecollection.org/works/whsuvgfz) |
| Music | The Lute and the Harp | Israhel van Meckenem, about 1500 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Israhel_van_Meckenem,_The_Lute_Player_and_the_Harpist,_c._1495-1503,_NGA_41996.jpg) |
| Teaching | Oratory | Crispijn de Passe, after Maarten de Vos, about 1600 | [Wellcome Collection, pqjtyt2e](https://wellcomecollection.org/works/pqjtyt2e) |
| Economics | The Gold Weigher | Rembrandt, 1639 | [Cleveland Museum of Art, 1941.656](https://clevelandart.org/art/1941.656) |
| Politics | Leviathan | Abraham Bosse, for the book by Thomas Hobbes, 1651 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Leviathan_frontispiece_cropped_British_Library.jpg) |
| Business | The Merchant | Jacob de Gheyn II, about 1589 | [Cleveland Museum of Art, 2024.145.4](https://clevelandart.org/art/2024.145.4) |
| Engineering | The Engineer Fontana | Natale Bonifacio, 1589 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Domenico_Fontana_da_Mili_Diocese_di_Como_Architetto_..._%28BM_1896,1230.45%29.jpg) |
| Trades | The Forge | Jost Amman, 1568 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fotothek_df_tg_0002151_St%C3%A4ndebuch_%5E_Handwerk_%5E_Schmied.jpg) |
| The Earth | The Underground World | Theodor Matham, for Athanasius Kircher, 1664 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Theodor_matham-frontispicio_de_Athanasii_Kircheri_e_soc._Jesu_Mundus_subterraneus.jpg) |
| Dance | The Bacchante | Jean Dolivar, after Jean Berain, 17th century | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Habit_de_Baccantes_-_estampe_-_btv1b8406234d.jpg) |
| The Body | The Farnese Hercules | Hendrick Goltzius, 1592 | [Cleveland Museum of Art, 2022.137](https://clevelandart.org/art/2022.137) |
| Cooking | The Cook's Dress | Nicolas de Larmessin, 1695 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Habit_de_cuisinier.jpg) |
| The Farm | The Little Farmer | Nandet, after Loutherbourg, 18th century | [Wellcome Collection, bkm47z38](https://wellcomecollection.org/works/bkm47z38) |
| Letters | Erasmus Writing | Albrecht Dürer, 1526 | [Cleveland Museum of Art, 1939.564](https://clevelandart.org/art/1939.564) |
| People skills | Saint Martin | Martin Schongauer, about 1487 | [Cleveland Museum of Art, 1924.509](https://clevelandart.org/art/1924.509) |
| Religion | Saint Michael | Martin Schongauer, about 1475 | [Cleveland Museum of Art, 1952.99](https://clevelandart.org/art/1952.99) |
| The Stage | The Actor in the Square | English engraving, about 1700 | [Wellcome Collection, ykr39jcm](https://wellcomecollection.org/works/ykr39jcm) |
| Languages | The Tower of Babel | Coenraet Decker, for Athanasius Kircher, 1679 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Turris_Babel_by_Athanasius_Kircher.jpg) |
| Design | Geometry | Master of the Tarocchi, about 1465 | [Cleveland Museum of Art, 1924.432.24](https://clevelandart.org/art/1924.432.24) |
| Visual arts | The Painter's Dress | Nicolas de Larmessin, 1695 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Habit_de_peintre.jpg) |
| History | The Nuremberg Chronicle | Workshop of Michael Wolgemut, 1493 | [Cleveland Museum of Art, 1942.540](https://clevelandart.org/art/1942.540) |
| Philosophy | Diogenes | Ugo da Carpi, about 1525 | [Cleveland Museum of Art, 1923.1052](https://clevelandart.org/art/1923.1052) |
| Mathematics | The Polyhedron | Jost Amman, after Wenzel Jamnitzer, 1568 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Perspectiva_Corporum_Regularium_MET_MM22928.jpg) |
| Psychology | Melancholy | Albrecht Dürer, 1514 | [Cleveland Museum of Art, 1926.211](https://clevelandart.org/art/1926.211) |
| Biology | The Animals of the World | John Pass, after Marillier, 1796 | [Wellcome Collection, xb3p9ter](https://wellcomecollection.org/works/xb3p9ter) |
| Health | The Thinking Skeleton | Andreas Vesalius, 1543 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vesalius_164frc.png) |
| Chemistry | The Elixir of Life | Hablot Knight Browne, 1865 | [Wellcome Collection, g2d92jk9](https://wellcomecollection.org/works/g2d92jk9) |
| Astronomy | The Rain of Stars | Adolf Vollmy, 19th century | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Leonids-1833.jpg) |

  </details>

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
