// The branch of Health: which skills it has, on which bough each one grows and with which icon. Its texts are in
// salud.en.js and salud.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": what anyone can learn, the sciences of the body, and how to think before
// treating. "matter": which part of a person, or which age, needs care; they follow the chapters of the International
// Classification of Diseases (ICD-11) of the World Health Organization. "craft": the trades of care, from the International
// Standard Classification of Occupations (ISCO-08), traditional and complementary medicine included: the tests of those
// four ask for what the trials say too. None of this is advice: it is a map of what can be learned.
BRANCHES.salud = {
  prefix: "sal-",
  kept: ["medicina", "parto"],
  kinds: { base: ["tronco", "ciencias", "juicio"], matter: ["organos", "cabeza", "sentidos", "huesos", "defensas", "edades"], craft: ["cabecera", "urgencia", "quirofano", "examen", "movimiento", "remedios", "todos"] },
  boughs: {
    tronco: `
signos thermometer-hot
botiquin medicine-pills
drogas pill
chequeos health-increase
analisis folded-paper
paciente person-in-bed
medicina stethoscope`,
    ciencias: `
anatomia anatomy
fisiologia vitruvian-man
histologia hexes
patologia tentacle-heart
farmacologia bubbling-flask
microbiologia parmecia
inmunologia antibody
genetica peas
toxicologia poison-bottle`,
    juicio: `
historial full-folder
exploracion doctor-face
diagnostico sherlock-holmes
estudios book-pile
ensayos perspective-dice-six-faces-random
revisiones all-for-one
bioetica life-in-the-balance
errores confirmed
docencia gift-of-knowledge
pasado plague-doctor-profile`,
    organos: `
cardiologia heart-organ
hipertension pressure-cooker
neumologia lungs
hematologia droplets
gastro stomach
higado liver
nefrologia kidneys
urologia water-drop
endocrino heart-key
diabetes sugar-cane`,
    cabeza: `
neurologia frontal-lobe
ictus brain-freeze
epilepsia electric
demencias falling-leaf
psiquiatria duality
adicciones chained-heart
dolor back-pain
sueno night-sleep`,
    sentidos: `
oftalmologia eyeball
optometria spectacle-lenses
otorrino nose-side
audiologia earbuds
dermatologia fingernail
odontologia tooth
ortodoncia front-teeth
maxilofacial jawbone
higiene toothbrush`,
    huesos: `
traumatologia foot-plaster
articulares joint
columna djed-pillar
reumatologia skeletal-hand
deporte knee-bandage
podologia barefoot`,
    defensas: `
infectologia virus
tropical amber-mosquito
antibioticos medicines
sepsis infested-mass
alergologia pollen-dust
oncologia crab
radioterapia radiations
raras zebra-shield`,
    edades: `
pediatria baby-face
neonatos incubator
adolescencia backpack
ginecologia venus-of-willendorf
obstetricia embryo
parteria new-born
reproduccion egg-clutch
geriatria armchair
paliativos lantern-flame
parto stork-delivery`,
    cabecera: `
familiar shiny-apple
interna look-at
rural barn
enfermeria nurse-female
auxiliar bathtub
inyecciones syringe
heridas arm-bandage
contagios liquid-soap
dietista broccoli`,
    urgencia: `
urgencias hospital-cross
ambulancia ambulance
despacho walkie-talkie
triaje level-three
soporte heart-battery
intensivos medical-drip
rescate helicopter
catastrofes damaged-house
expedicion person-in-blizzard
militar military-ambulance`,
    quirofano: `
sutura stitched-wound
cirugia scalpel
minima mechanical-arm
cardiaca life-support
neurocirugia brain-stem
trasplantes body-swapping
plastica invisible-face
infantil balloon-dog
anestesia sleepy
instrumentista scissors`,
    examen: `
laboratorio test-tube-rack
biopsia hypodermic-test
radiologia ribcage
imagen expanded-rays
ecografia bat
electro amplitude
endoscopia periscope
nuclear radioactive
forense morgue-feet
banco transfuse`,
    movimiento: `
fisioterapia leg
rehabilitacion walk
ocupacional button-finger
logopedia tongue
respiratoria windsock
protesista wooden-pegleg
manual muscular-torso
musicoterapia lyre`,
    remedios: `
boticario apothecary
hospitalaria medical-pack
formulacion pestle-mortar
descubrimiento molecule
vacunas vial
vigilancia health-decrease
herbolaria herbs-bundle
china triple-needle
ayurveda third-eye
tradicional feather-necklace`,
    todos: `
epidemiologia manual-water-pump
publica rod-of-asclepius
vacunacion love-injection
agua kitchen-tap
promotor knapsack
laboral hazmat-suit
sanitaria rat
hospital hospital
sistemas life-bar
divulgacion inspiration`,
  },
  guests: { tronco: ["sal-emergencia"] },
  // What the archiater needs, in the order of en.summit and es.summit. The rules are explained in leyes.js. Any trade of
  // care can get there: a nurse, a dentist, a pharmacist or a doctor.
  summit: [
    "level sal-signos:5 sal-emergencia:5",
    "level sal-anatomia:5 sal-fisiologia:4",
    "level sal-diagnostico:5 sal-bioetica:4",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 4",
    "level escuchar:4 gen-noticias:3 ensenar:3",
  ],
};
