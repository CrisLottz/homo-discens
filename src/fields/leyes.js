// The branch of Law: which skills it has, on which bough each one grows and with which icon. Its texts are in
// leyes.en.js and leyes.es.js. Each line is `id icon` (game-icons.net); on the map and in saved files the id gets
// the prefix "ley-". Like every id, these never change.
//
// The boughs answer three questions. "base": what every jurist stands on. "matter": what the case is about.
// "craft": what you do with it. Someone who prosecutes fraud lights up a matter (white-collar crime) and a craft
// (prosecution), so each person finds both the subject and the job they know.
BRANCHES.leyes = {
  prefix: "ley-",
  kinds: { base: ["tronco", "tradiciones"], matter: ["estado", "delito", "naciones", "personas", "empresa", "ideas", "trabajo"], craft: ["juicio", "despacho", "institucion"] },
  boughs: {
    tronco: `
derecho scales
teoria think
argumentacion injustice
etica blindfold
comparado world
doctrina graduate-cap`,
    tradiciones: `
romano roman-toga
common union-jack
islamico samara-mosque
judio scroll-unfurled
canonico church
hindu elephant-head
consuetudinario totem-head`,
    estado: `
constitucional capitol
administrativo stamper
contratacion envelope
tributario receive-money
electoral vote
migratorio passport
urbanistico modern-city
ambiental river
energia oil-pump
educativo school-bag`,
    delito: `
penal handcuffs
economico swap-bag
victimas black-hand-shield
transito traffic-lights-red
penitenciario prisoner
militar medal`,
    naciones: `
internacional earth-america
humanos fist
atrocidades barbed-wire
integracion european-flag
conflictos airplane-departure
comercio cargo-ship`,
    personas: `
obligaciones diploma
danos broken-bone
consumo shopping-cart
inmobiliario key
arrendamiento entry-door
construccion brick-wall
familia family-tree
infancia kite
capacidad rocking-chair
sucesiones tied-scroll`,
    empresa: `
societario briefcase
asociaciones meeple-circle
fusiones puzzle
financiero bank
valores bull
insolvencia sinking-ship
seguros umbrella
competencia podium
maritimo anchor
aeroespacial satellite`,
    ideas: `
marcas price-tag
autor book-cover
patentes light-bulb
datos padlock
tecnologia processor
medios newspaper
entretenimiento theater-curtains
deportivo whistle
arte amphora`,
    trabajo: `
laboral miner
sindical megaphone
social life-buoy
accidentes hazard-sign
igualdad unbalanced
salud heart-beats
agrario wheat
animal paw`,
    juicio: `
investigacion magnifying-glass
redaccion quill
procesal path-distance
pericial microscope
interrogar help
juicio banging-gavel
apelaciones stairs-goal
colectivas minions
ejecucion locked-chest
arbitraje choice
mediacion stone-bridge`,
    despacho: `
empresa office-chair
cumplimiento checkbox-tree
notaria wax-seal
registro archive-register
socio desk
asistencia files
procuracion mailbox
traduccion open-book
legaltech gears`,
    institucion: `
judicatura throne-king
paz village
fiscalia pointing
defensa checked-shield
estado tower-flag
legislativa white-book
secretaria open-folder
estenografia old-microphone
alguacil door-ring-handle
pueblo ringing-bell
ayuda open-palm
restaurativa sewing-needle`,
  },
  // What the ascension asks for. Each line is one condition and all of them must hold at once; `plane.js` reads
  // them and shows the list in the panel of the figure. Rusty skills don't count.
  //   level id:n ...            every one of these at level n or more
  //   any bough n               one skill of that bough at level n or more
  //   master kind               one skill of that kind in Master
  //   second matter n           a skill at level n in a bough other than the one of the Master
  //   breadth matter n boughs   skills at level n in that many boughs of that kind
  summit: [
    "level ley-derecho:5",
    "level ley-argumentacion:5 ley-etica:4",
    "any tradiciones 4",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 4",
    "level ley-redaccion:4 ley-doctrina:3 escritura:3 debate:3",
  ],
};
