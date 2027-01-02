// The branch of Religion: which skills it has, on which bough each one grows and with which icon. Its texts are in
// religion.en.js and religion.es.js. The format is explained in leyes.js.
//
// The boughs: "base" is for everybody, believers or not: faith, doubt, a mixed home, and what is practiced in most traditions.
// "matter" holds the traditions of every continent, the small ones and the ones without a god, the myths of those nobody
// worships any more, and the sciences that study all of them. "craft" is what people do in them: lead, stand by, make and
// bring together.
//
// The philosophy of each tradition, its law, its languages and its therapies are in their own branches. They are connected,
// not repeated.
//
// Three rules for whoever adds a skill here. No test asks to believe, nor to stop believing: a monk, a scholar and an atheist
// can all reach Master, each by their own road. A closed or initiatory tradition is told by those who keep it or studied with
// their leave, and a test may be to know what isn't yours to tell. And a claim that historians or believers dispute says so.
BRANCHES.religion = {
  prefix: "rel-",
  kinds: { base: ["umbral", "camino"], matter: ["judaismo", "biblia", "cristianismo", "islam", "india", "budismo", "este", "africa", "pueblos", "mitos", "solos", "saberes"],
    craft: ["templo", "compania", "manos", "encuentro"] },
  boughs: {
    umbral: `
sagrado star-altar
fe tarot-17-the-star
dudar cloud-ring
convertirse triple-gate
salir door
vecino well
familia double-ringed-orb
vocacion trumpet
mistica rear-aura`,
    camino: `
oracion nun-face
ayuno sliced-bread
descanso pillow
peregrinar pilgrim-hat
altar fire-shrine
limosna two-coins
leer paper-lantern
servir towel`,
    judaismo: `
tora crown
talmud moebius-trefoil
sabat wall-light
kosher fish-scales
cabala fruit-tree
jasidismo ushanka
corrientes splashy-stream`,
    biblia: `
genesis plants-and-animals
profetas mighty-horn
salmos ocarina
job broken-heart-zone
evangelios fishing-net
jesus fishing-boat
pablo shooner-sailboat
apocalipsis seven-pointed-star
apocrifos covered-jar
marmuerto mountain-cave`,
    cristianismo: `
primeros circling-fish
concilios trefoil-lily
catolica pope-crown
ortodoxa split-cross
orientales crypt-entrance
reforma hammer-nails
anglicana rosa-shield
bautistas splash
pentecostal fire
iglesiaspaz plow
restauracion beams-aura
iglesiasafricanas wizard-staff
teoliberacion farmer
santos spiked-halo
maria crowned-heart`,
    islam: `
coran moon
recitar double-quaver
hadiz gem-chain
mahoma desert
pilares ionic-column
chiies turban
cofradias flower-twirl
saria path-tile
reformaislam arch-bridge`,
    india: `
vedas brasero
mahabharata tarot-07-the-chariot
ramayana bow-string
gita archer
vishnu pan-flute
shiva trident
diosa tiger-head
bhakti banjo
puja spoted-flower
sijismo ladle
jainista feathered-wing`,
    budismo: `
buda stone-bust
canon chest
theravada dandelion-flower
sutras diamond-hard
tierrapura vanilla-flower
zazen plain-circle
tibetano thunder-blade
comprometido leather-boot
monjas hair-strands`,
    este: `
shinto fox
taoista health-potion
ancestros tumulus
popularchina asian-lantern
corea handheld-fan
chamanes deer-head
vietnam surrounded-eye
japonnuevas daisy`,
    africa: `
ifa opening-shell
vodun snake-spiral
akan gold-nuggets
igbo peanut
surafrica cow
sahel tribal-gear
santeria crown-coin
candomble pearl-necklace
vudu flour
rastafari lion`,
    pueblos: `
mexica striped-sun
popolvuh corn
pachamama crags
mapuche checkered-diamond
guarani toucan
llanuras tipi
dine wool
muertos calavera
sueno uluru
pacifico whale-tail
artico walrus-head`,
    mitos: `
comparada plant-roots
origenes cosmic-egg
heroe pegasus
embaucador carnival-mask
olimpo zeus-sword
misterios grain
roma wolf-howl
nordicos drakkar
egipto ankh
mesopotamia taurus
celtas cauldron
eslavos spooky-house`,
    solos: `
ateismo galaxy
agnosticismo fluffy-cloud
humanismo ball-heart
pocos fireplace
bahai star-formation
espiritismo floating-ghost
wicca pentacle
esoterismo crystal-ball
tarot tarot-00-the-fool
astrologia sagittarius
parodia noodles`,
    saberes: `
historiareligiones progression
socirel 3d-meeple
antrorel primitive-necklace
cognitiva paranoia
psirel shining-heart
critica scalpel-strike
arqueologia trowel
cienciafe orbit
laicidad brick-pile
mujeres nefertiti
fundamentalismo burning-book`,
    templo: `
presidir inauguration
predicar anthem
liturgia solar-time
musicasacra pipe-organ
sacristan skeleton-key
bodas diamond-ring
funerales graveyard
catequesis sheep
iniciacion pouring-chalice
comunidad medieval-pavilion`,
    compania: `
guiaespiritual crook-flail
hospitales healing
carceles window-bars
militares martyr-memorial
mision boat-horizon
monasterio cowled
refugio heaven-gate
proteger bordered-shield
sanar regeneration`,
    manos: `
iconos angel-wings
vitral cut-diamond
templos qaitbay-citadel
escriba eyedropper
iluminar gems
imagineria froe-and-mallet
campanas bell-shield
mandalas twirly-flower
procesion tusks-flag
vestiduras clothes`,
    encuentro: `
teologia ophanim
profesor info
interreligioso fluffy-trefoil
paces broken-arrow
libertad phrygian-cap
periodista bird-twitter
museo egyptian-urns
memoria menhir`,
  },
  guests: { camino: ["rel-silencio"] },
  // What the hierophant needs, in the order of en.summit and es.summit. The rules are explained in leyes.js. No condition asks
  // for a faith, an office or a degree. But nobody gets there knowing only their own: a neighbour's faith has to be understood,
  // doubt has to be honest, one practice has to be lived for years, and the last condition is the pair of scales of Saint Michael.
  summit: [
    "level rel-sagrado:4 rel-vecino:4",
    "level rel-leer:4 rel-dudar:4",
    "any camino 5",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 5",
    "level rel-interreligioso:3 escuchar:4 historia:3",
  ],
};
