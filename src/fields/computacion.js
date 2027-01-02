// The branch of Computing: which skills it has, on which bough each one grows and with which icon. Its texts are in
// computacion.en.js and computacion.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": what everyone who works with computers stands on. "matter": what the
// program is about. "craft": what you do with it. Someone who defends hospitals lights up a matter (computing for
// medicine) and a craft (incident response), so each person finds both the subject and the job they know.
BRANCHES.computacion = {
  prefix: "com-",
  // These grew on the body until 0.4.0 and moved here, because they are trades. They keep the id they had, so nobody
  // loses what they saved (#10). What everyone needs of them stayed on the body as `digital`.
  kept: ["programacion", "datos", "ia", "redes", "sistemas", "nube", "seguridad", "mecanografia", "videojuegos", "reparacion"],
  kinds: { base: ["tronco", "maquina"], matter: ["pantalla", "datos", "inteligencia", "cosas", "redes", "calculo", "mundos", "empresa"], craft: ["taller", "guardia", "muralla", "gente"] },
  boughs: {
    tronco: `
programacion laptop
algoritmos maze
teoria infinity
versiones split-arrows
terminal tron-arrow
depuracion ladybug
etica all-seeing-eye
mecanografia keyboard`,
    maquina: `
arquitectura microchip
chips logic-gate-nand
ensamblador stone-tablet
operativos penguin
compiladores dragon-head
concurrencia interleaved-arrows
formales rule-book
cuantica atom-core`,
    pantalla: `
web click
servidores plug
moviles smartphone
escritorio window
contenido spider-web
comercio shopping-bag
accesibilidad hearing-disabled
localizacion earth-africa-europe
posicion spyglass`,
    datos: `
datos database
bases strongbox
motores elephant
tuberias funnel
negocio pie-chart
visualizacion octogonal-eye
ciencia microscope-lens
busqueda magnet
calidad archive-research
mapas treasure-map`,
    inteligencia: `
ia artificial-intelligence
aprendizaje brain
neuronas brain-tentacle
vision cyber-eye
lenguaje parrot-head
voz static-waves
generativa magic-lamp
produccion factory
evaluacion robot-helmet
entrenamiento labrador-head`,
    cosas: `
embebidos washing-machine
iot aerial-signal
industrial factory-arm
robotica robot-antennas
controladores jack-plug
criticos control-tower
vehiculos city-car
cajeros swipe-card`,
    redes: `
redes mesh-network
inalambricas network-bars
telecom radio-tower
cableado wire-coil
internet globe-ring
protocolos paper-plane
distribuidos hive
cadenas crossed-chains
telefonia rotary-phone
streaming tv-tower`,
    calculo: `
cientifica erlenmeyer
supercomputo speedometer
gpu computer-fan
bioinformatica dna2
clinica medical-thermometer
finanzas cash
optimizacion convergence-target
criptografia key-lock
gemelos mirror-mirror`,
    mundos: `
juegos joystick
graficos cubeforce
motorjuego big-gear
multijugador tabletop-players
inmersiva steampunk-goggles
audio speaker
emulacion game-console
arte fireflake
letras ink-swirl
videojuegos gamepad`,
    empresa: `
erp jigsaw-box
clientes face-to-face
central mammoth
hojas calculator
oficina clockwork
banca money-stack
integracion bridge
publico id-card
educativa notebook
documentos papers`,
    taller: `
sistemas organigram
requisitos lorgnette
pruebas target-dummy
revision spectacles
rendimiento snail
legado cobweb
entrega cargo-crane
bibliotecas bookshelf
documentacion black-book
herramientas toolbox`,
    guardia: `
soporte candlestick-phone
tecnico screwdriver
administracion keyring
directorio lockers
nube server-rack
contenedores cargo-crate
infraestructura magic-broom
fiabilidad ringing-alarm
monitoreo radar-sweep
respaldos backup
virtualizacion matryoshka-dolls
centros thermometer-cold
servicios desk-lamp
reparacion auto-repair`,
    muralla: `
seguridad cog-lock
intrusion lockpicks
aplicaciones cracked-shield
vigilancia guarded-tower
incidentes fire-extinguisher
forense finger-print
malware trojan-horse
inversa anticlockwise-rotation
amenazas spy
identidad key-card
cumplimiento check-mark
humana fishing-hook
abuso troll`,
    gente: `
producto ship-wheel
experiencia footprint
equipos team-idea
proyectos calendar-half-year
ti chess-king
consultoria suitcase
ventas take-my-money
libre padlock-open
estandares round-table
docencia turtle
investigacion test-tubes
comunidad party-flags
preservacion hourglass`,
  },
  summit: [
    "level programacion:5",
    "level com-depuracion:5 com-algoritmos:4 com-etica:4",
    "any maquina 4",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 4",
    "level com-documentacion:4 com-docencia:3 escritura:3 ensenar:3",
  ],
};
