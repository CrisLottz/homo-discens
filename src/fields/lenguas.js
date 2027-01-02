// The branch of Languages: which skills it has, on which bough each one grows and with which icon. Its texts are in
// lenguas.en.js and lenguas.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": how a language is learned, how it works inside and how it is written.
// "matter": which language, by its family or its corner of the world; there are thousands and these are only some, chosen
// so that every continent finds its own, with signed, ancient and invented ones too. A close relative that isn't here is
// one of the other names (`also`) of the one that is. "craft": what people do with languages: translate on paper or out
// loud, teach, and keep them from being lost. Legal translation, software and speech in machines are in other branches.
//
// The nine languages that grew on the mouth until 0.12.0 are here with the id they had: Spanish is at hand for who was born
// in Lima, not in Yakutsk. On the body stay the two that any person has (#55): their own language and Other languages.
BRANCHES.lenguas = {
  prefix: "len-",
  kept: ["interpretacion", "espanol", "frances", "italiano", "portugues", "ingles", "aleman", "mandarin", "japones", "senas"],
  kinds: { base: ["metodo", "estructura", "signos"], matter: ["latinas", "germanicas", "eslavas", "solas", "oriente", "india", "asia", "mar", "africa", "america", "manos", "antiguas", "nuevas"],
    craft: ["pagina", "cabina", "aula", "archivo"] },
  boughs: {
    metodo: `
empezar sprout
palabras acorn
escucha sound-on
acento lips
hablar shouting
leer bookmark
escribir pencil-brush
inmersion diving-helmet
bilingue duality-mask
varios juggling-clubs
refranes wisdom
examenes achievement
herencia tree-roots`,
    estructura: `
fonetica resonance
fonologia tune-pitch
gramatica stick-frame
sintaxis branch-arrow
semantica thought-bubble
pragmatica nothing-to-say
etimologia root-tip
historica fossil
tipologia kaleidoscope-pearls
sociolinguistica street-light
dialectos position-marker
adquisicion plastic-duck
corpus stack
discurso extra-lucid
filologia spell-book`,
    signos: `
ortografia bee
afi omega
cirilico monk-face
alifato rub-el-hizb
devanagari clothesline
hangul king
hanzi large-paint-brush
braille dice-six-faces-six
taquigrafia wavy-itinerary
descifrar three-keys
paleografia secret-book
crearletra wax-tablet`,
    latinas: `
catalan shut-rose
gallego scallop
occitano cigale
rumano linden-leaf
ladino lit-candelabra
espanol spain
frances conversation
italiano coliseum
portugues brazil-flag`,
    germanicas: `
neerlandes windmill
sueco birch-trees
noruego viking-church
danes mermaid
islandes iceland
afrikaans south-africa
yidis goat
ingles talk
aleman castle`,
    eslavas: `
ruso saint-basil-cathedral
ucraniano sunflower
polaco poland
checo clock-tower
serbocroata tall-bridge
bulgaro bulgaria
lituano honey-jar`,
    solas: `
griego byzantin-temple
euskera holy-oak
finlandes wood-cabin
hungaro hungary
irlandes shamrock
gales leek
georgiano grapes
armenio flute`,
    oriente: `
arabe arabic-door
hebreo olive
persa rolled-cloth
turco teapot-leaves
kurdo sun
kazajo hawk-emblem`,
    india: `
hindi india-gate
urdu candlebright
bengali tiger
panyabi grain-bundle
marati hill-fort
tamil temple-gate
telugu chili-pepper
malayalam coconuts
nepali peaks`,
    asia: `
coreano south-korea
cantones dumpling-bao
vietnamita bowl-of-rice
tailandes jasmine
jemer cambodia
birmano harp
tibetano prayer-beads
mongol mongolia
mandarin pagoda
japones shinto-shrine`,
    mar: `
indonesio smoking-volcano
tagalo jeep
javanes gong
malgache baobab
maori spiral-bloom
hawaiano island
samoano wood-canoe`,
    africa: `
suajili sinagot
amarico coffee-beans
hausa cotton-flower
yoruba drum
igbo almond
zulu tribal-shield
somali camel-head
wolof djembe
lingala guitar-head
amazig desert-camp`,
    america: `
nahuatl cuauhtli
maya mayan-pyramid
kiche triple-corn
quechua condor-emblem
aimara reed
guarani paraguay
mapudungun pine-tree
miskito sea-turtle
navajo monument-valley
inuktitut igloo
garifuna palm-tree`,
    manos: `
asl hand-wing
lsf france
isn new-shoot
internacional truce
tactiles palm
sorda ceiling-light
artesenas double-face-mask
silbo hills
senas hand`,
    antiguas: `
latin aqueduct
griegoantiguo greek-sphinx
sanscrito lily-pads
hebreobiblico shepherds-crook
arameo oasis
egipcio hieroglyph-legs
cuneiforme broken-tablet
mayaclasico sun-priest
nordico rune-stone
anglosajon boar-ensign
chinoclasico bamboo`,
    nuevas: `
esperanto round-star
tokipona circle
klingon klingon
elfico woman-elf-face
crearlengua idea
haitiano spiral-shell
papiamento gecko
patois hummingbird
pidgin trade`,
    pagina: `
literaria book-aura
poesia two-feathers
sagrada prayer
tecnica astrolabe
medica remedy
subtitulos film-spool
doblaje clapperboard
comic corner-explosion
videojuegos retro-controller
canciones sing
terminologia hanging-sign
maquina vintage-robot
teoria divergence`,
    cabina: `
interpretacion caduceus
familia relationship-bounds
consecutiva highlighter
simultanea psychic-waves
diplomatica congress
clinica health-normal
tribunal tribunal-jury
migrantes open-gate
ensenas light-projector
enlace journey
conflicto barbed-coil`,
    aula: `
ensenarlengua classical-knowledge
alfabetizar primitive-torch
crianza nest-birds
escuela bus
cursos stairs
acentoactor director-chair
divulgar rss`,
    archivo: `
campo outback-hat
ultimos leaf-skeleton
diccionarios open-chest
revivir stump-regrowth
politica uprising
forense crime-scene-tape
toponimos direction-sign
pantalla pc
oral audio-cassette`,
  },
  guests: { metodo: ["len-propia"] },
  // What the dragoman needs, in the order of en.summit and es.summit. The rules are explained in leyes.js. One's own language
  // is one of the two. No condition asks to hear or to speak aloud, so that a deaf teacher gets there too, and one who
  // collects languages and never puts them to work for others doesn't.
  summit: [
    "level len-bilingue:5 len-hablar:4",
    "level len-propia:4 escritura:3",
    "any estructura 4",
    "breadth matter 5 2",
    "breadth matter 3 3",
    "master craft",
    "second craft 4",
    "level escuchar:4 ensenar:3 gen-culturas:3",
  ],
};
