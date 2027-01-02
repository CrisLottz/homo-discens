// The branch of Law in English. leyes.es.js has the same skills and connections; check.mjs compares them.
//   skills: id | name | role | five tests | first feat | second feat
//   links:  a b why   (a name with * is a skill of the body, the others are of this branch)
//   people: id | name | what they did   (two real people for each skill, and two under @ for the ascension)
//           The name is also the title of their article in the Wikipedia of this language. If it isn't: name = title. If the
//           article is only in another language: name = es:title. Say one fact the article or a good source backs up.
// Nothing here belongs to one country: "your country" is whatever country the reader is in. A feat is a fact with a
// date that about one in a hundred people of that trade can tell. Either of the two makes a Master.
BRANCHES.leyes.en = {
  boughs: {
    tronco: ["Foundations", "What every jurist stands on"], tradiciones: ["Legal traditions", "The kinds of law people live under"],
    estado: ["The state", "Between people and power"], delito: ["Crime and punishment", "When harm becomes an offense"], naciones: ["Between countries", "Beyond the border"],
    personas: ["People and property", "Between one person and another"], empresa: ["Business", "Companies, money and markets"], ideas: ["Ideas and technology", "What the mind makes"], trabajo: ["Work and care", "Work, health and the land"],
    juicio: ["In court", "What you do with a case"], despacho: ["Out of court", "What keeps a case from existing"], institucion: ["Public office", "Those who hold justice up"],
  },
  title: "Jurisconsult",
  summit: [
    ["The trunk", "Law at Expert"],
    ["The reasons", "Legal reasoning at Expert and Legal ethics at Advanced"],
    ["A tradition", "One legal tradition at Advanced"],
    ["A subject", "Master in what a case is about: any skill from The state to Work and care"],
    ["A craft", "Master in what you do with it: In court, Out of court or Public office"],
    ["A second subject", "Another one at Expert, on a different bough"],
    ["The breadth", "Practitioner in four of the seven boughs of subjects"],
    ["The voice", "Legal writing at Advanced, and Teaching and doctrine, Writing and Debate at Practitioner"],
  ],
  skills: `
derecho | Law | Jurist | You explain what a law, a ruling and a contract are; You pass the first year of law school, or of an apprenticeship in a law office; You finish your training: the degree or the bar exam; You practice with a license, or in a post that requires the degree; Other lawyers bring you the question they can't answer | You are admitted to practice in two countries with different legal systems | A bar, a court or a university gives you its highest honor for your career
teoria | Legal theory | Legal philosopher | You tell what is legal from what is just, with an example; You explain what natural law, positivism and realism each answer to "what is law?"; You use a theory to attack or defend a real ruling; You research or teach legal theory; Others cite your position, to follow it or to refute it | A work of yours is required reading in courses you don't teach | A high court quotes your theory in the reasons of a ruling
argumentacion | Legal reasoning | Reasoner | You take a ruling apart: facts, question, rule and decision; You tell the reason that decides a case from a remark made in passing; You argue both sides of the same case, and each one holds; Judges or clients act on your opinions; You find the argument nobody had seen, and others use it afterward | A court of last resort adopts your reasoning against its own earlier line | Your method for arguing or interpreting is taught to judges or lawyers in training
etica | Legal ethics | Ethicist | You know what a lawyer may never tell about a client, and the few exceptions; You spot a conflict of interest before taking the case; You turn down a client, or money, because the rules of the profession ask for it; Colleagues ask you before a doubtful step; You sit on a disciplinary committee, or defend colleagues before one | You help write the code of ethics your profession has in force | You report a serious wrong inside your own firm, court or office, and it is proven
comparado | Comparative law | Comparatist | You explain how a system of codes and one of precedents decide the same case; You compare how two countries solve the same problem; You read the statutes and rulings of another country in their own language; You advise, publish or teach on foreign law; Legislators, courts or firms ask you how it is solved elsewhere | A reform adopts in one country a solution you brought from another | You write your country's report for a world congress of comparative law
doctrina | Teaching and doctrine | Professor | You explain a legal topic to someone who knows nothing about it, and they get it; You publish a case note or an article in a law review; You teach a law course, even as an assistant; You hold a post teaching or researching law; You supervise theses, and your books are in the library | A treatise of yours reaches a new edition because the courts keep citing it | A course you created becomes part of the curriculum at other universities

romano | Roman law and the codes | Civilian | You know why half the world still speaks of "obligations" and "usufruct"; You explain what the Twelve Tables, Justinian and the Napoleonic Code each changed; You trace an article of a code in force back to its source; You work every day with a code and its commentators, or teach its history; You interpret the articles others find contradictory | You publish the commentary or edition of a code that others use as the reference | You take part in writing a civil code, or its reform, in force
common | Common law and precedent | Common lawyer | You explain why a ruling from the past can bind a judge today; You find which part of a ruling binds and which doesn't; You distinguish a precedent that seemed to sink your case; You work every day with case law, in a court or a firm; Your reading of a line of cases is the one others quote | You get a precedent overruled | You argue, or judge, a case that law students now learn by name
islamico | Islamic law | Faqih | You tell sharia from fiqh, and name the schools of law; You read a classical legal text with a teacher; You prepare a marriage contract, an inheritance or a sharia-compliant contract, supervised; You serve as a qadi, mufti, adviser or advocate in Islamic law; Other scholars send you their hard questions | You join a fatwa council or a sharia board that other institutions follow | A legal opinion of yours is adopted by a court, a family code or a financial standard
judio | Jewish law | Dayan | You explain what the Torah, the Talmud and the responsa each bring to a ruling; You study a page of Talmud with its commentaries; You take part in a case before a beit din, or write up a question with its sources; You rule on questions, or plead before a beit din; Judges of other rabbinical courts consult you | You publish a collection of responsa that others rule by | You free an agunah whose case other courts had left unsolved
canonico | Canon law | Canonist | You explain what the Code of Canon Law governs and what it leaves to the state; You study a cause of nullity with its grounds; You work on a real case in a church tribunal, even as its notary or assessor; You serve as advocate, defender of the bond or judge, with a degree in canon law; Dioceses or orders consult you on their hardest cases | You argue or judge cases before the highest tribunal of your church | You take part in writing a norm that governs your church
hindu | Hindu law | Dharmashastri | You explain what the Dharmashastra texts are, and how a modern statute differs from them; You tell the Mitakshara school from the Dayabhaga when an estate is divided; You help with a real case of marriage, adoption or joint family property; You practice or teach Hindu personal law; Other lawyers send you their disputes over joint families | You win a ruling that changes what personal law gives to daughters, wives or heirs | Your commentary on Hindu law is cited by the courts
consuetudinario | Customary and Indigenous law | Keeper of custom | You know who settles a dispute in a community that follows its own law; You learn the rules of a community from its elders, with their permission; You accompany a case before a traditional or Indigenous authority; You exercise that authority, or represent peoples before the state; Communities and courts call you when the two legal orders collide | You win recognition of a people's land, language or own justice | You get a state court to apply a community's own rule for the first time

constitucional | Constitutional law | Constitutionalist | You explain what a constitution does and who watches over it; You tell which right is at stake in a real case, and what may limit it; You draft a constitutional claim, supervised; You litigate, rule or advise on constitutional matters; You take on the cases that test what the constitution means | You get a law or a decree struck down as unconstitutional | You take part in writing a constitution or an amendment in force
administrativo | Administrative law | Administrative lawyer | You ask a public office for information and know how long it has to answer; You tell a valid administrative act from one that can be annulled; You prepare an appeal against a fine, a denied permit or a dismissal; You represent citizens or agencies before the administration and its courts; Agencies and companies consult you before the decision, not after | You annul a decision that affected thousands of people | You draft the act or regulation your country's administration works by
contratacion | Public procurement | Tender lawyer | You explain why a public purchase needs a tender; You read the terms of a tender and list what disqualifies a bid; You help prepare or evaluate a real bid; You run tenders, or challenge them, as your job; You structure concessions and large public works | You get a rigged award annulled | You put together the contract of a public work that people use today
tributario | Tax law | Tax lawyer | You file your own taxes and understand each line; You tell avoiding a tax from evading it, with an example; You answer a real notice from the tax authority; You advise or defend taxpayers, or audit them for the state; You take the disputes where the rule itself is unclear | A case of yours changes how a tax is applied to everyone | You take part in writing a tax law or a tax treaty in force
electoral | Election law | Election lawyer | You explain how votes become seats in your country; You observe an election, or count votes at a polling station; You prepare a candidacy, a challenge or a party's accounts; You work for an electoral authority, a party or an observation mission; You take the disputes that can change a result | You win a case that changes a result, a district or who may vote | You lead an international election observation mission, or its legal team
migratorio | Immigration and asylum | Immigration lawyer | You tell apart a visa, residence, asylum and nationality; You put together a complete family petition; You prepare an asylum claim or a defense against deportation, supervised; You represent people before the authority or a judge; You take appeals, and cases others turned down | You win a decision that sets a precedent | A case of yours protects a whole group, not one person: detained, stateless or displaced people
urbanistico | Planning and zoning | Planning lawyer | You look up what may be built on a lot in your city; You read a zoning plan: use, height and setbacks; You process a change of land use, or object to one, with a professional; You take projects or neighbors through planning approval; Cities or developers ask you before drawing the plan | You draft the plan or ordinance a city grows by | You stop, or save, a project a whole city was arguing about
ambiental | Environment and climate | Environmental lawyer | You explain who answers when a river is polluted; You read an environmental impact study and find what it leaves out; You help file a complaint, a permit or a claim for environmental damage; You litigate, inspect or advise on environmental matters; You bring scientists, communities and courts together in one case | You win a case that restores or protects a river, a forest or a coast | You win a climate case, or negotiate a clause of an environmental treaty
energia | Energy, mining and water | Natural resources lawyer | You explain who owns what is under the ground; You read a concession and find its term, its royalty and how it ends; You work on a real permit, tariff or easement; You advise companies, communities or regulators of the sector; You negotiate contracts that last decades | You close the contract of a plant, a field or a grid that runs today | You write the rules of an energy, mining or water market
educativo | Education law | Education lawyer | You explain what a school may and may not decide about a student; You read a school's rules and find the one that breaks the law; You help with a real case of admission, discipline or special needs; You advise schools, universities, families or ministries; You take the cases that define the right to education | You win access to school for a group that was left out | You draft an education law, or the statute of a university, in force

penal | Criminal law | Criminal lawyer | You explain the presumption of innocence, and tell intent from negligence; You classify a case: offense, elements and penalty; You work on the defense or the prosecution of a real case; You take criminal cases on your own; You lead complex cases and train other criminal lawyers | A case of yours changes the position of a higher court | You free an innocent person who had already been convicted
economico | White-collar crime | Financial crime lawyer | You explain how dirty money is made to look clean; You follow the money in a published case, from one company to the next; You work on a real case of fraud, corruption or money laundering; You defend, prosecute or investigate companies and executives; You run investigations across several countries | You recover assets stolen from the public | A case you led is used to train investigators in other countries
victimas | Victims and gender violence | Victims' advocate | You know what to say, and what never to ask, to someone who has just suffered violence; You explain how to request a protection order; You accompany a victim through a report or a hearing, with a team; You represent or assist victims as your job; You train police, judges or doctors to treat victims well | You win reparation for a whole group of victims | The protocol that police or courts follow is one you wrote
transito | Traffic law | Traffic lawyer | You know what to do, and what not to sign, after a crash; You read an accident report and dispute a fine; You prepare a claim or a defense with the expert's reconstruction; You take traffic cases, from licenses to deaths; Insurers or families look for you in the serious ones | You get a test, a radar or a method of proof ruled invalid for everyone | After a case of yours, a road, a vehicle or a rule is changed
penitenciario | Prisons and probation | Sentencing lawyer | You explain which rights a person keeps in prison; You calculate when a sentence allows parole or a reduction; You visit a prison for a real case, or supervise someone on probation with a team; You work on how sentences are served: defense, court, prison or probation; You take on the conditions of a whole prison | You get a court to order changes in a prison, and they are made | You start a program proven to lower how many go back to prison
militar | Military law | Judge advocate | You explain why the armed forces have courts of their own; You tell a breach of discipline from a military crime; You work on a real case of military justice, or train troops in its rules; You serve as adviser, judge, prosecutor or defender in military justice; Commanders ask you before they act | You advise a real operation, and an outside review finds it lawful | You take part in writing the code of military justice in force

internacional | Public international law | Internationalist | You explain what makes a treaty binding, and what happens when it is broken; You read a ruling of an international court from start to finish; You compete in an international moot court, or draft a brief, supervised; You work on treaties or disputes for a state, an organization or a firm; States call you for their disputes | You plead before an international court | You negotiate a treaty that enters into force
humanos | Human rights | Human rights defender | You name the rights every person has, and where they are written; You document a case so that it holds up: who, when, where and with what evidence; You take part in a petition to a human rights court or body; You defend victims, or monitor states, as your job; You take cases from the first complaint to the international ruling | You win a ruling against a state in an international court or committee | A state changes a law or a practice because of a case of yours
atrocidades | War crimes and extradition | International criminal lawyer | You tell apart genocide, crimes against humanity and war crimes; You study a ruling of an international tribunal, from Nuremberg on; You work on an extradition, an investigation or an archive of atrocities; You work for a tribunal, a truth commission, a defense team or an organization that builds these cases; You lead an investigation or a defense of this kind | You take part in a trial for international crimes, to its final judgment | Evidence you gathered or protected proves what happened, before a court or a truth commission
integracion | EU and regional law | Integration lawyer | You explain what a country gives up when it joins a union or a common market; You find out whether a regional rule prevails over a national one; You prepare a complaint, a notification or a question to a regional court; You practice before regional bodies, or advise on their rules; National judges and ministries consult you on regional law | You win a case before the court of a union or community of states | You take part in writing a rule that applies in several countries at once
conflictos | Cross-border private law | Conflicts lawyer | You explain whose law governs a marriage between people of two countries; You solve a case with three questions: which court, which law, and whether the ruling will be recognized; You help get a foreign ruling or document recognized; You take divorces, estates or contracts that cross borders; Foreign firms send you their cases | You solve an international child abduction in a case that others follow | You take part in negotiating a convention on private international law
comercio | Trade and customs | Trade lawyer | You read an Incoterm and know who pays and who bears the risk; You find a product's tariff code and its duty; You clear a real shipment, or answer a customs claim, supervised; You advise exporters, customs or governments on trade and sanctions; You take antidumping, sanctions or origin cases | You take part in a trade dispute between states, to its final report | You negotiate a chapter of a trade agreement in force

obligaciones | Contracts and obligations | Contracts lawyer | You tell a void contract from one that can be annulled; You spot the clause that will cause trouble; You draft or negotiate a contract for a real client, supervised; You negotiate and litigate contracts as your job; You design contracts for deals that had no model | A clause or model contract of yours becomes the standard of an industry | You win a case that changes how contracts are read
danos | Torts and personal injury | Injury lawyer | You explain when whoever causes harm has to pay for it; You add up a real loss: costs, income and pain; You prepare a claim with its medical records, and negotiate with the insurer; You take cases of accidents, defective products or negligence; You try the cases insurers would rather settle | You win a verdict that takes a dangerous product or practice off the market | You win a case that creates, or widens, a right to be compensated
consumo | Consumer law | Consumer advocate | You get your money back by citing your rights; You find an abusive clause in a contract everyone accepts; You prepare a real claim before a consumer agency; You defend consumers, or bring companies into line, as your job; You take on practices that affect a whole market | You get money returned to thousands of customers | You get a product, an advertisement or a clause banned
inmobiliario | Real estate | Property lawyer | You tell owning a house from possessing it; You read a title and the history of its owners; You prepare a purchase with its title search and its charges; You close purchases, mortgages and condominiums as your job; You untangle titles others gave up on | You get title for a whole neighborhood or community that had none | You put together the legal side of a development where thousands live or work today
arrendamiento | Housing and tenancy | Housing lawyer | You know what a landlord can't do, even if you signed it; You review a lease and correct its unfair clauses; You help stop, or carry out, an eviction by the book; You defend tenants or owners as your job; You negotiate for a whole building, a tenants' union or a housing agency | You win a ruling that keeps hundreds of families in their homes | You draft the rent or housing law that your city or country applies
construccion | Construction law | Construction lawyer | You know what to put in writing before you pay a builder; You read a works contract: deadlines, changes and guarantees; You document a real delay or defect with the engineer; You manage contracts and claims of building works; You sit on dispute boards, or lead the claims of large works | You settle the dispute of a bridge, a dam or a metro, and the work is finished | A standard contract you helped write is used on sites you have never seen
familia | Family law | Family lawyer | You explain what changes, by law, when two people marry, separate or live together; You calculate child support with the rules of your country; You accompany a real divorce or custody case, supervised; You take family cases on your own; Colleagues send you the ones where everyone is hurt | You win a ruling that recognizes a kind of family that had no rights | You are elected to an academy of family lawyers that chooses its members
infancia | Children and youth | Children's lawyer | You explain what "the best interests of the child" means; You prepare a child for a hearing without putting words in their mouth; You work on a real case of adoption, protection or juvenile justice; You represent, judge or protect minors as your job; You take the cases where the state itself failed the child | You close an abusive institution, or get its children out | You write the protocol or law that protects children today
capacidad | Elder and disability law | Defender of autonomy | You know what an advance directive is, and you talk about yours with your family; You tell supporting someone's decisions from deciding for them; You help with a real guardianship, a pension or a care-home contract; You represent older or disabled people, or act as their guardian; You take on the abuse nobody sees: money, neglect, confinement | You win back legal capacity for someone who had lost it, and the ruling opens the way for others | You get a system of guardianship or care changed by law
sucesiones | Wills and estates | Estate lawyer | You explain who inherits when there is no will; You draft a simple will that holds up; You help settle a real estate: inventory, debts and shares; You plan estates and trusts, or settle them, as your job; You solve the ones families have fought over for years | You settle an estate spread over several countries, down to the last asset | You win a will contest that the courts now cite

societario | Company law | Corporate lawyer | You tell a sole trader from a company, and what each one risks; You draft the bylaws of a small company; You set up a real company and keep its minutes and its books; You advise partners, boards or investors as your job; You solve fights between partners that could sink the company | You win a case that defines what directors owe their company | You take part in writing the company law in force
asociaciones | Nonprofits and cooperatives | Nonprofit lawyer | You tell apart an association, a foundation and a cooperative; You write the rules of a club, a church or a cooperative; You register a real organization, or get its tax exemption; You advise organizations on funds, boards and audits; Networks of organizations consult you | You build the legal side of an organization that works in several countries | You get an organization reopened after a government had shut it down
fusiones | Mergers and acquisitions | Deal lawyer | You explain the difference between buying the shares and buying the assets; You read a purchase agreement and find what must happen before closing; You work in the data room of a real due diligence; You negotiate and close deals; You lead the team in deals that cross borders | You lead a deal that changes its whole industry | You win a hostile takeover fight, on either side
financiero | Banking and finance | Finance lawyer | You read a loan and know its real cost; You tell apart a mortgage, a pledge and a personal guarantee; You prepare a real loan with its security; You negotiate credit, payments or financial regulation as your job; You structure syndicated loans or project finance | You structure a kind of financing that did not exist in your market | You take part in rescuing or winding down a bank, to the end
valores | Securities and markets | Securities lawyer | You tell a share from a bond, and what a prospectus must say; You read a prospectus and find the risk it hides in plain sight; You work on a real issue, a fund or a filing with the regulator; You take companies and funds to the market, or supervise them; You lead public offerings, or the restructuring of a country's debt | You lead a company's first offering on a major stock exchange | You return money to investors after a market fraud
insolvencia | Insolvency and restructuring | Insolvency lawyer | You explain who gets paid first when there isn't enough for everyone; You tell a debtor who can recover from one who can't, with the accounts in hand; You file a real claim, or help someone start over; You act as trustee, adviser or lawyer in insolvency proceedings; You save companies others had already buried | A company you restructured is still alive, with its jobs, five years later | You run an insolvency recognized in several countries at once
seguros | Insurance law | Insurance lawyer | You read your own policy and find what it doesn't cover; You dispute a denied claim with the wording of the policy; You handle a real claim from the notice to the payment; You advise insurers, brokers or policyholders as your job; You write the policies others have to interpret | You win a ruling that settles what a clause used in thousands of policies means | You design the coverage for a risk nobody insured
competencia | Competition law | Antitrust lawyer | You explain why competitors can't agree on prices; You define the relevant market in a published case; You work on a notification, a complaint or an inspection; You defend companies, or investigate them, before the authority; You take cases with economists on both sides | You break up a cartel, or get a dominant company to change what it does | You win your country's first case on a new kind of market or conduct
maritimo | Maritime law | Maritime lawyer | You explain what a bill of lading is and why it is worth money; You tell whose rules apply on board: the flag's, the port's or the coast's; You work on a real claim over cargo, crew or a collision; You advise shipowners, ports, crews or insurers; They wake you up at night when a ship is in trouble | You arrest a ship, or free it, in a case that sets a precedent | You lead the legal side of a salvage or a major spill, to its last claim
aeroespacial | Aviation and space law | Air and space lawyer | You claim for a cancelled flight and win; You explain where airspace ends and why nobody owns the Moon; You work on a real lease, license or accident of an aircraft or a satellite; You advise airlines, airports, agencies or satellite operators; Regulators and operators ask you before they launch | You get the license for the first route, craft or mission of its kind | You take part in writing rules of flight or space that several countries follow

marcas | Trademarks | Trademark lawyer | You tell apart a trademark, a patent and a copyright; You check that a name is free before using it; You register a real trademark; You defend and oppose trademarks as your job; You look after the marks of a group all over the world | You win a case that others cite to decide when two marks are confused | You get protection for a sound, a shape, a color or a place name that had none
autor | Copyright | Copyright lawyer | You know what you may use without permission, and why; You choose the right license for a work or a program; You prepare a real license, claim or takedown; You represent authors, publishers, platforms or collecting societies; You take the cases about uses nobody had foreseen | You win a ruling on what may be copied, quoted or used to train a machine | You recover the rights to a famous work for its author or their heirs
patentes | Patents | Patent attorney | You explain what an inventor gives, and what they get, with a patent; You read a patent and find what its claims really cover; You search the prior art and draft a claim, supervised; You draft, file and defend patents; You write claims that survive in court | You knock down, or defend to the end, the patent that rules a whole market | An invention you protected is made and sold in several countries
datos | Data protection and privacy | Data protection officer | You ask a company what it holds about you, and to erase it; You write a privacy notice a person can understand; You map a real company's data and find its biggest risk; You act as data protection officer or adviser; You run the response to a breach from the first hour | You win a ruling that stops a company or a state from using people's data | You take part in writing a data protection law or standard in force
tecnologia | Technology and AI law | Tech lawyer | You read the terms of an app and say what you give up; You explain who answers when software or an AI causes harm; You work on a real software, cloud or platform contract; You advise on software, cybercrime, crypto or AI as your job; Engineers and legislators both call you before deciding | You win your country's first case on a new technology | You take part in writing a rule in force on AI, platforms or cybercrime
medios | Media and telecoms | Media lawyer | You tell an opinion from defamation; You review a news story before it comes out and mark the risky line; You work on a real right of reply, license or complaint; You defend journalists, media or operators, or regulate them; Newsrooms call you before publishing | You defend a story that powerful people tried to stop, and it is published | You win a ruling that widens freedom of expression or access to a network
entretenimiento | Entertainment law | Entertainment lawyer | You explain who earns what each time a song plays; You read a record, film or game contract and find who keeps the rights; You negotiate a real contract for an artist, supervised; You represent artists, producers, studios or venues; You put together the rights of whole films, tours or catalogs | You free an artist from an abusive contract, and the industry changes its own | You close the rights of a work seen or heard all over the world
deportivo | Sports law | Sports lawyer | You explain who can sanction an athlete, and who reviews it; You read a player's contract: transfer, image and release clause; You help with a real sanction, registration or transfer; You represent athletes, clubs or federations; You take doping or transfer cases to arbitration | You win a case before the world's highest court of sport | A case of yours changes a rule of a sport
arte | Art and cultural heritage | Heritage lawyer | You explain why some objects can't leave their country; You trace who has owned a work: its provenance; You work on a real loan, sale, export or donation of a work; You advise museums, artists, collectors or ministries; You take cases of forgeries, looted pieces and disputed collections | You get a looted or stolen piece returned | You get a site, a work or a tradition protected by law

laboral | Employment law | Employment lawyer | You read your contract and your payslip and know what you are owed; You calculate a severance or a settlement; You prepare a real hearing or conciliation; You represent workers or employers as your job; You handle mass layoffs with everyone at the table | You win a ruling that gives rights to a whole kind of worker | You take part in writing a labor law in force
sindical | Unions and bargaining | Labor negotiator | You explain what a collective agreement can do that a contract can't; You read a collective agreement from start to finish and find what it wins; You sit at a real bargaining table; You negotiate agreements, or lead disputes, as your job; You settle strikes others thought lost | You sign an agreement that covers a whole industry | You win a ruling that protects the right to strike or to organize
social | Social security | Benefits lawyer | You know what your contributions entitle you to; You calculate a pension and spot a missing year; You prepare a real claim over a pension, a disability or a denied benefit; You win benefits for others, or decide on them, as your job; You take on the rule that leaves a whole group out | You win a benefit for thousands of people with one case | You take part in writing a pension or benefits law in force
accidentes | Workplace accidents and safety | Workers' compensation lawyer | You know what to report, and when, after an accident at work; You tell an occupational disease from a common one; You put together a real file: report, doctor and witnesses; You represent injured workers, insurers or inspectors; You prove diseases that take decades to appear | You get a disease recognized as caused by work for the first time | You get a substance, or a way of working, banned
igualdad | Equality and discrimination | Equality lawyer | You tell different treatment from discrimination, with an example; You notice a rule that looks neutral and leaves a group out; You prepare a real complaint of discrimination or harassment; You litigate, investigate or advise on equality as your job; You prove with data what nobody admits out loud | You win a ruling that opens a door to a whole group | You get a discriminatory law repealed
salud | Health law and bioethics | Health lawyer | You explain what informed consent is, and you ask for it as a patient; You read a medical record with a doctor and find what is missing; You work on a real case of malpractice, coverage or research ethics; You advise hospitals, patients, insurers or laboratories; You sit on an ethics committee that decides hard cases | You win access to a treatment for everyone who needs it, not only for your client | You help write the rule on a limit of medicine: birth, death, genes or trials
agrario | Farm, land and food law | Agrarian lawyer | You explain why farmland has rules of its own; You read a food label and say whether it complies; You work on a real boundary, farm lease, water right or food permit; You advise farmers, communities, companies or inspectors; You take conflicts between whole communities over land or water | You get land or water recognized for those who work it | You get a seed, an origin or a food standard protected by law
animal | Animal law | Animal lawyer | You know how to report cruelty, and to whom; You explain how your law sees an animal: a thing, or something more; You help with a real case of cruelty, custody or wildlife; You take animal cases, or enforce their protection, as your job; Judges and legislators ask you what an animal is in law | You win a ruling that recognizes a right or a status for an animal | You get a cruel practice banned by law

investigacion | Legal research | Legal researcher | You find the text of a law in force, and check that it hasn't been repealed; You find the rulings that support an idea, and the ones that sink it; You hand in a memo that a lawyer uses; You work as a researcher, a law clerk or a law librarian; You find what the other side was hoping nobody would find | Your research turns a case around in a court of last resort | You build a collection, guide or database that the whole profession uses
redaccion | Legal writing | Brief writer | You write a complaint that a stranger understands at first reading; You order facts, law and request without repeating yourself; A document of yours is filed in a real case; You write briefs, rulings or opinions every day; You correct other people's, and they come back half as long | A court copies paragraphs of yours into its ruling in a landmark case | A manual or a set of models you wrote teaches others to write
procesal | Civil procedure | Litigator | You explain the stages of a lawsuit, from the complaint to the ruling; You count a deadline without a mistake: working days, holidays and notice; You file a real complaint or answer, supervised; You run lawsuits from the first day to the last; You win on procedure the cases that seemed lost on the facts | You win a ruling that changes how a procedural right is understood | You take part in writing the code of procedure or the rules of court in force
pericial | Evidence and experts | Expert witness | You tell a fact from its evidence, and a clue from proof; You explain the chain of custody and what breaks it; You prepare or review an expert report in a real case; You testify as an expert, or examine experts, as your job; Courts appoint you when the experts disagree | You get a forensic method accepted, or ruled out, by the courts | Your evidence solves a case that had been closed, or frees someone wrongly convicted
interrogar | Examining witnesses | Cross-examiner | You ask without putting the answer in the question; You prepare a list of questions and know what each one is for; You question a witness in a real case; You cross-examine with the file in your head, and know when to stop; You get the other side's witness to help you | You take apart in court a false testimony that would have decided a serious case | The transcript of a cross-examination of yours is used to teach others
juicio | Oral trial | Trial lawyer | You watch a whole trial and explain its stages; You compete in a mock trial and get corrected; You take part in a real hearing, with a judge in front of you; You take trials from the opening to the closing; Other trial lawyers learn by watching you | You are invited into a college of trial lawyers that nobody can apply to | You win a trial that ends up in the law books
apelaciones | Appeals | Appellate lawyer | You explain what a higher court reviews and what it doesn't; You find the error in a ruling that is worth an appeal; You draft an appeal that is admitted; You write and argue appeals as your job; Trial lawyers call you before the trial, to protect the appeal | You win in the highest court of your country | You win a case that had been lost in every court before
colectivas | Class actions and causes | Strategic litigator | You explain why thousands of small harms are worth one lawsuit; You choose a case, and a plaintiff, that can change a rule; You help bring together the plaintiffs of a real collective case; You lead class actions or public interest cases; You plan campaigns of several cases over the years | You win a collective case that pays or protects thousands of people | You win, after losing others, the case that changes the law
ejecucion | Debt and enforcement | Enforcement lawyer | You explain what can be seized for a debt and what can't; You claim a debt in writing, with its interest well calculated; You trace assets and help enforce a real ruling; You collect, or defend debtors, as your job; You follow assets through companies and countries | You collect a judgment everyone had given up on, across a border | You win a ruling that protects from seizure what a family needs to live
arbitraje | Arbitration | Arbitrator | You explain why two companies would rather not go to court; You draft an arbitration clause that works; You help in a real arbitration, as secretary, assistant or party; You act as counsel or arbitrator; The parties choose you to preside | You preside over the tribunal in a dispute with a state | An award of yours is published, and later ones follow it
mediacion | Mediation | Mediator | You help two people listen to each other without taking sides; You tell what someone asks for from what they need; You co-mediate a real case; You mediate as your job, trained and registered; You train mediators, and get called when talks break down | You mediate a conflict that had already cost lives, and the agreement holds | You start the mediation service that a city or a country uses

empresa | In-house counsel | General counsel | You explain what a lawyer inside a company can do that one outside can't; You turn a legal problem into a decision a manager understands; You review contracts inside a real company; You work as in-house counsel; You head the legal department and sit with the board | You steer a company through a crisis that could have closed it | You build from zero the legal department of a company that now works on several continents
cumplimiento | Compliance | Compliance officer | You explain why a company needs an anonymous channel for reports; You check who is really behind a client or a supplier; You write or test a real policy: gifts, conflicts or money laundering; You run a compliance program; You get the board to drop a profitable deal because of its risk | A scheme you detected is stopped and proven | A regulator holds up a program you designed as the model to follow
notaria | Notary | Notary | You tell a public document from a private one; You draft a deed; You check a property's record and find a charge on it; You attest documents with public authority; Other notaries train with you | Your work is used to train notaries | You are elected to preside over the notaries of your country
registro | Registries and titles | Registrar | You get a certificate from a registry and understand it; You follow a property, a company or a person through the registry and find the gap; You prepare a real entry or a title search; You decide what gets registered, or work as a conveyancer; You solve double entries and lost titles | You rebuild or digitize the registry a country or a region depends on | You register thousands of people or properties that officially did not exist
socio | Running a law firm | Managing partner | You understand what a client is really asking, and tell them what it will cost; You keep deadlines, files and fees in order; You run a practice for a year, your own or part of a firm; You live from your own office, or you are a partner; You lead a firm that works without you in the room | An independent guide ranks your firm among the first of your country | The firm you founded is still open years after you left it
asistencia | Paralegal work | Paralegal | You put a messy file in order, and anyone finds a page in a minute; You fill in a form and it isn't sent back; You prepare a real case: evidence, exhibits, chronology and calendar; You work as a paralegal, legal assistant or legal secretary; You run the team, and lawyers check with you before filing | You find the document that wins a case of years | You hold the highest certification of your profession, or preside over its association
procuracion | Filings and procedures | Legal agent | You know which window, which form and which hour; You file a document and come back with proof of receipt; You follow a real case at a court or a ministry every week; You represent others in their filings: agent, procurator, scrivener or process server; You open the way where a procedure had been stuck for years | You get an absurd requirement removed for everyone | You are elected to head the college of your profession
traduccion | Legal translation | Legal translator | You notice when a legal word has no equivalent in another language; You translate a contract, and a lawyer corrects you; You translate a document used in a real procedure, or interpret in a hearing; You work as a sworn translator, court interpreter or lawyer-linguist; You are trusted with texts where every language version is the law | A law, treaty or ruling you translated is the official text | You publish a legal dictionary that the profession uses
legaltech | Legal tech and operations | Legal engineer | You let templates and a calendar remember for you; You automate a document, or a step an office repeated by hand; You set up a real system: cases, billing or electronic evidence; You run the technology or the operations of a firm, a court or a legal department; You measure what legal work costs, and change how it is done | A tool of yours is used by thousands of lawyers, or by a system of courts | Something you built lets people without a lawyer solve their case

judicatura | The bench | Judge | You watch hearings and explain why the judge decided that way; You write a ruling as an exercise, with its reasons; You work with a judge on real cases, as a clerk or a trainee; You are a judge; Other judges follow your rulings, or train with you | You sit on the highest court of your country, or on an international one | A dissenting opinion of yours becomes the law years later
paz | Justice of the peace | Lay judge | You settle a quarrel between neighbors, and both accept it; You know which cases go to a small court and which don't; You serve on a jury, a lay court or a community council; You serve as a justice of the peace, a lay magistrate or a village judge; Your community brings you its conflicts before going to court | You end a feud that had lasted for generations, and the peace holds | You train the justices of the peace of a whole region
fiscalia | Prosecution | Prosecutor | You explain what a prosecutor has to prove, and what they must hand to the defense; You build the theory of a case, with its evidence and its gaps; You work on a real investigation, supervised; You investigate and accuse as a prosecutor; You drop the case that is weak, and win the hard one | You dismantle a criminal organization, with final convictions | You head the prosecution service of a country or a region
defensa | Public defense | Public defender | You explain why everyone deserves a defense, even the guilty; You interview a person in custody and explain what comes next; You visit clients in jail and prepare a real hearing; You defend those who can't pay, case after case; You try the gravest cases and train new defenders | You win the acquittal of someone the whole country had already condemned | You win a ruling that changes how people who can't pay are defended
estado | Government counsel | State attorney | You explain who defends the state when someone sues it; You write an opinion on whether a public office may do something; You work on a real case or regulation in a public office; You advise or defend a public institution as your job; Ministers or mayors ask you before signing | You defend your country in a case that put its budget or its territory at stake | You are appointed attorney general, solicitor general or head of the state's lawyers
legislativa | Legislative drafting | Legislative drafter | You follow a bill from its proposal to its publication; You rewrite an article until it can only mean one thing; You take part in a real draft: a bylaw, a regulation or a bill; You draft or advise in a parliament, a ministry or a council; You see the hole in a law before it comes out | A law you drafted is in force, and it stood when it was challenged in court | A model law or a drafting manual of yours is used in other countries
secretaria | Court administration | Court clerk | You explain what happens to a document from the moment it is filed; You put together a case file without missing a page; You help run a real hearing: notices, record and exhibits; You work as a court clerk, registrar, usher or administrator; You run a court, and its delay goes down | You clear the backlog of a whole court, and the figures prove it | The courts of a region or a country work the way you designed
estenografia | Court reporting | Court reporter | You take notes of a conversation without changing what was said; You learn a shorthand system, or to dictate the record by voice; You produce the transcript of a real hearing, reviewed by someone else; You certify the record of hearings, at over 200 words a minute; You give the text in real time, word for word, in long trials | You win a medal in a national or world speed contest | You take the record of a trial that goes down in history
alguacil | Enforcement officer | Bailiff | You know what an officer who comes with a court order can and can't do; You explain an order to someone without humiliating them; You accompany a real service, seizure or eviction; You serve and enforce court orders as your job; You carry out the hard ones without violence | You carry out, with nobody hurt, an order that had failed several times | You change how evictions or seizures are done in your whole region
pueblo | Ombudsman | Ombudsman | You tell someone where to complain when an office won't answer; You turn an angry complaint into facts, dates and a request; You handle real complaints against public offices; You investigate and mediate between people and the state, as your job; Your reports get answers, even without the power to order | A report of yours makes a government apologize, pay or change | You are appointed ombudsman of a country, a region or a great institution
ayuda | Legal aid | Community lawyer | You help a neighbor read a letter they were afraid to open; You explain their rights to a group, without one technical word; You attend cases in a law clinic, or as a community paralegal; You give free legal help as your job, or every month; You bring together volunteers, funds and cases | You open a legal aid center that goes on without you | You win free legal help, by law or by ruling, for people who had none
restaurativa | Restorative justice | Facilitator | You tell punishing from repairing; You ask forgiveness for a harm, and repair it; You help in a circle or a meeting between a victim and an offender; You facilitate restorative processes as your job; You take the gravest ones: deaths, sexual violence, whole communities | You bring restorative justice to a system of schools, prisons or courts, and it stays | You lead a truth or reparation process that a whole community accepts
`,
  links: `
derecho *derecho from paperwork to a profession
derecho teoria what law is
derecho argumentacion thinking like a lawyer
derecho etica what you may never do
teoria *filosofia what is just
teoria argumentacion why a reason counts
argumentacion *debate both sides of a case
argumentacion *matematicas proving it step by step
argumentacion judicatura the reasons of a ruling
etica *limites knowing when to say no
etica cumplimiento ethics made into procedure
etica socio conflicts of interest
comparado integracion one rule for several countries
comparado traduccion the same idea in two systems
comparado legislativa what worked elsewhere
doctrina *ensenar teaching
doctrina investigacion where articles begin
doctrina teoria the great questions
romano *historia from Rome to Napoleon
romano obligaciones where contracts come from
romano canonico the Roman roots of the church's law
common apelaciones where precedents are made
common investigacion finding the case that binds
common judicatura being bound by those before you
islamico financiero finance without interest
islamico sucesiones the fixed shares of an estate
islamico familia the marriage contract
judio arbitraje a beit din as arbitrator
judio familia divorce and the get
canonico familia the nullity of a marriage
hindu familia marriage and adoption
hindu sucesiones the joint family estate
consuetudinario paz the authority of the elders
consuetudinario humanos the rights of Indigenous peoples
consuetudinario agrario communal land
constitucional humanos fundamental rights
constitucional electoral who may vote and be elected
constitucional legislativa the limit of every law
administrativo estado who defends the decision
administrativo contratacion how the state buys
administrativo urbanistico permits
administrativo pueblo when an office won't answer
contratacion construccion public works
contratacion economico where corruption hides
tributario *economia what a tax does to people
tributario *finanzas your own taxes
tributario societario how a company is taxed
tributario comercio import duties
electoral *estadistica turning votes into seats
migratorio *interpretacion telling a story in another language
migratorio humanos asylum
migratorio laboral permission to work
urbanistico *geografia reading the ground
urbanistico inmobiliario what may be built
ambiental *biologia what an ecosystem needs
ambiental energia the price of extracting
ambiental danos making the polluter pay
energia agrario water for the fields
educativo *ensenar the classroom from inside
educativo infancia the right to school
penal *psicologia intent
penal fiscalia accusing
penal defensa defending
penal juicio the criminal trial
economico *economia following the money
economico cumplimiento stopping it in time
economico financiero money laundering
victimas *escuchar listening without judging
victimas *consentimiento what consent is
victimas fiscalia whoever suffered it must be heard
victimas infancia when the victim is a child
transito *conducir the rules of the road
transito seguros who pays for the crash
transito pericial reconstructing the crash
penitenciario defensa after the sentence
penitenciario humanos dignity in prison
penitenciario restaurativa coming back
militar penal crimes in uniform
militar atrocidades the laws of war
internacional *geografia borders
internacional arbitraje disputes between states
internacional atrocidades crimes that concern everyone
internacional aeroespacial what belongs to nobody
humanos ayuda defending those who can't pay
atrocidades pericial proving what was denied
integracion competencia one market, the same rules
conflictos familia couples from two countries
conflictos sucesiones an inheritance in two countries
comercio maritimo cargo at sea
obligaciones *derecho the contract anyone signs
obligaciones empresa a contract every day
obligaciones consumo contracts nobody negotiates
danos *medicina reading an injury
danos seguros the insurer on the other side
danos salud malpractice
consumo *vender the other side of the counter
consumo colectivas many small harms
inmobiliario registro whose it is
inmobiliario notaria the deed
inmobiliario arrendamiento owning and renting
arrendamiento *hogar the home at stake
arrendamiento ayuda stopping an eviction
construccion arbitraje disputes that can't stop the works
familia *pareja what love signs
familia infancia custody
familia mediacion agreeing without a trial
infancia *crianza what a child needs
infancia *psicologia how a child remembers
capacidad *cuidar caring without deciding for them
capacidad sucesiones deciding while you can
capacidad social pensions and support
sucesiones notaria the will
societario *emprender starting the company
societario fusiones buying and joining companies
societario asociaciones who decides in an organization
asociaciones *voluntariado giving a cause a legal form
fusiones *inversion what a company is worth
fusiones *negociar closing the deal
fusiones competencia when it gets too big
financiero valores raising money
financiero insolvencia when it isn't paid back
valores *inversion shares and bonds
insolvencia laboral jobs in a bankruptcy
insolvencia ejecucion collecting what is left
seguros *estadistica putting a price on risk
seguros maritimo where insurance was born
competencia *economia how a market works
maritimo *navegar life on board
aeroespacial *astronomia the sky as a territory
marcas *diseno the logo
marcas autor protecting what you create
marcas patentes protecting what you invent
autor *escritura the rights of a text
autor *composicion the rights of a song
autor entretenimiento living from a work
patentes *electronica inventions
patentes salud medicines
datos *seguridad what a breach exposes
datos tecnologia what an app knows about you
datos cumplimiento proving you take care of it
tecnologia *ia who answers for a machine
tecnologia *programacion reading what the code does
tecnologia legaltech law made with software
medios constitucional freedom of expression
medios *escritura what may be published
entretenimiento *produccion records
entretenimiento *cine films
entretenimiento deportivo rights to an image
deportivo *futbol transfers
deportivo arbitraje the court of sport
arte *arte knowing what you defend
arte internacional returning what was looted
laboral sindical alone or together
laboral igualdad equal work, equal pay
laboral accidentes when work hurts
sindical *negociar the bargaining table
sindical mediacion ending a strike
social salud disability
social accidentes compensation
accidentes *medicina diseases that come from work
igualdad humanos equal in dignity
igualdad educativo who gets into school
salud *medicina the patient's record
salud *filosofia the limits of medicine
agrario *botanica seeds and harvests
agrario animal animals that feed us
animal *animales understanding them first
animal ambiental wildlife
investigacion redaccion what holds up a brief
investigacion asistencia finding it on time
redaccion *escritura writing so that it is understood
redaccion procesal every step is a document
redaccion legislativa one meaning only
procesal ejecucion collecting what you won
procesal secretaria deadlines and notices
procesal colectivas joining many lawsuits
pericial *quimica the laboratory
pericial interrogar questioning an expert
interrogar *psicologia why a memory changes
interrogar juicio the heart of a trial
juicio *oratoria speaking to a judge
juicio *narrar telling the case as a story
juicio *actuacion presence
apelaciones redaccion winning on paper
apelaciones judicatura correcting an error
arbitraje mediacion ending it out of court
mediacion *escuchar listening to both
mediacion *negociar looking for the way out
empresa *liderazgo deciding with the board
empresa cumplimiento keeping the company clean
empresa societario the board and its minutes
notaria registro from the deed to the record
notaria procuracion paperwork that has to be right
registro *datos the memory of a country
socio *emprender a firm is a business too
socio legaltech working with less paper
asistencia *mecanografia documents all day
asistencia procuracion the calendar and the counter
asistencia legaltech keeping the cases in order
procuracion secretaria the counter from both sides
traduccion *interpretacion the witness who speaks another language
traduccion *ingles contracts in English
traduccion internacional treaties in several languages
legaltech *programacion building the tool
judicatura secretaria a court that works
judicatura paz judging close to home
paz mediacion both accept it
defensa ayuda law for those who can't pay
estado legislativa the text the state will defend
secretaria estenografia the record of the hearing
estenografia *mecanografia speed
alguacil ejecucion making a ruling real
alguacil arrendamiento evictions
pueblo ayuda someone to turn to
pueblo mediacion between people and an office
ayuda *voluntariado helping for nothing
restaurativa victimas repairing the harm
restaurativa infancia young offenders
fiscalia *debate holding the accusation
defensa *debate holding the doubt
restaurativa *gen-disculpa repairing before others
capacidad *gen-padres deciding with them
paz *gen-vecinos when talking wasn't enough
`,
  also: `
derecho: lawyer, attorney, solicitor, law degree, law school, jurist | teoria: jurisprudence, philosophy of law | argumentacion: legal argument, legal interpretation | etica: professional responsibility, deontology | comparado: foreign law | doctrina: law professor, legal scholar, academic, legal scholarship
romano: civil law tradition, civil code, legal history | common: case law, precedent, barrister | islamico: sharia, shariah, fiqh, mufti, qadi | judio: halakha, halacha, beit din, rabbinical court | canonico: church law, ecclesiastical law | hindu: dharmashastra | consuetudinario: indigenous law, tribal law, customary law, native title
constitucional: constitutional lawyer, civil rights | administrativo: public law, regulatory law, government law | contratacion: public contracts, tenders, government contracts | tributario: tax attorney, taxes, tax lawyer | electoral: election lawyer, voting rights | migratorio: immigration, asylum, visas, nationality, refugee law | urbanistico: zoning, land use | ambiental: environmental law, climate law | energia: oil and gas, mining law, water law, utilities | educativo: school law
penal: criminal lawyer, criminal defense, penal law | economico: fraud, corruption, money laundering, financial crime | victimas: domestic violence, victims rights | transito: traffic tickets, dui, car accidents | penitenciario: prison law, parole, probation officer, sentencing | militar: military justice, court martial, jag
internacional: international law, treaties, diplomacy | humanos: human rights lawyer | atrocidades: international criminal law, humanitarian law, genocide, extradition | integracion: european union law, eu law, regional integration | conflictos: conflict of laws, private international law | comercio: customs, customs broker, wto, sanctions, import export
obligaciones: contract law, civil lawyer, private law | danos: personal injury, tort law, negligence, product liability | consumo: consumer protection, consumer rights | inmobiliario: property law, real estate lawyer, land law | arrendamiento: landlord and tenant, housing law, eviction | construccion: building law | familia: divorce, custody, family lawyer, divorce lawyer, custody lawyer | infancia: juvenile law, adoption, child protection, child welfare | capacidad: elder law, guardianship, disability rights | sucesiones: probate, trusts, inheritance, wills, estate planning
societario: corporate law, business law, commercial law | asociaciones: nonprofit law, foundations, charities, cooperatives | fusiones: m and a, due diligence | financiero: banking law, islamic finance, project finance | valores: securities law, capital markets, investment funds, stock market | insolvencia: bankruptcy, bankruptcy trustee | seguros: insurance lawyer | competencia: antitrust | maritimo: admiralty, shipping law | aeroespacial: aviation law, space law
marcas: trademark, intellectual property, brands | autor: author rights, intellectual property law | patentes: patent agent, patent engineer, inventions | datos: gdpr, privacy, dpo | tecnologia: cyber law, internet law, ai law, cybercrime, crypto | medios: defamation, press law, telecommunications law | entretenimiento: music law, film law, gaming law | deportivo: sports agent, sports lawyer | arte: art law, cultural property
laboral: labor law, employment lawyer, labour law | sindical: union, trade union, collective bargaining | social: pensions, disability benefits, welfare law | accidentes: workers compensation, occupational safety, health and safety | igualdad: discrimination, harassment, anti discrimination | salud: medical law, medical malpractice, bioethics, life sciences | agrario: agricultural law, food law, land law reform | animal: animal rights
investigacion: law clerk, law librarian, legal researcher | redaccion: legal drafting, briefs | procesal: litigation, litigator, civil litigation, lawsuits | pericial: forensic expert, expert witness, forensics, evidence law | interrogar: cross examination, witness examination | juicio: trial lawyer, trial advocacy, courtroom | apelaciones: appellate law, appeal | colectivas: class action, public interest litigation, strategic litigation | ejecucion: debt collection, collections, garnishment | arbitraje: arbitrator, international arbitration | mediacion: mediator, dispute resolution, adr
empresa: general counsel, corporate counsel, legal department | cumplimiento: compliance officer, anti money laundering, kyc | notaria: notary public | registro: land registry, registrar, conveyancer, conveyancing, title search, civil registry | socio: law office, law practice, law partner | asistencia: paralegal, legal assistant, legal secretary | procuracion: process server, judicial scrivener, gestor | traduccion: sworn translator, lawyer linguist | legaltech: legal operations, legal engineer, ediscovery, legal software
judicatura: judge, magistrate, justice | paz: jury, juror, lay judge, magistrates court | fiscalia: prosecutor, district attorney, state prosecutor | defensa: public defender | estado: attorney general, solicitor general, government lawyer, city attorney | legislativa: legislative drafter, bill drafting, parliamentary counsel | secretaria: court clerk, court administrator, usher | estenografia: court reporter, stenographer, stenography | alguacil: bailiff, sheriff, marshal, enforcement agent | pueblo: ombudsperson, public advocate | ayuda: legal aid lawyer, pro bono, law clinic, community paralegal | restaurativa: truth commission, victim offender mediation`,
  people: `
derecho | Mahatma Gandhi | Called to the bar in London, he practiced law in South Africa for years
derecho | Amal Clooney | Practices in two countries, from New York to the courts of England
teoria | Hans Kelsen | Wrote the Pure Theory of Law, read in law schools all over the world
teoria | H. L. A. Hart | The Concept of Law is still where the discussion starts
argumentacion | Robert Alexy | Wrote the theory of legal argumentation that courts use to weigh rights
argumentacion | Aharon Barak | Judge whose way of interpreting the law is studied by judges of many countries
etica | Jesselyn Radack | Revealed that her own department had ignored her ethics advice
etica | Monroe H. Freedman | Asked aloud what a lawyer owes a client who lies, and changed how ethics is taught
comparado | Andrés Bello | Wrote Chile's civil code, which several countries of the Americas adopted
comparado | Gustave Boissonade | A French jurist who drafted the first modern codes of Japan
doctrina | William Blackstone | Courts have cited his Commentaries for more than two centuries
doctrina | Christopher Columbus Langdell | Created the case method, the way law is taught in many countries
romano | Theodor Mommsen | His edition of Justinian's Digest is still the reference
romano | Jean-Étienne-Marie Portalis | One of the four authors of the Napoleonic Code
common | Lord Atkin = Richard Atkin, Baron Atkin | Decided the case of the snail in the bottle, which every student knows
common | Lord Denning = Tom Denning, Baron Denning | His rulings, such as High Trees, changed the law of contract
islamico | Taqi Usmani | Chairs the board that sets the sharia standards of Islamic banks
islamico | Abd El-Razzak El-Sanhuri | Wrote the civil code of Egypt, a model for much of the Arab world
judio | Moshe Feinstein | His responsa, the Igrot Moshe, are still used to rule
judio | Ovadia Yosef | Freed the wives of nearly a thousand soldiers missing in the Yom Kippur War
canonico | Raymond of Peñafort | Compiled the Decretals, the law of the Church for seven centuries
canonico | Pietro Gasparri | Led the writing of the first Code of Canon Law
hindu | Indira Jaising | Won for Hindu mothers the right to be guardians of their children
hindu | Pandurang Vaman Kane | His History of Dharmaśāstra is the great reference on Hindu law
consuetudinario | Eddie Mabo | Got Australia to recognize that the land already had owners
consuetudinario | Thomas R. Berger | Lawyer of the Nisga'a in the case that recognized Indigenous title in Canada
constitucional | B. R. Ambedkar | Chaired the committee that drafted the Constitution of India
constitucional | Albie Sachs | Helped shape South Africa's constitution and then sat on its court
administrativo | Eduardo García de Enterría | Taught a whole country how to control the power of its administration
administrativo | Kenneth Culp Davis | His treatise shaped the administrative law of the United States
contratacion | Oby Ezekwesili | Cleaned up public contracts in Nigeria, where they called her Madam Due Process
contratacion | Daria Kaleniuk | Cofounded the center that hunts corruption in Ukraine's public spending
tributario | Stanley S. Surrey | Rewrote how his country, and its treaties, think about taxes
tributario | Klaus Vogel | His commentary on tax treaties is used all over the world
electoral | Charles Morgan Jr. | Won the case that made every vote worth the same
electoral | Jimmy Carter | Led missions to observe elections in dozens of countries
migratorio | Wayne M. Collins | Gave thousands of Japanese Americans their citizenship back
migratorio | Fridtjof Nansen | Created a passport for people without a country
urbanistico | Edward Bassett | Wrote New York's zoning code, the first of a whole country
urbanistico | Jane Jacobs | Led the neighbors who stopped the expressway that was going to cut Manhattan in two
ambiental | M. C. Mehta | Got the courts to clean up the Ganges and protect the Taj Mahal
ambiental | Farhana Yamin | Got the goal of net zero emissions into the Paris Agreement
energia | Juan Pablo Pérez Alfonzo | The lawyer behind Venezuela's oil law and the founding of OPEC
energia | Elwood Mead | Wrote the water laws of Wyoming, copied by other states
educativo | Charles Hamilton Houston | Opened the doors of a law school that didn't admit Black students
educativo | Jules Ferry | His laws made French schools free, secular and compulsory
penal | Bryan Stevenson | His organization has saved more than 130 people from the death penalty
penal | Arthur Conan Doyle | Sherlock Holmes's author helped clear two men convicted of crimes they didn't commit
economico | José Ugaz | The prosecutor who recovered millions stolen from Peru
economico | Eva Joly | Took on the Elf case, the great corruption scandal of France
victimas | Kenneth Feinberg | Ran the fund that compensated the families of September 11
victimas | Ellen Pence | Created the Duluth model, which police and courts follow in many countries
transito | Ralph Nader | Cars carry seat belts by law because of his book
transito | William Phelps Eno | Wrote the first traffic code of New York, and never learned to drive
penitenciario | Victoria Kent | Ran the prisons of Spain and took the chains and shackles out of them
penitenciario | Kiran Bedi | Turned one of the largest prisons in the world into a school
militar | Francis Lieber | Wrote the first modern code of the laws of war
militar | Charles Swift | The Navy lawyer who defended a Guantánamo prisoner up to the Supreme Court, and won
internacional | Philippe Sands | Argued in The Hague for the return of the Chagos Islands
internacional | Tommy Koh | Presided over the conference that wrote the constitution of the oceans
humanos | Jeff Dudgeon | Beat his country in Strasbourg, and being gay stopped being a crime there
humanos | René Cassin | One of the authors of the Universal Declaration of Human Rights
atrocidades | Ben Ferencz | At 27 he was the chief prosecutor of one of the Nuremberg trials
atrocidades | Souleymane Guengueng | Gathered in secret the testimonies that convicted a dictator
integracion | Éliane Vogel-Polsky | Took to the European court the case that won equal pay for women
integracion | Walter Hallstein | The law professor who helped found the European Community
conflictos | Tobias Asser | Founded the Hague Conference on Private International Law and won the Nobel
conflictos | Antonio Sánchez de Bustamante y Sirven | Wrote the code of private international law of fifteen countries
comercio | Carla Anderson Hills | Lawyer who negotiated the free trade agreement of North America
comercio | Roberto Azevêdo | Argued Brazil's cases at the World Trade Organization, and then ran it
obligaciones | Karl Llewellyn | Main author of the commercial code used all over the United States
obligaciones | Robert Joseph Pothier | His treatise on obligations went almost whole into the Napoleonic Code
danos | Melvin Belli | Known as the King of Torts, he won rights for injured consumers
danos | Robert Bilott | Spent twenty years against DuPont for the water it had poisoned
consumo | Harvey Washington Wiley | Father of the law that took poisons out of food and medicines
consumo | Elizabeth Warren | The law professor who devised an agency that protects borrowers
inmobiliario | Hernando de Soto = Hernando de Soto (economist) | Drove the program that gave titles to a million families in Peru
inmobiliario | James Rouse | Bought the land of a whole city in secret, and built it
arrendamiento | Irene Grootboom | From a shack, won the ruling on the right to housing in South Africa
arrendamiento | Mary Barbour | Her rent strike won the law that froze the rents of a country
construccion | Michael Latham | His report changed how building contracts are made and paid
construccion | William Nelson Cromwell | The lawyer who closed the deal that let the Panama Canal be finished
familia | Mary Bonauto | Won marriage for same-sex couples before the Supreme Court
familia | Bernard S. Cohen | Won the case that let people of different races marry
infancia | Eglantyne Jebb | Wrote the first declaration of the rights of the child
infancia | Kailash Satyarthi | Has taken tens of thousands of children out of forced labor
capacidad | Judith Heumann | Won, with others, the law that protects disabled people in her country
capacidad | Mathew Rosengart | Ended the thirteen-year guardianship of Britney Spears
sucesiones | Myra Clark Gaines | Fought for her inheritance for more than fifty years, and won
sucesiones | Jesse Dukeminier | Wrote the book from which wills are taught in his country
societario | William T. Allen | His Caremark ruling defined what directors must watch over
societario | Adolf A. Berle | Explained who really controls a large company
asociaciones | Peter Benenson | The lawyer who founded Amnesty International
asociaciones | Franz Hermann Schulze-Delitzsch | Founded the first credit unions and drafted the law that protects them
fusiones | Martin Lipton | Invented the poison pill, the defense against hostile takeovers
fusiones | Joseph Flom | The lawyer companies looked for in every hostile takeover
financiero | H. Rodgin Cohen | Was in nearly every bank rescue of the 2008 crisis
financiero | Muhammad Yunus | Invented loans for those no bank would lend to, and won the Nobel
valores | Larry Sonsini | The lawyer of Silicon Valley: Apple, Google, Netscape
valores | Irving Picard | Recovered billions for the victims of the Madoff fraud
insolvencia | Harvey R. Miller | Led the bankruptcy of Lehman Brothers, the largest in history
insolvencia | John J. Ray III | Called in to clean up after Enron and FTX
seguros | Cuthbert Heath | Insured what nobody insured, from burglary to earthquakes
seguros | Lord Mansfield = William Murray, 1st Earl of Mansfield | Settled that whoever takes out insurance must tell the whole truth
competencia | Margrethe Vestager | Fined the technology giants in the name of Europe
competencia | Thurman Arnold | Took more monopolies to court than anyone before him
maritimo | Hugo Grotius | From the capture of a ship he drew the freedom of the seas
maritimo | Samuel Plimsoll | Won the line on every hull that stops ships being overloaded
aeroespacial | Manfred Lachs | Led the negotiation of the treaty that governs outer space
aeroespacial | Eilene Galloway | Helped found NASA, and then worked on the law of outer space for decades
marcas | Christian Louboutin | Registered a color: the red of his soles
marcas | Fritz G. Lanham | The trademark law of the United States carries his name
autor | Victor Hugo | Pushed for the treaty that protects authors all over the world
autor | Pierre N. Leval | His article defined what may be quoted and transformed
patentes | Robert Kearns | Invented the intermittent wiper and beat Ford and Chrysler in court
patentes | Giles Rich | Wrote the patent law of 1952, and then judged by it for decades
datos | Max Schrems | As a law student he brought down the data agreement between Europe and the US
datos | Spiros Simitis | Father of the first data protection law in the world
tecnologia | Lawrence Lessig | Founded Creative Commons and explained that code is law
tecnologia | Tim Wu | Coined the term net neutrality, now part of the law of many countries
medios | James Goodale | Told the New York Times to publish the Pentagon Papers
medios | Floyd Abrams | Has defended freedom of expression before the Supreme Court for decades
entretenimiento | Olivia de Havilland | Beat her film studio, and the law on artists' contracts carries her name
entretenimiento | Allen Grubman | The first lawyer in the Rock and Roll Hall of Fame
deportivo | Jean-Marc Bosman | Because of his case, footballers leave free when their contract ends
deportivo | Dick Pound | The lawyer who was the first president of the World Anti-Doping Agency
arte | E. Randol Schoenberg | Got Klimt's paintings back for the family they were stolen from
arte | Nicholas Roerich | A treaty that protects art in wartime carries his name
laboral | Frances Perkins | Behind the minimum wage and the forty-hour week of her country
laboral | Hugo Sinzheimer | One of the fathers of labor law, in the Weimar constitution
sindical | Lech Wałęsa | An electrician who signed the agreement that legalized free unions
sindical | Marvin Miller | Turned baseball players into one of the strongest unions of his country
social | William Beveridge | His report was the plan of the British welfare state
social | Wilbur J. Cohen | Helped write his country's social security, and later Medicare
accidentes | Alice Hamilton | Proved that lead and other poisons made factory workers ill
accidentes | Crystal Eastman | Wrote the first workers' compensation law of New York
igualdad | Clara Campoamor | Won the vote for the women of Spain in Parliament
igualdad | Pauli Murray | Wrote the argument with which racial and sex discrimination were beaten
salud | Zackie Achmat | His campaign won free HIV treatment for a whole country
salud | Mary Warnock = Mary Warnock, Baroness Warnock | Led the report that set the limits of research with embryos
agrario | Emiliano Zapata | Put in writing that the land belongs to those who work it
agrario | Vandana Shiva | Has spent decades fighting the patents on seeds
animal | Richard Martin = Richard Martin (Irish politician) | Won the first law in the world against cruelty to cattle
animal | Steven M. Wise | Took the rights of chimpanzees and an elephant to court
investigacion | Carl Malamud | Put the law online for free, and won in the Supreme Court
investigacion | John Briggs West | Built the system with which case law is searched in his country
redaccion | Louis Brandeis | Won with a brief full of facts; that kind of brief has his name
redaccion | Bryan A. Garner | Wrote the manuals from which lawyers learn to write
procesal | David Dudley Field II | Wrote the code of civil procedure that half his country copied
procesal | Eduardo Juan Couture | Wrote the draft code from which much of Latin America's procedure comes
pericial | Alec Jeffreys | His DNA test freed an innocent man and found the culprit
pericial | Barry Scheck | His Innocence Project has freed hundreds of people with DNA
interrogar | Clarence Darrow | Put the prosecutor himself on the stand in the trial over evolution
interrogar | David Maxwell Fyfe = David Maxwell Fyfe, 1st Earl of Kilmuir | His cross-examination of Göring at Nuremberg is still studied
juicio | Gerry Spence | Won the Silkwood case and never lost a criminal trial
juicio | Abraham Lincoln | Before he was president he won a murder trial with an almanac
apelaciones | Constance Baker Motley | Won nine of the ten cases she argued before the Supreme Court
apelaciones | Dale Minami | Got a conviction overturned forty years later
colectivas | Thurgood Marshall | Won the case that ended segregated schools
colectivas | Martyn Day = Martyn Day (lawyer) | Won compensation for thousands of Kenyans tortured under British rule
ejecucion | Solon | Freed the Athenians who had been enslaved for debt
ejecucion | Luis María Drago | Got it accepted that a country's debts aren't collected with warships
arbitraje | Yves Fortier = Yves Fortier (ambassador) | Presided over the Yukos arbitration, the largest award in history
arbitraje | Federico Sclopis | Presided over the arbitration that avoided a war between two powers
mediacion | Martti Ahtisaari | Mediated the peace of Aceh, which still holds, and won the Nobel
mediacion | Frank Sander | Imagined the courthouse with many doors, one of them mediation
empresa | Brad Smith = Brad Smith (American lawyer) | Closed Microsoft's antitrust wars from its legal department
empresa | Benjamin W. Heineman Jr. | Built General Electric's legal department, a model for the rest
cumplimiento | Cynthia Cooper = Cynthia Cooper (accountant) | Found, working at night, the WorldCom fraud
cumplimiento | Harry Markopolos | Warned for years that Madoff's numbers were impossible
notaria | Rolandino de' Passaggeri = it:Rolandino de' Passaggeri | His Summa taught notaries for centuries
notaria | Juan Vallet de Goytisolo = es:Juan Vallet de Goytisolo | A notary who came to preside over Spain's academy of law
registro | Robert Richard Torrens | Invented the land registry that dozens of countries use
registro | Nandan Nilekani | Gave an official identity to more than a billion people
socio | Paul Drennan Cravath | Invented the way large law firms are still organized
socio | Nelson Mandela | Opened with Oliver Tambo the first Black law firm of South Africa
asistencia | Erin Brockovich | A clerk with no law degree who found the files that beat a giant
asistencia | Merrell Williams Jr. | The paralegal who brought the tobacco industry's secrets to light
procuracion | Cass Sunstein | From the White House he went after paperwork that serves nobody
procuracion | Philip K. Howard | Has spent decades cutting absurd rules out of his country's paperwork
traduccion | Mitsukuri Rinsho | Translated the French codes and invented the legal words Japanese lacked
traduccion | Henry Campbell Black | Wrote the legal dictionary that lawyers still use
legaltech | Richard Susskind | Saw decades ahead how computers would change lawyers' work
legaltech | Robert Shapiro = Robert Shapiro (lawyer) | One of the founders of LegalZoom, legal papers without a lawyer
judicatura | John Marshall Harlan | Dissented alone against segregation, and history proved him right
judicatura | Brenda Hale = Brenda Hale, Baroness Hale of Richmond | The first woman to preside over the Supreme Court of the United Kingdom
paz | Anton Çetta | Reconciled hundreds of families that had been killing each other for generations
paz | Esther Hobart Morris | The first woman justice of the peace in the United States
fiscalia | Giovanni Falcone | Put hundreds of mafiosi in prison in a single trial
fiscalia | Julio César Strassera | The prosecutor in the trial of the juntas of Argentina: "Never again"
defensa | John Adams | Defended the soldiers the whole city hated, and most were acquitted
defensa | Clarence Earl Gideon | From his cell, in pencil, he won a lawyer for everyone who can't pay
estado | Archibald Cox | Solicitor general, and the prosecutor who asked a president for the tapes
estado | M. C. Setalvad | India's first attorney general, and the one who served the longest
legislativa | Benjamin V. Cohen | Drafted the New Deal laws that are still in force
legislativa | Henry Thring = Henry Thring, 1st Baron Thring | Wrote the manual from which laws are drafted in English
secretaria | Arthur T. Vanderbilt | Reorganized the courts of New Jersey, and other states copied him
secretaria | William Howard Taft | The only president who was also chief justice: he put the courts in order
estenografia | Charles Dickens | Before his novels he recorded trials in shorthand
estenografia | Isaac Pitman | Invented the shorthand with which trials were recorded for a century
alguacil | Bass Reeves | Arrested more than three thousand fugitives, and was never wounded
alguacil | Tom Dart | The sheriff who refused to evict tenants who had paid their rent
pueblo | Thuli Madonsela | Made a president pay back what he spent on his house
pueblo | Emily O'Reilly | Ombudsman of Ireland and then of the whole European Union
ayuda | Reginald Heber Smith | His book started legal aid in the United States
ayuda | Clara Shortridge Foltz | Came up with the public defender, for those who can't pay a lawyer
restaurativa | Howard Zehr | Known as the grandfather of restorative justice
restaurativa | Desmond Tutu | Presided over the Truth and Reconciliation Commission of South Africa
@ | Ruth Bader Ginsburg | Taught, compared legal systems, won cases for equality and ended up on the Supreme Court
@ | Cicero | Won trials, governed, wrote on the laws and is still read two thousand years later`,
};
