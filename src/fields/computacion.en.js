// The branch of Computing in English. The format is explained in leyes.en.js, and nothing here belongs to one country.
BRANCHES.computacion.en = {
  boughs: {
    tronco: ["Foundations", "What you use whatever you build"], maquina: ["The machine", "What happens underneath your program"],
    pantalla: ["Screens", "What people touch"], datos: ["Data", "What is stored, moved and understood"], inteligencia: ["Intelligence", "Machines that learn"],
    cosas: ["Things", "Programs that move the physical world"], redes: ["Networks", "How machines talk to each other"], calculo: ["Calculation", "Sums for science, medicine and money"],
    mundos: ["Worlds", "Games, images, sound and letters"], empresa: ["The organization", "What a company or a State works with"],
    taller: ["The workshop", "Building well"], guardia: ["The watch", "Keeping everything running"], muralla: ["The wall", "Knowing the attack to defend"], gente: ["People", "Deciding, teaching and sharing"],
  },
  title: "Wizard",
  summit: [
    ["The trunk", "Programming at Expert"],
    ["The reasons", "Debugging at Expert, and Algorithms and Ethics at Advanced"],
    ["The bottom", "One skill of The machine at Advanced"],
    ["A subject", "Master of what a program is about: any skill from Screens to The organization"],
    ["A craft", "Master of what you do with it: The workshop, The watch, The wall or People"],
    ["A second subject", "Another one at Expert, from a different bough"],
    ["The breadth", "Practitioner in four of the eight boughs of subjects"],
    ["The voice", "Technical writing at Advanced, and Teaching computing, Writing and Teaching at Practitioner"],
  ],
  skills: `
programacion | Programming | Programmer | You write a script that solves something real for you; You build a small complete app, with its own data; You maintain an app that other people use; You design and run production systems for a company; Other engineers learn from your work, after more than ten years in the trade | More than a million people use a program you wrote | You win a medal at the world olympiad, or reach the world finals of university programming
algoritmos | Algorithms and data structures | Algorist | You explain why a program that flew with a thousand rows crawls with a million; You write a hash table, a tree and a graph traversal yourself, and they work; You change a data structure, and a real program goes from minutes to seconds; You design algorithms for a living, or compete and solve the hard ones; People bring you the problem nobody can solve, and you tell them if a fast answer exists | An algorithm of yours goes into the standard library of a language or into a widely used database | You publish a result that beats the best one known
teoria | Theory of computation | Theorist | You build an automaton that recognizes a pattern; You explain why no program can always tell whether another one will hang; You prove that a problem is NP-complete, and someone else checks your proof; You research or teach complexity, logic or formal languages; Other researchers use your proofs in theirs | You solve an open problem that had been on everyone's list for years | You receive an international prize in theoretical computer science
versiones | Version control | Keeper of the history | You save your changes with messages you still understand a year later; You solve a conflict without deleting anyone's work; You find the exact change that broke something, among hundreds; You decide how a whole team works with branches; You rescue the work everyone thought was lost, and explain what happened inside | Your code is part of a widely used version control system | You move the history of a whole organization, decades of changes, without losing one
terminal | Command line | Operator | You move around, search and copy without touching the mouse; You chain commands to get one answer out of thousands of files; A script of yours does every night what people used to do by hand; You run remote machines without a screen, every day; You write in one line what takes others an afternoon, and you can explain it | A console tool of yours ships with an operating system | Your manual or your course is where people start to learn the terminal
depuracion | Debugging | Bug hunter | You read the error message before you copy it; You make a failure happen at will and corner it in a few lines; You find a bug that only happened in production; You follow a failure through several systems, down to code that isn't yours; They call you when they have been looking for weeks | You find a bug in a compiler, a processor or an operating system, and it gets fixed | The story of how you hunted a bug is studied in the trade
etica | Ethics of computing | Counsellor | You explain whom a program you use every day leaves out; You read the profession's code of ethics and argue a real case with it; You stop or change a feature because it harmed someone; You assess the impact of real systems as part of your job; Companies or lawmakers ask you what should not be built | You report a harm an organization was hiding, and something changes because of it | You help write the code or standard of ethics the profession follows
arquitectura | Computer architecture | Machine architect | You count in binary and explain what the processor does with one instruction; You explain why reading memory in another order can be ten times faster; You build a simple processor in a simulator, and it runs your program; You design or measure processors, memories or servers for a living; Other engineers choose their machines from your measurements | An idea of yours is inside processors on sale | You help write an instruction set that gets manufactured
chips | Chip design | Chip designer | You build an adder out of logic gates; You describe a circuit in Verilog or VHDL and simulate it; You load your design into an FPGA, and it does something useful; You design or verify chips that will be manufactured; You give the last approval before a chip goes to the factory | A chip you designed is made by the million | Others manufacture an open design of yours
ensamblador | Assembly language | Low-level programmer | You read a few lines of assembly and say what they do; You write a routine and call it from another language; You rewrite the hottest part of a real program, and the measurements prove you right; You write boot code, codecs or kernels for real hardware; You read what the compiler produced and know why it came out slow | A routine of yours runs inside a codec, a kernel or a library half the world uses | You fit into a few hundred bytes something nobody thought possible, and it wins a prize
operativos | Operating systems | Kernel developer | You explain what a process, a thread and virtual memory are; You write a shell or a memory allocator; You build a kernel you changed yourself, and the machine boots; You work on the kernel or the file system of a real system; You review and accept other people's changes to a kernel | You maintain a part of an operating system that runs on millions of machines | An operating system you started has users and contributors you have never met
compiladores | Compilers and languages | Language maker | You explain the difference between compiling and interpreting; You write a calculator that understands brackets and precedence; You make a small language that explains its errors well; You work on a compiler, an interpreter or an analyzer others use; You decide what goes into a language, and above all what doesn't | Thousands of people program in a language you created | An optimization of yours speeds up everything that goes through a widely used compiler
concurrencia | Concurrency and parallelism | Juggler of threads | You explain how two threads can ruin the same piece of data; You spread a job over the cores, and it really does finish sooner; You find a deadlock in a real program; You write concurrent code a service depends on; You design lock-free structures, and prove they are correct | A concurrency technique of yours is in the standard library of a language | You find a concurrency bug that had been in a widely used system for years
formales | Formal methods | Verifier | You write down precisely what a program must always hold; You model a protocol, and the tool finds a case you had missed; You prove with a proof assistant that a program of yours is correct; You verify real systems, such as trains, chips, contracts or clouds; You convince a team to prove before building, and it pays off | You fully prove a real program: a compiler, a kernel or a protocol | Your verification catches in time a flaw that would have cost lives or a fortune
cuantica | Quantum computing | Quantum programmer | You explain what a qubit does that a bit doesn't, without saying it tries everything at once; You entangle two qubits in a simulator; You run a circuit on a real quantum machine and deal with its noise; You work on quantum algorithms, control or error correction; You say with numbers when a quantum advantage is real and when it is advertising | You publish a quantum algorithm or an error-correcting code others use | You take part in the experiment that sets a record in quantum computing
web | Web interfaces | Interface developer | You publish a page you made with HTML and CSS; Your page looks right on a cheap phone with a slow connection; You build a real application with forms, errors and loading states; You maintain the interface of a product people use every day; You define the pieces other teams build with | An interface library of yours is on thousands of sites | You help write a web standard, and browsers include it
servidores | Servers and APIs | Back-end developer | You make a program that answers a request from the browser; You design an API someone else uses without asking you anything; You launch a service with real users, permissions and data; You maintain services that get thousands of requests a minute; You change a running system from the inside, and nobody notices | A service of yours handles more than a hundred thousand requests a second | Thousands of teams use a server framework you created
moviles | Mobile apps | App developer | You install on your phone an app you made; Your app works offline and syncs later; You publish an app in a store, and it passes the review; You maintain an app on hundreds of different phone models; You fix what only fails on a phone you have never held | An app of yours passes a million active installs | An app store picks yours among the best of the year
escritorio | Desktop software | Desktop developer | You make a program with its window, its menus and its shortcuts; You package it, and it installs on a machine that isn't yours; You ship it signed, and it updates itself; You maintain a program people keep open eight hours a day; You make sure it still opens files from twenty years ago | Your program comes preinstalled, or is the one everybody in its trade uses | A desktop program of yours is still alive and in use fifteen years later
contenido | Websites and content | Webmaster | You set up a site with a content manager and publish it; You adapt a template to what someone else asks for; You deliver a real site the client updates without calling you; You maintain dozens of sites, with their backups, patches and security; You make the theme or the plugin others live on | A plugin of yours is installed on more than a hundred thousand sites | You keep the site of a newsroom or a government up on the day everyone visits it
comercio | Online shops and payments | Commerce developer | You sell something online, and it arrives; You connect a test payment and know what happens if it fails half way; You get a real shop taking money, with refunds and taxes; You maintain shops or payment gateways for a living; You make every cent add up, also on the busiest day of the year | A system of yours processes more than a million payments in a day | A country or a community that couldn't take payments online now can, because of you
accesibilidad | Digital accessibility | Accessibility specialist | You go through a page with the keyboard alone and note where you get stuck; You finish an errand with a screen reader and your eyes closed; You fix a real product with disabled people who test it; You audit products and train teams for a living; You get an organization to publish nothing that leaves someone out | Disabled people in several countries use an assistive technology of yours every day | You help write an accessibility standard in force
localizacion | Software localization | Localization engineer | You pull the texts out of a program so it can be translated; You find out why a date, a plural or a surname breaks in another language; You release a product in several languages, one of them written right to left; You run the localization of a product for a living; You decide how a product enters a culture, and not only a language | A language that had no software has it thanks to you | The data you gathered on a language or a country is in the standard every system uses
posicion | Search ranking and web analytics | Web analyst | You explain why one page comes before another in a search engine; You measure what people do on a site without spying on them; A real site gets more visits because of something you changed, and you can prove it; You run the measurement or the ranking of sites for a living; You bring back a site a search engine had punished | A site of yours is first in the world at what it does without paying for ads | You work out how a search engine works inside, and it is confirmed
datos | Data and SQL | Analyst | You query a table with filters and sums; You design a database with no duplicates; You build reports a company uses every day; You move and clean data from several systems without losing any; You design the data platform of a large organization | Thousands of people a day consult a data platform you designed | A book or a course of yours is how others learn SQL
bases | Database administration | Database administrator | You install a database and create users with different permissions; You read an execution plan and know which index is missing; You restore a real backup and check that nothing is missing; You answer for a company's databases, with their backups, replicas and patches; You upgrade a huge database while the company keeps working | You recover data an organization had given up for lost | You look after a critical database for ten years without losing a record
motores | Database engines | Engine builder | You explain what a transaction guarantees and what it doesn't; You write a store that loses nothing if the power goes; You add something to an open engine, and it is accepted; You work on a database engine; You decide how a piece of data is stored so that it is still there in twenty years | You are given permission to write to the code of a widely used engine | An engine you created keeps the data of thousands of organizations
tuberias | Data engineering | Data engineer | You join two sources that call the same thing by different names; A process of yours loads data every day and warns when it fails; You build a real data warehouse others query; You maintain flows that move millions of records without duplicating one; When two reports disagree, you find the step where they parted | Your platform moves more than a petabyte a day | A data tool of yours becomes usual in the trade
negocio | Business intelligence | Business analyst | You turn a boss's question into a figure; You make a dashboard people understand in ten seconds; You publish the indicators a real decision is made with; You run a company's reports, with definitions everyone respects; You remove half the reports, and the company decides better | An analysis of yours changes the course of a large organization, and it shows in its accounts | Your indicators become the ones of a whole sector
visualizacion | Data visualization | Visualizer | You choose the right chart and take away what isn't needed; You spot a chart that deceives and redo it; You publish a visualization others share because they understand it; You design maps, charts or dashboards for a living; You invent a way to show something that had no shape | A visualization of yours changes how the public understands an issue, and the press reprints it | Thousands of people draw their charts with a tool of yours
ciencia | Data science | Data scientist | You explore real data and find something you didn't expect; You tell a cause from a coincidence, with an example of your own; A model or an experiment of yours really decides something; You do it for a living, and say no when the data isn't enough; You see within minutes why a result is too good to be true | You reach the highest rank on a world platform of data competitions | A study of yours changes a public policy or a treatment
busqueda | Search and recommendations | Search engineer | You explain how a word is found among millions of pages in an instant; You set up a search that forgives spelling mistakes; You measure whether the results of a real search get better or worse; You work on the search or the recommendations of a product; You balance what people ask for, what they like and what is good for them | Millions of people use a search engine or a recommender of yours | You publish a search or recommendation method others adopt
calidad | Data governance and quality | Data steward | You find the same customer written in four ways; You write what each column means, and someone else understands it; You clean the data of a real organization without making any up; You decide who may see, change or delete each piece of data; You get departments to argue about decisions, and not about which figure is right | You unify the records of a country, a health system or an entire bank | Other organizations use a catalog or a data standard of yours
mapas | Geographic information systems | GIS specialist | You make a map with your own data and the right projection; You cross two layers and answer a question, such as which district has no clinic; You survey data in the field, and it ends up on a real map; You work with maps, land registers, satellites or routes; A government or a company decides where to build from your analyses | You map a place that was on no map, and those who go to help use it | Institutions in several countries use a mapping program of yours
ia | AI agents | Artificer | You use a model daily and know when it is wrong; You automate a task of yours with an agent; You publish an agent that works outside your computer; You measure it with tests and other people depend on it; You create techniques that others adopt | Thousands of people work every day with an agent you built | A protocol or a method of yours for agents becomes usual in the trade
aprendizaje | Machine learning | Machine learning engineer | You train a model and test it with data it has never seen; You explain why being right 99% of the time can be worth nothing; You train a model for a problem of yours, and it beats a simple rule; You build models used in a product or in research; You know when a problem doesn't need a model | Millions of people use a model of yours | You present work at one of the great conferences of the field, and others build on it
neuronas | Neural networks | Neural network researcher | You explain what a network adjusts when it learns; You program backpropagation from scratch, without a library; You fine-tune a large model with your data and measure whether it really improved; You train networks on several cards or machines for a living; You look at the curves of a training run that is sinking and say why | Other people's models use an architecture or a technique of yours | You train from scratch an open model that is downloaded a million times
vision | Computer vision | Vision specialist | You detect edges or colors in a photo with a program of yours; You recognize objects in a video, and know when it fails; You get a camera to count, measure or read something real; You work on vision for medicine, factories, vehicles or satellites; You make it work in the rain, at night and with a dirty lens | A system of yours catches real diseases, fires or defects in time | A set of images or a method of yours is what everyone measures themselves against
lenguaje | Natural language processing | Computational linguist | You count the words of a text and explain what is lost by doing so; You get a program to tell a complaint from a compliment; You build a real system that searches, summarizes or answers with sources; You work with translation, dialogue or language models; You make it work in a language with very few texts | A language without technology has a translator, a spell checker or a voice thanks to you | Other people's systems use a language method of yours
voz | Speech recognition and synthesis | Speech engineer | You explain how a sound becomes a picture of frequencies; You transcribe a recording on your own machine and separate who is speaking; A system of yours understands or speaks with real people; You work on dictation, synthetic voices, music or sound; You make it understand accents, children and noisy rooms | A synthetic voice of yours gives speech back to someone who had lost it | Thousands of applications use a speech model of yours
generativa | Generative models | Model maker | You generate an image, a sound or a video, and know what makes it fail; You control the result, with the same character and the same style from one time to the next; You deliver real work made with models, and say that it is; You build generative tools or workflows for a living; You decide what must not be generated, and the system prevents it | A work made with tools of yours is exhibited, released or wins a prize | A generative method of yours goes into programs everyone uses
produccion | Models in production | Model operator | You get a model answering another program; You keep the versions of the data, the code and the model together; You notice that a real model got worse because the world changed; You run models with costs, alerts and a way back; You bring the cost of each answer down to a fraction, and nobody notices the difference | A model you run answers more than a hundred million people | A tool of yours for serving models becomes usual in the trade
evaluacion | AI evaluation and safety | Evaluator | You prepare questions with a known answer to test a model; You find a bias or a dangerous answer, and can repeat it; An evaluation of yours stops a bad version from being released; You test, attack or interpret models for a living; Laboratories or governments ask you whether a system is safe | Laboratories compare their models with a test you designed | You discover dangerous behavior in a widely used model, and it is fixed
entrenamiento | Training data | AI trainer | You label a hundred examples, and someone else agrees with you; You write instructions that settle the doubtful cases; You prepare a real data set and measure the disagreements; You work labeling and correcting, or lead those who do; A model improves because you changed the data, and not the model | A whole field uses a data set of yours, made with permission | You win better conditions for thousands of people who label data
embebidos | Embedded systems | Firmware engineer | You make an LED blink and read a sensor with a microcontroller; You make it run for months on a battery; You program a real device that recovers by itself if it hangs; You write firmware for products on sale; You find with an oscilloscope the failure the code didn't explain | A firmware of yours runs on more than a million devices | Other manufacturers use a real-time system or a board of yours
iot | Internet of things | Sensor integrator | You measure something at home and see it on your phone; You connect several sensors that keep measuring when the internet goes down; You install a real network of devices, in a field, a warehouse or a clinic; You maintain thousands of devices that are updated remotely; You design devices nobody can turn into a way in | A sensor network of yours warns a region before a disaster | A protocol or a platform of yours connects devices of many brands
industrial | Industrial automation | Automation technician | You explain what a PLC does with a ladder diagram; You program the start, the stop and the emergency lock of a motor; You start up a real machine or line; You maintain plants, water, energy or buildings, with their PLCs, SCADA and networks; You modernize a thirty-year-old plant without stopping production | You automate a dangerous process, and nobody risks their life in it again | Other plants follow your standard or your control library
robotica | Robotics | Roboticist | You build a robot that follows a line or avoids an obstacle; You get an arm or a cart to the exact point; You program a robot that does a real task with people nearby; You work on factory, medical or farm robots, drones or humanoids; You make it work outside the laboratory, in the mud and without you | A robot of yours works where a person can't go, such as another planet or the bottom of the sea | You win a world robotics championship
controladores | Device drivers | Driver developer | You explain what a driver does between the device and the system; You read a device's data sheet and talk to it byte by byte; You write a driver, and the device works; You maintain drivers of real products on several systems; You get an undocumented device working just by watching it | A driver of yours ships inside an operating system | A whole family of devices works on free software thanks to you
criticos | Safety-critical software | Functional safety engineer | You explain what happened in a famous accident caused by a program; You list how a device can fail and whom each failure harms; You write or test code under an aviation, medical, rail or energy standard; You work on systems where a mistake costs lives; You sign that a system is safe, and answer for that signature | A system of yours flies, beats or brakes for years without causing an accident | You help write the safety standard of a sector
vehiculos | Vehicle software | Vehicle engineer | You read the fault codes of a car and understand what they say; You listen to a vehicle's internal network and find the signal of a door; You program a module or an autopilot, and it really moves; You work on cars, motorcycles, drones, ships, trains or aircraft; You answer for a function already out on the road | A function of yours prevents crashes in vehicles on sale | A vehicle with your software drives itself along a route none had covered
cajeros | Cash machines and points of sale | Payment technician | You explain what happens between the tap of the card and the receipt; You install a till with its printer, its reader and its drawer; You get a real shop taking money, and the till balances at closing; You maintain cash machines, terminals or tills in many branches; You make it possible to keep charging without internet and without power | You bring electronic payments to a place that only had cash | You stop a fraud that had already reached thousands of terminals
redes | Networking | Network engineer | You explain what an IP address is and fix your Wi-Fi; You design a local network and work out its subnets; You build that network with real equipment, VLANs and a firewall; You run the network of several sites; You design carrier or data center networks | You earn the highest certificate of the trade, the one with a practical exam that lasts all day | A network of yours stays up in the disaster that brought down the others
inalambricas | Wireless networks | Wi-Fi specialist | You move a router or change its channel and measure the difference; You survey the coverage of a house or an office; You install a real network people walk through without being cut off; You design Wi-Fi for hospitals, stadiums, campuses or warehouses; You find with an analyzer the interference nobody could see | You connect a community without internet, and it keeps the network going itself | You give Wi-Fi to more than fifty thousand people at once in one place
telecom | Telecommunications | Telecommunications engineer | You explain how a call finds your phone among millions; You tell whether a call fails because of coverage, congestion or the exchange; You help install or extend a real mast, link or exchange; You run mobile, satellite or fixed networks; You plan how the network of a whole region grows | You bring a signal for the first time to a territory that had none | A proposal of yours goes into a world telephony standard
cableado | Cabling and fibre optics | Network installer | You make up a network cable, and it passes the test; You tidy a rack people were afraid to open; You cable a real building, certified and with every point labeled; You splice fibre, lay cable or work on poles and ducts; You say how many meters away the break is without opening the trench | You help lay or repair a submarine cable or a country's backbone | You rebuild the communications of a city after a disaster
internet | Internet routing | Internet engineer | You follow the path of a packet to another continent; You explain how DNS finds a name, and how it can lie; You connect a real network to two providers, and if one fails nobody notices; You run BGP, DNS or the network of a provider or an exchange point; You detect and stop a hijacked route with half the network down | You keep running a root server or an exchange point a country depends on | A document of yours is part of the Internet standards
protocolos | Network protocols | Protocol designer | You open a traffic capture and recognize who greets whom; You program a client from the protocol's specification alone; You get two real programs of different brands to understand each other; You design or maintain protocols for a living; You find what a specification left ambiguous, and settle it in writing | Millions of devices speak a protocol of yours | A flaw you found in a protocol makes the whole world change it
distribuidos | Distributed systems | Distributed systems engineer | You explain why two machines can't be sure of the time; You make a program carry on even if a message arrives twice; You spread a real service over several machines and switch one off without warning; You run systems with replicas, queues and agreement between nodes; You decide what to give up when the network splits, and why | Thousands of organizations use a distributed system of yours | You publish a consensus or replication method others build
cadenas | Blockchains | Blockchain developer | You explain what a blockchain solves and what it doesn't; You write a smart contract and try it on a test network; You publish a real, audited one that moves value; You develop or audit chains, wallets or contracts for a living; You say when a database was enough | A protocol of yours holds large sums for years and nobody steals them | You discover a flaw that would have emptied other people's funds, and you report it
telefonia | Telephony and video calls | Communications engineer | You explain why a call over the internet breaks up or echoes; You set up an exchange with extensions and a voice menu; You move the phones of a real office to the internet without losing the number; You maintain exchanges, call centers or meeting rooms; You design a company's communications across several countries | Millions of people use a calling program of yours | You keep up an emergency line that never stops answering
streaming | Video streaming | Video engineer | You explain why a video drops in quality instead of stopping; You go live without the voice and the picture drifting apart; You launch a real video or camera service; You run broadcasts, codecs or delivery networks; You prepare a live event with millions of people watching | A broadcast of yours sets an audience record and doesn't go down | Your code is part of a codec or a video tool everyone uses
cientifica | Scientific computing | Computational scientist | You simulate something simple, such as a pendulum or an epidemic, and compare it with reality; You explain why 0.1 plus 0.2 isn't exactly 0.3; Your code produces the results of a published paper, and someone else can repeat them; You write programs for physics, climate, chemistry or engineering for a living; You say how wrong a simulation can be | Thousands of papers cite a scientific library of yours | Your code takes part in a discovery that goes round the world
supercomputo | Supercomputing | Supercomputing engineer | You send a job to a cluster's queue and get the result back; You measure how much faster it runs on twice the machines, and explain why it isn't double; You parallelize a real program over several nodes; You run or program clusters for others; You make a calculation of months finish in days | A machine you built or run is on the list of the five hundred fastest in the world | You receive a world prize in supercomputing
gpu | GPU programming | GPU programmer | You explain what a graphics card does well and what it does badly; You move a calculation to the card and measure whether it was worth it; You speed up a real program ten times or more; You write GPU code for science, images, AI or finance; You get out of the card almost everything its maker promises | Other people's programs use a computing library of yours | You do on a single card what used to need a room of servers
bioinformatica | Bioinformatics | Bioinformatician | You compare two sequences and say how they are alike; You look up a gene in a public database and understand its entry; You process real sequencing data from beginning to end; You work with genomes, proteins or epidemics; Biologists design the experiment with you, and don't call you afterwards | An analysis of yours identifies a variant or a pathogen, and saves lives | Everyone analyses one kind of biological data with a program of yours
clinica | Health informatics | Health informatician | You explain why two hospitals don't understand each other though they store the same things; You follow a test from the sample to the doctor's screen; You install or adapt a real system in a clinic, with its staff; You maintain medical records, images or laboratories, and how they are exchanged; You redesign a screen so that nobody gives the wrong dose | A system of yours carries the health of a whole region | An alert of yours prevents deaths, and a study confirms it
finanzas | Quantitative finance | Quantitative analyst | You work out how much a portfolio can lose in a bad month; You test a strategy on past data without cheating yourself; You launch a real pricing, risk or credit model; You program trading, risk or valuation for a living; You say the model no longer holds before it costs money | A model of yours survives a crisis that sank others | The markets use a risk or pricing method of yours
optimizacion | Optimization | Optimizer | You state a problem with its goal and its limits; You solve with a tool a timetable or a route better than by hand; A real organization saves time, fuel or money with your model; You work on routes, shifts, energy, cutting or stock; You find the constraint nobody had said out loud | A model of yours moves an airline, a power grid or a country's aid every day | Your program solves cases that had gone unsolved for years
criptografia | Cryptography | Cryptographer | You explain what a public key is without formulas; You decipher a badly encrypted message; You use an encryption library properly in a real program, inventing nothing; You design, program or review cryptography for a living; You find the flaw in a scheme that looked right | An algorithm of yours becomes a standard | You break a cipher that was in use, and the world drops it
gemelos | Digital twins | Twin modeler | You model a real object with its measurements and check that it matches; You connect a model to a sensor, and it moves with it; A twin of yours of a machine, a building or a farm is used to decide; You work with BIM, industrial simulation or digital cities; You try in the twin what would be dangerous to try in the plant | The twin of a city, a port or a whole network runs on your work | Your twin predicts a serious failure, and it is avoided
juegos | Video game programming | Game developer | You make a small game, and someone else finishes it; You make a game in a weekend, at an event, and hand it in; You publish a complete game with menus, sound and saved games; You work on games that are sold; A team builds on your systems without breaking them | A game of yours sells more than a hundred thousand copies | A game of yours wins an international award
graficos | Computer graphics | Graphics programmer | You draw a triangle on the screen and explain every step; You write a ray tracer with shadows and reflections; An effect of yours runs at sixty frames a second in a real program; You program images for film, games, medicine or design; You say what an image lacks to look real, and add it | Films or games everyone has seen use a technique of yours | You present your work at the world's largest graphics conference
motorjuego | Game engines | Engine engineer | You write the loop of a game that runs the same on a slow machine; You program your own collisions, and nobody walks through walls; A finished game runs on your engine; You maintain an engine or the tools of a studio; You decide what fits in sixteen milliseconds and what doesn't | Studios you don't know publish games with your engine | You bring to a console a game everyone said wouldn't fit
multijugador | Online play | Online game engineer | You make a game for two on the same network; You explain why, with lag, both think they shot first; You launch real online matches, and they feel fair; You maintain servers, matchmaking or defences against cheaters; You hold up a launch with everyone coming in at once | A hundred thousand people play at once on a system of yours | An online game you keep running is still alive ten years later
inmersiva | Virtual and augmented reality | Maker of realities | You make a scene people walk through with a headset; You place a virtual object on a real table, and it stays put; You publish an experience that makes nobody dizzy; You work on virtual or augmented reality for games, medicine, industry or teaching; You design how to touch something that doesn't exist | Surgeons, pilots or firefighters train with a system of yours | Others copy a way of interacting you invented
audio | Audio programming | Audio programmer | You generate a tone with a program and change its timbre; You write an effect, such as an echo, that doesn't crackle; You publish an instrument or an effect a musician uses; You work on audio for music, games, film or devices; You hear a flaw and know which part of the code it is in | An instrument of yours is on records everyone knows | A sound tool of yours becomes usual in studios
emulacion | Emulation and old machines | Archaeologist of machines | You get a thirty-year-old program running on your computer; You program a simple emulator, and it runs a game; You bring an old computer back to life with its own parts; You maintain emulators, ports or collections; You explain how a machine nobody documents any more used to work | A machine or a program thought lost works again because of you | An emulator of yours is the reference for preserving a system
arte | Creative coding | Digital artist | You make a drawing that comes out different every time; An image or a sound of yours responds to whoever looks at it; You exhibit or publish a work made with code; You are commissioned installations, visuals or generative pieces; Other artists learn from your code | A work of yours enters a museum's collection | You win one of the great competitions of the demoscene
letras | Digital type and Unicode | Letter engineer | You explain why strange signs sometimes appear instead of accents; You change a font or add a character to it; You publish a font that installs and reads well; You produce fonts, keyboards or text engines for a living; You solve scripts that join, stack or run from right to left | A script that didn't exist on computers can be typed thanks to you | A font of yours ships inside an operating system
erp | Business management systems (ERP) | Business systems consultant | You follow an order through the system from the moment it comes in until it is paid; You configure a purchasing, stock, payroll or sales module; You take part in a real company's launch; You implement or maintain business systems for a living; You say no to a custom change, and are thanked for it later | You launch a company of thousands of people on the promised date | Hundreds of companies use a module of yours
clientes | Customer systems (CRM) | CRM administrator | You follow a customer from the first question until they come back; You create fields, views and alerts a team uses; You move the salespeople's sheets and memory into a real CRM; You administer or develop an organization's CRM; You halve what has to be filled in, and the data gets better | A system of yours carries a company's customers in many countries | Thousands of companies install an extension of yours
central | Mainframe and COBOL | Mainframe programmer | You explain why banks still use mainframes; You read a COBOL program and say what it calculates; You change a real nightly run, and the next morning everything balances; You maintain the central systems of a bank, an insurer or a government; You are one of the few people who understand a system a country depends on | You migrate a decades-old central system without losing an account | You are sought from another country to save a system nobody understands any more
hojas | Spreadsheets | Spreadsheet wizard | You use formulas, filters and a pivot table; You make a sheet someone else can use without breaking it; A sheet of yours runs something real, such as a payroll, a stock or a budget; You build models with macros or queries for an organization; They send you the file nobody understands, and you find the wrong cell | You reach the final of a world spreadsheet championship | You find in someone else's sheet a mistake that changes a decision worth millions
oficina | Office automation | Automator | You get a form to warn the right person by itself; You connect two programs and stop copying and pasting; A real office process runs by itself, and someone finds out if it fails; You automate offices for a living, with robots, workflows or no-code tools; First you remove the step that isn't needed, and then you automate the rest | You give an organization back thousands of hours a year, measured | Tens of thousands of people use a workflow or an add-on of yours
banca | Banking and insurance systems | Banking engineer | You explain why a transfer can take a day; You record a movement with its debit and its credit, and it balances; You work on a real change to accounts, loans, policies or payments; You maintain the core of a bank, an insurer or a wallet; You close the year without a cent of difference | You launch the instant payments of a country or a large bank | A system of yours gives millions of people their first account
integracion | Systems integration | Systems integrator | You pass data from one program to another without typing it; You explain what to do when the other system doesn't answer; You connect two real systems with different owners; You maintain a company's connections with its suppliers and customers; You draw on one sheet how a hundred systems talk | You connect institutions across a country that didn't talk to each other | A sector adopts an exchange format of yours
publico | Digital government | Digital reformer | You do an errand online and note where people get lost; You redesign a form, and someone who never could now finishes it; You launch a public service people really use; You work on systems for the State, a city, elections or humanitarian aid; You turn an errand of months into one of minutes | Most of a country uses a service of yours | Other countries copy what you did
educativa | Educational technology | Learning technologist | You set up an online course, and someone finishes it; You make an activity that teaches, and doesn't just entertain; You launch the real platform of a school or a company; You develop or run learning platforms; You measure whether people learned, and not how much they clicked | More than a hundred thousand people learn with something of yours | You bring digital teaching to schools without internet
documentos | Document management | Records manager | You sort a team's files, and everyone finds them; You define who may see, sign and delete each document; You digitize a real archive, and it can be searched by its text; You run an organization's documents, or the electronic evidence of a trial; You prove that a document hasn't changed since the day it was signed | You digitize the archive of a nation or a centuries-old institution | A system of yours keeps the documents millions of people depend on
sistemas | System design | Architect | You draw the parts of an app and how they talk to each other; You explain why you choose a database or a queue; You design a system that others build; Your design survives failures and heavy traffic; You define the architecture of a large company | A design of yours is still in use ten years later, a hundred times bigger than when it was born | An architecture pattern or book of yours is taught in other countries
requisitos | Systems analysis | Systems analyst | You ask until you find out what the person needs, and not what they asked for; You write a requirement that can be checked; A real system is built from your analysis; You analyze processes and systems for a living; You find out in one meeting what would have sunk the project | A system you defined works for a country or a whole sector | You stop an organization from spending a fortune on the wrong system, and it is shown
pruebas | Software testing | Tester | You report a bug so that anyone can repeat it; You write automatic tests that fail when they should; A test of yours stops a bad version of a real product; You lead or automate the quality of a product; You look at the design and know where it will break | Thousands of teams use a testing tool of yours | You answer for years for a product with millions of users, without a single version recalled
revision | Code review | Reviewer | You read someone else's change and find a bug; You explain what to improve without offending anyone; Your reviews prevent failures in a real program; You review a team's work every day; A whole team writes better because of what it learned from your reviews | Your approval is needed to get into a widely used open project | Other companies follow your style or review guide
rendimiento | Performance | Performance engineer | You measure before you optimize; You find with a profiler the line that eats the time; A real program runs twice as fast, and you prove it; You work on the speed, memory or cost of large systems; You explain why one request in a million takes so long | An improvement of yours saves thousands of servers | A measuring method or tool of yours becomes usual in the trade
legado | Legacy code | Restorer | You change something in a program you didn't write, and nothing breaks; You surround with tests a piece of code nobody wanted to touch; You modernize a real system piece by piece while it stays in use; You maintain or migrate old systems for a living; You explain why a decision made twenty years ago was reasonable | You retire without incident a system everything depended on | A system you inherited almost dead lives ten more years
entrega | Continuous delivery | Release engineer | You release with a single command, and not with a list of steps; Every change is built and tested by itself; A real team releases in mid-afternoon without fear; You maintain the delivery chain many teams use; You roll back in seconds, and people never find out | You prepare the versions of a system millions of people install | Thousands of teams release with a tool of yours
bibliotecas | Libraries for programmers | Library author | You publish a package, and someone else installs it; You change it inside without breaking those who use it; You answer strangers who depend on your library; You maintain libraries or development kits for a living; You retire a function with years of notice, and nobody is left stranded | A library of yours is downloaded more than a million times a week | Your way of solving something goes into the standard library of a language
documentacion | Technical writing | Technical writer | You write a README others can start from without asking you; You explain a hard idea with an example that works; You document a real product, and the questions go down; You write manuals, guides or references for a living; You find out the product is wrong because there is no way to explain it | A generation learns from a manual or a book of yours | The documentation of a widely used project is your work
herramientas | Tools for programmers | Toolmaker | You automate a step you kept repeating while programming; You make an extension for your editor; A real team uses a tool of yours every day; You work so that others program better and faster; You remove obstacles others no longer saw | Hundreds of thousands of programmers open a tool of yours every day | Others copy an idea your tool introduced
soporte | Technical support | Support technician | You solve someone else's problem over the phone, patiently; You ask just enough to know if it is the machine, the network or habit; You handle real cases, and they stay written down for the next person; You work on a help desk or in the field; You get what nobody else can solve, and you find the cause and not just the patch | You halve the cases of a large organization because you remove their causes | You set up a company's support in several countries and languages
tecnico | Hardware workshop | Workshop technician | You open a machine and close it with no screws left over; You replace a screen, a battery or a connector, and it works again; You fix customers' machines, and they pay you; You live by repairing phones, computers, printers or consoles, or by running an internet café; You repair the board the manufacturer sent to the bin | Workshops around the world use a schematic, a part or a guide of yours | You give thousands of machines another life for people who had none
administracion | Server administration | System administrator | You install a server at home, and it stays on; You give each user just the permission they need; You maintain real servers with patches, backups and alerts; You answer for an organization's servers; You inherit a hundred undocumented servers and put them in order | You keep up the infrastructure of a project or a public service everyone uses | You bring back the servers of an organization that had lost everything
directorio | Accounts, mail and digital office | Digital office administrator | You create accounts, groups and folders with the right permissions; You get an email to stop landing in spam, and know why it did; You bring real people in and out without leaving doors open; You run an organization's directory, mail and devices; You close a dangerous access without stopping anyone's work | You move thousands of people from one system to another, and on Monday they all work | You answer for the accounts of more than a hundred thousand people
nube | Cloud | Cloud administrator | You set up a server and log in over SSH; You publish an app with its own domain and HTTPS; You manage a company's access, backups and patches; You design automated infrastructure that survives failures; You answer for platforms with millions of users | A whole cloud region goes down, and nobody notices anything on your platform | A large cloud provider names you among its recognized experts in the world
contenedores | Containers | Container engineer | You put a program in a container, and it runs the same on another machine; You start several services together with a single file; A real service runs on an orchestrator that restarts it if it falls; You run clusters for other teams; You know when an orchestrator is too much, and you remove it | You run thousands of nodes a huge company lives on | Your code is part of a widely used container engine or orchestrator
infraestructura | Infrastructure as code | Platform engineer | You describe a server in a file, and it creates itself; You delete the environment and bring it back identical; The real infrastructure of a team lives in a repository; You give other teams a platform where they serve themselves; You bring up the whole company in another region from scratch | You rebuild an organization after a disaster from its repositories alone | Thousands of teams use an infrastructure module or tool of yours
fiabilidad | Site reliability | Reliability engineer | You say with a number what it means for a service to work well; You write the analysis of an outage without blaming anyone; You are on call for a real service and bring it back at dawn; You decide how much risk can be taken before slowing the changes; You prepare others for outages that haven't happened yet | You lead the recovery from an outage that made the news | A service of yours in massive use goes years without falling
monitoreo | Monitoring | Lookout | An alert of yours comes before the complaint; You tell the symptom from the cause on a chart; A dashboard of yours explains a real outage; You run an organization's metrics, logs and traces; You switch off half the alarms, and more problems are caught | A monitoring tool of yours watches over systems around the world | An alert you designed prevents a real disaster
respaldos | Backup and recovery | Keeper of the backups | You have three copies, and one is far away; You restore a deleted file, and it is the right one; You really rehearse the loss of a real system; You answer for an organization's copies and disaster plan; You promise how much is lost and how long it takes, and you keep it | You bring back to life an organization encrypted by kidnappers, without paying them | Your plan is used in a real disaster, and people keep working
virtualizacion | Virtualization | Virtualization administrator | You run another system inside yours; You take a snapshot, break it and go back; You put several real servers into one, and nobody notices; You run an organization's virtual desktops or servers; You move a running machine from one building to another | You give a desktop to more than ten thousand people from your servers | Your code is part of a hypervisor everyone uses
centros | Data centers | Data center technician | You explain why a server room is cold and noisy; You mount a server in a rack and label its cables; You replace a part without switching off a real machine; You run the power, the cooling and the equipment of a data center; You design a room that lasts days without power | A data center of yours sets an efficiency record | You keep it on through a hurricane, an earthquake or a war
servicios | IT service management | Service manager | You tell an incident, a problem and a change apart, with examples of your own; You write a service agreement that can be kept; You launch a real catalog or change control; You answer for an organization's service levels, assets or capacity; You remove paperwork, and the service gets better | A service you run looks after more than a hundred thousand people and keeps its promises for years | Your way of managing services is taught in other organizations
seguridad | Cybersecurity | Sentinel | You use a password manager and two-factor login everywhere; You audit a website and find common flaws; You fix real vulnerabilities in production; You do an authorized penetration test, with a report; You discover new flaws and publish them with their CVE | A flaw you discovered forces millions of machines to be updated | You win one of the great world security tournaments
intrusion | Penetration testing | Authorized attacker | You solve challenges in a laboratory made to be attacked; You explain why, without written permission, it is a crime; You get into a real system, with authorization, and deliver a report that helps; You test the networks, buildings or clouds of companies that hire you; You imitate an enemy for months without the defense seeing you | You get, in a public contest, the access the manufacturer thought impossible | Defenders around the world are taught a technique of yours
aplicaciones | Application security | Security engineer | You explain how a text box can empty a database; You find the common flaws in a practice application; A real program is released without the flaw you saw in its design; You review code, dependencies and designs for a living; You make the safe way the most comfortable one for the team | You are among the first in the world on a bug bounty program | A defense of yours comes switched on in a browser or a language
vigilancia | Defense and monitoring (SOC) | Defense analyst | You tell a clumsy user from an attacker in a log; You write a rule that detects an attack, and test it; You investigate real alerts and close the false ones with reasons; You work in a security operations center; You find an intruder who hadn't set off a single alarm | You drive a known group of attackers out of a large network | Defenders around the world use your detection rules
incidentes | Incident response | Digital firefighter | You know whom to call and what not to switch off in the first hour; You rebuild in order what an attacker did, in an exercise; You help contain a real incident; You respond to incidents for a living; You lead the crisis with engineers, lawyers, press and owners | You pull through a hospital, a power grid or a country under attack | Your work leads to the arrest of those responsible
forense | Digital forensics | Digital forensic expert | You recover a deleted file and explain why it was possible; You copy a disk without changing a bit, and prove it; You analyze a computer or a phone in a real case; Your reports are used in trials or investigations; You defend your findings against the other side's expert | A finding of yours solves a case that had been open for years | Courts in several countries accept a forensic method or program of yours
malware | Malware analysis | Malware analyst | You explain the difference between a virus, a worm and ransomware; You watch a sample on an isolated machine, and it doesn't get out; You find out whom a real sample talks to and what it is after; You analyze malicious programs for a living; You name a new family and explain where it comes from | You make the tool that gives victims their files back for free | You help take down a network of infected machines in several countries
inversa | Reverse engineering | Decipherer | You find out what a program does without its code; You find the answer to a challenge inside the binary; You document a real format or program nobody had explained; You take programs or devices apart for a living; You read code someone tangled on purpose | You open a closed format or device, and others build on your work | A reverse engineering tool of yours becomes usual in the trade
amenazas | Threat intelligence | Intelligence analyst | You check with open sources where a news photo was taken; You keep apart, in writing, what you know and what you suppose; A report of yours changes what an organization protects first; You follow groups of attackers, frauds or campaigns for a living; You see a group's next move coming | You uncover an espionage, fraud or propaganda operation, and it is confirmed | An open-source investigation of yours reaches an international court
identidad | Identity and access | Identity engineer | You explain the difference between saying who you are and what you may do; You add sign-in with another account to a program, and understand every step; A real company gets into everything with a single protected account; You design access, permissions and sign-in without passwords; You remove permissions left over for years, and nobody is locked out | You give millions of people a safe digital identity | You help write an identity standard
cumplimiento | Risk and audit | Systems auditor | You list what you could lose and how much it would hurt; You check whether a policy is followed or only written; You prepare or pass a real audit; You run risks, audits or certifications for a living; You convince the management to pay for something that may never happen | An authority holds up as an example the program you run | An audit of yours changes the rules of a sector
humana | Social engineering | Deception specialist | You recognize the tricks used to rush you; You explain a new scam to your family before it reaches them; You run an authorized simulation in a real organization, without humiliating anyone; You test and train people for a living; You change a culture, and people speak up instead of hiding the mistake | Your campaign brings down the scams of a bank or a country, with figures | Research of yours on deception is quoted across the trade
abuso | Moderation and safety | Moderator | You moderate a small community with clear rules; You tell an annoying opinion from harassment; You decide real cases and explain each decision; You work in moderation, against fraud or protecting minors; You write the rules thousands of moderators use, and you look after them too | You take down a fraud or exploitation ring that worked on a platform | You measurably reduce the harm on a platform with millions of people
producto | Product management | Product manager | You say in one sentence what problem a product solves, and for whom; You talk with ten users before deciding; You decide what goes into a real version and explain what is left out; You run a product for a living; You remove a feature the team loves because nobody uses it | A product you led changes the habits of millions of people | A product of yours starts from zero and comes to support a company
experiencia | User experience design (UX) | Experience designer | You watch someone use something and bite your tongue so as not to help; You draw a journey on paper, test it and change it; A real product gets better because of something you saw in a test; You design or research experiences for a living; You stand up for the people who use the product when they aren't at the table | Others copy a way of using software you invented | Hundreds of teams use a design system of yours
equipos | Engineering management | Engineering manager | You help someone get unstuck without taking the keyboard; You split a big job into pieces several people can do; You guide a team through a real project that gets delivered; You manage people for a living, and give bad news face to face; Your team works just as well when you aren't there | People you trained now lead technology in other organizations | You lead more than a hundred engineers for years
proyectos | Software projects | Project manager | You estimate a task, get it wrong and learn by how much; You keep a board that shows the truth; You deliver a real project without sleepless nights at the end; You run projects or agile teams for a living; You see in the second week what others would see in the sixth month | You rescue a huge project everyone had given up on | You deliver on time a system a country depends on
ti | Technology leadership | Technology director | You take stock of the machines, licenses and contracts of a small place; You compare buying, renting and building, with numbers; You run the real budget of a technology department; You lead an organization's technology; You tell the management what can't be done, and what can | You transform a large organization, and its figures show it | You receive your country's highest recognition for leading technology
consultoria | Consulting and self-employment | Consultant | You explain to someone outside the trade what they need and what it costs; You write a proposal with its scope, its dates and what it doesn't include; You deliver a real project to a client, and they pay you; You live from your own clients, or advise in a consultancy; You turn down a good contract because it wouldn't have helped the client | You build a software company of more than fifty people | You are called from other countries by name
ventas | Technology sales | Sales engineer | You show a program in ten minutes, and people see what it is for; You find out the problem before you talk about the product; You close a real sale the technical team can deliver; You sell technology or prepare proposals for a living; You tell a customer not to buy, and they come back because of it | You open a market or a whole country for a product | You win and deliver a contract twenty others wanted
libre | Free and open source software | Maintainer | You report a bug in an open project, with the steps to repeat it; A change of yours is accepted into a project that isn't yours; You publish a project and help people you don't know; You maintain an open project others depend on; You hand out the keys so that the project lives without you | A free project of yours is a part of thousands of products | You are elected to one of the great free software foundations
estandares | Standards | Standards editor | You read a specification and tell what is required from what is advised; You report an ambiguity in a standard, and it is corrected; You take part in the working group of a real standard; You represent a company or a country on a committee; You get rivals to sign the same document | The whole world uses a standard you edited | You chair the committee of an international standard
docencia | Teaching computing | Computing teacher | You help someone write their first program; You explain the same thing in three ways until one works; You give a real course or workshop from beginning to end; You teach in a school, a university or an academy; Other teachers give classes with your materials | A course or a language of yours for learners reaches more than a million people | Students of yours from a school without means win an international olympiad
investigacion | Computing research | Researcher | You read a scientific paper and explain what it adds; You repeat someone else's experiment, and say whether it works; You publish a paper reviewed by others; You research for a living, in a university or a company; You lead a group and train other researchers | A paper of yours receives the prize given ten years later, when it is known what it was worth | You receive one of the world's highest distinctions in computing
comunidad | Community and outreach | Advocate | You teach something you learned, in a talk, a video or an article; You organize a meetup, and people come back; You answer strangers' questions for months, and it helps them; You work in community or outreach for a living; You open the door to people who didn't feel invited | A conference or a community you founded gathers thousands of people every year | A generation enters the trade through a channel, a book or a blog of yours
preservacion | Digital history and preservation | Digital archivist | You tell where something you use every day comes from, with names and dates; You recover files from a disk or a format nobody opens any more; You preserve something real with its context, such as code, sites, games or mail; You work in an archive, a museum or a digital library; You decide what is kept when not everything fits | You save a collection that was going to disappear, and today it can be consulted | Libraries and archives in several countries keep their holdings with a system of yours
mecanografia | Typing | Typist | You type without looking at the keyboard; You type 60 words per minute; You type 90 words per minute; You type 120 words per minute; You compete | You pass 180 words per minute in an official test | You win a national or world championship
videojuegos | Video games | Gamer | You finish a hard game; You pass 200 hours in a competitive one; You master games of different genres; You reach the top rank of a competitive game; You win a tournament with prize money | You win a world championship | You hold a record that thousands have tried to beat
reparacion | PC repair | Technician | You replace memory or a drive on your own; You diagnose someone else's PC and get it running; You do professional tech support; You repair boards with a soldering iron; Other technicians send you the impossible cases | Your guides or videos teach thousands to repair instead of throwing away | You get a rule passed that protects the right to repair
`,
  links: `
mecanografia *digital typing without looking
reparacion *digital restart first, open it later
videojuegos *digital losing the fear of the machine
videojuegos *ajedrez strategy
mecanografia *piano independent fingers
reparacion *impresion3d making the part nobody sells
reparacion *electricidad working without getting a shock
videojuegos mecanografia reflexes
programacion algoritmos thinking before writing
programacion depuracion half of the trade
programacion versiones being able to go back
programacion terminal the oldest toolbox
programacion datos storing information
programacion ia building agents
programacion sistemas from code to blueprint
programacion seguridad code without holes
programacion compiladores what becomes of what you write
programacion servidores where the program runs
programacion web what people see
programacion hojas formulas are already programs
programacion docencia you understand it by teaching it
programacion *digital from using it to commanding it
programacion *matematicas logic
programacion *electronica giving orders to metal
programacion mecanografia speed at the keyboard
programacion *ingles the documentation
algoritmos teoria how fast it can be
algoritmos rendimiento another structure, another world
algoritmos optimizacion finding the best without trying everything
algoritmos *matematicas counting and proving
algoritmos *ajedrez working out variations
teoria formales proving with logic
teoria compiladores grammars and automata
teoria criptografia what is hard is useful too
teoria *filosofia the limits of what can be known
versiones revision every change gets read
versiones libre working with strangers
versiones entrega from a change to a version
terminal administracion handling a hundred machines at once
terminal operativos talking to the system
depuracion rendimiento measuring instead of guessing
depuracion legado understanding what someone else wrote
depuracion inversa reading without the code
depuracion monitoreo following the trail
etica evaluacion what harm a model can do
etica accesibilidad whom we leave out
etica abuso setting limits
etica *filosofia what should be done
etica *ley-tecnologia what the law reaches and what it doesn't
arquitectura chips from the plan to silicon
arquitectura ensamblador the machine's own language
arquitectura gpu thousands of simple cores
arquitectura operativos who shares out the machine
arquitectura centros the machine in its room
chips embebidos logic made to measure
chips *electronica from the board to the chip
chips *fisica electrons in their place
ensamblador inversa reading what is left
ensamblador compiladores what comes out at the end
ensamblador emulacion imitating instruction by instruction
operativos controladores the system and its devices
operativos virtualizacion one system inside another
operativos contenedores isolating without another machine
operativos concurrencia many things at once
compiladores herramientas analysing in order to help
concurrencia distribuidos from many threads to many machines
concurrencia gpu thousands of threads
concurrencia servidores serving everyone
formales criticos proving before flying
formales chips verifying before manufacturing
formales *matematicas proofs
cuantica criptografia the keys that would fall
cuantica *fisica superposition and noise
cuantica cientifica simulating nature
web servidores the two halves of a product
web experiencia from the idea to the screen
web accesibilidad so that anyone can use it
web contenido sites others edit
web graficos drawing in the browser
web *diseno interfaces
servidores datos what lies behind
servidores integracion an API for every neighbor
servidores contenedores packing and publishing
servidores aplicaciones not trusting what comes in
moviles web the same idea on another screen
moviles experiencia everything fits under a thumb
moviles iot the control in your hand
escritorio audio whole studios in a window
escritorio herramientas where the day is spent
escritorio moviles installing and updating
contenido posicion so that people find it
contenido comercio from a visit to a sale
comercio banca where the money goes
comercio cajeros the shop on the street
comercio *vender the counter
accesibilidad voz hearing and dictating
accesibilidad *senas another way of listening
localizacion letras each language, its signs
localizacion lenguaje translating for real
localizacion *interpretacion carrying the meaning
posicion busqueda the other side of the search engine
posicion negocio what works and what doesn't
datos bases who looks after them
datos tuberias who moves them
datos negocio from the table to the decision
datos erp where data is born
datos ia what a model learns from
datos *estadistica finding the pattern
datos *economia measuring a country
bases motores knowing what happens inside
bases respaldos what must never be lost
motores algoritmos trees that live on a disk
motores distribuidos one database on many machines
tuberias calidad rubbish in, rubbish out
tuberias produccion feeding a model
negocio visualizacion understood at a glance
negocio hojas where every report starts
negocio requisitos understanding the question
visualizacion mapas data with a place
visualizacion *diseno shape and clarity
ciencia aprendizaje from explaining to predicting
ciencia visualizacion looking before calculating
ciencia *estadistica not fooling yourself
busqueda lenguaje understanding what is asked
busqueda aprendizaje learning people's taste
calidad clinica one patient, one record
calidad cumplimiento who saw what
calidad *ley-datos data has an owner
mapas vehiculos knowing where it is
mapas *geografia the world in layers
ia lenguaje the engine of an agent
ia evaluacion knowing whether it works
ia oficina handing over the routine
ia herramientas programming with help
ia *psicologia how a mind thinks
aprendizaje neuronas layers and more layers
aprendizaje produccion from the notebook to the world
aprendizaje *matematicas slopes and matrices
neuronas gpu no cards, no network
neuronas vision seeing with layers
neuronas *biologia the original idea
vision robotica seeing in order to move
vision clinica a second look
vision *fotografia light and lens
lenguaje voz from the word to the sound
lenguaje entrenamiento well-chosen examples
voz audio waves
voz telefonia answering by itself
generativa graficos two roads to an image
generativa arte another material for the work
generativa *video from the idea to the clip
produccion contenedores the model, packed
evaluacion entrenamiento what it is measured with
embebidos controladores talking to the device
embebidos iot the device and its network
embebidos *electronica the board under the program
iot inalambricas without cables
industrial robotica arms on the line
industrial seguridad a plant can be attacked too
industrial *electricidad motors and panels
robotica *mecanica gears and motors
robotica inmersiva moving in a space
criticos vehiculos braking every time
criticos clinica that it never fails
criticos pruebas testing what can't fail
vehiculos *conducir who has the wheel
cajeros tecnico tills get repaired too
redes inalambricas the same network, without the cable
redes cableado what is behind the wall
redes internet from your home to the world
redes protocolos the language of each packet
redes nube everything is a network
redes seguridad closing ports
redes soporte it is almost always the network
redes reparacion diagnosis
redes *electricidad cabling
inalambricas telecom waves and licenses
telecom telefonia from the mast to the voice
cableado centros thousands of cables in order
internet distribuidos nobody rules, and it works
internet estandares coming to an agreement
protocolos estandares writing it down for everyone
protocolos inversa understanding what nobody explained
distribuidos cadenas agreement without a boss
distribuidos fiabilidad something is always failing
cadenas criptografia signatures and seals
cadenas finanzas value inside the code
telefonia soporte the other end of the line
streaming multijugador the hurry of going live
streaming *video from the edit to the audience
cientifica supercomputo when one machine isn't enough
cientifica investigacion the method
cientifica *fisica the model and reality
cientifica *quimica molecules on a screen
supercomputo gpu the strength of today
supercomputo centros megawatts and cold
bioinformatica ciencia much data, few samples
bioinformatica *biologia reading life
clinica *medicina the patient behind the screen
finanzas aprendizaje predicting without fooling yourself
finanzas *inversion risk
optimizacion erp shifts, routes and stock
optimizacion *matematicas maxima and limits
criptografia identidad proving who you are
criptografia protocolos talking without being overheard
gemelos industrial the plant and its mirror
gemelos iot sensors that feed the model
gemelos cientifica simulating what exists
gemelos *modelado from shape to behavior
juegos motorjuego what it runs on
juegos graficos what you see
juegos audio what you hear
juegos videojuegos knowing how they are made
juegos multijugador playing with others
graficos *modelado from the mesh to the light
graficos *animacion making it move
motorjuego rendimiento sixteen milliseconds
multijugador abuso cheaters and harassment
inmersiva educativa learning by doing
audio *produccion the studio's tools
emulacion preservacion so that it can be used again
arte *pintura another brush
letras *caligrafia the well-made letter
erp clientes selling and delivering
erp integracion one system at the center
erp consultoria walking into someone else's company
clientes oficina alerts that send themselves
clientes *vender remembering every customer
central banca where the money lives
central legado decades on the go
hojas oficina from the macro to the workflow
hojas *finanzas the household accounts
oficina requisitos seeing the whole process
banca cumplimiento every cent is explained
integracion publico offices that talk at last
publico identidad being someone before the State
publico *ley-administrativo the procedure and its law
educativa docencia teaching with the machine
educativa *ensenar getting people to learn
documentos forense what a file proves
documentos preservacion keeping for a century from now
documentos *ley-legaltech paperless case files
sistemas requisitos what has to be built
sistemas distribuidos sharing out the work
sistemas nube where the system lives
sistemas legado what was there before
sistemas *proyectos planning before building
pruebas entrega releasing without fear
pruebas revision four eyes
revision equipos correcting is teaching
rendimiento nube paying less
entrega infraestructura everything in the repository
bibliotecas documentacion without a manual there are no users
bibliotecas libre code for others
bibliotecas servidores a well-thought-out API
documentacion comunidad explaining in public
documentacion *escritura clarity
herramientas terminal sharpening your own blades
soporte tecnico the telephone or the screwdriver
soporte directorio the forgotten password
soporte *escuchar hearing the real problem
tecnico centros parts swapped while it runs
tecnico reparacion from amateur to workshop
administracion virtualizacion many servers in one
administracion monitoreo knowing it is still alive
administracion nube someone else's servers
directorio identidad one account per person
directorio administracion the whole office
nube seguridad who gets in
nube infraestructura creating without clicking
contenedores infraestructura whole fleets
fiabilidad monitoreo what isn't measured falls
fiabilidad incidentes calm at three in the morning
fiabilidad equipos blaming nobody
respaldos incidentes what saves you
respaldos centros a copy far away
servicios soporte what is promised and kept
servicios fiabilidad changing without breaking
servicios cumplimiento leaving a record
seguridad intrusion trying the lock
seguridad aplicaciones locking up from the inside
seguridad vigilancia watching all night
seguridad *cerrajeria thinking like an intruder
seguridad *digital looking after yourself
intrusion humana the weakest door
intrusion aplicaciones the same hole from outside
vigilancia amenazas knowing what to look for
vigilancia incidentes from the alarm to the action
incidentes forense putting it out, then explaining it
incidentes cumplimiento telling those who must know
forense *ley-pericial evidence before the judge
forense malware what the intruder left
malware inversa opening it without getting bitten
amenazas abuso the same rings
amenazas *geografia where it was taken
identidad aplicaciones getting in without breaking anything
cumplimiento *ley-cumplimiento the rule and its test
humana *psicologia why we fall for it
abuso comunidad looking after the place
producto experiencia who it is for
producto proyectos what comes first
producto *emprender an idea that pays for itself
experiencia *psicologia how people look and decide
equipos proyectos delivering together
equipos *liderazgo helping others grow
proyectos requisitos the scope
proyectos *proyectos dates and people
ti cumplimiento answering for the risk
ti equipos people before machines
ti *finanzas budget
consultoria *negociar price and scope
consultoria contenido the first client
consultoria ventas proposing and convincing
ventas producto what people ask for
ventas *vender the same trade, another window
libre *ley-autor the license decides everything
libre comunidad people who have never met
estandares *ley-patentes ideas nobody can lock up
docencia *ensenar patience
docencia comunidad teaching many at once
investigacion aprendizaje the fastest-moving field
investigacion teoria the deep questions
comunidad *oratoria the talk
preservacion *historia what once was
`,
  also: `
programacion: program, code, coding, programmer, coder, software development, software developer, software engineer, software engineering, make apps, python, javascript, java, c++, rust, golang, php | algoritmos: algorithms, data structures, competitive programming, leetcode | teoria: computer science, automata, complexity | versiones: git, github | terminal: bash, shell, console, powershell, scripting | depuracion: debug, fixing bugs, troubleshooting code | etica: responsible technology
arquitectura: hardware, processors | chips: fpga, verilog, vhdl, semiconductors, microelectronics | ensamblador: assembler, low level programming | operativos: kernel, linux kernel | compiladores: interpreters, programming languages | concurrencia: multithreading, threads, parallel programming | formales: formal verification, tla, coq | cuantica: qubits
web: frontend, front end, react, html, css, make websites, web development, web developer | servidores: backend, back end, apis, node, django, laravel, spring | moviles: android, ios, flutter, swift, kotlin, mobile development | escritorio: desktop apps, electron | contenido: wordpress, webmaster, websites, shopify, wix | comercio: ecommerce, e commerce, online payments | accesibilidad: wcag, screen readers, a11y | localizacion: internationalization, i18n, l10n | posicion: seo, google analytics
datos: sql, databases, data analysis, data analyst | bases: dba, mysql, postgresql, oracle, database administrator | motores: nosql, database internals | tuberias: data engineer, etl, spark, data warehouse, big data | negocio: power bi, tableau, dashboards | visualizacion: data viz, infographics | ciencia: data scientist | busqueda: recommender systems, elasticsearch | calidad: data governance, data cleaning | mapas: gis, qgis, arcgis, cartography
ia: artificial intelligence, prompts, chatgpt, claude, prompt engineering, agents | aprendizaje: ml, machine learning engineer | neuronas: deep learning, pytorch | vision: opencv, image recognition | lenguaje: nlp, language models | voz: text to speech, speech to text, transcription | generativa: generative ai, stable diffusion, midjourney | produccion: mlops | evaluacion: ai red teaming, ai alignment, ai safety | entrenamiento: data labelling, data labeling, data annotation
embebidos: firmware, microcontrollers, esp32, real time systems | iot: smart home, home automation, sensors | industrial: plc, scada, automation | robotica: robots, ros, drones | controladores: drivers | criticos: avionics, functional safety | vehiculos: automotive software, self driving | cajeros: pos, point of sale, atm
redes: ccna, cisco, networking, computer networks, network administrator | inalambricas: wifi, wi fi | telecom: mobile networks, 5g, antennas | cableado: fiber, fibre, structured cabling | internet: bgp, dns, internet provider | protocolos: tcp ip, sockets, http | distribuidos: microservices, kafka | cadenas: blockchain, solidity, cryptocurrencies, web3 | telefonia: voip, call center, pbx, asterisk | streaming: live streaming, obs, ffmpeg
cientifica: matlab, fortran, julia, simulation, simulations | supercomputo: hpc, clusters | gpu: cuda, vulkan | bioinformatica: genomics | clinica: electronic health records, hl7, medical informatics | finanzas: quant, algorithmic trading | optimizacion: operations research, logistics | criptografia: encryption, ciphers | gemelos: bim, digital twin, revit
juegos: make games, game development, game dev, unity, godot, unreal | graficos: shaders, opengl, 3d graphics | motorjuego: game engine | multijugador: netcode, game servers | inmersiva: vr, ar, virtual reality, augmented reality | audio: audio plugins, sound synthesis | emulacion: emulators, retrocomputing, old computers | arte: generative art, processing, demoscene | letras: font making, unicode
erp: sap, odoo, dynamics, accounting system | clientes: crm, salesforce, hubspot, zoho | central: cobol, mainframe, as400 | hojas: excel, spreadsheet, macros, google sheets | oficina: zapier, power automate, n8n, rpa, no code, low code | banca: core banking, fintech | integracion: middleware, mulesoft | publico: e government, civic tech | educativa: moodle, elearning, e learning | documentos: sharepoint, records management, data entry
sistemas: software architecture, software architect | requisitos: systems analyst, requirements | pruebas: qa, testing, tester, selenium, test automation | revision: code reviews | rendimiento: profiling, optimizing code | legado: refactoring, legacy systems | entrega: ci cd, continuous integration, jenkins, github actions | bibliotecas: sdk, packages, npm | documentacion: documentation, technical writer, manuals | herramientas: extensions, plugins, linters
soporte: help desk, helpdesk, it support, tech support | tecnico: phone repair, computer technician, internet cafe | administracion: linux, sysadmin, windows server, linux servers | directorio: active directory, microsoft 365, google workspace, exchange, intune | nube: aws, azure, gcp, google cloud, cloud computing | contenedores: docker, kubernetes, k8s | infraestructura: devops, terraform, ansible | fiabilidad: sre | monitoreo: grafana, prometheus, observability | respaldos: backups, disaster recovery | virtualizacion: vmware, hyper v, proxmox, virtual machines | centros: data center, datacenter | servicios: itil, itsm, it asset management
seguridad: hacking, hacker, computer security, information security | intrusion: pentesting, pentester, ethical hacking, red team | aplicaciones: appsec, bug bounty, owasp | vigilancia: blue team, siem, soc analyst | incidentes: ransomware, csirt | forense: computer forensics | malware: viruses, virus analysis | inversa: reversing, cracking | amenazas: osint, open source intelligence | identidad: iam, sso, access control | cumplimiento: iso 27001, it audit, grc | humana: phishing, scams | abuso: content moderation, moderator, trust and safety
producto: product manager, product owner | experiencia: ux, ui, usability, user research, interface design | equipos: tech lead, engineering manager | proyectos: scrum, scrum master, agile, jira | ti: cto, cio, it manager | consultoria: freelance, freelancer, contractor | ventas: presales, selling software | libre: open source, contributing to projects | estandares: w3c, ietf, iso | docencia: teaching programming, computer science teacher | investigacion: computer science research, papers | comunidad: devrel, developer relations, hackathons, meetups | preservacion: history of computing, internet archive
mecanografia: touch typing, type fast
videojuegos: gaming, play video games, videogames
reparacion: computer repair, build pcs, build computers, fix computers
`,
  people: `
programacion | Ada Lovelace | Published the first program for a machine that didn't exist yet
programacion | Gennady Korotkevich | Won six gold medals in a row at the world olympiad, starting at twelve
algoritmos | Donald Knuth | Wrote The Art of Computer Programming, the great work on algorithms
algoritmos | Tim Peters = Tim Peters (software engineer) | His sorting algorithm, Timsort, went into Python and then into Java
teoria | Alan Turing | Defined what a machine can compute before computers existed
teoria | Stephen Cook | Posed the P versus NP problem, still open and worth a million dollars
versiones | Linus Torvalds | Wrote Git because no other tool was good enough for Linux
versiones | Tom Preston-Werner | Cofounded GitHub, where most of the world's open code lives
terminal | Brian Fox = Brian Fox (programmer) | Wrote Bash, the console of Linux and, for years, of the Mac
terminal | Brian Kernighan | Coauthor of AWK and of the book that taught people to use Unix
depuracion | Andreas Zeller | Invented the method that corners a bug by removing half each time
depuracion | Andres Freund = XZ Utils backdoor | Half a second of delay led him to a back door planted in half the internet
etica | Frances Haugen | Revealed what Facebook knew about the harm it did
etica | Donald Gotterbarn | Led the writing of the code of ethics of software engineers
arquitectura | Sophie Wilson | Designed the instructions of the ARM processor, the one in your phone
arquitectura | David Patterson = David Patterson (computer scientist) | Father of RISC and of RISC-V, the open instruction set
chips | Federico Faggin | Designed the Intel 4004, the first commercial microprocessor
chips | Lynn Conway | Changed how chips are designed, with a book and a course
ensamblador | Chris Sawyer | Wrote RollerCoaster Tycoon almost entirely in assembly, by himself
ensamblador | Michael Abrash | Squeezed the machine by hand to make Quake possible
operativos | Ken Thompson | Created Unix with Dennis Ritchie, the grandfather of nearly every system
operativos | Andrew S. Tanenbaum | Wrote MINIX to teach, and Linux was born from it
compiladores | Guido van Rossum | Started Python as a hobby one Christmas
compiladores | Chris Lattner | Started LLVM as a student; half the world compiles with it today
concurrencia | Edsger W. Dijkstra | Solved how two processes share something without stepping on each other
concurrencia | Doug Lea | Wrote the concurrency tools that come with Java
formales | Tony Hoare | Created the logic with which programs are proven correct
formales | Xavier Leroy | Wrote CompCert, a compiler with a mathematical proof
cuantica | Peter Shor | His algorithm would break today's encryption on a quantum computer
cuantica | John M. Martinis | Led the experiment in which a quantum chip beat a supercomputer
web | Håkon Wium Lie | Proposed CSS, the language that gives every website its look
web | John Resig | Wrote jQuery at 21; most of the web came to use it
servidores | Ryan Dahl | Created Node.js, which took JavaScript to the server
servidores | Igor Sysoev | Wrote nginx, the server behind a good part of the web
moviles | Jan Koum | Created WhatsApp with Brian Acton; billions of people write on it
moviles | Nick D'Aloisio | Wrote an app at fifteen and sold it to Yahoo at seventeen
escritorio | Thomas Knoll | Started Photoshop during his doctorate, with his brother
escritorio | Charles Simonyi | Led the birth of Word and Excel, and then travelled to space twice
contenido | Matt Mullenweg | Started WordPress at 19
contenido | Dries Buytaert | Created Drupal in his student room
comercio | Tobias Lütke | Wanted to sell snowboards and ended up creating Shopify
comercio | Patrick Collison | Founded Stripe with his brother
accesibilidad | Chieko Asakawa | Blind since she was fourteen, she gave the web a voice
accesibilidad | Ray Kurzweil | Built the first machine that read any book aloud to blind people
localizacion | Chu Bong-Foo | Made it possible to type Chinese on any keyboard, and gave up the patent
localizacion | Mark Davis = Mark Davis (Unicode) | Cofounded Unicode, which lets every language fit on a computer
posicion | Danny Sullivan = Danny Sullivan (technologist) | Spent years explaining how search engines work, until Google hired him
posicion | Matt Cutts | Led Google's fight against pages that cheat to rank
datos | Donald Chamberlin | One of the two authors of SQL
datos | Christopher J. Date | Millions learned databases from his book
bases | Edgar F. Codd | Invented the relational model, the basis of nearly every database
bases | Jim Gray = Jim Gray (computer scientist) | Worked out how a transfer is never left half done
motores | Michael Stonebraker | Created Postgres and won the Turing Award
motores | D. Richard Hipp | Wrote SQLite, the most widely used database in the world
tuberias | Doug Cutting | Created Hadoop and named it after his son's toy elephant
tuberias | Matei Zaharia | Started Apache Spark during his doctorate
negocio | Billy Beane | Rebuilt a poor baseball team with statistics, the story of Moneyball
negocio | Ralph Kimball | Taught a whole trade how to arrange data so it can be asked
visualizacion | Florence Nightingale | Her charts convinced a government that dirt killed more than bullets
visualizacion | Mike Bostock | Created D3.js, with which newspapers draw their data
ciencia | Jeremy Howard = Jeremy Howard (entrepreneur) | Was the top-ranked competitor in the world on Kaggle
ciencia | John Snow | Found the source of a cholera outbreak by counting cases on a map
busqueda | Karen Spärck Jones | Came up with the measure search engines still use to weigh words
busqueda | Larry Page | His PageRank, a student project, became Google
calidad | Henriette Avram | Created the format in which the world's libraries exchange their catalogs
calidad | Denny Vrandečić | Founded Wikidata, the free database everyone can consult
mapas | Roger Tomlinson | Created the first geographic information system, for Canada
mapas | Jack Dangermond | Founded Esri, whose maps are used by governments all over the world
ia | Peter Steinberger = Peter Steinberger (programmer) | Created OpenClaw, one of the most popular personal agents
ia | Pattie Maes | Pioneer of software agents at MIT, decades before they were in fashion
aprendizaje | Arthur Samuel = Arthur Samuel (computer scientist) | Taught a computer to play checkers better than he did
aprendizaje | Demis Hassabis | His AlphaFold predicts proteins; it won him the Nobel
neuronas | Geoffrey Hinton | Believed in neural networks for decades, and won the Nobel
neuronas | Ashish Vaswani | First author of the paper on the transformer, the architecture of today's models
vision | Fei-Fei Li | Built ImageNet, the set of images that taught machines to see
vision | Yann LeCun | His networks read the handwritten checks of the banks
lenguaje | Tomáš Mikolov | Turned words into numbers that keep their meaning
lenguaje | Christopher D. Manning | A generation learned language processing from his books and his free course
voz | Dennis H. Klatt | Stephen Hawking spoke with the voice he made from his own
voz | Frederick Jelinek | Taught machines to understand speech with statistics
generativa | Ian Goodfellow | Invented the generative networks that compete with each other
generativa | Refik Anadol | His works made with data and AI are in museums such as the MoMA
produccion | Jeff Dean | Built the systems Google runs on, and TensorFlow
produccion | Ion Stoica | From his lab came Spark and Ray, which run models at scale
evaluacion | Joy Buolamwini | Proved that face recognition failed dark-skinned women, and companies fixed it
evaluacion | Dan Hendrycks | Wrote the exam laboratories measure their models with
entrenamiento | Timnit Gebru | Proposed that every data set carry a sheet saying where it comes from
entrenamiento | Douglas Lenat | Spent nearly forty years writing down common sense for machines
embebidos | Limor Fried | Started Adafruit in her dorm; its boards teach electronics to the world
embebidos | Eben Upton | Created the Raspberry Pi so that children would program again
iot | Kevin Ashton | Gave the internet of things its name
iot | Andy Stanford-Clark | Coauthor of MQTT, the language in which millions of devices talk
industrial | Dick Morley | Father of the PLC, the computer that runs factories
industrial | George Devol | Invented the first industrial robot, which took over a dangerous job
robotica | Vandi Verma | Drives robots on Mars
robotica | Marc Raibert | Founded Boston Dynamics and taught robots to walk and jump
controladores | Greg Kroah-Hartman | Looks after the drivers and the stable versions of Linux
controladores | Alyssa Rosenzweig | As a teenager she started writing free graphics drivers others now use
criticos | Margaret Hamilton = Margaret Hamilton (software engineer) | Led the software that landed people on the Moon
criticos | Nancy Leveson | Investigated the machine whose software killed patients, so it wouldn't happen again
vehiculos | Sebastian Thrun | His driverless car crossed the desert and won the race
vehiculos | Ernst Dickmanns | Had cars driving themselves on the motorway in the nineties
cajeros | John Shepherd-Barron | Led the first cash machine in the world, in London
cajeros | Barnaby Jack | Made a cash machine spit out its money on stage, so that they'd be fixed
redes | Radia Perlman | Her spanning tree protocol made large networks possible
redes | Robert Metcalfe | Invented Ethernet, the cable of every office
inalambricas | Mahabir Pun | Brought Wi-Fi to the villages of the Himalayas with homemade antennas
inalambricas | Hedy Lamarr | A film star who patented the frequency hopping that Bluetooth uses
telecom | Martin Cooper = Martin Cooper (inventor) | Made the first call from a handheld mobile phone
telecom | Mo Ibrahim | Brought mobile phones to millions of people in Africa
cableado | Charles K. Kao | Proved that a glass fiber could carry the world's calls
cableado | Cyrus W. Field | Tried again and again until a telegraph cable crossed the Atlantic
internet | Jon Postel | For years he kept the names and numbers of the whole internet
internet | Yakov Rekhter | Designed BGP, the protocol that joins the networks of the world
protocolos | Vint Cerf | Designed TCP/IP with Bob Kahn, the language of the internet
protocolos | Dan Kaminsky | Found a flaw in DNS and got the whole world to fix it at once
distribuidos | Leslie Lamport | Worked out how many computers agree even when some fail
distribuidos | Barbara Liskov | Made systems that go on working even if a part lies
cadenas | Vitalik Buterin | Proposed Ethereum at 19
cadenas | Satoshi Nakamoto | Created Bitcoin, and nobody knows for sure who it was
telefonia | Niklas Zennström | Cofounded Skype, and calling abroad became free
telefonia | Mark Spencer = Mark Spencer (computer engineer) | Wrote Asterisk because he couldn't afford a telephone exchange
streaming | Fabrice Bellard | Started FFmpeg, which is inside almost everything that plays video
streaming | Justin Kan | Broadcast his own life around the clock, and Twitch came out of that
cientifica | Travis Oliphant | Created NumPy, on which science in Python stands
cientifica | Katie Bouman | Was part of the team that took the first image of a black hole
supercomputo | Seymour Cray | Built the fastest computers in the world for decades
supercomputo | Jack Dongarra | His test decides the list of the five hundred fastest machines
gpu | Jensen Huang | Bet his company on graphics cards that could compute anything
gpu | Alex Krizhevsky | Trained on two graphics cards the network that changed AI
bioinformatica | Sikhulile Moyo | Identified the Omicron variant of the coronavirus from Botswana
bioinformatica | Margaret Oakley Dayhoff | Gathered the first collection of protein sequences
clinica | Judith Faulkner | Started Epic in a basement; it keeps the records of millions of patients
clinica | Homer R. Warner | Was among the first to have a computer help doctors decide
finanzas | Jim Simons | A mathematician who beat the market for thirty years
finanzas | Fischer Black | Coauthor of the formula with which options are priced
optimizacion | George Dantzig | Solved two famous open problems because he thought they were homework
optimizacion | Leonid Kantorovich | Started with a plywood factory and ended with a Nobel
criptografia | Joan Daemen | Coauthor of AES, the cipher that protects almost everything
criptografia | Wang Xiaoyun | Broke MD5 and weakened SHA-1, and the world had to change them
gemelos | David Gelernter | Imagined in 1991 the software twins of cities and institutions
gemelos | Michael Grieves | Proposed the idea of the digital twin
juegos | Eric Barone | Made Stardew Valley alone: code, art and music
juegos | Toby Fox | Made Undertale almost alone, and its music
graficos | Edwin Catmull | Dreamed of making a film by computer, and cofounded Pixar
graficos | Ken Perlin | Won an Oscar for an algorithm: the noise that looks natural
motorjuego | John Carmack | Wrote the engines of Doom and Quake
motorjuego | Tim Sweeney | Wrote the first Unreal Engine, on which thousands of games run
multijugador | Richard Bartle | Coauthor of the first virtual world, as a student
multijugador | David Baszucki | Created Roblox, where millions play at the same time
inmersiva | Ivan Sutherland | Built the first virtual reality headset in 1968
inmersiva | Palmer Luckey | Built the Oculus Rift in a garage and a camper van
audio | Karlheinz Brandenburg | Tuned the MP3 by listening to the same song hundreds of times
audio | Max Mathews | Made a computer play music for the first time in 1957
emulacion | Tony Sale | Rebuilt Colossus, the wartime computer that had been destroyed
emulacion | Jason Scott | Put thousands of old programs and games back to work inside the browser
arte | Vera Molnár | Pioneer of computer art, she took it to the Venice Biennale at 98
arte | Casey Reas | Cocreator of Processing, with which artists learn to program
letras | Michael Everson | Has brought dozens of scripts into Unicode
letras | Matthew Carter | Drew Verdana and Georgia, made to be read on a screen
erp | Hasso Plattner | Cofounded SAP, which runs a good part of the world's companies
erp | David Duffield | Founded PeopleSoft, lost it, and started again with Workday
clientes | Marc Benioff | Took business software to the web with Salesforce
clientes | Thomas Siebel | Founded Siebel Systems, which made the CRM an industry
central | Grace Hopper | Her ideas became COBOL; the Navy called her back from retirement
central | Jean E. Sammet | Was on the committee that designed COBOL
hojas | Dan Bricklin | Invented the spreadsheet in a classroom
hojas | Thomas Herndon | A student who found the Excel mistake behind a whole economic policy
oficina | Evelyn Berezin | Built the first word processor for secretaries
oficina | Ray Ozzie | Created Lotus Notes, where offices learned to work together
banca | Dee Hock | Got rival banks to share one network: Visa
banca | David Vélez | Founded Nubank, the first account of millions of people
integracion | Douglas Crockford | Gave JSON its name and form, and everything talks with it
integracion | Dave Winer | Pioneer of RSS and of calls between systems over the web
publico | Audrey Tang | Self-taught programmer who opened up Taiwan's government
publico | Toomas Hendrik Ilves | Pushed for computers in every school of Estonia, today a digital state
educativa | Luis von Ahn | Guatemalan who created Duolingo, with free lessons for millions
educativa | Sal Khan | Began by tutoring his cousin; millions learn on his academy
documentos | John Warnock | Father of the PDF, the paper of computers
documentos | Columba Stewart | A monk who digitizes manuscripts threatened by war
sistemas | Martin Fowler = Martin Fowler (software engineer) | His books gave a name to the patterns of large systems
sistemas | Erich Gamma | Coauthor of Design Patterns, the book every designer has read
requisitos | Ivar Jacobson | Invented use cases, the way to write what a system must do
requisitos | Tom DeMarco | Pioneer of structured analysis: draw the system before writing it
pruebas | Kent Beck | Wrote JUnit on a plane and taught people to test first
pruebas | Glenford Myers | Wrote The Art of Software Testing
revision | Eric S. Raymond | Said why open code gets better: with enough eyes, every bug is shallow
revision | Andrew Morton = Andrew Morton (computer programmer) | For years the changes of Linux passed through his hands
rendimiento | Brendan Gregg | Created the flame graphs with which slow programs are found
rendimiento | Gene Amdahl | His law says how much a program can be sped up
legado | Bob Bemer | Warned of the year 2000 problem in 1971
legado | Peter de Jager | Convinced the world to fix its old systems before the year 2000
entrega | Mark Shuttleworth | A new Ubuntu every six months since 2004
entrega | Kohsuke Kawaguchi | Wrote Jenkins, with which thousands of teams release
bibliotecas | Joshua Bloch | Designed the Java collections millions use every day
bibliotecas | Wes McKinney | Wrote pandas, with which half the world handles data in Python
documentacion | W. Richard Stevens | His books taught Unix and networks to a generation
documentacion | Dennis Ritchie | The C book, his and Kernighan's, is the model of a short manual
herramientas | Bram Moolenaar | Looked after Vim for more than thirty years
herramientas | Anders Hejlsberg | Author of Turbo Pascal, C# and TypeScript
soporte | Peter Norton | Gave people back the files they had deleted by mistake
soporte | Leo Laporte | Has answered people's computer questions on the air for decades
tecnico | Louis Rossmann | Teaches how to repair the boards others throw away, and defends the right to do it
tecnico | Andrew Huang = Andrew Huang (hacker) | Opened the Xbox and built his own laptop, down to the board
administracion | Evi Nemeth | Wrote the handbook every system administrator has read
administracion | Mark Russinovich | Wrote the Sysinternals tools every Windows administrator carries
directorio | Ray Tomlinson | Sent the first email between machines and chose the @
directorio | Tim Howes | Coauthor of LDAP, the directory of every large office
nube | Andy Jassy | Led the cloud of Amazon from the first idea
nube | Werner Vogels | Designed systems on the idea that everything fails, all the time
contenedores | Poul-Henning Kamp | Wrote the FreeBSD jails, the ancestors of the container
contenedores | Kelsey Hightower | Self-taught, he taught Kubernetes to half the trade
infraestructura | Mitchell Hashimoto = HashiCorp | Started Vagrant as a student, and then came Terraform
infraestructura | Mark Burgess = Mark Burgess (computer scientist) | His CFEngine was the first to repair servers by itself
fiabilidad | Mikey Dickerson | Went to rescue the health website of a whole country
fiabilidad | Joe Armstrong = Joe Armstrong (programmer) | Created Erlang for telephone systems that can't go down
monitoreo | Mike Muuss | Wrote ping in one night
monitoreo | Van Jacobson | Wrote traceroute and saved the internet from collapsing
respaldos | Andrew Tridgell | Created rsync, with which half the world makes its copies
respaldos | Galyn Susman = Toy Story 2 | The copy she had at home saved Toy Story 2
virtualizacion | Mendel Rosenblum | Cofounded VMware and brought virtual machines to ordinary computers
virtualizacion | Diane Greene | Turned VMware into the standard of data centers
centros | Urs Hölzle | Designed Google's data centers, among the most efficient
centros | Luiz André Barroso | A Brazilian engineer who explained the data center as one computer
servicios | Fred Luddy | Founded ServiceNow at nearly fifty, after losing everything
servicios | Taiichi Ohno | Invented the kanban, the board on which IT teams follow their work today
seguridad | Tavis Ormandy | Found serious flaws in Windows, and even in antivirus programs
seguridad | Peiter Zatko | Told the Senate he could take down the internet in thirty minutes
intrusion | Charlie Miller = Charlie Miller (security researcher) | Won the Pwn2Own contest four times, and stopped a car from a distance
intrusion | H. D. Moore | Created Metasploit, the tool defenders and attackers train with
aplicaciones | Michał Zalewski | His program AFL has found flaws in what everyone uses
aplicaciones | Katie Moussouris | Started Microsoft's and the Pentagon's bug bounties
vigilancia | Dorothy E. Denning | Designed the model of intrusion detection systems
vigilancia | Martin Roesch | Wrote Snort, whose rules watch over networks all over the world
incidentes | Clifford Stoll | From a 75-cent difference he caught a spy in his computers
incidentes | Tsutomu Shimomura | Broken into by Kevin Mitnick, he tracked him down until the arrest
forense | Hany Farid | Can tell when a photo has been altered, and testifies about it
forense | Dan Farmer | Coauthor of one of the first free digital forensics kits
malware | Marcus Hutchins | Stopped the WannaCry attack by registering a domain
malware | Mikko Hyppönen | Went to Pakistan to meet the authors of the first PC virus
inversa | Jon Lech Johansen | Opened the DVD at fifteen, and was acquitted twice
inversa | Ilfak Guilfanov | Created IDA, the tool of the trade
amenazas | Eliot Higgins | From his sofa, with public photos, he proved who used weapons in Syria
amenazas | Ronald Deibert | His Citizen Lab uncovered the spying of Pegasus and GhostNet
identidad | Fernando J. Corbató | Put the first passwords on a computer
identidad | Kim Cameron = Kim Cameron (computer scientist) | Wrote the seven laws of digital identity
cumplimiento | Willis Ware | His report of 1970 was the first on the security of shared computers
cumplimiento | Harri Hursti | His audits showed how a voting machine could be altered
humana | Kevin Mitnick | The most famous deceiver of the trade, later a teacher of defense
humana | Jim Browning = Jim Browning (YouTuber) | Gets into the computers of phone scammers and warns their victims
abuso | Eva Galperin | Got antivirus companies to detect the programs used to stalk partners
abuso | Steve Linford | Founded Spamhaus, which keeps spam out of billions of mailboxes
producto | Steve Jobs | Put a computer in everyone's hands, twice
producto | Tony Fadell | Led the team of the iPod, and then came the Nest thermostat
experiencia | Don Norman | Explained why doors, and programs, confuse us
experiencia | Larry Tesler | Created cut, copy and paste
equipos | Robert Taylor = Robert Taylor (computer scientist) | Led the labs where the personal computer and the network were born
equipos | Andrew Grove | Led Intel and wrote the book engineering managers read
proyectos | Fred Brooks | Led IBM's largest project and told why adding people delays it
proyectos | Jeff Sutherland | Cocreator of Scrum, the way half the trade works today
ti | Satya Nadella | Turned Microsoft around toward the cloud
ti | Vivek Kundra | The first chief information officer of the United States
consultoria | Steve Shirley | Started a software company with women who worked from home
consultoria | N. R. Narayana Murthy | Started Infosys with 250 dollars and seven engineers
ventas | Thomas J. Watson | Started out selling pianos and organs from a cart and built IBM
ventas | Ross Perot | Filled his yearly quota at IBM in two weeks, and left to found his company
libre | Richard Stallman | Started free software and wrote its license
libre | Ian Murdock | Founded Debian as a student
estandares | Tim Berners-Lee | Invented the web, gave it away and looks after its standards
estandares | Leonardo Chiariglione | Chaired MPEG: the MP3 and digital video came from there
docencia | Mitchel Resnick | Leads Scratch, with which millions of children program
docencia | David J. Malan | Teaches CS50, the course through which millions have started
investigacion | Shafi Goldwasser | Coinventor of zero-knowledge proofs, winner of the Turing Award
investigacion | Frances Allen | The first woman to win the Turing Award
comunidad | Reshma Saujani | Founded Girls Who Code
comunidad | Joel Spolsky | Cofounded Stack Overflow, where every programmer asks
preservacion | Brewster Kahle | Founded the Internet Archive, the memory of the web
preservacion | Michael S. Hart | Typed the first electronic book in 1971 and started Project Gutenberg
@ | John von Neumann | Gave the computer its form, and used it for physics, weather and games
@ | Fabrice Bellard | Video, compilers, emulators, a record for pi: each one alone would be a career
mecanografia | Frank Edward McGurrin = Frank E. McGurrin | A court stenographer who learned to type without looking, and won the contest that proved it
mecanografia | Albert Tangora | Typed 147 words a minute for a whole hour, on a mechanical typewriter
videojuegos | Faker = Faker (gamer) | Left school to play League of Legends, and has won the world championship again and again
videojuegos | Daigo Umehara | With no life left, he blocked fifteen hits in a row and won: the most replayed moment in fighting games
reparacion | Kyle Wiens = IFixit | Could not find the manual for his laptop, and started a library of free repair guides
reparacion | Jeri Ellsworth | Left school, learned chips on her own, and put a whole Commodore 64 inside a joystick`,
};
