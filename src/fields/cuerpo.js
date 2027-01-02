// The branch of the Body: which skills it has, on which bough each one grows and with which icon. Its texts are in
// cuerpo.en.js and cuerpo.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": what anyone can learn about moving, why a body improves, and what goes on in
// the head. "matter": the sport or the discipline, by what the body does in it: lift, run, turn in the air, face another
// person, play in a team, aim, swim, slide, climb, ride or manage outdoors. They hold sports of the Olympic and the
// Paralympic Games, and traditional games of many peoples. "craft": the trades of sport, from the International Standard
// Classification of Occupations (ISCO-08): athletes, coaches, referees, instructors and those who work around them.
// Dance is not here: it has a branch of its own. The risky disciplines ask for a guide, a partner or the right to turn back.
BRANCHES.cuerpo = {
  prefix: "cue-",
  kept: ["yoga", "pesas", "buceo", "apnea", "remo", "surf", "navegar", "tenis", "arco", "billar", "beisbol", "baloncesto", "boxeo", "jiujitsu", "esgrima", "escalada", "moto", "patinaje", "senderismo"],
  kinds: { base: ["tronco", "entreno", "temple"], matter: ["hierro", "pista", "acrobacia", "combate", "equipos", "raqueta", "agua", "nieve", "altura", "ruedas", "intemperie"],
    craft: ["banquillo", "estadio"] },
  boughs: {
    tronco: `
constancia alarm-clock
pilates abdominal-armor
patio leapfrog
yoga lotus-flower`,
    entreno: `
plan 3d-stairs
resistencia stone-path
biomecanica pendulum-swing
esfuerzo muscle-fat
comer banana
lesiones arm-sling
medir weight-scale
pasado laurel-crown`,
    temple: `
concentracion bullseye
aguante empty-hourglass
nervios butterfly
perder podium-third
limpio ribbon-medal
equipo human-pyramid
tactica chess-pawn
miedo terror`,
    hierro: `
banca weight-lifting-down
sentadilla weight
muerto weight-crush
potencia charging-bull
halterofilia strong-man
culturismo muscle-up
forzudos atlas
rusas cannon-ball
circuito rope-coil
pulso forearm
pesas weight-lifting-up`,
    pista: `
velocidad sprint
fondo running-shoe
maraton greek-temple
ultra sunrise
trail mountain-road
vallas wooden-fence
marcha footsteps
longitud jump-across
alto frog
garrocha wood-stick
lanzar discobolus
combinadas laurels-trophy`,
    acrobacia: `
pino acrobatic
artistica perpendicular-rings
ritmica spinning-ribbons
suelo bouncing-spring
parkour running-ninja
aereos tree-swing
contorsion snake
cuerdafloja tightrope
barra curling-vines
porristas star-flag`,
    combate: `
karate black-belt
taekwondo high-kick
judo foot-trip
lucha bear-face
muaythai knee-pad
mma boxing-ring
kungfu praying-mantis
taichi triple-yin
aikido whirlwind
kendo samurai-helmet
capoeira tambourine
pueblos bull-horns
historica two-handed-sword
boxeo boxing-glove
jiujitsu grapple
esgrima crossed-swords`,
    equipos: `
voleibol volleyball-ball
sala soccer-field
porteria goal-keeper
rugby rugby-conversion
americano american-football-helmet
balonmano throwing-ball
hockey hockey
lacrosse bug-net
criquet cricket-bat
frisbee disc-golf-basket
kabaddi encirclement
silla basketball-basket
ciegos caged-ball
beisbol baseball-bat
baloncesto basketball-ball`,
    raqueta: `
pingpong ping-pong-bat
badminton shuttlecock
padel tennis-court
muro stone-wall
takraw mesh-ball
golf golf-flag
bolos bowling-strike
petanca striking-balls
dardos dart
tiro on-target
tenis tennis-racket
arco bow-arrow
billar pool-triangle`,
    agua: `
estilos swimfins
abiertas waves
waterpolo water-polo
clavados water-splash
sincronizada swan
salvamento buoy
kayak canoe
bravas raft
regata small-fishing-sailboat
windsurf sail
submarina spearfishing
olas wave-crest
buceo scuba-tanks
apnea snorkel
remo paddles
surf wave-surfer
navegar sailboat`,
    nieve: `
esqui skier
nordico skis
snowboard snowboard
saltos ski-boot
travesia mid-summit
figuras ice-skate
veloz fast-arrow
disco jason-mask
trineo kid-slide
curling curling-stone`,
    altura: `
bloque rock
pared carabiner
hielo icicles-fence
ochomiles summits
parapente hang-glider
paracaidismo falling
planeador air-balloon
piloto plane-pilot
escalada mountain-climbing`,
    ruedas: `
ruta cycling
mtb tire-tracks
velodromo cycle
bmx unicycle
triatlon star-cycle
patines roller-skate
automovilismo checkered-flag
motociclismo full-motorcycle-helmet
sillaveloz cartwheel
hipica horse-head
moto scooter
patinaje skateboard`,
    intemperie: `
carrera direction-signs
rastreo deer-track
espeleologia cave-entrance
barranquismo waterfall
travesias mountains
rescate sniffing-dog
expediciones polar-bear
senderismo hiking`,
    banquillo: `
entrenador trophy-cup
personal water-bottle
preparador gym-bag
educacion soccer-kick
cantera babyfoot-players
grupo boombox
adaptado robot-leg
mayores tree-face
mental meditation
material sewing-string
guia wooden-sign
olfato telescope`,
    estadio: `
atleta medallist
arbitro card-pickup
datos footy-field
narracion pocket-radio
prensa tv
direccion chess-queen
torneos podium-winner
club corner-flag
dopaje test-tube-held
canchas high-grass
dobles bright-explosion
luchalibre luchador`,
  },
  guests: { tronco: ["cue-caminar", "cue-movilidad", "cue-respirar", "cue-equilibrio", "cue-caer", "cue-levantar", "cue-descanso"], acrobacia: ["cue-comba"], combate: ["cue-defensa"], intemperie: ["cue-nudos", "cue-fuego", "cue-tiempo"] },
  // What the heraclid needs, in the order of en.summit and es.summit. The rules are explained in leyes.js. Nobody has to be
  // a champion: a teacher, a guide or a wheelchair racer can get there, and one who wins by cheating can't.
  summit: [
    "level cue-constancia:5 cue-descanso:4",
    "level cue-plan:5 cue-lesiones:4",
    "level cue-aguante:5 cue-limpio:4",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 4",
    "level ensenar:4 auxilios:3 cue-equipo:3",
  ],
};
