const RAW_DAYS = [
  {
    date: "22/12/26",
    questions: [
      {
        prompt: "1. Name a UK Theme Park",
        items: [
          ["Alton Towers",10,"alton","at"],["Thorpe Park",10,"thorpe","tp"],["Chessington World of Adventures",15,"chessington","chessington woa","cwoa"],["Legoland Windsor",15,"legoland","llw"],["Blackpool Pleasure Beach",20,"blackpool","pleasure beach","bpb"],["Drayton Manor",25,"drayton","dmp"],["Paultons Park",30,"paultons","peppa pig world"],["Flamingo Land",35,"flamingoland"],["Lightwater Valley",40,"lightwater"],["Oakwood Theme Park",45,"oakwood"],["Fantasy Island",45],["Adventure Island",50,"adventure island southend"],["Gulliver's Kingdom",55,"gullivers kingdom"],["Gulliver's World",55,"gullivers world"],["Gulliver's Land",60,"gullivers land"],["Gulliver's Valley",60,"gullivers valley"],["Wicksteed Park",65,"wicksteed"],["Crealy",65,"crealy theme park"],["Woodlands Family Theme Park",70,"woodlands"],["Twinlakes",70,"twinlakes park"],["Wheelgate Park",72,"wheelgate"],["Sundown Adventureland",72,"sundown"],["Brean Theme Park",74,"brean"],["Southport Pleasureland",75,"pleasureland southport"],["Pleasurewood Hills",76],["Great Yarmouth Pleasure Beach",78,"great yarmouth"],["Pettitts Animal Adventure Park",80,"pettitts"],["M&D's Scotland's Theme Park",80,"m&ds","mds"],["Landmark Forest Adventure Park",80,"landmark"],["Codona's",80,"codonas"],["Clarence Pier",85],["Brighton Palace Pier",85,"brighton pier"],["Barry Island Pleasure Park",88,"barry island"],["Harbour Park",90],["Bottons Pleasure Beach",90,"bottons"],["Diggerland",92],["Roarr! Dinosaur Adventure",94,"roarr"],["Folly Farm",95],["Blackgang Chine",96],["Camel Creek Family Theme Park",100,"camel creek"],["Flambards",100],["Funland Hayling Island",100,"funland"],["Joyland",100],["Metroland",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster at Thorpe Park",
        items: [
          ["Hyperia",10],["Stealth",15],["The Swarm",15,"swarm"],["Nemesis Inferno",15,"inferno"],["Saw - The Ride",15,"saw","saw the ride"],["Colossus",20],["The Walking Dead: The Ride",20,"walking dead","x","x no way out"],["Flying Fish",20],["Space Station Zero",75],["Thunder Looper",85],["Mr. Rabbit's Tropical Travels",100,"mr rabbits tropical travels"]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster at Alton Towers",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["Wicker Man",15,"wickerman"],["Oblivion",15],["Rita",15,"rita queen of speed"],["TH13TEEN",15,"thirteen","13"],["Galactica",20],["Spinball Whizzer",20],["Runaway Mine Train",20],["Octonauts Rollercoaster Adventure",20,"octonauts"],["Bluey the Ride: Here Come the Grannies!",25,"bluey","bluey the ride"],["Corkscrew",45],["The Black Hole",50,"black hole"],["Air",55],["Sonic Spinball",60],["Beastie",85],["Thunder Looper",90],["The Beast",95,"new beast","beast"],["4 Man Bob",100,"four man bob"],["Alton Mouse",100],["The Mini Apple",100,"mini apple"]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster at Chessington World of Adventures",
        items: [
          ["Vampire",10],["Dragon's Fury",15,"dragons fury"],["Mandrill Mayhem",15],["Rattlesnake",20],["Scorpion Express",20],["Chase's Mountain Mission",25,"chases mountain mission"],["Runaway Train",65],["Circus World Coaster",100],["Cobra",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster at Blackpool Pleasure Beach",
        items: [
          ["The Big One",10,"big one","pepsi max big one"],["Icon",15],["Infusion",15],["Revolution",15,"irn bru revolution"],["Big Dipper",15],["Grand National",20],["Nickelodeon Streak",20,"rollercoaster","roller coaster"],["Avalanche",20],["Steeplechase",20],["Blue Flyer",20,"zipper dipper"],["Wild Mouse",55],["Space Invader 2",65,"space invader"],["TraumaTizer",75],["Velvet Coaster",88],["Virginia Reel",90],["Texas Tornado",94],["Scenic Railway",96],["Switchback Railway",100],["Tokaydo Express",100],["Vikingar",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster Manufacturer",
        items: [
          ["Bolliger & Mabillard",10,"b&m","bm","bolliger and mabillard"],["Intamin",10],["Vekoma",15],["Mack Rides",15,"mack"],["Gerstlauer",15],["Rocky Mountain Construction",15,"rmc"],["Arrow Dynamics",20,"arrow"],["Schwarzkopf",20,"anton schwarzkopf"],["Great Coasters International",20,"gci"],["S&S Worldwide",20,"s&s","s and s"],["Zamperla",20],["Premier Rides",20,"premier"],["Maurer Rides",20,"maurer"],["Zierer",20],["Pinfari",20],["Gravity Group",35,"the gravity group"],["Custom Coasters International",40,"cci"],["Philadelphia Toboggan Coasters",40,"ptc"],["D.H. Morgan",45,"morgan"],["Giovanola",48],["TOGO",50],["Reverchon",52],["Sartori",55],["Wiegand",55],["Golden Horse",58,"jinma"],["Skyline Attractions",58,"skyline"],["ART Engineering",60],["Fabbri",60],["Chance Rides",72,"chance"],["O.D. Hopkins",75,"hopkins"],["Soquet",80],["Preston & Barbieri",84],["E&F Miler Industries",86,"miler"],["Dinn Corporation",93,"dinn"],["Caripro",95],["PAX Company",100,"pax"],["Meisho",100]
        ]
      },
      {
        prompt: "7. Name a Theme Park in Europe (Outside the UK)",
        items: [
          ["Disneyland Paris",10,"dlp","disneyland park paris"],["Walt Disney Studios Park",15,"disney adventure world"],["Europa-Park",15,"europa park"],["Phantasialand",15],["Efteling",15],["PortAventura Park",15,"portaventura","port aventura"],["Ferrari Land",20],["Gardaland",20],["Energylandia",20],["Liseberg",20],["Tivoli Gardens",20],["Heide Park",20],["Movie Park Germany",20],["Parc Astérix",20,"parc asterix"],["Walibi Holland",20],["Walibi Belgium",20],["Plopsaland De Panne",20,"plopsaland"],["Hansa-Park",35,"hansa park"],["Tripsdrill",38],["Holiday Park",40],["Bobbejaanland",42],["Bellewaerde",44],["Toverland",45],["Mirabilandia",46],["Movieland Park",48],["Parque Warner Madrid",50,"parque warner"],["Parque de Atracciones de Madrid",52],["Terra Mítica",54,"terra mitica"],["Isla Mágica",55,"isla magica"],["Tibidabo",56],["Gröna Lund",56,"grona lund"],["Kolmården",58,"kolmarden"],["Linnanmäki",58,"linnanmaki"],["Särkänniemi",60,"sarkanniemi"],["PowerPark",60],["Fårup Sommerland",62,"farup sommerland"],["Djurs Sommerland",62],["Bakken",62],["Legoland Billund",60],["Legoland Deutschland",60],["Nigloland",64],["Le PAL",64],["Futuroscope",65],["Puy du Fou",65],["Legendia",72],["Wiener Prater",75,"prater"],["Slagharen",86],["Duinrell",86],["Tusenfryd",95]
        ]
      },
      {
        prompt: "8. Name a Theme Park in Florida",
        items: [
          ["Magic Kingdom",10,"mk"],["EPCOT",10],["Disney's Hollywood Studios",15,"hollywood studios","dhs"],["Disney's Animal Kingdom",15,"animal kingdom","dak"],["Universal Studios Florida",15,"universal studios","usf"],["Universal Islands of Adventure",15,"islands of adventure","ioa"],["Universal Epic Universe",15,"epic universe"],["Busch Gardens Tampa Bay",20,"busch gardens tampa","busch gardens"],["SeaWorld Orlando",20,"seaworld"],["Legoland Florida",20],["Typhoon Lagoon",35,"disneys typhoon lagoon"],["Blizzard Beach",35,"disneys blizzard beach"],["Volcano Bay",40,"universals volcano bay"],["Aquatica Orlando",45,"aquatica"],["Discovery Cove",50],["Adventure Island",55],["Fun Spot America Orlando",60,"fun spot","fun spot america"],["Fun Spot America Kissimmee",62,"fun spot kissimmee"],["Gatorland",65],["Peppa Pig Theme Park",65],["Old Town Kissimmee",84,"old town"],["River Country",100,"disneys river country"]
        ]
      },
      {
        prompt: "9. Name a Launch Roller Coaster (Anywhere in the World)",
        items: [
          ["Kingda Ka",10],["Top Thrill Dragster",10,"top thrill 2","ttd","tt2"],["VelociCoaster",15,"jurassic world velocicoaster"],["Hagrid's Magical Creatures Motorbike Adventure",15,"hagrids"],["Maverick",15],["Taron",15],["Stealth",15],["Red Force",15],["Formula Rossa",15],["TRON Lightcycle / Run",20,"tron"],["Guardians of the Galaxy: Cosmic Rewind",20,"cosmic rewind"],["Rock 'n' Roller Coaster",20,"rock n roller coaster"],["Incredicoaster",20,"california screamin"],["Cheetah Hunt",20],["Pantheon",20],["Toutatis",20],["The Ride to Happiness",20,"ride to happiness"],["F.L.Y.",20,"fly"],["Blue Fire",20,"blue fire megacoaster"],["Helix",20],["Taiga",20],["Rita",20],["Icon",20],["Volcano: The Blast Coaster",35,"volcano"],["Superman: Escape from Krypton",35],["Xcelerator",35],["Montezooma's Revenge",40],["Flight of Fear",40],["Joker's Jinx",42],["Poltergeist",42],["Mr. Freeze",42],["Tempesto",45],["Tigris",45],["Electric Eel",45],["Full Throttle",45],["West Coast Racers",48],["Copperhead Strike",45],["Time Traveler",48],["Powder Keg",50],["Storm Runner",45],["iSpeed",50],["Desert Race",50],["Karacho",55],["Flucht von Novgorod",55],["Star Trek: Operation Enterprise",55],["Juvelen",58],["Abyssus",55],["Formuła",58,"formula"],["Anubis The Ride",58],["Fury",58],["Pulsar",58],["Gold Rush",60],["Do-Dodonpa",50,"dodonpa"],["Takabisha",50],["Revenge of the Mummy",45],["Slinky Dog Dash",40],["Pipeline: The Surf Coaster",55],["Maxx Force",70],["Ice Breaker",72],["DarKoaster",78],["Lightning Rod",72],["Psyké Underground",85,"sirocco","turbine"]
        ]
      },
      {
        prompt: "10. Name a Defunct / Closed UK Roller Coaster",
        items: [
          ["Corkscrew",10],["The Black Hole",10,"black hole"],["Nemesis",15],["Air",15],["Wild Mouse",15],["Knightmare",15],["The Ultimate",15,"ultimate"],["Thunder Looper",15],["TraumaTizer",20],["Cyclone",20],["Magnum Force",20],["Bullet",20],["Megafobia",20],["Speed: No Limits",20,"speed no limits"],["Shockwave",20],["G-Force",20,"g force"],["Klondike Gold Mine",20],["Jungle Coaster",20],["Runaway Train",20],["Looping Star",35],["Raptor Attack",40],["Sewer Rat",40],["Viper",45],["Twister",45],["Space Invader 2",45,"space invader"],["Tsunami",45],["Tornado",45],["Beastie",50],["Boomerang",50],["Cannonball Express",50],["Virginia Reel",50],["New Beast",55,"the beast"],["Vikingar",55],["4 Man Bob",60,"four man bob"],["Alton Mouse",60],["Mini Apple",60,"the mini apple"],["Missile",75],["Twin Looper",80]
        ]
      }
    ]
  },
  {
    date: "23/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster Manufactured by Anton Schwarzkopf",
        items: [
          ["Olympia Looping",10,"munchen looping"],["The New Revolution",15,"revolution"],["Montezooma's Revenge",15,"montezoomas revenge"],["Mindbender",15],["Shock Wave",15,"shockwave"],["SooperDooperLooper",20],["Scorpion",20],["Knightmare",20],["Magnum Force",20,"dreier looping"],["Psyké Underground",25,"sirocco","turbine"],["Lisebergbanan",25],["Jetline",25],["Alpina Bahn",30],["Whizzer",30],["Colossus the Fire Dragon",30],["Teststrecke",35,"laser"],["Nessie",35],["Looping Star",35],["Jumbo Jet",35],["Wildcat",35],["Jet Star",40],["Greezed Lightnin'",45,"greased lightnin"],["King Kobra",50],["White Lightnin'",55],["Shuttle Loop",60],["Thriller",70],["Zambezi Zinger",75]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster with a Beyond-Vertical Drop (Over 90 Degrees)",
        items: [
          ["Saw - The Ride",10,"saw","saw the ride"],["Maverick",10],["Takabisha",15],["TMNT Shellraiser",15,"shellraiser"],["Cannibal",15],["Toutatis",20],["Speed: No Limits",20,"speed no limits"],["Rage",20],["Mumbo Jumbo",20],["Fahrenheit",25],["HangTime",25],["Mystery Mine",25],["Der Schwur des Kärnan",30,"karnan"],["Flucht von Novgorod",30],["Anubis The Ride",30],["Monster",35],["Steel Hawg",35],["Timber Drop",40],["Green Lantern Coaster",40],["Dare Devil Dive",45],["Iron Menace",45],["Dr. Diabolical's Cliffhanger",45],["Wrath of Rakshasa",50],["SpongeBob's Rock Bottom Plunge",50],["Typhoon",55],["Falcon",60],["Huracan",65],["Tantrum",65],["Defiance",70],["GaleForce",70],["Abyss",75],["Iron Shark",75],["Tormenta Rampaging Run",85]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Inside a Shopping Mall or Indoor Park / Building",
        items: [
          ["Space Mountain",10,"hyperspace mountain"],["Rock 'n' Roller Coaster",10,"rock n roller coaster"],["Revenge of the Mummy",10,"the mummy"],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["TRON Lightcycle / Run",15,"tron"],["The Walking Dead: The Ride",15,"walking dead","x"],["Harry Potter and the Escape from Gringotts",15,"escape from gringotts"],["Crush's Coaster",20,"crushs coaster"],["Flight of Fear",20],["Mindbender",20],["TMNT Shellraiser",20],["SpongeBob's Rock Bottom Plunge",25],["Eurosat - CanCan Coaster",25,"eurosat"],["Arthur",25],["Winja's Fear",30,"winjas fear","winjas force","winjas"],["Crazy Bats",30,"temple of the night hawk"],["Vogel Rok",30],["Psyké Underground",30,"sirocco","turbine"],["Disaster Transport",35],["The Dark Knight Coaster",35],["Skull Mountain",35],["Laff Trakk",40],["Exterminator",40],["Blazing Fury",45],["Fire in the Hole",45],["Pepsi Orange Streak",50],["Avatar Airbender",50],["Shredder",55],["Canyon Blaster",60],["El Loco",60],["Mission Ferrari",65],["Van Helsing's Factory",70],["Uncharted",75],["Black Diamond",75]
        ]
      },
      {
        prompt: "4. Name a Defunct / Closed Roller Coaster at Cedar Point",
        items: [
          ["Top Thrill Dragster",10,"ttd","dragster"],["Mean Streak",10],["Wicked Twister",15],["Mantis",15],["Disaster Transport",15],["Wildcat",20],["Avalanche Run",25],["Jumbo Jet",35],["Bavarian Beetle",45],["Switchback Railway",55],["Cyclone",60],["Leap the Dips",65],["Wild Mouse",70],["Little Dipper",75],["Racer",80],["Scamper",85]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster with a Vertical Loop Built Before 1985",
        items: [
          ["The Great American Revolution",10,"revolution"],["Corkscrew",10],["Revolution",15,"irn bru revolution"],["Loch Ness Monster",15],["SooperDooperLooper",20],["Montezooma's Revenge",20],["Shock Wave",20,"shockwave"],["Mind Bender",20,"mindbender"],["Python",25],["Demon",25],["Boomerang",25],["Scorpion",30],["Colossus the Fire Dragon",30],["Looping Star",30],["Dreier Looping",35,"magnum force"],["Carolina Cyclone",35],["Viper",35],["Big Loop",40],["Nessie",40],["King Cobra",40],["King Kobra",45],["Orient Express",45],["Double Loop",50],["Greezed Lightnin'",50],["Sirocco",55,"psyke underground"],["Laser",65,"teststrecke"],["Dragon Mountain",70],["Shuttle Loop",75]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Fuji-Q Highland or Nagashima Spa Land",
        items: [
          ["Steel Dragon 2000",10,"steel dragon"],["Fujiyama",10],["Eejanaika",10],["Takabisha",10],["Do-Dodonpa",15,"dodonpa"],["Hakugei",15],["Zokkon",20],["Acrobat",25],["Arashi",25],["White Cyclone",30],["Shuttle Loop",35],["Looping Star",40],["Ultra Twister",45],["Corkscrew",45],["Moonsault Scramble",55],["Wild Mouse",60]
        ]
      },
      {
        prompt: "7. Name a Rocky Mountain Construction (RMC) Hybrid Coaster (I-Box Track)",
        items: [
          ["Steel Vengeance",10,"steve"],["Iron Gwazi",10],["Zadra",15],["Untamed",15],["Hakugei",15],["Twisted Colossus",20],["New Texas Giant",20,"texas giant"],["Iron Rattler",20],["Wildcat's Revenge",25,"wildcats revenge"],["ArieForce One",25,"arieforce 1"],["Lightning Rod",25],["Wicked Cyclone",30],["Twisted Timbers",30],["Twisted Cyclone",35],["Storm Chaser",40],["The Joker",40,"joker"],["Medusa Steel Coaster",50,"medusa"]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster with a Backward Launch or Reverse Spike",
        items: [
          ["Top Thrill 2",10,"tt2"],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["Pantheon",15],["Toutatis",15],["TH13TEEN",15,"thirteen","13"],["Expedition Everest",15],["Boomerang",15],["Revenge of the Mummy",20,"the mummy"],["Mr. Freeze",20],["Wicked Twister",20],["Gold Rush",25],["Ice Breaker",25],["Tempesto",25],["Tigris",25],["Full Throttle",25],["Pulsar",30],["Montezooma's Revenge",30],["Sandy's Blasting Bronco",35],["VelociRaptor",35],["Raik",35],["Good Gravy!",35],["Invertigo",40],["Aftershock",40],["Déjà Vu",45,"deja vu"],["The Flash: Vertical Velocity",45,"vertical velocity"],["Possessed",45],["Electric Eel",50],["Star Trek: Operation Enterprise",55],["Fury",60],["FireChaser Express",60]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster Over 300 Feet Tall (Giga or Strata Coaster)",
        items: [
          ["Kingda Ka",10],["Millennium Force",10],["Top Thrill 2",10,"top thrill dragster"],["Fury 325",10],["Red Force",15],["Leviathan",15],["Intimidator 305",15,"pantherian"],["Steel Dragon 2000",15],["Superman: Escape from Krypton",15],["Falcons Flight",15],["Orion",20],["Tower of Terror II",45]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster with 7 or More Inversions",
        items: [
          ["The Smiler",10,"smiler"],["Colossus",10],["Sik",15],["Dragon Khan",15],["Voltron Nevera",15,"voltron"],["Incredible Hulk Coaster",15,"hulk"],["Kumba",15],["Montu",15],["Banshee",15],["Viper",20],["Scream!",20],["Medusa",20],["Kraken",20],["Dominator",20],["Goudurix",20],["Steel Curtain",20],["Altair",25],["Bizarro",25],["10 Inversion Roller Coaster",30],["Soaring with Dragon",30]
        ]
      }
    ]
  },
  {
    date: "24/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster Manufactured by Vekoma",
        items: [
          ["F.L.Y.",10,"fly"],["Infusion",10],["Kumali",15],["Expedition Everest",15],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["TRON Lightcycle / Run",15,"tron"],["Rock 'n' Roller Coaster",15,"rock n roller coaster"],["Seven Dwarfs Mine Train",15],["Big Thunder Mountain Railroad",15,"big thunder mountain"],["Space Mountain",15,"hyperspace mountain"],["Python",20],["Vogel Rok",20],["Colorado Adventure",20],["Abyssus",20],["Formuła",20,"formula"],["Hals-über-Kopf",20,"hals uber kopf"],["Siren's Curse",20,"sirens curse"],["Boomerang",20],["The Walking Dead: The Ride",20,"walking dead"],["Avengers Assemble: Flight Force",20,"flight force"],["Vampire",25],["Condor",25],["VelociRaptor",25],["Flight of the Pterosaur",25],["Accelerator",25],["Odyssey",25],["Velocity",25],["Battlestar Galactica",30],["Na Fianna Force",30],["Raik",30],["Orkanen",35],["Kvasten",35],["Batwing",35],["Firehawk",35],["Nighthawk",35]
        ]
      },
      {
        prompt: "2. Name a Wooden Roller Coaster in Europe",
        items: [
          ["Wicker Man",10,"wickerman"],["Grand National",15],["Big Dipper",15],["Joris en de Draak",15],["Wodan Timburcoaster",15,"wodan"],["Colossos",15],["Troy",20],["Balder",20],["Wildfire",20],["Tonnerre 2 Zeus",20,"tonnerre de zeus"],["Megafobia",20],["Nickelodeon Streak",25],["Blue Flyer",25],["Rutschebanen",25],["Stampida",25],["Bandit",30],["Mammut",35],["Heidi The Ride",35],["El Toro (Plohn)",40],["Coaster Express",45],["Antelope",50],["Tomahawk",55],["Magnus Colossus",65]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster at Universal Studios (Any Park Worldwide)",
        items: [
          ["Jurassic World VelociCoaster",10,"velocicoaster"],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["The Incredible Hulk Coaster",10,"hulk"],["Revenge of the Mummy",15,"the mummy"],["Harry Potter and the Escape from Gringotts",15,"escape from gringotts"],["Hollywood Rip Ride Rockit",15,"rip ride rockit"],["Stardust Racers",20],["The Flying Dinosaur",20],["Flight of the Hippogriff",20],["Hiccup's Wing Gliders",25],["Curse of the Werewolf",25],["Donkey Kong: Mine-Cart Madness",25,"mine cart madness"],["Hollywood Dream - The Ride",25,"hollywood dream"],["Battlestar Galactica",25],["Dragon Challenge",25,"dueling dragons"],["Space Fantasy - The Ride",30],["Trolls Trollercoaster",35],["Fast & Furious: Hollywood Drift",35],["Pteranodon Flyers",45]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Germany",
        items: [
          ["Europa-Park",10,"europa park"],["Phantasialand",10],["Heide Park",15],["Movie Park Germany",15],["Hansa-Park",20,"hansa park"],["Holiday Park",20],["Tripsdrill",25,"erlebnispark tripsdrill"],["Legoland Deutschland",25],["Belantis",35],["Bayern-Park",35],["Skyline Park",35],["Freizeitpark Plohn",40,"plohn"],["Fort Fun Abenteuerland",45,"fort fun"],["Freizeit-Land Geiselwind",45],["Schwaben Park",50],["Ravensburger Spieleland",55],["Potts Park",65],["Taunus Wunderland",70]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster with 'Dragon' in Its Name",
        items: [
          ["Dragon Khan",10],["Dragon's Fury",10,"dragons fury"],["The Dragon",15,"dragon"],["Iron Dragon",15],["Dueling Dragons",15],["Dragon's Apprentice",20,"dragons apprentice"],["Dragonflier",25],["Dragon Fire",30],["Colossus the Fire Dragon",35],["Dragon Challenge",35],["Dragon Mountain",40],["Dauling Dragon",45],["Feuerdrache",50],["Komodo Dragon",65]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Kings Island",
        items: [
          ["Orion",10],["Banshee",10],["Diamondback",15],["Mystic Timbers",15],["The Beast",15,"beast"],["Flight of Fear",20],["Racer",20],["The Bat",20],["Invertigo",25],["Backlot Stunt Coaster",25],["Adventure Express",25],["Vortex",25],["Son of Beast",25],["Woodstock Express",35],["Snoopy's Soap Box Racers",40],["Queen City Stunt Coaster",45]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster with a Splashdown Effect",
        items: [
          ["Shambhala",10],["SheiKra",10],["Diamondback",15],["Hyperia",15],["Griffon",15],["Manta",20],["Behemoth",20],["De Vliegende Hollander",20,"flying dutchman"],["Poseidon",20],["Atlantica SuperSplash",20],["Pulsar",20],["Journey to Atlantis",25],["Skloosh",45],["Diving Coaster",50]
        ]
      },
      {
        prompt: "8. Name a Theme Park in the Netherlands or Belgium",
        items: [
          ["Efteling",10],["Walibi Holland",15],["Walibi Belgium",15],["Toverland",15],["Plopsaland De Panne",15,"plopsaland"],["Bobbejaanland",20],["Bellewaerde",20],["Slagharen",25,"attractiepark slagharen"],["Duinrell",25],["Plopsa Coo",30],["Drievliet",35],["Hellendoorn",35],["Julianatoren",45],["Boudewijn Seapark",55],["Oud Valkeveen",65]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster Built by Great Coasters International (GCI)",
        items: [
          ["Wicker Man",10,"wickerman"],["Wodan Timburcoaster",10,"wodan"],["Mystic Timbers",15],["Troy",15],["Joris en de Draak",15],["Thunderhead",20],["Gold Striker",20],["White Lightning",20],["GhostRider",25],["Lightning Racer",25],["InvadR",25],["Texas Stingray",25],["Prowler",30],["Renegade",30],["Apocalypse",30],["Heidi The Ride",30],["Kentucky Rumbler",35],["Wildcat",40],["Roar",40]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster That Opened in 2024",
        items: [
          ["Hyperia",10],["Nemesis Reborn",10],["Voltron Nevera",10,"voltron"],["Gold Rush",15],["Minifigure Speedway",15],["Top Thrill 2",15],["Iron Menace",20],["Good Gravy!",20],["Penguin Trek",20],["Phoenix Rising",20],["Bobcat",25],["Fire in the Hole",25],["Luna",30],["Mahuka",30],["Alpenexpress Enzian",30],["Midnight Flyer",45]
        ]
      }
    ]
  },
  {
    date: "25/12/26",
    questions: [
      {
        prompt: "1. Name a Disney Theme Park or Water Park (Anywhere in the World)",
        items: [
          ["Magic Kingdom",10],["Disneyland Park",10,"disneyland"],["EPCOT",15],["Disney's Hollywood Studios",15,"hollywood studios"],["Disney's Animal Kingdom",15,"animal kingdom"],["Disney California Adventure",15,"california adventure"],["Disneyland Paris",15],["Walt Disney Studios Park",20,"disney adventure world"],["Tokyo Disneyland",20],["Tokyo DisneySea",20,"disneysea"],["Hong Kong Disneyland",25],["Shanghai Disneyland",25],["Disney's Typhoon Lagoon",30,"typhoon lagoon"],["Disney's Blizzard Beach",30,"blizzard beach"],["River Country",65,"disneys river country"]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster Named After an Animal or Mythical Creature",
        items: [
          ["VelociCoaster",10,"jurassic world velocicoaster"],["The Swarm",10,"swarm"],["Dragon's Fury",15,"dragons fury"],["Vampire",15],["Fury 325",15],["Mako",15],["Manta",15],["Raptor",15],["Cheetah Hunt",15],["The Beast",15,"beast"],["Kraken",20],["Montu",20],["Iron Gwazi",20],["Tigris",20],["Banshee",20],["Leviathan",20],["Rattlesnake",25],["Mandrill Mayhem",25],["Flying Fish",25],["Fēnix",25,"fenix"],["Black Mamba",25],["Dragon Khan",25],["Cobra's Curse",25,"cobras curse"],["Copperhead Strike",30],["Behemoth",30],["El Toro",30],["Jersey Devil Coaster",30,"jersey devil"],["Viper",30],["Diamondback",30],["Grizzly",35],["Raven",35],["Thunderbird",35],["Phoenix",35],["Loch Ness Monster",35],["Griffon",35],["Alpengeist",35],["Scorpion",40],["Hydra the Revenge",45,"hydra"],["Medusa",45],["Pegasus",50],["Minotaur",60]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Made of Wood (Wooden Coaster)",
        items: [
          ["Wicker Man",10,"wickerman"],["The Beast",10,"beast"],["El Toro",15],["Grand National",15],["Big Dipper",15],["Megafobia",15],["Joris en de Draak",20],["Troy",20],["Wodan Timburcoaster",20,"wodan"],["Colossos",20],["Mystic Timbers",20],["The Voyage",20,"voyage"],["GhostRider",20],["Nickelodeon Streak",25],["Blue Flyer",25],["Balder",25],["Wildfire",25],["Rutschebanen",25],["Tonnerre 2 Zeus",25,"tonnerre de zeus"],["The Raven",25,"raven"],["The Legend",25,"legend"],["Phoenix",25],["Coney Island Cyclone",25,"cyclone"],["Stampida",30],["Bandit",30],["Gold Striker",30],["Thunderhead",30],["Outlaw Run",30],["Boulder Dash",30],["Shivering Timbers",30],["Blue Streak",35],["Twister",35],["Giant Dipper",35],["Ravine Flyer II",35],["Racer",40],["Jack Rabbit",40],["Thunderbolt",45],["Comet",45],["American Eagle",45],["Antelope",50],["Tomahawk",55],["Coaster Express",60],["The Boss",60],["Tremors",65]
        ]
      },
      {
        prompt: "4. Name a Theme Park in California",
        items: [
          ["Disneyland Park",10,"disneyland"],["Disney California Adventure",10,"california adventure"],["Universal Studios Hollywood",10,"universal hollywood"],["Knott's Berry Farm",15,"knotts berry farm","knotts"],["Six Flags Magic Mountain",15,"magic mountain"],["SeaWorld San Diego",15],["Legoland California",20],["Six Flags Discovery Kingdom",25],["California's Great America",25],["Santa Cruz Beach Boardwalk",30],["Pacific Park",35,"santa monica pier"],["Belmont Park",40],["Gilroy Gardens",50],["Sesame Place San Diego",55],["Castle Park",65],["Adventure City",75],["Scandia Amusement Park",85]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster That Goes Upside Down (Has at Least 1 Inversion)",
        items: [
          ["The Smiler",10,"smiler"],["Nemesis Reborn",10,"nemesis"],["Colossus",10],["The Swarm",15,"swarm"],["Saw - The Ride",15,"saw"],["Galactica",15,"air"],["Blue Fire",15],["Voltron Nevera",15,"voltron"],["VelociCoaster",15],["Incredible Hulk Coaster",15,"hulk"],["Sik",20],["Infusion",20],["Revolution",20],["Dragon Khan",20],["Black Mamba",20],["F.L.Y.",20,"fly"],["Baron 1898",20],["Python",20],["Toutatis",20],["Steel Vengeance",20],["Maverick",20],["GateKeeper",20],["Valravn",20],["Raptor",20],["Banshee",20],["Montu",20],["Kumba",20],["SheiKra",20],["Iron Gwazi",20],["X2",20],["Tatsu",20],["Batman: The Ride",20,"batman"],["Kumali",25],["Rage",25],["OzIris",25],["Goudurix",25],["Zadra",25],["Hollywood Rip Ride Rockit",25,"rip ride rockit"],["Rougarou",25],["Corkscrew",25],["Flight of Fear",25],["Full Throttle",25],["Riddler's Revenge",25],["Silver Bullet",25],["Alpengeist",25],["Griffon",25],["Pantheon",25],["Eejanaika",25],["Takabisha",25],["Speed: No Limits",30],["HangTime",30],["Cannibal",30],["Copperhead Strike",30],["Loch Ness Monster",35],["Tempesto",40]
        ]
      },
      {
        prompt: "6. Name a Theme Park Owned by Merlin Entertainments (Past or Present)",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",10,"chessington"],["Legoland Windsor",10],["Gardaland",15],["Heide Park",15],["Legoland Billund",15],["Legoland Deutschland",20],["Legoland California",20],["Legoland Florida",20],["Legoland New York",25],["Legoland Malaysia",30],["Legoland Dubai",30],["Legoland Japan",30],["Legoland Korea",35],["Peppa Pig Theme Park",40],["Legoland Shanghai",50]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster Featuring a Color in Its Name",
        items: [
          ["Blue Fire",10,"blue fire megacoaster"],["Red Force",10],["Black Mamba",10],["Silver Star",10],["Blue Flyer",15],["Blue Streak",15],["Blue Tornado",15],["Silver Bullet",15],["Green Lantern",15],["Gold Rush",20],["Black Hole",20],["Gold Striker",20],["Gold Rusher",20],["White Lightning",20],["Great White",25],["Silver Comet",25],["White Cyclone",30],["Black Diamond",30],["Golden Loop",40],["Blue Hawk",45],["Red Fire",50],["Pepsi Orange Streak",55,"orange streak"],["Pink Typhoon",70]
        ]
      },
      {
        prompt: "8. Name a Theme Park in Spain or Italy",
        items: [
          ["PortAventura Park",10,"portaventura"],["Gardaland",10],["Ferrari Land",15],["Parque Warner Madrid",15],["Mirabilandia",15],["Parque de Atracciones de Madrid",25],["Isla Mágica",25,"isla magica"],["Terra Mítica",25,"terra mitica"],["Movieland Park",30],["Tibidabo",35],["Cinecittà World",35,"cinecitta world"],["Rainbow MagicLand",40,"magicland"],["Leolandia",45],["Etnaland",50],["Cavallino Matto",60],["Fiabilandia",70],["Zoosafari Fasanolandia",75]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster at Universal Orlando Resort (Any Park)",
        items: [
          ["Jurassic World VelociCoaster",10,"velocicoaster"],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["The Incredible Hulk Coaster",10,"hulk"],["Revenge of the Mummy",15,"the mummy"],["Harry Potter and the Escape from Gringotts",15,"escape from gringotts"],["Hollywood Rip Ride Rockit",15,"rip ride rockit"],["Stardust Racers",20],["Flight of the Hippogriff",25],["Hiccup's Wing Gliders",25],["Curse of the Werewolf",25],["Donkey Kong: Mine-Cart Madness",25,"mine cart madness"],["Dragon Challenge",30,"dueling dragons"],["Trolls Trollercoaster",35],["Pteranodon Flyers",45]
        ]
      },
      {
        prompt: "10. Name a Water Ride at a Theme Park (Log Flume, Rapids, or Water Coaster)",
        items: [
          ["Splash Mountain",10],["Tiana's Bayou Adventure",10],["Valhalla",10],["Tidal Wave",15],["Rumba Rapids",15],["Congo River Rapids",15],["Jurassic Park River Adventure",15,"jurassic world the ride"],["Poseidon",15],["De Vliegende Hollander",15,"flying dutchman"],["Logger's Leap",20,"loggers leap"],["Storm Surge",20],["Tiger Rock",20,"dragon falls"],["Battle Galleons",20],["The Flume",20],["Chiapas",20],["River Quest",20],["Atlantica SuperSplash",20],["Pulsar",20],["Dudley Do-Right's Ripsaw Falls",20,"ripsaw falls"],["Popeye & Bluto's Bilge-Rat Barges",20,"bilge rat barges"],["Journey to Atlantis",20],["Grizzly River Run",20],["Timber Mountain Log Ride",20],["Depth Charge",25],["Pirate Falls",25],["River Caves",25],["Fjord Rafting",25],["Piraña",25,"pirana"],["Tutuki Splash",25],["Kali River Rapids",25],["Infinity Falls",25],["Escape from Pompeii",30],["Roman Rapids",30],["Snake River Falls",30],["Thunder Canyon",35],["Mystic River Falls",35],["Divertical",45]
        ]
      }
    ]
  },
  {
    date: "26/12/26",
    questions: [
      {
        prompt: "1. Name a Theme Park in the United States (Outside Florida and California)",
        items: [
          ["Cedar Point",10],["Kings Island",10],["Six Flags Great Adventure",10],["Hersheypark",10],["Dollywood",10],["Busch Gardens Williamsburg",15],["Kings Dominion",15],["Carowinds",15],["Six Flags Over Texas",15],["Six Flags Fiesta Texas",15],["Six Flags Great America",15],["Silver Dollar City",15],["Kennywood",20],["Knoebels",20],["Dorney Park",20],["SeaWorld San Antonio",20],["Six Flags New England",20],["Six Flags Over Georgia",20],["Holiday World",20],["Lagoon",25],["Nickelodeon Universe",25],["Worlds of Fun",25],["Six Flags St. Louis",25],["Michigan's Adventure",25],["Lake Compounce",30],["Valleyfair",30],["Kentucky Kingdom",30],["Indiana Beach",30],["Waldameer",35],["Luna Park Coney Island",35,"coney island"],["Morey's Piers",35],["Dutch Wonderland",40],["Idlewild",40],["Six Flags Darien Lake",40],["Six Flags Great Escape",40],["Elitch Gardens",40],["Silverwood",40],["Adventureland",45],["Adventuredome",45],["Canobie Lake Park",50],["Mt. Olympus",50],["Seabreeze",55],["Quassy",60],["Glenwood Caverns",60],["Beech Bend",65],["Wild Adventures",65],["Frontier City",70]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster That Operates in the Dark / Indoors",
        items: [
          ["Space Mountain",10,"hyperspace mountain"],["Rock 'n' Roller Coaster",10,"rock n roller coaster"],["Revenge of the Mummy",10,"the mummy"],["The Walking Dead: The Ride",10,"walking dead","x"],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["TRON Lightcycle / Run",15,"tron"],["Harry Potter and the Escape from Gringotts",15,"escape from gringotts"],["Crush's Coaster",15,"crushs coaster"],["Black Hole",15],["Eurosat - CanCan Coaster",20,"eurosat"],["Crazy Bats",20,"temple of the night hawk"],["Vogel Rok",20],["Flight of Fear",20],["Avengers Assemble: Flight Force",20,"flight force"],["Winja's Fear",25,"winjas fear","winjas force","winjas"],["Van Helsing's Factory",25],["Psyké Underground",25,"sirocco","turbine"],["Disaster Transport",25],["Skull Mountain",25],["The Dark Knight Coaster",25],["DarKoaster",25],["Space Invader 2",30,"space invader"],["Revolution",30],["Uncharted",30],["Blazing Fury",30],["Fire in the Hole",30],["Exterminator",35],["Laff Trakk",35],["Canyon Blaster",40],["El Loco",45],["Black Diamond",50]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Named After a Superhero, Villain, or Movie Character",
        items: [
          ["The Incredible Hulk Coaster",10,"hulk"],["Batman: The Ride",10,"batman"],["Superman: Escape from Krypton",10,"superman","superman ride of steel","superman the ride"],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["Avengers Assemble: Flight Force",15,"flight force"],["The Joker",15,"joker","jokers jinx"],["Riddler's Revenge",15],["Wonder Woman Golden Lasso Coaster",15,"wonder woman","wonder woman flight of courage"],["TRON Lightcycle / Run",15,"tron"],["Crush's Coaster",15,"crushs coaster"],["Slinky Dog Dash",15],["Seven Dwarfs Mine Train",15],["Green Lantern",20],["Mr. Freeze",20],["Aquaman: Power Wave",20],["The Flash: Vertical Velocity",20],["Hiccup's Wing Gliders",20],["Trolls Trollercoaster",25],["Indiana Jones and the Temple of Peril",25,"indiana jones"],["Arthur",25],["TMNT Shellraiser",25,"shellraiser"],["SpongeBob's Rock Bottom Plunge",25],["Batman Gotham City Escape",30],["Catwoman Whip",35],["Bizarro",35],["Chip 'n' Dale's GADGETcoaster",35,"gadgets go coaster"],["The Barnstormer",35],["Heidi The Ride",40],["Avatar Airbender",45],["Scooby-Doo Spooky Coaster",50]
        ]
      },
      {
        prompt: "4. Name a Theme Park in France, Belgium, or the Netherlands",
        items: [
          ["Disneyland Park",10,"disneyland paris"],["Walt Disney Studios Park",10,"disney adventure world"],["Efteling",10],["Parc Astérix",10,"parc asterix"],["Walibi Belgium",15],["Walibi Holland",15],["Plopsaland De Panne",15,"plopsaland"],["Toverland",15],["Bobbejaanland",20],["Bellewaerde",20],["Futuroscope",20],["Puy du Fou",20],["Nigloland",25],["Slagharen",25],["Duinrell",25],["Plopsa Coo",30],["Le PAL",35],["Walibi Rhône-Alpes",35],["Drievliet",40],["Hellendoorn",40],["Julianatoren",45],["Fraispertuis City",50],["Parc Bagatelle",50],["Walygator Grand Est",55],["Mer de Sable",60],["Parc Saint Paul",65],["Dennlys Parc",70],["Jardin d'Acclimatation",75]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster Over 200 Feet Tall (Hyper, Giga, or Strata Coaster)",
        items: [
          ["Hyperia",10],["Stealth",10],["The Big One",10,"big one","pepsi max big one"],["Millennium Force",10],["Kingda Ka",10],["Top Thrill 2",10,"top thrill dragster"],["Fury 325",10],["Silver Star",15],["Shambhala",15],["Red Force",15],["Hyperion",15],["Magnum XL-200",15],["Leviathan",15],["Orion",15],["Pantherian",15,"intimidator 305"],["Steel Dragon 2000",15],["Superman: Escape from Krypton",15],["Der Schwur des Kärnan",20,"karnan"],["Valravn",20],["Nitro",20],["Apollo's Chariot",20],["Raging Bull",20],["Goliath",20],["Mako",20],["Diamondback",20],["Behemoth",20],["Yukon Striker",20],["Iron Gwazi",20],["Steel Vengeance",20],["Falcons Flight",20],["Phantom's Revenge",25],["Titan",25],["Thunder Striker",25,"intimidator"],["Candymonium",25],["Skyrush",25],["Superman the Ride",25],["Steel Curtain",25],["SheiKra",25],["Griffon",25],["Cannibal",30],["Wicked Twister",35],["Desperado",45],["Wild Thing",50],["Mamba",50],["Steel Force",50]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Legoland (Any Legoland Park Worldwide)",
        items: [
          ["The Dragon",10,"dragon"],["Dragon's Apprentice",15,"dragons apprentice"],["Minifigure Speedway",15],["Polar X-plorer",20],["The Great Lego Race",20,"project x"],["Coastersaurus",25],["Jungle Coaster",30],["Maximus",30],["X-treme Racers",35],["Flying Eagle",35],["Technic Coaster",35],["Feuerdrache",40],["Drachenjagd",45],["Flying School",50]
        ]
      },
      {
        prompt: "7. Name a Theme Park Ride That Is NOT a Roller Coaster (Flat Ride, Dark Ride, or Tower)",
        items: [
          ["The Twilight Zone Tower of Terror",10,"tower of terror"],["Haunted Mansion",10],["Pirates of the Caribbean",10],["It's a Small World",10,"its a small world"],["Detonator",15],["Nemesis Sub-Terra",15],["Valhalla",15],["Star Wars: Rise of the Resistance",15,"rise of the resistance"],["Harry Potter and the Forbidden Journey",15,"forbidden journey"],["The Amazing Adventures of Spider-Man",15,"spiderman"],["Soarin'",15],["Dumbo the Flying Elephant",15,"dumbo"],["Mad Tea Party",15,"teacups"],["Ghost Train",20],["The Curse at Alton Manor",20,"duel","haunted house"],["Samurai",20],["Rush",20],["Vortex",20],["Apocalypse",20],["Croc Drop",20],["Ripsaw",20],["Indiana Jones Adventure",20],["Radiator Springs Racers",20],["Ratatouille: The Adventure",20],["Avatar Flight of Passage",20],["Mission: SPACE",20],["Falcon's Fury",25],["Lex Luthor: Drop of Doom",25],["Zumanjaro",25],["Talocan",25],["Toxicator",25],["Kobra",25],["Symbolica",25],["Droomvlucht",25],["Fata Morgana",25],["Piraten in Batavia",25],["Maus au Chocolat",30],["Mystery Castle",30],["Scream!",30],["Hurakan Condor",30],["Highlander",30],["Doctor Doom's Fearfall",30]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster with a Number in Its Name",
        items: [
          ["TH13TEEN",10,"thirteen","13"],["Fury 325",10],["Intimidator 305",10],["Top Thrill 2",10],["X2",10],["Magnum XL-200",15],["Steel Dragon 2000",15],["Baron 1898",15],["Seven Dwarfs Mine Train",15],["The Big One",15],["Space Mountain: Mission 2",20],["Tonnerre 2 Zeus",20],["10 Inversion Roller Coaster",25],["4 Man Bob",45,"four man bob"]
        ]
      },
      {
        prompt: "9. Name a Theme Park in Asia (Japan, China, South Korea, UAE, etc.)",
        items: [
          ["Tokyo Disneyland",10],["Tokyo DisneySea",10],["Universal Studios Japan",10],["Shanghai Disneyland",10],["Hong Kong Disneyland",10],["Ferrari World Abu Dhabi",10,"ferrari world"],["Fuji-Q Highland",15],["Nagashima Spa Land",15],["Universal Studios Singapore",15],["Universal Studios Beijing",15],["Everland",15],["Lotte World",15],["Warner Bros. World Abu Dhabi",20],["SeaWorld Abu Dhabi",20],["Motiongate Dubai",20],["IMG Worlds of Adventure",20],["Ocean Park Hong Kong",20],["Chimelong Ocean Kingdom",20],["Happy Valley",25],["Legoland Japan",25],["Legoland Dubai",25],["Legoland Malaysia",25],["Six Flags Qiddiya City",25],["Chimelong Paradise",30],["Yomiuriland",35],["Tokyo Dome City",35],["Genting SkyWorlds",35],["Sunway Lagoon",35],["Gyeongju World",40],["Seoul Land",40],["Legoland Korea",40],["Sanrio Puroland",45],["Tobu Zoo",45],["Cosmoworld",50],["VinWonders",50]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Manufactured by Bolliger & Mabillard (B&M)",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["Galactica",10,"air"],["Oblivion",10],["The Swarm",10,"swarm"],["Fury 325",10],["Silver Star",15],["Shambhala",15],["Dragon Khan",15],["Black Mamba",15],["Baron 1898",15],["The Incredible Hulk Coaster",15,"hulk"],["Mako",15],["Manta",15],["Kraken",15],["Montu",15],["Kumba",15],["SheiKra",15],["Alpengeist",15],["Apollo's Chariot",15],["Griffon",15],["Raptor",15],["GateKeeper",15],["Valravn",15],["Orion",15],["Banshee",15],["Diamondback",15],["Batman: The Ride",15,"batman"],["Tatsu",15],["Leviathan",15],["Behemoth",15],["Yukon Striker",15],["Fēnix",20,"fenix"],["OzIris",20],["Flug der Dämonen",20],["Krake",20],["Valkyria",20],["Rougarou",20],["Nitro",20],["Superman: Ultimate Flight",20],["Raging Bull",20],["X-Flight",20],["Riddler's Revenge",20],["Scream",20],["Silver Bullet",20],["Candymonium",20],["Great Bear",20],["Wild Eagle",20],["Katun",25],["Monster",25],["Daemonen",25],["Pipeline: The Surf Coaster",25],["Penguin Trek",25],["Afterburn",25],["Medusa",25],["Emperor",25],["Talon",25],["Hydra the Revenge",30]
        ]
      }
    ]
  },
  {
    date: "27/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster at Cedar Point",
        items: [
          ["Millennium Force",10],["Steel Vengeance",10],["Maverick",10],["Top Thrill 2",10,"top thrill dragster"],["GateKeeper",15],["Valravn",15],["Raptor",15],["Magnum XL-200",15],["Rougarou",20,"mantis"],["Gemini",20],["Blue Streak",20],["Corkscrew",20],["Iron Dragon",20],["Wicked Twister",25],["Mean Streak",25],["Siren's Curse",25],["Cedar Creek Mine Ride",30],["Disaster Transport",30],["Woodstock Express",35],["Wilderness Run",45,"jr gemini"],["Wildcat",55]
        ]
      },
      {
        prompt: "2. Name a Theme Park Located Near the Coast / Seaside (Pier or Beach Park)",
        items: [
          ["Blackpool Pleasure Beach",10],["Adventure Island",10],["Brighton Palace Pier",10,"brighton pier"],["Santa Cruz Beach Boardwalk",15],["Pacific Park",15,"santa monica pier"],["Fantasy Island",15],["Great Yarmouth Pleasure Beach",20],["Clarence Pier",20],["Brean Theme Park",20],["Morey's Piers",20],["Luna Park Coney Island",20,"coney island"],["SeaWorld San Diego",20],["Pleasurewood Hills",25],["Barry Island Pleasure Park",25,"barry island"],["Belmont Park",25],["Casino Pier",25],["PortAventura Park",25,"portaventura"],["Gröna Lund",25,"grona lund"],["Botton's Pleasure Beach",30],["Harbour Park",30],["Grand Pier",30],["Joyland",35],["Playland's Castaway Cove",35],["Steel Pier",35],["Galveston Island Historic Pleasure Pier",35],["Kemah Boardwalk",35],["Luna Park Sydney",35],["Family Kingdom",40],["Palace Playland",40],["Rye Playland",40],["Tibidabo",40],["Bakken",45],["Ocean Park Hong Kong",45]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster That Goes Backwards at Some Point During the Ride",
        items: [
          ["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["Expedition Everest",10],["Revenge of the Mummy",10,"the mummy"],["TH13TEEN",10,"thirteen","13"],["Boomerang",10],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["Toutatis",15],["Pantheon",15],["Mr. Freeze: Reverse Blast",15,"mr freeze"],["Superman: Escape from Krypton",15],["Revolution",15],["X2",15],["Ice Breaker",20],["Gold Rush",20],["Invertigo",20],["The Flash: Vertical Velocity",20,"v2"],["Montezooma's Revenge",20],["Psyké Underground",20,"sirocco"],["Pulsar",20],["Eejanaika",20],["Time Traveler",20],["The Ride to Happiness",20,"ride to happiness"],["Star Trek: Operation Enterprise",25],["Fury",25],["Stunt Fall",25],["Possessed",25],["Tempesto",25],["Tigris",25],["Electric Eel",25],["Wipeout",30]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster Named After Weather, Fire, Ice, or Natural Disasters",
        items: [
          ["Blue Fire",10],["Ice Breaker",10],["Avalanche",10],["Lightning Rod",15],["Wildfire",15],["Tornado",15],["Hurricane",15],["Twister",15],["Storm Runner",20],["Thunderhead",20],["Thunderbird",20],["Blue Tornado",20],["Wicked Twister",20],["Volcano: The Blast Coaster",20,"volcano"],["White Lightning",25],["Lightning Run",25],["Thunder Dolphin",25],["Storm Chaser",25],["Polar X-plorer",25],["FireChaser Express",25],["Fire in the Hole",25],["Disaster Transport",25],["Firebird",30],["Firehawk",30],["Dragon Fire",30],["Thunderation",30],["Desert Storm",35],["Aftershock",35],["Tremors",35],["GaleForce",40],["Tsunami",45]
        ]
      },
      {
        prompt: "5. Name a Theme Park in Germany, Sweden, or Denmark",
        items: [
          ["Europa-Park",10],["Phantasialand",10],["Heide Park",10],["Liseberg",10],["Tivoli Gardens",10],["Movie Park Germany",15],["Hansa-Park",15],["Holiday Park",15],["Legoland Deutschland",15],["Legoland Billund",15],["Gröna Lund",15,"grona lund"],["Bakken",15],["Tripsdrill",20],["Kolmården",20,"kolmarden"],["Djurs Sommerland",20],["Fårup Sommerland",20,"farup sommerland"],["BonBon-Land",25],["Belantis",30],["Bayern-Park",30],["Skyline Park",30],["Plohn",35],["Skara Sommarland",35],["Tivoli Friheden",40],["Fort Fun",45],["Schwaben Park",50]
        ]
      },
      {
        prompt: "6. Name a Spinning Roller Coaster (Cars Spin During the Ride)",
        items: [
          ["Dragon's Fury",10,"dragons fury"],["Spinball Whizzer",10,"sonic spinball"],["The Ride to Happiness",10,"ride to happiness"],["Crush's Coaster",10,"crushs coaster"],["Time Traveler",15],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["Euro-Mir",15],["Winja's Fear",15,"winjas fear","winjas force","winjas"],["Cobra",20],["Twister",20],["Crazy Mouse",20],["Dwervelwind",20],["Sierra Sidewinder",20],["Pandemonium",20],["Exterminator",25],["Laff Trakk",25],["Primeval Whirl",25],["Naga Bay",30],["Tarantula",30],["Spinning Dragons",30],["Ragin' Cajun",35],["Undertow",35],["Shredder",40]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster at Six Flags Magic Mountain",
        items: [
          ["X2",10],["Tatsu",10],["Twisted Colossus",10,"colossus"],["Full Throttle",15],["Goliath",15],["Viper",15],["Batman: The Ride",15,"batman"],["West Coast Racers",20],["Scream",20],["Riddler's Revenge",20],["Superman: Escape from Krypton",20,"superman"],["Wonder Woman Flight of Courage",20,"wonder woman"],["Apocalypse",25],["Ninja",25],["Gold Rusher",25],["The New Revolution",25,"revolution"],["Green Lantern: First Flight",30],["Canyon Blaster",35],["Road Runner Express",35],["Speedy Gonzales Hot Rod Racers",45],["Magic Flyer",55]
        ]
      },
      {
        prompt: "8. Name a Theme Park That Has a Safari, Zoo, or Aquarium Attached",
        items: [
          ["Chessington World of Adventures",10,"chessington"],["Flamingo Land",10],["Drayton Manor",10],["Busch Gardens Tampa Bay",10,"busch gardens tampa"],["Disney's Animal Kingdom",10,"animal kingdom"],["SeaWorld Orlando",10],["SeaWorld San Diego",15],["SeaWorld San Antonio",15],["West Midland Safari Park",15],["Six Flags Discovery Kingdom",20],["Kolmården",20,"kolmarden"],["Bellewaerde",20],["Le PAL",25],["Everland",25],["Chimelong Ocean Kingdom",25],["Blair Drummond Safari Park",30],["Gardaland",30],["Columbus Zoo",35],["Wild Adventures",35],["MarineLand",35],["Tobu Zoo",40],["Zoomarine",45],["Zoosafari Fasanolandia",50]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster Built Before the Year 2000",
        items: [
          ["Nemesis",10],["Oblivion",10],["The Big One",10],["Space Mountain",10],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Matterhorn Bobsleds",10],["Magnum XL-200",15],["The Beast",15],["Incredible Hulk Coaster",15,"hulk"],["Rock 'n' Roller Coaster",15],["Grand National",15],["Big Dipper",15],["Vampire",15],["Raptor",15],["Montu",15],["Kumba",15],["Alpengeist",15],["Loch Ness Monster",15],["Dragon Khan",15],["Python",15],["Megafobia",20],["The Ultimate",20],["Runaway Mine Train",20],["Nickelodeon Streak",20],["Revolution",20],["Avalanche",20],["Flying Fish",20],["Gemini",20],["Blue Streak",20],["Corkscrew",20],["Iron Dragon",20],["Flight of Fear",20],["Apollo's Chariot",20],["Batman: The Ride",20],["Viper",20],["GhostRider",20],["Coney Island Cyclone",20],["Eurosat",20],["Euro-Mir",20],["Vogel Rok",20],["Colorado Adventure",20],["Tonnerre de Zeus",20],["Rutschebanen",20],["Fujiyama",20],["Stampida",25],["Goudurix",25],["Montezooma's Revenge",25],["Steeplechase",25],["Blue Flyer",25],["Scorpion",30],["Leap-The-Dips",35],["Jack Rabbit",35]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Manufactured by Intamin",
        items: [
          ["Stealth",10],["Colossus",10],["Rita",10],["TH13TEEN",10,"thirteen","13"],["Jurassic World VelociCoaster",10,"velocicoaster"],["Millennium Force",10],["Maverick",10],["Kingda Ka",10],["Top Thrill Dragster",10],["Taron",10],["Red Force",10],["Formula Rossa",10],["Hagrid's Magical Creatures Motorbike Adventure",15,"hagrids"],["Hyperion",15],["Expedition GeForce",15,"geforce"],["Kondaa",15],["Toutatis",15],["El Toro",15],["Intimidator 305",15,"pantherian"],["Pantheon",15],["Cheetah Hunt",15],["Skyrush",15],["Incredicoaster",15],["Sik",20],["Colossos",20],["Desert Race",20],["Furius Baco",20],["iSpeed",20],["Balder",20],["Fahrenheit",20],["Storm Runner",20],["Superman the Ride",20],["Superman: Escape from Krypton",20],["Harry Potter and the Escape from Gringotts",20,"escape from gringotts"],["Indiana Jones and the Temple of Peril",20,"indiana jones"],["Falcons Flight",20],["Piraten",25],["Taiga",25],["Uncharted",25],["Batman Gotham City Escape",25],["Flying
  {
    date: "29/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster at Walt Disney World (Any of the 4 Florida Parks)",
        items: [
          ["Space Mountain",10],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Seven Dwarfs Mine Train",10],["TRON Lightcycle / Run",10,"tron"],["Guardians of the Galaxy: Cosmic Rewind",10,"cosmic rewind"],["Rock 'n' Roller Coaster",10,"rock n roller coaster"],["Slinky Dog Dash",10],["Expedition Everest",10],["The Barnstormer",20,"barnstormer"],["Primeval Whirl",35]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster Named After Music, a Band, or a Song",
        items: [
          ["Rock 'n' Roller Coaster",10,"rock n roller coaster"],["Hollywood Rip Ride Rockit",10,"rip ride rockit"],["The Ride to Happiness",15,"ride to happiness"],["Eurosat - CanCan Coaster",20,"cancan coaster"],["Guardians of the Galaxy: Cosmic Rewind",25,"cosmic rewind"],["Led Zeppelin: The Ride",35],["Twist and Shout",45],["Eagles Life in the Fast Lane",55],["Slippery When Wet",65],["Maximum RPM!",75]
        ]
      },
      {
        prompt: "3. Name a Theme Park in the North of England",
        items: [
          ["Blackpool Pleasure Beach",10],["Flamingo Land",10],["Lightwater Valley",15],["Gulliver's World",15,"gullivers world"],["Gulliver's Valley",15,"gullivers valley"],["Southport Pleasureland",20],["Camelot",25,"camelot theme park"],["Pleasure Island",35],["Ocean Beach Pleasure Park",40],["Diggerland Durham",45],["Frontierland",55],["Metroland",65]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster That Has Had More Than One Name (Renamed Ride)",
        items: [
          ["Galactica",10,"air"],["Nemesis Reborn",10,"nemesis"],["The Walking Dead: The Ride",10,"x","x no way out"],["Steel Vengeance",10,"mean streak"],["Rougarou",10,"mantis"],["Top Thrill 2",10,"top thrill dragster"],["Incredicoaster",10,"california screamin"],["Avengers Assemble: Flight Force",15,"rock n roller coaster"],["Hyperspace Mountain",15,"space mountain mission 2"],["Crazy Bats",15,"temple of the night hawk","space center"],["Iron Gwazi",15,"gwazi"],["Twisted Colossus",15,"colossus"],["Scorpion Express",20,"runaway train"],["Nickelodeon Streak",20,"rollercoaster"],["Eurosat - CanCan Coaster",20,"eurosat"],["Untamed",20,"robin hood"],["Psyké Underground",20,"sirocco","turbine"],["Medusa",20,"bizarro"],["New Texas Giant",20,"texas giant"],["Wicked Cyclone",20,"cyclone"],["Phantom's Revenge",20,"steel phantom"],["Dominator",20,"batman knight flight"],["The Bat",20,"top gun","flight deck"],["Dragon Challenge",20,"dueling dragons"],["Trolls Trollercoaster",25,"woody woodpeckers nuthouse coaster"],["Xpress: Platform 13",25,"superman the ride"],["Chip 'n' Dale's GADGETcoaster",25,"gadgets go coaster"],["Firebird",25,"apocalypse","iron wolf"],["Possessed",25,"steel venom","superman ultimate escape"],["Shaman",30,"magic mountain"],["Werewolf",30,"loup garou"],["Thunderhawk",35]
        ]
      },
      {
        prompt: "5. Name a Theme Park Chain / Operator (e.g., Disney, Six Flags, Merlin)",
        items: [
          ["Disney",10,"walt disney parks and resorts","disney experiences"],["Universal",10,"universal destinations and experiences","universal studios"],["Six Flags",10,"six flags entertainment corporation"],["Merlin Entertainments",10,"merlin"],["Cedar Fair",15],["SeaWorld",15,"united parks and resorts","seaworld parks"],["Parques Reunidos",20],["Compagnie des Alpes",20],["Plopsa",25,"studio 100","plopsa group"],["Herschend Family Entertainment",25,"herschend"],["Looping Group",30],["Aspro Parks",35],["Palace Entertainment",35],["Miral",40],["Oriental Land Company",40],["Village Roadshow",45],["Chimelong",45],["OCT Parks",50,"happy valley"],["Fantawild",50],["Fun Spot America",55]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster with a Zero-G Roll or Cobra Roll",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["Colossus",10],["The Swarm",10,"swarm"],["Nemesis Inferno",10,"inferno"],["VelociCoaster",10],["Incredible Hulk Coaster",10,"hulk"],["Sik",15],["Kumali",15],["Infusion",15],["Black Mamba",15],["F.L.Y.",15,"fly"],["Voltron Nevera",15,"voltron"],["Dragon Khan",15],["Untamed",15],["Zadra",15],["Montu",15],["Kumba",15],["Iron Gwazi",15],["Steel Vengeance",15],["GateKeeper",15],["Raptor",15],["Banshee",15],["Twisted Colossus",15],["Batman: The Ride",15,"batman"],["Alpengeist",15],["Dominator",15],["Boomerang",15],["Odyssey",20],["Rougarou",20],["Medusa",20],["Scream!",20],["Riddler's Revenge",20],["Silver Bullet",20],["Afterburn",20],["Katun",20],["Blue Tornado",20],["Speed: No Limits",25],["Speed of Sound",25],["Superman: Krypton Coaster",25],["Hydra the Revenge",25],["Flight Deck",25],["Condor",25],["Vampire",25]
        ]
      },
      {
        prompt: "7. Name a Theme Park in Australia, South America, or Africa",
        items: [
          ["Warner Bros. Movie World",10,"movie world"],["Dreamworld",10],["Sea World",10,"sea world australia"],["Gold Reef City",15],["Beto Carrero World",15],["Adventure World",20],["Luna Park Sydney",20],["Luna Park Melbourne",25],["Hopi Hari",25],["Parque del Café",30,"parque del cafe"],["Fantasilandia",30],["Aussie World",35],["Wet'n'Wild Gold Coast",35],["uShaka Marine World",40],["Gumbuya World",45],["Salitre Mágico",50],["Parque Mundo Aventura",55],["Parque de la Costa",60],["Ratanga Junction",65],["Dream Park",75],["Carthage Land",85]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster at Hersheypark or Dollywood",
        items: [
          ["Candymonium",10],["Skyrush",10],["Fahrenheit",10],["Storm Runner",10],["Great Bear",10],["Wildcat's Revenge",10,"wildcats revenge","wildcat"],["Lightning Rod",10],["Wild Eagle",10],["Thunderhead",10],["Tennessee Tornado",15],["Mystery Mine",15],["Big Bear Mountain",15],["FireChaser Express",15],["Lightning Racer",15],["Comet",15],["sooperdooperLooper",15],["Jolly Rancher Remix",20,"sidewinder"],["Dragonflier",20],["Blazing Fury",20],["Laff Trakk",20],["Trailblazer",25],["Wild Mouse",25],["Cocoa Cruiser",30],["Whistle Punk Chaser",35]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster Featuring a Tunnel or Underground Section",
        items: [
          ["Oblivion",10],["The Smiler",10,"smiler"],["Space Mountain",10],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Expedition Everest",10],["Revenge of the Mummy",10,"the mummy"],["The Walking Dead: The Ride",10,"walking dead"],["Baron 1898",15],["Taron",15],["Black Mamba",15],["F.L.Y.",15,"fly"],["Blue Fire",15],["The Beast",15,"beast"],["Voyage",15],["Hades 360",15],["Millennium Force",15],["Maverick",15],["VelociCoaster",15],["Incredicoaster",15],["Nemesis Reborn",20,"nemesis"],["Runaway Mine Train",20],["TH13TEEN",20,"thirteen"],["Saw - The Ride",20,"saw"],["Big Dipper",20],["Grand National",20],["De Vliegende Hollander",20],["Colorado Adventure",20],["Wodan Timburcoaster",20],["Voltron Nevera",20],["Der Schwur des Kärnan",20],["Fluch von Novgorod",20],["Helix",20],["OzIris",20],["Shambhala",20],["Hyperion",20],["Steel Vengeance",20],["Magnum XL-200",20],["Hagrid's Magical Creatures Motorbike Adventure",20,"hagrids"],["GhostRider",20],["Goliath",20],["Full Throttle",20],["Loch Ness Monster",20],["Verbolten",20],["Leviathan",20],["Yukon Striker",20],["Fury 325",20],["Steel Dragon 2000",20],["Tonnerre 2 Zeus",25],["Apollo's Chariot",25],["Phantom's Revenge",25],["Ravine Flyer II",25],["Boulder Dash",25],["Copperhead Strike",25],["Gold Striker",30],["Thunderbolt",35]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Manufactured by Rocky Mountain Construction (RMC)",
        items: [
          ["Steel Vengeance",10,"steve"],["Iron Gwazi",10],["Zadra",10],["Untamed",10],["Twisted Colossus",15],["New Texas Giant",15,"texas giant"],["Iron Rattler",15],["Wildcat's Revenge",15,"wildcats revenge"],["Lightning Rod",15],["Outlaw Run",15],["Goliath",15],["Wildfire",15],["Hakugei",20],["Wicked Cyclone",20],["Twisted Timbers",20],["Storm Chaser",20],["The Joker",20,"joker"],["ArieForce One",20,"arieforce 1"],["Wonder Woman Golden Lasso Coaster",20,"wonder woman"],["RailBlazer",20],["Jersey Devil Coaster",20,"jersey devil"],["Wonder Woman Flight of Courage",20],["Medusa Steel Coaster",25,"medusa"],["Stunt Pilot",25],["YoY",25],["Fire Runner",35]
        ]
      }
    ]
  },
  {
    date: "30/12/26",
    questions: [
      {
        prompt: "1. Name a Theme Park in the Midlands or South of England",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",10,"chessington"],["Legoland Windsor",10],["Drayton Manor",10],["Paultons Park",10],["Adventure Island",15],["Fantasy Island",15],["Brighton Palace Pier",15,"brighton pier"],["West Midland Safari Park",20],["Gulliver's Kingdom",20,"gullivers kingdom"],["Crealy",20],["Brean Theme Park",20],["Pleasurewood Hills",20],["Great Yarmouth Pleasure Beach",20],["Wicksteed Park",25],["Twinlakes Park",25],["Sundown Adventureland",25],["Woodlands Family Theme Park",25],["Clarence Pier",30],["Botton's Pleasure Beach",30],["Wheelgate Park",35],["Milky Way Adventure Park",35],["Camel Creek",35],["Funland Hayling Island",40],["Harbour Park",40],["Drusillas Park",40],["Grand Pier",40],["Flambards",45],["Joyland",45],["The Big Sheep",50],["Watermouth Castle",55],["Pettitts Animal Adventure Park",60],["Clacton Pier",65],["Walton Pier",70]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster That Launches Without a Chain Lift Hill",
        items: [
          ["Stealth",10],["Rita",10],["Icon",10],["Revolution",10],["Taron",10],["F.L.Y.",10,"fly"],["Blue Fire",10],["Voltron Nevera",10,"voltron"],["Red Force",10],["Furius Baco",10],["Top Thrill 2",10,"top thrill dragster"],["Maverick",10],["Kingda Ka",10],["VelociCoaster",10],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["Incredible Hulk Coaster",10,"hulk"],["Guardians of the Galaxy: Cosmic Rewind",10,"cosmic rewind"],["TRON Lightcycle / Run",10,"tron"],["Rock 'n' Roller Coaster",10,"rock n roller coaster"],["Formula Rossa",10],["Mandrill Mayhem",15],["Velocity",15],["Toutatis",15],["Helix",15],["Revenge of the Mummy",15,"the mummy"],["Slinky Dog Dash",15],["Incredicoaster",15],["Xcelerator",15],["Full Throttle",15],["Superman: Escape from Krypton",15],["Pantheon",15],["Cheetah Hunt",15],["Ice Breaker",15],["Copperhead Strike",15],["Time Traveler",15],["Maxx Force",15],["Mr. Freeze",15],["Flight of Fear",15],["Do-Dodonpa",15],["Uncharted",20],["Anubis: The Ride",20],["Pulsar",20],["Karacho",20],["Fluch von Novgorod",20],["Desert Race",20],["Star Trek: Operation Enterprise",20],["Abyssus",20],["Psyké Underground",20],["Gold Rush",20],["Avengers Assemble: Flight Force",20],["Space Mountain",20],["West Coast Racers",20],["Verbolten",20],["Pipeline: The Surf Coaster",20],["Powder Keg",20],["Backlot Stunt Coaster",20],["Volcano: The Blast Coaster",20],["Takabisha",20],["Zokkon",20],["Lightning",25],["Pégase Express",25],["Juvelen",25],["Lynet",25],["Formuła",25],["Xpress: Platform 13",25],["Montezooma's Revenge",25],["Tempesto",25],["Tigris",25],["Electric Eel",25],["Poltergeist",25],["Wicked Twister",25],["Mission Ferrari",30]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Named After a Monster, Ghost, or Horror Theme",
        items: [
          ["Saw - The Ride",10,"saw"],["The Walking Dead: The Ride",10,"walking dead"],["Vampire",10],["TH13TEEN",10,"thirteen"],["Nemesis Reborn",10,"nemesis"],["Wicker Man",10],["Kraken",15],["Leviathan",15],["Banshee",15],["GhostRider",15],["Poltergeist",15],["Phantom's Revenge",15],["The Beast",15],["Revenge of the Mummy",15],["Monster",20],["The Monster",20],["The Bat",20],["Demon",20],["Jersey Devil Coaster",20],["Curse of the Werewolf",20],["Scream!",20],["Krake",20],["Flug der Dämonen",20],["Loch Ness Monster",20],["Medusa",20],["Son of Beast",25],["El Diablo",25],["Zombie Ride",25],["Van Helsing's Factory",25],["Hydra the Revenge",25],["Hades 360",25],["Werewolf",25],["Monstre",30],["Chupacabra",30],["Cyclops",35],["Zeus",35],["Ghoster Coaster",40]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Japan",
        items: [
          ["Tokyo Disneyland",10],["Tokyo DisneySea",10],["Universal Studios Japan",10],["Fuji-Q Highland",15],["Nagashima Spa Land",15],["Legoland Japan",20],["Yomiuriland",25],["Tokyo Dome City",25],["Yokohama Cosmoworld",30],["Sanrio Puroland",30],["Tobu Zoo",35],["Hirakata Park",35],["Shima Spain Village",40],["Hakkeijima Sea Paradise",40],["Hanayashiki",45],["Tokyo Joypolis",45],["Nasu Highland Park",45],["Rusutsu Resort",50],["Huis Ten Bosch",50],["Space World",55],["Suzuka Circuit",60],["Adventure World",60],["Mitsui Greenland",65],["Washuzan Highland",75]
        ]
      },
      {
        prompt: "5. Name a Flying or Wing Roller Coaster",
        items: [
          ["Galactica",10,"air"],["The Swarm",10,"swarm"],["F.L.Y.",10,"fly"],["Tatsu",10],["Manta",10],["GateKeeper",10],["Hero",15],["Raptor",15],["Flug der Dämonen",15],["Fēnix",15,"fenix"],["Furius Baco",15],["Superman: Ultimate Flight",15],["The Flying Dinosaur",15],["Wild Eagle",15],["X-Flight",15],["Thunderbird",15],["Maximus",20],["Skyrush",20],["Flying Aces",20],["Rapterra",20],["Batwing",25],["Firehawk",25],["Nighthawk",25],["Time Warp",25],["Soarin' Eagle",30],["Acrobat",30],["Volare",35],["Trombi",40],["Starry Sky Ripper",45],["Parrot Coaster",45]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at PortAventura World (PortAventura Park or Ferrari Land)",
        items: [
          ["Shambhala",10],["Dragon Khan",10],["Furius Baco",10],["Red Force",10],["Uncharted: The Enigma of Penitence",15,"uncharted"],["Stampida",15],["Tomahawk",25],["El Diablo - Tren de la Mina",25,"el diablo"],["Tami-Tami",35,"tami tami"],["Junior Red Force",45]
        ]
      },
      {
        prompt: "7. Name a Drop Tower Ride at Any Theme Park",
        items: [
          ["The Twilight Zone Tower of Terror",10,"tower of terror"],["Detonator",10],["Apocalypse",15],["Nemesis Sub-Terra",15],["Croc Drop",15],["Guardians of the Galaxy – Mission: BREAKOUT!",15,"mission breakout"],["Doctor Doom's Fearfall",15],["Falcon's Fury",15],["Drop Tower",15],["Power Tower",15],["Lex Luthor: Drop of Doom",15],["Zumanjaro",15],["Ice Blast",20],["Cliffhanger",20],["Magma",20],["Hurakan Condor",20],["Mystery Castle",20],["Scream",20],["Highlander",20],["Dalton Terror",20],["AtmosFear",20],["Supreme Scream",20],["Giant Drop",20],["Mach Tower",25],["Acrophobia",25],["Ikaros",30],["Fritt Fall",30],["La Venganza del Enigma",35],["Golden Driller",40]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster with 5 or More Inversions",
        items: [
          ["The Smiler",10,"smiler"],["Colossus",10],["Sik",15],["Dragon Khan",15],["Voltron Nevera",15,"voltron"],["Infusion",15],["Kumali",15],["Incredible Hulk Coaster",15,"hulk"],["Kumba",15],["Montu",15],["Viper",15],["Scream!",15],["Medusa",15],["Kraken",15],["Alpengeist",15],["Riddler's Revenge",15],["Raptor",15],["Banshee",15],["Batman: The Ride",15,"batman"],["Odyssey",20],["Goudurix",20],["Dominator",20],["Superman: Krypton Coaster",20],["Steel Curtain",20],["Vortex",20],["Blue Tornado",20],["Condor",20],["Vampire",20],["Altair",25],["Bizarro",25],["Anaconda",25],["Mind Eraser",25],["Kong",25],["10 Inversion Roller Coaster",30],["Soaring with Dragon",30],["Dragon Mountain",35]
        ]
      },
      {
        prompt: "9. Name a Theme Park Resort That Has On-Site Hotels",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",10,"chessington"],["Legoland Windsor",10],["Blackpool Pleasure Beach",10],["Disneyland Paris",10],["Europa-Park",10],["Efteling",10],["Phantasialand",10],["PortAventura World",10,"portaventura"],["Walt Disney World",10],["Disneyland Resort",10],["Universal Orlando Resort",10],["Cedar Point",10],["Drayton Manor",15],["Flamingo Land",15],["Parc Astérix",15],["Gardaland",15],["Heide Park",15],["Liseberg",15],["Tivoli Gardens",15],["Hersheypark",15],["Dollywood",15],["Knott's Berry Farm",15],["Tokyo Disney Resort",15],["Shanghai Disney Resort",15],["Hong Kong Disneyland",15],["Crealy",20],["Gulliver's Valley",20],["Tripsdrill",20],["Energylandia",20],["Legoland Billund",20],["Legoland California",20],["Legoland Florida",20],["Universal Studios Beijing",25],["Ferrari World Abu Dhabi",25]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Manufactured by Gerstlauer",
        items: [
          ["The Smiler",10,"smiler"],["Saw - The Ride",10,"saw"],["Rage",15],["Speed: No Limits",15],["Der Schwur des Kärnan",15,"karnan"],["Fluch von Novgorod",15],["Karacho",15],["Takabisha",15],["TMNT Shellraiser",15,"shellraiser"],["Mystery Mine",15],["HangTime",15],["Van Helsing's Factory",20],["Anubis: The Ride",20],["Fury",20],["Typhoon",20],["Gold Rush",20],["Pégase Express",20],["Monster",20],["Dare Devil Dive",20],["FireChaser Express",20],["Pandemonium",20],["SpongeBob's Rock Bottom Plunge",20],["Huracan",25],["Tiki-Waka",25],["Falcon",25],["Mystic",25],["Lynet",25],["Thor",25],["Junker",25],["Iron Shark",25],["Tantrum",25],["Hydrus",25],["Defiance",25],["Untamed",25],["Drakon",30],["Farmyard Flyer",30],["Cobra",30],["Dragon Fly",30],["Cétautomatix",30],["Krampus Expédition",30],["Shredder",30],["Adrenaline Peak",30],["Coastersaurus",30],["Abyss",30],["Pitt's Special",35],["Storm - The Dragon Legend",35],["Palindrome",35],["Aqua Wind",40]
        ]
      }
    ]
  },
  {
    date: "31/12/26",
    questions: [
      {
        prompt: "1. Name a Theme Park That Hosts a Major Halloween Event",
        items: [
          ["Alton Towers",10,"scarefest"],["Thorpe Park",10,"fright nights"],["Chessington World of Adventures",10,"howloween"],["Universal Studios Florida",10,"halloween horror nights"],["Universal Studios Hollywood",10],["Magic Kingdom",10],["Disneyland Paris",10],["Europa-Park",15,"traumatica"],["PortAventura Park",15],["Legoland Windsor",15],["Blackpool Pleasure Beach",15],["Knott's Berry Farm",15,"knotts scary farm"],["Cedar Point",15,"halloweekends"],["Six Flags Magic Mountain",15,"fright fest"],["Six Flags Great Adventure",15],["Busch Gardens Tampa",15,"howl o scream"],["Busch Gardens Williamsburg",15],["Movie Park Germany",20],["Walibi Belgium",20],["Walibi Holland",20],["Parc Astérix",20],["Toverland",20],["Liseberg",20],["Tivoli Gardens",20],["Disney California Adventure",20,"oogie boogie bash"],["Kings Island",20],["Kings Dominion",20],["Carowinds",20],["Canada's Wonderland",20],["SeaWorld Orlando",20],["Hersheypark",20],["Drayton Manor",25],["Paultons Park",25],["Heide Park",25],["Gröna Lund",25],["Gardaland",25],["Mirabilandia",25],["Parque Warner Madrid",25],["Energylandia",25],["Dollywood",25],["Silver Dollar City",25],["Tokyo Disneyland",25],["Hong Kong Disneyland",25],["Fantasy Island",30],["Pleasurewood Hills",30],["Ocean Park Hong Kong",30]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster That Uses Onboard Audio / Music While You Ride",
        items: [
          ["Rock 'n' Roller Coaster",10,"rock n roller coaster"],["Hollywood Rip Ride Rockit",10,"rip ride rockit"],["Guardians of the Galaxy: Cosmic Rewind",10,"cosmic rewind"],["Space Mountain",10,"hyperspace mountain"],["Incredicoaster",10],["The Walking Dead: The Ride",15],["Avengers Assemble: Flight Force",15],["Eurosat - CanCan Coaster",15],["Euro-Mir",15],["Blue Fire",15],["F.L.Y.",15,"fly"],["The Ride to Happiness",15,"ride to happiness"],["TRON Lightcycle / Run",15,"tron"],["Incredible Hulk Coaster",15,"hulk"],["X2",15],["Arthur",20],["Crazy Bats",20],["Star Trek: Operation Enterprise",20],["Big Thunder Mountain",20],["Hagrid's Magical Creatures Motorbike Adventure",20,"hagrids"],["Harry Potter and the Escape from Gringotts",20],["Fury",25],["Psyké Underground",25],["Uncharted",25],["Space Fantasy",25],["Hollywood Dream",25],["Bizarro",30]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Located in the UK (Operating or Closed)",
        items: [
          ["The Smiler",10,"smiler"],["Nemesis Reborn",10,"nemesis"],["Hyperia",10],["Stealth",10],["The Swarm",10,"swarm"],["Oblivion",10],["Wicker Man",10],["Colossus",10],["Saw - The Ride",10,"saw"],["The Big One",10,"big one"],["Icon",10],["Vampire",10],["Galactica",15,"air"],["Rita",15],["TH13TEEN",15,"thirteen"],["Nemesis Inferno",15],["The Walking Dead: The Ride",15,"x"],["Infusion",15],["Revolution",15],["Big Dipper",15],["Grand National",15],["Dragon's Fury",15],["Mandrill Mayhem",15],["Sik",15],["Mumbo Jumbo",15],["Megafobia",15],["The Ultimate",15],["Spinball Whizzer",20],["Runaway Mine Train",20],["Octonauts Rollercoaster Adventure",20],["Corkscrew",20],["Black Hole",20],["Flying Fish",20],["Avalanche",20],["Nickelodeon Streak",20],["Blue Flyer",20],["Wild Mouse",20],["Steeplechase",20],["Rattlesnake",20],["Scorpion Express",20],["Storm Chaser",20],["Flight of the Pterosaur",20],["Velociraptor",20],["Gold Rush",20],["The Wave",20,"shockwave"],["Kumali",20],["Velocity",20],["The Dragon",20],["Minifigure Speedway",20],["Odyssey",20],["Rage",20],["Speed: No Limits",20],["Knightmare",20],["Thunder Looper",25],["Cobra",25],["Accelerator",25],["Hero",25],["Millennium",25],["Antelope",25],["Lightning",25],["Drakon",30]
        ]
      },
      {
        prompt: "4. Name a Dive Coaster (Holds You at the Top Before Dropping)",
        items: [
          ["Oblivion",10],["SheiKra",10],["Griffon",10],["Valravn",10],["Baron 1898",10],["Krake",15],["Yukon Striker",15],["Valkyria",15],["Emperor",15],["Oblivion: The Black Hole",20],["Dr. Diabolical's Cliffhanger",20],["Iron Menace",20],["Wrath of Rakshasa",20],["Saw - The Ride",20],["HangTime",20],["Tormenta Rampaging Run",25],["Takabisha",25],["TMNT Shellraiser",25],["Monster",25],["Cannibal",25],["G5",30],["Diving Coaster",30],["Dive Coaster",30],["Draken",35],["Abyss",40],["Huracan",45],["Western Regions Heaven",50]
        ]
      },
      {
        prompt: "5. Name a Theme Park in Scandinavia or Eastern Europe (Sweden, Denmark, Norway, Finland, Poland)",
        items: [
          ["Liseberg",10],["Tivoli Gardens",10],["Gröna Lund",10,"grona lund"],["Energylandia",10],["Legoland Billund",15],["Bakken",15],["TusenFryd",15,"tusenfryd"],["Linnanmäki",15,"linnanmaki"],["Djurs Sommerland",20],["Fårup Sommerland",20,"farup sommerland"],["Kolmården",20,"kolmarden"],["Särkänniemi",20,"sarkanniemi"],["Legendia",20],["BonBon-Land",25],["PowerPark",25],["Skara Sommarland",30],["Tivoli Friheden",35],["Kongeparken",35],["Mandoria",40],["Majaland Kownaty",45],["Hunderfossen",50],["Tykkimäki",55],["Hossoland",60]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster Named After a Royal Title (King, Queen, Prince, Baron, etc.)",
        items: [
          ["Kingda Ka",10],["Baron 1898",10],["Emperor",15],["King Cobra",25],["Queen Bee",40],["King Solomon's Mines",45],["Dragon King",55],["Queen Cobra",65],["Le Petit Prince",75]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster at Efteling, Phantasialand, or Europa-Park",
        items: [
          ["Taron",10],["F.L.Y.",10,"fly"],["Black Mamba",10],["Baron 1898",10],["Python",10],["Voltron Nevera",10,"voltron"],["Silver Star",10],["Blue Fire",10],["Wodan Timburcoaster",10,"wodan"],["Joris en de Draak",15],["De Vliegende Hollander",15],["Vogel Rok",15],["Max & Moritz",15],["Colorado Adventure",15],["Winja's Fear",15,"winjas fear","winjas force","winjas"],["Crazy Bats",15],["Euro-Mir",15],["Eurosat - CanCan Coaster",15,"eurosat"],["Arthur",15],["Poseidon",15],["Atlantica SuperSplash",15],["Raik",20],["Matterhorn-Blitz",20],["Schweizer Bobbahn",20],["Alpenexpress Enzian",20],["Pegasus",25],["Ba-a-a-Express",35]
        ]
      },
      {
        prompt: "8. Name a Twin / Dueling / Racing Roller Coaster (Two Tracks)",
        items: [
          ["Grand National",10],["Steeplechase",10],["Joris en de Draak",10],["Dragon Challenge",10,"dueling dragons"],["Gemini",10],["Matterhorn Bobsleds",10],["Twisted Colossus",10],["Minifigure Speedway",15],["Max & Moritz",15],["Winja's Fear",15,"winjas fear","winjas force"],["Stampida",15],["YoY",15],["Stardust Racers",15],["Space Mountain",15],["Racer",15],["Lightning Racer",15],["West Coast Racers",20],["Superman: Escape from Krypton",20],["Racer 75",20],["American Eagle",20],["Gwazi",20],["Battlestar Galactica",20],["Thunder Road",25],["Rolling Thunder",25],["Monstre",30],["Dauling Dragon",40]
        ]
      },
      {
        prompt: "9. Name a Dark Ride at Any Theme Park (Indoor Story/Themed Ride)",
        items: [
          ["Pirates of the Caribbean",10],["Haunted Mansion",10,"phantom manor","mystic manor"],["It's a Small World",10,"its a small world"],["Star Wars: Rise of the Resistance",10,"rise of the resistance"],["Harry Potter and the Forbidden Journey",10,"forbidden journey"],["The Amazing Adventures of Spider-Man",10,"spiderman"],["Valhalla",10],["The Curse at Alton Manor",10,"duel","haunted house"],["Peter Pan's Flight",15],["Toy Story Midway Mania!",15],["Ratatouille: The Adventure",15,"remys ratatouille adventure"],["Mickey & Minnie's Runaway Railway",15],["Indiana Jones Adventure",15],["Radiator Springs Racers",15],["Transformers: The Ride-3D",15],["Mario Kart: Bowser's Challenge",15],["Men in Black: Alien Attack",15],["E.T. Adventure",15],["Wallace & Gromit's Thrill-O-Matic",15],["Ghost Train",15],["Gangsta Granny: The Ride",15],["Tomb Blaster",15],["Droomvlucht",15],["Symbolica",15],["Fata Morgana",15],["Pirates in Batavia",15],["Buzz Lightyear Astro Blasters",20],["Millennium Falcon: Smugglers Run",20],["Frozen Ever After",20],["Spaceship Earth",20],["Monsters Unchained",20],["Harry Potter and the Battle at the Ministry",20],["Skull Island: Reign of Kong",20],["Gruffalo River Ride Adventure",20],["Haunted House Monster Party",20],["Lego Ninjago The Ride",20],["Carnaval Festival",20],["Danse Macabre",20],["Maus au Chocolat",20],["Justice League: Battle for Metropolis",20],["Journey to the Center of the Earth",25],["Sinbad's Storybook Voyage",25],["Mr. Toad's Wild Ride",25],["Challenge of Tutankhamon",30],["Popcorn Revenge",35]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster That Broke a World Record When It Opened",
        items: [
          ["Kingda Ka",10],["Top Thrill Dragster",10],["Formula Rossa",10],["Falcons Flight",10],["Millennium Force",10],["The Smiler",10,"smiler"],["Colossus",10],["The Big One",10,"big one"],["Magnum XL-200",10],["Oblivion",10],["The Beast",10],["Steel Vengeance",10],["Steel Dragon 2000",15],["Superman: Escape from Krypton",15],["Fury 325",15],["Red Force",15],["Hyperia",15],["Do-Dodonpa",15],["Dragon Khan",15],["Takabisha",15],["TMNT Shellraiser",15],["Mumbo Jumbo",15],["Son of Beast",15],["Tower of Terror",20],["Viper",20],["Vortex",20],["Corkscrew",20],["Revolution",20],["Steel Hawg",20],["Maverick",20],["T Express",20],["Goliath",20],["Wildfire",20],["Desperado",25],["Orient Express",35]
        ]
      }
    ]
  },
  {
    date: "01/01/27",
    questions: [
      {
        prompt: "1. Name Any Operating Theme Park in the World",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Magic Kingdom",10],["Disneyland Park",10,"disneyland"],["Disneyland Paris",10],["Europa-Park",10],["Cedar Point",10],["Universal Studios Florida",10],["Universal Islands of Adventure",10],["Chessington World of Adventures",10,"chessington"],["Blackpool Pleasure Beach",10],["Efteling",10],["Phantasialand",10],["PortAventura Park",10],["Kings Island",10],["Six Flags Magic Mountain",10],["Legoland Windsor",15],["Paultons Park",15],["Drayton Manor",15],["Flamingo Land",15],["EPCOT",15],["Disney's Hollywood Studios",15],["Disney's Animal Kingdom",15],["Universal Epic Universe",15],["Busch Gardens Tampa Bay",15],["Busch Gardens Williamsburg",15],["SeaWorld Orlando",15],["Hersheypark",15],["Dollywood",15],["Knott's Berry Farm",15],["Six Flags Great Adventure",15],["Canada's Wonderland",15],["Tokyo Disneyland",15],["Tokyo DisneySea",15],["Universal Studios Japan",15],["Ferrari World Abu Dhabi",15],["Gardaland",20],["Heide Park",20],["Parc Astérix",20],["Liseberg",20],["Tivoli Gardens",20],["Energylandia",20],["Walibi Belgium",20],["Walibi Holland",20],["Silver Dollar City",20],["Carowinds",20],["Kings Dominion",20],["Fuji-Q Highland",20],["Nagashima Spa Land",20],["Warner Bros. Movie World",20]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster That Opened in the 2020s (2020–2026)",
        items: [
          ["Hyperia",10],["Nemesis Reborn",10],["Voltron Nevera",10,"voltron"],["VelociCoaster",10],["Iron Gwazi",10],["Guardians of the Galaxy: Cosmic Rewind",10,"cosmic rewind"],["TRON Lightcycle / Run",10,"tron"],["F.L.Y.",10,"fly"],["Kondaa",10],["Toutatis",10],["Stardust Racers",10],["Top Thrill 2",10],["Gold Rush",15],["Mandrill Mayhem",15],["The Ride to Happiness",15,"ride to happiness"],["Pantheon",15],["Orion",15],["Candymonium",15],["Wildcat's Revenge",15],["AlpenFury",15],["Siren's Curse",15],["Falcons Flight",15],["Minifigure Speedway",20],["Sik",20],["Storm Chaser",20],["Uncharted",20],["Ice Breaker",20],["Pipeline: The Surf Coaster",20],["Penguin Trek",20],["Phoenix Rising",20],["Big Bear Mountain",20],["DarKoaster",20],["ArieForce One",20],["Iron Menace",20],["Good Gravy!",20],["Wrath of Rakshasa",20],["Rapterra",20],["Hiccup's Wing Gliders",20],["Curse of the Werewolf",20],["Donkey Kong: Mine-Cart Madness",20],["YoY",25],["Drakon",25],["Tormenta Rampaging Run",25],["Fast & Furious: Hollywood Drift",25],["Hals-über-Kopf",25],["Abyssus",25],["Jersey Devil Coaster",25],["Stunt Pilot",25],["Zokkon",25],["Mecalodon",30],["Wiener Looping",30],["Quantum Accelerator",35],["NightFlight Expedition",40]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster with \"Big\", \"Giant\", \"Mega\", or \"Super\" in Its Name",
        items: [
          ["The Big One",10,"big one","pepsi max big one"],["Big Dipper",10],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Superman: Escape from Krypton",10,"superman","superman ride of steel","superman the ride"],["New Texas Giant",10,"texas giant"],["Blue Fire Megacoaster",15,"blue fire"],["Big Bad Wolf",15,"big bad wolf the wolfs revenge"],["Big Bear Mountain",15],["Giant Dipper",15],["Megafobia",15],["Superman: Ultimate Flight",15],["Big Loop",20],["Big Grizzly Mountain Runaway Mine Cars",20],["Superman: Krypton Coaster",20],["Atlantica SuperSplash",20],["Big Apple",25],["Super Grover's Box Car Derby",25],["Mega Zeph",35],["Super Wirbel",40]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Texas, Ohio, or Pennsylvania",
        items: [
          ["Cedar Point",10],["Kings Island",10],["Hersheypark",10],["Kennywood",10],["Six Flags Over Texas",10],["Six Flags Fiesta Texas",10],["Dorney Park",15],["Knoebels",15],["SeaWorld San Antonio",15],["Dutch Wonderland",20],["Waldameer",20],["Idlewild",25],["Sesame Place Philadelphia",25],["Kemah Boardwalk",25],["Galveston Island Historic Pleasure Pier",25],["COTALAND",30],["ZDT's Amusement Park",35],["Columbus Zoo",35],["Stricker's Grove",40],["Lakemont Park",45],["Conneaut Lake Park",50],["Wonderland Park",55],["Morgan's Wonderland",60],["Geauga Lake",60]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster That Goes Over Water or a Lake",
        items: [
          ["Hyperia",10],["The Swarm",10,"swarm"],["Colossus",10],["VelociCoaster",10],["Incredible Hulk Coaster",10,"hulk"],["Shambhala",10],["Furius Baco",10],["De Vliegende Hollander",10],["Loch Ness Monster",10],["Sik",15],["Kumali",15],["Blue Fire",15],["Kondaa",15],["Pulsar",15],["The Ride to Happiness",15,"ride to happiness"],["Anubis: The Ride",15],["OzIris",15],["Mako",15],["Manta",15],["SheiKra",15],["Griffon",15],["Alpengeist",15],["Millennium Force",15],["Maverick",15],["Iron Dragon",15],["Diamondback",15],["Yukon Striker",15],["Atlantica SuperSplash",20],["Poseidon",20],["Baron 1898",20],["Vampire",20],["Werewolf",20],["Goudurix",20],["Valkyria",20],["Stardust Racers",20],["Journey to Atlantis",20],["Cheetah Hunt",20],["Rougarou",20],["Mystic Timbers",20],["Behemoth",20],["El Toro",20],["Nitro",20]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Universal Studios Hollywood or Universal Studios Japan",
        items: [
          ["Revenge of the Mummy",10,"the mummy"],["The Flying Dinosaur",10],["Hollywood Dream - The Ride",15,"hollywood dream"],["Flight of the Hippogriff",15],["Donkey Kong: Mine-Cart Madness",15,"mine cart madness"],["Space Fantasy - The Ride",20,"space fantasy"],["Fast & Furious: Hollywood Drift",20,"hollywood drift"],["Backdrop",30],["Snoopy's Great Race",40]
        ]
      },
      {
        prompt: "7. Name a Classic / Historic Roller Coaster Over 50 Years Old (Opened 1976 or Earlier)",
        items: [
          ["Big Dipper",10],["Grand National",10],["Nickelodeon Streak",15],["Blue Flyer",15],["Matterhorn Bobsleds",15],["Space Mountain",15],["Coney Island Cyclone",15,"cyclone"],["Rutschebanen",15],["Blue Streak",20],["Corkscrew",20],["Cedar Creek Mine Ride",20],["Racer",20],["The New Revolution",20,"revolution"],["Gold Rusher",20],["Roller Coaster",25,"scenic railway"],["Leap-The-Dips",25],["Jack Rabbit",25],["Thunderbolt",25],["Comet",25],["Giant Dipper",25],["Whizzer",30],["Dahlonega Mine Train",30],["River King Mine Train",30],["Trailblazer",30],["Rollo Coaster",35],["Little Dipper",35],["Wild One",40]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster Featuring \"Mountain\", \"Canyon\", or \"Valley\" in Its Name",
        items: [
          ["Space Mountain",10,"hyperspace mountain"],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Expedition Everest",15],["Big Grizzly Mountain Runaway Mine Cars",15,"big grizzly mountain"],["Big Bear Mountain",15],["Canyon Blaster",20],["Dragon Mountain",25],["Jormungandr",30,"buffalo mountain coaster"],["Magic Mountain",35],["Desperado",45]
        ]
      },
      {
        prompt: "9. Name a Famous Theme Park Land / Area (e.g., Wizarding World, Tomorrowland)",
        items: [
          ["The Wizarding World of Harry Potter",10,"wizarding world","diagon alley","hogsmeade"],["Tomorrowland",10],["Fantasyland",10],["Frontierland",10],["Adventureland",10],["Star Wars: Galaxy's Edge",10,"galaxys edge"],["Toy Story Land",15],["Super Nintendo World",15],["Jurassic Park",15,"jurassic world"],["Forbidden Valley",15],["CBeebies Land",15],["Marvel Avengers Campus",15,"avengers campus"],["Cars Land",15],["Pandora - The World of Avatar",15,"pandora"],["Main Street, U.S.A.",20,"main street"],["Mutiny Bay",20],["Dark Forest",20],["X-Sector",20],["Amity",20],["Old Town",20],["Klugheim",20],["Rookburgh",20],["Mexico",20],["China",20],["Polynesia",20],["SésamoAventura",25],["Nickelodeon Land",25],["Thomas Land",25],["Camp Snoopy",25],["Ghost Town",25],["Rivertown",25],["Hanna-Barbera Land",35]
        ]
      },
      {
        prompt: "10. Name Any Operating Roller Coaster Worldwide (Your Favorite!)",
        items: [
          ["Hyperia",10],["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["VelociCoaster",10],["Steel Vengeance",10],["Millennium Force",10],["Fury 325",10],["Taron",10],["Voltron Nevera",10,"voltron"],["Icon",15],["Stealth",15],["The Swarm",15,"swarm"],["Wicker Man",15],["Oblivion",15],["The Big One",15],["F.L.Y.",15,"fly"],["Ride to Happiness",15,"the ride to happiness"],["Kondaa",15],["Toutatis",15],["Zadra",15],["Hyperion",15],["Shambhala",15],["Red Force",15],["Formula Rossa",15],["Maverick",15],["Top Thrill 2",15],["Iron Gwazi",15],["Hagrid's Magical Creatures Motorbike Adventure",15,"hagrids"],["El Toro",15],["Voyage",15],["Phantom's Revenge",15],["X2",15],["Tatsu",15],["Helix",20],["Wildfire",20],["Balder",20],["Untamed",20],["Baron 1898",20],["Joris en de Draak",20],["Troy",20],["Expedition GeForce",20],["Der Schwur des Kärnan",20],["Blue Fire",20],["Silver Star",20],["Black Mamba",20],["Dragon Khan",20],["Furius Baco",20],["Lightning Rod",20],["Time Traveler",20],["Outlaw Run",20],["Phoenix",20],["Skyrush",20],["Candymonium",20],["Wildcat's Revenge",20],["Pantheon",20],["Alpengeist",20],["Montu",20],["Kumba",20],["Mako",20],["Leviathan",20],["Behemoth",20],["Yukon Striker",20],["Orion",20],["Banshee",20],["Diamondback",20],["The Beast",20],["Mystic Timbers",20],["GhostRider",20],["Twisted Colossus",20],["Goliath",20],["DC Rivals HyperCoaster",25],["Steel Taipan",25],["Eejanaika",25],["Takabisha",25],["Steel Dragon 2000",25],["Hakugei",25],["Falcons Flight",25]
        ]
      }
    ]
  }
];
