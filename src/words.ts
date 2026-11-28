// Word packs for Word Behind. One line per word, in the same order as LANGS: English|French|Spanish|German|Italian.
// Written without accents (the BUSY Bar's fonts have none): German umlauts as ae/oe/ue, as German does without them.
// Kept as one string per theme and split only for the theme being played, to spare the bar's memory.

export const LANGS = ["en", "fr", "es", "de", "it"] as const;
export type Lang = (typeof LANGS)[number];

export interface Theme {
  id: string;
  names: string; // the theme's name in each language, "|"-separated
  words: string; // one word per line, each line "|"-separated by language
}

export const THEMES: Theme[] = [
  {
    id: "animals",
    names: "ANIMALS|ANIMAUX|ANIMALES|TIERE|ANIMALI",
    words: `dog|chien|perro|Hund|cane
cat|chat|gato|Katze|gatto
horse|cheval|caballo|Pferd|cavallo
cow|vache|vaca|Kuh|mucca
pig|cochon|cerdo|Schwein|maiale
sheep|mouton|oveja|Schaf|pecora
rabbit|lapin|conejo|Kaninchen|coniglio
lion|lion|leon|Loewe|leone
tiger|tigre|tigre|Tiger|tigre
elephant|elephant|elefante|Elefant|elefante
giraffe|girafe|jirafa|Giraffe|giraffa
monkey|singe|mono|Affe|scimmia
bear|ours|oso|Baer|orso
wolf|loup|lobo|Wolf|lupo
fox|renard|zorro|Fuchs|volpe
snake|serpent|serpiente|Schlange|serpente
frog|grenouille|rana|Frosch|rana
turtle|tortue|tortuga|Schildkroete|tartaruga
shark|requin|tiburon|Hai|squalo
whale|baleine|ballena|Wal|balena
dolphin|dauphin|delfin|Delfin|delfino
penguin|pingouin|pinguino|Pinguin|pinguino
owl|hibou|buho|Eule|gufo
eagle|aigle|aguila|Adler|aquila
bee|abeille|abeja|Biene|ape
butterfly|papillon|mariposa|Schmetterling|farfalla
spider|araignee|arana|Spinne|ragno
crocodile|crocodile|cocodrilo|Krokodil|coccodrillo
kangaroo|kangourou|canguro|Kaenguru|canguro
camel|chameau|camello|Kamel|cammello
mouse|souris|raton|Maus|topo
duck|canard|pato|Ente|anatra
chicken|poule|gallina|Huhn|gallina
goat|chevre|cabra|Ziege|capra
donkey|ane|burro|Esel|asino
zebra|zebre|cebra|Zebra|zebra
hippo|hippopotame|hipopotamo|Nilpferd|ippopotamo
rhino|rhinoceros|rinoceronte|Nashorn|rinoceronte
gorilla|gorille|gorila|Gorilla|gorilla
panda|panda|panda|Panda|panda
koala|koala|koala|Koala|koala
squirrel|ecureuil|ardilla|Eichhoernchen|scoiattolo
hedgehog|herisson|erizo|Igel|riccio
bat|chauve-souris|murcielago|Fledermaus|pipistrello
parrot|perroquet|loro|Papagei|pappagallo
peacock|paon|pavo real|Pfau|pavone
octopus|pieuvre|pulpo|Krake|polpo
crab|crabe|cangrejo|Krabbe|granchio
jellyfish|meduse|medusa|Qualle|medusa
snail|escargot|caracol|Schnecke|lumaca
ant|fourmi|hormiga|Ameise|formica
mosquito|moustique|mosquito|Muecke|zanzara
ladybug|coccinelle|mariquita|Marienkaefer|coccinella
deer|cerf|ciervo|Hirsch|cervo
seal|phoque|foca|Robbe|foca
flamingo|flamant rose|flamenco|Flamingo|fenicottero
ostrich|autruche|avestruz|Strauss|struzzo
swan|cygne|cisne|Schwan|cigno
cheetah|guepard|guepardo|Gepard|ghepardo
dinosaur|dinosaure|dinosaurio|Dinosaurier|dinosauro`,
  },
  {
    id: "food",
    names: "FOOD|NOURRITURE|COMIDA|ESSEN|CIBO",
    words: `apple|pomme|manzana|Apfel|mela
banana|banane|platano|Banane|banana
bread|pain|pan|Brot|pane
cheese|fromage|queso|Kaese|formaggio
pizza|pizza|pizza|Pizza|pizza
chocolate|chocolat|chocolate|Schokolade|cioccolato
coffee|cafe|cafe|Kaffee|caffe
egg|oeuf|huevo|Ei|uovo
rice|riz|arroz|Reis|riso
pasta|pates|pasta|Nudeln|pasta
soup|soupe|sopa|Suppe|zuppa
salad|salade|ensalada|Salat|insalata
cake|gateau|pastel|Kuchen|torta
ice cream|glace|helado|Eis|gelato
strawberry|fraise|fresa|Erdbeere|fragola
lemon|citron|limon|Zitrone|limone
orange|orange|naranja|Orange|arancia
tomato|tomate|tomate|Tomate|pomodoro
potato|pomme de terre|patata|Kartoffel|patata
carrot|carotte|zanahoria|Karotte|carota
honey|miel|miel|Honig|miele
milk|lait|leche|Milch|latte
butter|beurre|mantequilla|Butter|burro
sandwich|sandwich|bocadillo|Sandwich|panino
popcorn|pop-corn|palomitas|Popcorn|popcorn
burger|hamburger|hamburguesa|Hamburger|hamburger
fries|frites|patatas fritas|Pommes|patatine
croissant|croissant|cruasan|Croissant|cornetto
watermelon|pasteque|sandia|Wassermelone|anguria
pancake|crepe|tortita|Pfannkuchen|crespella
grape|raisin|uva|Traube|uva
pear|poire|pera|Birne|pera
cherry|cerise|cereza|Kirsche|ciliegia
pineapple|ananas|pina|Ananas|ananas
coconut|noix de coco|coco|Kokosnuss|cocco
peach|peche|melocoton|Pfirsich|pesca
avocado|avocat|aguacate|Avocado|avocado
mushroom|champignon|champinon|Pilz|fungo
onion|oignon|cebolla|Zwiebel|cipolla
garlic|ail|ajo|Knoblauch|aglio
corn|mais|maiz|Mais|mais
cucumber|concombre|pepino|Gurke|cetriolo
pepper|poivron|pimiento|Paprika|peperone
sausage|saucisse|salchicha|Wurst|salsiccia
ham|jambon|jamon|Schinken|prosciutto
fish|poisson|pescado|Fisch|pesce
steak|steak|filete|Steak|bistecca
sushi|sushi|sushi|Sushi|sushi
taco|taco|taco|Taco|taco
hot dog|hot-dog|perrito caliente|Hotdog|hot dog
cookie|biscuit|galleta|Keks|biscotto
candy|bonbon|caramelo|Bonbon|caramella
jam|confiture|mermelada|Marmelade|marmellata
yogurt|yaourt|yogur|Joghurt|yogurt
tea|the|te|Tee|te
juice|jus de fruit|zumo|Saft|succo
waffle|gaufre|gofre|Waffel|cialda
donut|beignet|rosquilla|Donut|ciambella
peanut|cacahuete|cacahuete|Erdnuss|arachide
lollipop|sucette|piruleta|Lutscher|lecca-lecca`,
  },
  {
    id: "objects",
    names: "OBJECTS|OBJETS|OBJETOS|DINGE|OGGETTI",
    words: `chair|chaise|silla|Stuhl|sedia
phone|telephone|telefono|Telefon|telefono
key|cle|llave|Schluessel|chiave
umbrella|parapluie|paraguas|Regenschirm|ombrello
clock|horloge|reloj|Uhr|orologio
glasses|lunettes|gafas|Brille|occhiali
book|livre|libro|Buch|libro
pen|stylo|boligrafo|Kugelschreiber|penna
scissors|ciseaux|tijeras|Schere|forbici
lamp|lampe|lampara|Lampe|lampada
mirror|miroir|espejo|Spiegel|specchio
bicycle|velo|bicicleta|Fahrrad|bicicletta
car|voiture|coche|Auto|macchina
guitar|guitare|guitarra|Gitarre|chitarra
computer|ordinateur|ordenador|Computer|computer
pillow|oreiller|almohada|Kissen|cuscino
candle|bougie|vela|Kerze|candela
backpack|sac a dos|mochila|Rucksack|zaino
hat|chapeau|sombrero|Hut|cappello
shoe|chaussure|zapato|Schuh|scarpa
balloon|ballon|globo|Luftballon|palloncino
toothbrush|brosse a dents|cepillo de dientes|Zahnbuerste|spazzolino
hammer|marteau|martillo|Hammer|martello
ladder|echelle|escalera|Leiter|scala
window|fenetre|ventana|Fenster|finestra
door|porte|puerta|Tuer|porta
television|television|television|Fernseher|televisione
suitcase|valise|maleta|Koffer|valigia
camera|appareil photo|camara|Kamera|fotocamera
sofa|canape|sofa|Sofa|divano
spoon|cuillere|cuchara|Loeffel|cucchiaio
fork|fourchette|tenedor|Gabel|forchetta
knife|couteau|cuchillo|Messer|coltello
plate|assiette|plato|Teller|piatto
cup|tasse|taza|Tasse|tazza
bottle|bouteille|botella|Flasche|bottiglia
bed|lit|cama|Bett|letto
table|table|mesa|Tisch|tavolo
fridge|frigo|nevera|Kuehlschrank|frigorifero
oven|four|horno|Ofen|forno
broom|balai|escoba|Besen|scopa
towel|serviette|toalla|Handtuch|asciugamano
soap|savon|jabon|Seife|sapone
comb|peigne|peine|Kamm|pettine
toilet paper|papier toilette|papel higienico|Klopapier|carta igienica
wallet|portefeuille|cartera|Geldbeutel|portafoglio
ring|bague|anillo|Ring|anello
necklace|collier|collar|Halskette|collana
belt|ceinture|cinturon|Guertel|cintura
glove|gant|guante|Handschuh|guanto
sock|chaussette|calcetin|Socke|calzino
paintbrush|pinceau|pincel|Pinsel|pennello
drum|tambour|tambor|Trommel|tamburo
piano|piano|piano|Klavier|pianoforte
kite|cerf-volant|cometa|Drachen|aquilone
map|carte|mapa|Landkarte|mappa
envelope|enveloppe|sobre|Briefumschlag|busta
remote control|telecommande|mando a distancia|Fernbedienung|telecomando
headphones|casque audio|auriculares|Kopfhoerer|cuffie
tent|tente|tienda de campana|Zelt|tenda`,
  },
  {
    id: "jobs",
    names: "JOBS|METIERS|PROFESIONES|BERUFE|MESTIERI",
    words: `doctor|medecin|medico|Arzt|medico
teacher|professeur|profesor|Lehrer|insegnante
firefighter|pompier|bombero|Feuerwehrmann|pompiere
police officer|policier|policia|Polizist|poliziotto
cook|cuisinier|cocinero|Koch|cuoco
pilot|pilote|piloto|Pilot|pilota
farmer|agriculteur|granjero|Bauer|contadino
baker|boulanger|panadero|Baecker|fornaio
dentist|dentiste|dentista|Zahnarzt|dentista
nurse|infirmier|enfermero|Krankenpfleger|infermiere
astronaut|astronaute|astronauta|Astronaut|astronauta
singer|chanteur|cantante|Saenger|cantante
actor|acteur|actor|Schauspieler|attore
painter|peintre|pintor|Maler|pittore
mechanic|mecanicien|mecanico|Mechaniker|meccanico
hairdresser|coiffeur|peluquero|Friseur|parrucchiere
waiter|serveur|camarero|Kellner|cameriere
plumber|plombier|fontanero|Klempner|idraulico
lawyer|avocat|abogado|Anwalt|avvocato
photographer|photographe|fotografo|Fotograf|fotografo
journalist|journaliste|periodista|Journalist|giornalista
architect|architecte|arquitecto|Architekt|architetto
magician|magicien|mago|Zauberer|mago
clown|clown|payaso|Clown|pagliaccio
postman|facteur|cartero|Brieftraeger|postino
scientist|scientifique|cientifico|Wissenschaftler|scienziato
pirate|pirate|pirata|Pirat|pirata
king|roi|rey|Koenig|re
detective|detective|detective|Detektiv|detective
programmer|programmeur|programador|Programmierer|programmatore
vet|veterinaire|veterinario|Tierarzt|veterinario
butcher|boucher|carnicero|Metzger|macellaio
carpenter|menuisier|carpintero|Schreiner|falegname
electrician|electricien|electricista|Elektriker|elettricista
gardener|jardinier|jardinero|Gaertner|giardiniere
fisherman|pecheur|pescador|Fischer|pescatore
soldier|soldat|soldado|Soldat|soldato
judge|juge|juez|Richter|giudice
taxi driver|chauffeur de taxi|taxista|Taxifahrer|tassista
bus driver|chauffeur de bus|conductor de autobus|Busfahrer|autista
cashier|caissier|cajero|Kassierer|cassiere
librarian|bibliothecaire|bibliotecario|Bibliothekar|bibliotecario
surgeon|chirurgien|cirujano|Chirurg|chirurgo
pharmacist|pharmacien|farmaceutico|Apotheker|farmacista
lifeguard|maitre-nageur|socorrista|Bademeister|bagnino
referee|arbitre|arbitro|Schiedsrichter|arbitro
dancer|danseur|bailarin|Taenzer|ballerino
musician|musicien|musico|Musiker|musicista
writer|ecrivain|escritor|Schriftsteller|scrittore
sculptor|sculpteur|escultor|Bildhauer|scultore
window cleaner|laveur de vitres|limpiacristales|Fensterputzer|lavavetri
builder|macon|albanil|Maurer|muratore
cowboy|cowboy|vaquero|Cowboy|cowboy
knight|chevalier|caballero|Ritter|cavaliere
spy|espion|espia|Spion|spia
queen|reine|reina|Koenigin|regina
youtuber|youtubeur|youtuber|Youtuber|youtuber
lumberjack|bucheron|lenador|Holzfaeller|taglialegna
DJ|DJ|DJ|DJ|DJ
babysitter|baby-sitter|canguro|Babysitter|babysitter`,
  },
  {
    id: "places",
    names: "PLACES|LIEUX|LUGARES|ORTE|LUOGHI",
    words: `beach|plage|playa|Strand|spiaggia
school|ecole|escuela|Schule|scuola
hospital|hopital|hospital|Krankenhaus|ospedale
airport|aeroport|aeropuerto|Flughafen|aeroporto
library|bibliotheque|biblioteca|Bibliothek|biblioteca
museum|musee|museo|Museum|museo
restaurant|restaurant|restaurante|Restaurant|ristorante
cinema|cinema|cine|Kino|cinema
zoo|zoo|zoo|Zoo|zoo
forest|foret|bosque|Wald|bosco
mountain|montagne|montana|Berg|montagna
desert|desert|desierto|Wueste|deserto
island|ile|isla|Insel|isola
castle|chateau|castillo|Schloss|castello
kitchen|cuisine|cocina|Kueche|cucina
bathroom|salle de bain|bano|Badezimmer|bagno
supermarket|supermarche|supermercado|Supermarkt|supermercato
bakery|boulangerie|panaderia|Baeckerei|panetteria
stadium|stade|estadio|Stadion|stadio
church|eglise|iglesia|Kirche|chiesa
train station|gare|estacion de tren|Bahnhof|stazione
park|parc|parque|Park|parco
farm|ferme|granja|Bauernhof|fattoria
office|bureau|oficina|Buero|ufficio
swimming pool|piscine|piscina|Schwimmbad|piscina
bank|banque|banco|Bank|banca
prison|prison|carcel|Gefaengnis|prigione
volcano|volcan|volcan|Vulkan|vulcano
space|espace|espacio|Weltraum|spazio
circus|cirque|circo|Zirkus|circo
garden|jardin|jardin|Garten|giardino
bedroom|chambre|dormitorio|Schlafzimmer|camera da letto
garage|garage|garaje|Garage|garage
car wash|station de lavage|lavado de coches|Autowaschanlage|autolavaggio
cave|grotte|cueva|Hoehle|grotta
river|riviere|rio|Fluss|fiume
lake|lac|lago|See|lago
waterfall|cascade|cascada|Wasserfall|cascata
jungle|jungle|selva|Dschungel|giungla
bridge|pont|puente|Bruecke|ponte
lighthouse|phare|faro|Leuchtturm|faro
harbor|port|puerto|Hafen|porto
hotel|hotel|hotel|Hotel|albergo
pharmacy|pharmacie|farmacia|Apotheke|farmacia
post office|bureau de poste|oficina de correos|Postamt|ufficio postale
gas station|station-service|gasolinera|Tankstelle|benzinaio
playground|aire de jeux|parque infantil|Spielplatz|parco giochi
theater|theatre|teatro|Theater|teatro
market|marche|mercado|Markt|mercato
cemetery|cimetiere|cementerio|Friedhof|cimitero
factory|usine|fabrica|Fabrik|fabbrica
university|universite|universidad|Universitaet|universita
gym|salle de sport|gimnasio|Fitnessstudio|palestra
elevator|ascenseur|ascensor|Aufzug|ascensore
tunnel|tunnel|tunel|Tunnel|galleria
north pole|pole Nord|Polo Norte|Nordpol|Polo Nord
moon|lune|luna|Mond|luna
igloo|igloo|iglu|Iglu|igloo
pyramid|pyramide|piramide|Pyramide|piramide
amusement park|parc d'attractions|parque de atracciones|Freizeitpark|luna park`,
  },
  {
    id: "sports",
    names: "SPORTS & HOBBIES|SPORTS ET LOISIRS|DEPORTES|SPORT & HOBBYS|SPORT E HOBBY",
    words: `football|football|futbol|Fussball|calcio
tennis|tennis|tenis|Tennis|tennis
swimming|natation|natacion|Schwimmen|nuoto
skiing|ski|esqui|Skifahren|sci
dancing|danse|baile|Tanzen|danza
boxing|boxe|boxeo|Boxen|pugilato
cycling|cyclisme|ciclismo|Radfahren|ciclismo
running|course a pied|correr|Laufen|corsa
yoga|yoga|yoga|Yoga|yoga
golf|golf|golf|Golf|golf
basketball|basket|baloncesto|Basketball|pallacanestro
surfing|surf|surf|Surfen|surf
fishing|peche|pesca|Angeln|pesca
climbing|escalade|escalada|Klettern|arrampicata
chess|echecs|ajedrez|Schach|scacchi
karate|karate|karate|Karate|karate
painting|peinture|pintura|Malen|pittura
gardening|jardinage|jardineria|Gartenarbeit|giardinaggio
camping|camping|camping|Camping|campeggio
skateboarding|skate|monopatin|Skateboarden|skateboard
volleyball|volley|voleibol|Volleyball|pallavolo
horse riding|equitation|equitacion|Reiten|equitazione
bowling|bowling|bolos|Bowling|bowling
karaoke|karaoke|karaoke|Karaoke|karaoke
juggling|jonglage|malabares|Jonglieren|giocoleria
photography|photographie|fotografia|Fotografie|fotografia
knitting|tricot|tejer|Stricken|lavoro a maglia
diving|plongee|buceo|Tauchen|immersione
hiking|randonnee|senderismo|Wandern|escursionismo
sailing|voile|vela|Segeln|vela
rugby|rugby|rugby|Rugby|rugby
handball|handball|balonmano|Handball|pallamano
baseball|baseball|beisbol|Baseball|baseball
ice hockey|hockey sur glace|hockey sobre hielo|Eishockey|hockey su ghiaccio
ice skating|patinage|patinaje|Eislaufen|pattinaggio
snowboarding|snowboard|snowboard|Snowboarden|snowboard
judo|judo|judo|Judo|judo
fencing|escrime|esgrima|Fechten|scherma
archery|tir a l'arc|tiro con arco|Bogenschiessen|tiro con l'arco
gymnastics|gymnastique|gimnasia|Turnen|ginnastica
table tennis|ping-pong|ping-pong|Tischtennis|ping-pong
badminton|badminton|badminton|Badminton|badminton
rowing|aviron|remo|Rudern|canottaggio
weightlifting|halterophilie|halterofilia|Gewichtheben|sollevamento pesi
marathon|marathon|maraton|Marathon|maratona
cooking|cuisine|cocina|Kochen|cucina
reading|lecture|lectura|Lesen|lettura
singing|chant|canto|Singen|canto
drawing|dessin|dibujo|Zeichnen|disegno
video games|jeux video|videojuegos|Videospiele|videogiochi
puzzle|puzzle|puzle|Puzzle|puzzle
magic tricks|tours de magie|trucos de magia|Zaubertricks|giochi di magia
roller skating|roller|patinaje sobre ruedas|Rollschuhlaufen|pattini a rotelle
kayaking|kayak|kayak|Kajakfahren|kayak
skydiving|parachutisme|paracaidismo|Fallschirmspringen|paracadutismo
darts|flechettes|dardos|Darts|freccette
billiards|billard|billar|Billard|biliardo
trampoline|trampoline|cama elastica|Trampolin|trampolino
bird watching|ornithologie|observacion de aves|Vogelbeobachtung|birdwatching
pottery|poterie|alfareria|Toepfern|ceramica`,
  },
  {
    id: "characters",
    names: "CHARACTERS|PERSONNAGES|PERSONAJES|FIGUREN|PERSONAGGI",
    words: `vampire|vampire|vampiro|Vampir|vampiro
ghost|fantome|fantasma|Gespenst|fantasma
witch|sorciere|bruja|Hexe|strega
mermaid|sirene|sirena|Meerjungfrau|sirena
dragon|dragon|dragon|Drache|drago
robot|robot|robot|Roboter|robot
zombie|zombie|zombi|Zombie|zombie
superhero|super-heros|superheroe|Superheld|supereroe
princess|princesse|princesa|Prinzessin|principessa
ninja|ninja|ninja|Ninja|ninja
alien|extraterrestre|extraterrestre|Ausserirdischer|alieno
monster|monstre|monstruo|Monster|mostro
fairy|fee|hada|Fee|fata
giant|geant|gigante|Riese|gigante
unicorn|licorne|unicornio|Einhorn|unicorno
snowman|bonhomme de neige|muneco de nieve|Schneemann|pupazzo di neve
Santa Claus|Pere Noel|Papa Noel|Weihnachtsmann|Babbo Natale
skeleton|squelette|esqueleto|Skelett|scheletro
mummy|momie|momia|Mumie|mummia
werewolf|loup-garou|hombre lobo|Werwolf|lupo mannaro
angel|ange|angel|Engel|angelo
devil|diable|diablo|Teufel|diavolo
caveman|homme des cavernes|cavernicola|Hoehlenmensch|uomo delle caverne
viking|viking|vikingo|Wikinger|vichingo
dwarf|nain|enano|Zwerg|nano
genie|genie de la lampe|genio de la lampara|Flaschengeist|genio della lampada
scarecrow|epouvantail|espantapajaros|Vogelscheuche|spaventapasseri
yeti|yeti|yeti|Yeti|yeti
baby|bebe|bebe|Baby|neonato
grandma|mamie|abuela|Oma|nonna
grandpa|papi|abuelo|Opa|nonno
bride|mariee|novia|Braut|sposa
tourist|touriste|turista|Tourist|turista
thief|voleur|ladron|Dieb|ladro
ballerina|ballerine|bailarina|Ballerina|ballerina
sumo wrestler|sumo|luchador de sumo|Sumoringer|lottatore di sumo
mime artist|mime|mimo|Pantomime|mimo
bodybuilder|culturiste|culturista|Bodybuilder|culturista
cheerleader|pom-pom girl|animadora|Cheerleader|cheerleader
samurai|samourai|samurai|Samurai|samurai
gladiator|gladiateur|gladiador|Gladiator|gladiatore
pharaoh|pharaon|faraon|Pharao|faraone
musketeer|mousquetaire|mosquetero|Musketier|moschettiere
mad scientist|savant fou|cientifico loco|verrueckter Professor|scienziato pazzo
teddy bear|ours en peluche|osito de peluche|Teddybaer|orsacchiotto
doll|poupee|muneca|Puppe|bambola
puppet|marionnette|marioneta|Marionette|marionetta
statue|statue|estatua|Statue|statua
sleepwalker|somnambule|sonambulo|Schlafwandler|sonnambulo
villain|mechant|villano|Boesewicht|cattivo
hunter|chasseur|cazador|Jaeger|cacciatore
surfer|surfeur|surfista|Surfer|surfista
beekeeper|apiculteur|apicultor|Imker|apicoltore
rock star|rock star|estrella de rock|Rockstar|rockstar
conductor|chef d'orchestre|director de orquesta|Dirigent|direttore d'orchestra
lion tamer|dompteur|domador|Dompteur|domatore
tightrope walker|funambule|equilibrista|Seiltaenzer|funambolo
snake charmer|charmeur de serpents|encantador de serpientes|Schlangenbeschwoerer|incantatore di serpenti
goalkeeper|gardien de but|portero|Torwart|portiere
Easter bunny|lapin de Paques|conejo de Pascua|Osterhase|coniglio pasquale`,
  },
  {
    id: "actions",
    names: "ACTIONS TO MIME|ACTIONS A MIMER|ACCIONES PARA IMITAR|PANTOMIME|AZIONI DA MIMARE",
    words: `sleep|dormir|dormir|schlafen|dormire
eat|manger|comer|essen|mangiare
drink|boire|beber|trinken|bere
run|courir|correr|rennen|correre
jump|sauter|saltar|springen|saltare
swim|nager|nadar|schwimmen|nuotare
dance|danser|bailar|tanzen|ballare
sing|chanter|cantar|singen|cantare
laugh|rire|reir|lachen|ridere
cry|pleurer|llorar|weinen|piangere
sneeze|eternuer|estornudar|niesen|starnutire
yawn|bailler|bostezar|gaehnen|sbadigliare
wake up|se reveiller|despertarse|aufwachen|svegliarsi
read|lire|leer|lesen|leggere
write|ecrire|escribir|schreiben|scrivere
drive|conduire|conducir|Auto fahren|guidare
fly|voler|volar|fliegen|volare
climb|grimper|trepar|klettern|arrampicarsi
fall|tomber|caer|hinfallen|cadere
push|pousser|empujar|schieben|spingere
pull|tirer|tirar|ziehen|tirare
throw|lancer|lanzar|werfen|lanciare
catch|attraper|atrapar|fangen|afferrare
kick|donner un coup de pied|dar una patada|treten|calciare
clap|applaudir|aplaudir|klatschen|applaudire
whistle|siffler|silbar|pfeifen|fischiare
knock|frapper a la porte|llamar a la puerta|anklopfen|bussare
hug|faire un calin|abrazar|umarmen|abbracciare
kiss|faire un bisou|besar|kuessen|baciare
wave|faire coucou|saludar con la mano|winken|salutare
shake hands|serrer la main|dar la mano|Haende schuetteln|stringere la mano
brush teeth|se brosser les dents|cepillarse los dientes|Zaehne putzen|lavarsi i denti
shave|se raser|afeitarse|sich rasieren|radersi
comb hair|se coiffer|peinarse|sich kaemmen|pettinarsi
take a shower|prendre une douche|ducharse|duschen|fare la doccia
get dressed|s'habiller|vestirse|sich anziehen|vestirsi
wash dishes|faire la vaisselle|fregar los platos|abwaschen|lavare i piatti
iron|repasser|planchar|buegeln|stirare
vacuum|passer l'aspirateur|pasar la aspiradora|staubsaugen|passare l'aspirapolvere
sweep|balayer|barrer|fegen|spazzare
paint a wall|peindre un mur|pintar una pared|eine Wand streichen|dipingere un muro
take a photo|prendre une photo|hacer una foto|fotografieren|fare una foto
phone someone|telephoner|llamar por telefono|telefonieren|telefonare
walk the dog|promener le chien|pasear al perro|Gassi gehen|portare fuori il cane
sew|coudre|coser|naehen|cucire
row a boat|ramer|remar|rudern|remare
ski|skier|esquiar|Ski fahren|sciare
skate|patiner|patinar|Schlittschuh laufen|pattinare
ride a horse|monter a cheval|montar a caballo|reiten|cavalcare
juggle|jongler|hacer malabares|jonglieren|fare il giocoliere
play guitar|jouer de la guitare|tocar la guitarra|Gitarre spielen|suonare la chitarra
play piano|jouer du piano|tocar el piano|Klavier spielen|suonare il piano
blow up a balloon|gonfler un ballon|inflar un globo|Ballon aufblasen|gonfiare un palloncino
open a door|ouvrir une porte|abrir una puerta|eine Tuer oeffnen|aprire una porta
hide|se cacher|esconderse|sich verstecken|nascondersi
whisper|chuchoter|susurrar|fluestern|sussurrare
shiver|grelotter|tiritar|frieren|tremare dal freddo
sunbathe|bronzer|tomar el sol|sonnenbaden|abbronzarsi
snore|ronfler|roncar|schnarchen|russare
lift weights|soulever des poids|levantar pesas|Gewichte heben|sollevare pesi`,
  },
];

/** The words of one theme in one language, without empty lines. */
export function wordsFor(theme: Theme, lang: Lang): string[] {
  const col = LANGS.indexOf(lang);
  const out: string[] = [];
  for (const line of theme.words.split("\n")) {
    const parts = line.split("|");
    const w = (parts[col] || parts[0] || "").trim();
    if (w) out.push(w.toUpperCase());
  }
  return out;
}

export function themeName(theme: Theme, lang: Lang): string {
  const parts = theme.names.split("|");
  return parts[LANGS.indexOf(lang)] || parts[0];
}

// The game's own words, in the same order as LANGS. ASCII only.
const UI: Record<string, string[]> = {
  ready: ["GET READY", "PRETS ?", "LISTOS?", "BEREIT?", "PRONTI?"],
  guesser: ["Guesser: sit at the front", "Devineur : cote avant", "Adivino: lado frontal", "Rater: vorne sitzen", "Chi indovina: davanti"],
  team: ["Team: make them guess!", "Equipe : faites deviner !", "Equipo: haz que adivine", "Team: erklaert das Wort!", "Squadra: fate indovinare!"],
  start: ["START to play", "START pour jouer", "START para jugar", "START zum Spielen", "START per giocare"],
  dontsay: ["Don't say the word!", "Ne dites pas le mot !", "No digas la palabra!", "Sag das Wort nicht!", "Non dite la parola!"],
  correct: ["CORRECT!", "TROUVE !", "CORRECTO!", "RICHTIG!", "ESATTO!"],
  pass: ["PASS", "PASSE", "PASA", "WEITER", "PASSO"],
  timeup: ["TIME'S UP!", "TEMPS ECOULE !", "SE ACABO!", "ZEIT UM!", "TEMPO SCADUTO!"],
  score: ["Score", "Score", "Puntos", "Punkte", "Punti"],
  found: ["found", "trouves", "acertadas", "erraten", "indovinate"],
  best: ["Best", "Record", "Record", "Rekord", "Record"],
  gotit: ["GOT IT: START", "TROUVE: START", "BIEN: START", "RICHTIG: START", "SI: START"],
  skip: ["SKIP: OK", "PASSER: OK", "PASAR: OK", "WEITER: OK", "PASSA: OK"],
  record: ["NEW RECORD!", "RECORD !", "RECORD!", "REKORD!", "RECORD!"],
  lang: ["OK: LANG", "OK: LANGUE", "OK: IDIOMA", "OK: SPRACHE", "OK: LINGUA"],
  again: ["START: again  BACK: menu", "START : rejouer  BACK : menu", "START: otra  BACK: menu", "START: nochmal  BACK: Menue", "START: ancora  BACK: menu"],
};

export function ui(key: string, lang: Lang): string {
  const row = UI[key];
  return row ? row[LANGS.indexOf(lang)] || row[0] : key;
}
