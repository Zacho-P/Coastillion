const RAW_DAYS = [
  {
    date: "22/12/26",
    questions: [
      {
        prompt: "1. Name a Theme Park in the United Kingdom",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",15,"chessington"],["Legoland Windsor",15],["Blackpool Pleasure Beach",20,"blackpool"],["Drayton Manor",25],["Paultons Park",30],["Flamingo Land",35],["Lightwater Valley",45],["Fantasy Island",50],["Adventure Island",55],["Oakwood",65],["Pleasurewood Hills",75],["Great Yarmouth Pleasure Beach",85],["Brean Theme Park",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster at Thorpe Park",
        items: [
          ["Hyperia",10],["Stealth",15],["The Swarm",15,"swarm"],["Nemesis Inferno",15,"inferno"],["Saw - The Ride",15,"saw"],["Colossus",20],["The Walking Dead: The Ride",25,"walking dead","x"],["Flying Fish",35],["Scorpion Express",55],["Corkscrew",75],["Logger's Leap",90]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster at Alton Towers",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["Wicker Man",15,"wickerman"],["Oblivion",15],["Rita",15],["TH13TEEN",15,"thirteen"],["Galactica",20,"air"],["Spinball Whizzer",25],["Runaway Mine Train",30],["Octonauts Rollercoaster Adventure",40,"octonauts"],["Corkscrew",55],["Black Hole",70],["The Beast",85],["Thunder Looper",100]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster Manufactured by Bolliger & Mabillard (B&M)",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Swarm",10,"swarm"],["Oblivion",10],["Fury 325",15],["Silver Star",15],["Shambhala",15],["Dragon Khan",15],["Black Mamba",15],["Baron 1898",15],["Incredible Hulk Coaster",15,"hulk"],["Mako",20],["Raptor",20],["Banshee",20],["GateKeeper",20],["Valravn",20],["SheiKra",25],["Griffon",25],["Montu",25],["Kumba",25],["Kraken",25],["Manta",25],["Tatsu",30],["Leviathan",30],["Behemoth",30],["Yukon Striker",30],["Orion",30],["Diamondback",30],["Apollo's Chariot",35],["Alpengeist",35],["Nitro",35],["Raging Bull",35],["Galactica",40,"air"],["Nemesis Inferno",40],["Mandrill Mayhem",45],["Flug der Dämonen",50],["Krake",50],["OzIris",50],["Fēnix",55,"fenix"],["Valkyria",55],["Katun",60],["Daemonen",70],["Monster",75],["Pipeline: The Surf Coaster",85],["Iron Menace",90],["Wrath of Rakshasa",95],["Rapterra",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster Manufactured by Intamin",
        items: [
          ["Stealth",10],["Colossus",10],["Rita",15],["TH13TEEN",15,"thirteen"],["VelociCoaster",15],["Millennium Force",15],["Maverick",15],["Kingda Ka",15],["Taron",15],["Red Force",15],["Formula Rossa",15],["Hyperion",20],["Kondaa",20],["Toutatis",20],["El Toro",20],["Expedition GeForce",25],["Goliath",25],["Colossos",25],["Balder",25],["iSpeed",30],["Pantheon",30],["Cheetah Hunt",30],["Hagrid's Magical Creatures Motorbike Adventure",30,"hagrids"],["Skyrush",35],["Fahrenheit",35],["Storm Runner",35],["Pantherian",35,"intimidator 305","i305"],["Xcelerator",40],["Incredicoaster",40,"california screamin"],["Superman: Escape from Krypton",45],["Furius Baco",45],["Sik",50],["The Wave",55,"shockwave"],["Gold Rush",60],["Piraten",65],["Taiga",70],["T Express",75],["Flying Aces",80],["Batman Gotham City Escape",85],["Uncharted",90],["Falcons Flight",100]
        ]
      },
      {
        prompt: "6. Name a Theme Park in Europe (Outside the UK)",
        items: [
          ["Disneyland Paris",10],["Europa-Park",15],["Phantasialand",15],["Efteling",15],["PortAventura Park",15,"portaventura"],["Gardaland",20],["Energylandia",20],["Liseberg",20],["Tivoli Gardens",25],["Parc Astérix",25],["Walibi Holland",25],["Walibi Belgium",25],["Plopsaland De Panne",30],["Heide Park",30],["Movie Park Germany",35],["Mirabilandia",35],["Parque Warner Madrid",35],["Toverland",40],["Hansa-Park",45],["Holiday Park",45],["Tripsdrill",50],["Gröna Lund",50],["Djurs Sommerland",55],["Legoland Billund",60],["Legendia",70],["Linnanmäki",80],["TusenFryd",90],["Wiener Prater",100]
        ]
      },
      {
        prompt: "7. Name a Theme Park in Florida",
        items: [
          ["Magic Kingdom",10],["EPCOT",10],["Disney's Hollywood Studios",15,"hollywood studios"],["Disney's Animal Kingdom",15,"animal kingdom"],["Universal Studios Florida",15],["Universal Islands of Adventure",15,"islands of adventure"],["Universal Epic Universe",20,"epic universe"],["Busch Gardens Tampa Bay",20,"busch gardens tampa"],["SeaWorld Orlando",20],["Legoland Florida",30],["Fun Spot America Orlando",45],["Fun Spot America Kissimmee",55],["Peppa Pig Theme Park",75],["Adventure Island",90],["Cypress Gardens",100]
        ]
      },
      {
        prompt: "8. Name a Launch Roller Coaster",
        items: [
          ["Stealth",10],["Rita",15],["Icon",15],["VelociCoaster",15],["Taron",15],["Blue Fire",15],["Voltron Nevera",15,"voltron"],["Red Force",15],["Formula Rossa",15],["Kingda Ka",15],["Top Thrill 2",15,"top thrill dragster"],["Maverick",15],["F.L.Y.",20,"fly"],["Toutatis",20],["Helix",20],["Hagrid's Magical Creatures Motorbike Adventure",20,"hagrids"],["Incredible Hulk Coaster",20,"hulk"],["Guardians of the Galaxy: Cosmic Rewind",20,"cosmic rewind"],["TRON Lightcycle / Run",25,"tron"],["Rock 'n' Roller Coaster",25],["Revenge of the Mummy",25,"the mummy"],["Incredicoaster",30],["Xcelerator",30],["Full Throttle",30],["Pantheon",30],["Cheetah Hunt",30],["Ice Breaker",35],["Copperhead Strike",35],["Time Traveler",35],["Maxx Force",40],["Mr. Freeze",40],["Flight of Fear",45],["Do-Dodonpa",50],["Mandrill Mayhem",55],["Velocity",60],["Pulsar",65],["Karacho",70],["Fluch von Novgorod",75],["Abyssus",80],["Gold Rush",85],["Stardust Racers",90],["AlpenFury",100]
        ]
      },
      {
        prompt: "9. Name a Wooden Roller Coaster",
        items: [
          ["Wicker Man",10,"wickerman"],["The Beast",15],["El Toro",15],["Grand National",15],["Big Dipper",20],["Megafobia",20],["Wodan Timburcoaster",20,"wodan"],["Joris en de Draak",25],["Troy",25],["Mystic Timbers",25],["The Voyage",25],["GhostRider",30],["Coney Island Cyclone",30,"cyclone"],["Phoenix",35],["Boulder Dash",35],["Ravine Flyer II",40],["Balder",40],["Colossos",40],["Tonnerre 2 Zeus",45],["Stampida",50],["Wildfire",55],["Outlaw Run",60],["Goliath",65],["Rutschebanen",75],["Blue Flyer",85],["Nickelodeon Streak",90],["Leap-The-Dips",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Over 200 Feet Tall",
        items: [
          ["Hyperia",10],["Stealth",10],["The Big One",15],["Millennium Force",15],["Kingda Ka",15],["Top Thrill 2",15,"top thrill dragster"],["Fury 325",15],["Silver Star",20],["Shambhala",20],["Red Force",20],["Hyperion",20],["Magnum XL-200",20],["Leviathan",25],["Orion",25],["Steel Vengeance",25],["Valravn",25],["Diamondback",25],["Iron Gwazi",30],["SheiKra",30],["Mako",30],["Griffon",30],["Pantherian",30,"intimidator 305"],["Nitro",35],["Candymonium",35],["Skyrush",35],["Steel Curtain",40],["Wild Eagle",40],["Raging Bull",40],["Titan",45],["Goliath",45],["Xcelerator",50],["Behemoth",50],["Yukon Striker",50],["Superman the Ride",55],["Cannibal",60],["Der Schwur des Kärnan",65],["Zadra",70],["Formula Rossa",75],["Steel Dragon 2000",80],["Eejanaika",85],["Fujiyama",90],["DC Rivals HyperCoaster",95],["Falcons Flight",100]
        ]
      }
    ]
  },
  {
    date: "23/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster at Cedar Point",
        items: [
          ["Millennium Force",10],["Steel Vengeance",10],["Maverick",15],["Top Thrill 2",15,"top thrill dragster"],["GateKeeper",20],["Valravn",20],["Raptor",20],["Magnum XL-200",25],["Rougarou",30],["Gemini",35],["Blue Streak",40],["Iron Dragon",50],["Cedar Creek Mine Ride",60],["Corkscrew",70],["Siren's Curse",80],["Wicked Twister",90],["Wild Mouse",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster at Europa-Park",
        items: [
          ["Voltron Nevera",10,"voltron"],["Silver Star",10],["Blue Fire",15],["Wodan Timburcoaster",15,"wodan"],["Euro-Mir",25],["Eurosat - CanCan Coaster",25,"eurosat"],["Arthur",35],["Poseidon",45],["Atlantica SuperSplash",55],["Matterhorn-Blitz",65],["Schweizer Bobbahn",75],["Alpenexpress Enzian",85],["Pegasus",95],["Ba-a-a-Express",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Manufactured by Mack Rides",
        items: [
          ["Hyperia",10],["Icon",10],["Voltron Nevera",15,"voltron"],["Blue Fire",15],["Helix",15],["The Ride to Happiness",20,"ride to happiness"],["Time Traveler",20],["Copperhead Strike",25],["Star Trek: Operation Enterprise",30],["Stardust Racers",35],["Lost Gravity",40],["Pulsar",45],["DC Rivals HyperCoaster",50],["Steel Taipan",55],["Slinky Dog Dash",60],["Euro-Mir",65],["Avalanche",70],["Storm Chaser",75],["Flying Fish",80],["Runaway Mine Train",85],["Arthur",90],["Curse of the Werewolf",100]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster Manufactured by Vekoma",
        items: [
          ["F.L.Y.",10,"fly"],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["TRON Lightcycle / Run",15,"tron"],["Rock 'n' Roller Coaster",15,"rock n roller coaster"],["Expedition Everest",15],["Infusion",20],["Kumali",20],["Abyssus",25],["Python",25],["Big Thunder Mountain Railroad",30],["Space Mountain",30],["Seven Dwarfs Mine Train",35],["Siren's Curse",40],["Hals-über-Kopf",45],["Velocity",50],["The Walking Dead: The Ride",55],["Avengers Assemble: Flight Force",60],["Colorado Adventure",65],["Vogel Rok",70],["Boomerang",75],["Speed of Sound",80],["Condor",85],["Velociraptor",90],["Flight of the Pterosaur",95],["Na Fianna Force",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster with a Vertical Drop (90 Degrees or More)",
        items: [
          ["Oblivion",10],["Saw - The Ride",10,"saw"],["The Smiler",15,"smiler"],["SheiKra",15],["Griffon",15],["Valravn",20],["Baron 1898",20],["Maverick",25],["Yukon Striker",25],["Valkyria",30],["Krake",30],["Takabisha",35],["TMNT Shellraiser",40],["Cannibal",45],["Rage",50],["Mumbo Jumbo",55],["HangTime",60],["Speed: No Limits",65],["Fahrenheit",70],["Der Schwur des Kärnan",75],["Impulse",85],["Iron Menace",90],["Wrath of Rakshasa",100]
        ]
      },
      {
        prompt: "6. Name a Theme Park in Germany",
        items: [
          ["Europa-Park",10],["Phantasialand",10],["Heide Park",15],["Movie Park Germany",20],["Hansa-Park",25],["Holiday Park",30],["Tripsdrill",35],["Legoland Deutschland",45],["Belantis",60],["Skyline Park",70],["Bayern-Park",80],["Freizeitpark Plohn",90],["Fort Fun Abenteuerland",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster Named After an Animal",
        items: [
          ["Vampire",10],["Raptor",10],["Black Mamba",15],["Cheetah Hunt",15],["Mako",20],["Manta",20],["Python",20],["Dragon's Fury",25],["Wild Eagle",25],["The Bat",30],["Tigris",30],["Scorpion",35],["Anaconda",40],["Viper",40],["Great Bear",45],["Rattlesnake",50],["Flying Fish",55],["Kumali",60],["Pantherian",65],["Alpengeist",70],["Joris en de Draak",75],["Raven",85],["Steel Eel",90],["Wacky Worm",100]
        ]
      },
      {
        prompt: "8. Name a Spinning Roller Coaster",
        items: [
          ["Spinball Whizzer",10],["Dragon's Fury",10],["The Ride to Happiness",15,"ride to happiness"],["Time Traveler",15],["Crush's Coaster",20],["Guardians of the Galaxy: Cosmic Rewind",25,"cosmic rewind"],["Euro-Mir",30],["Winja's Fear",35],["Winja's Force",40],["Sierra Sidewinder",50],["Laff Trakk",60],["Tarantula",70],["Curse of the Werewolf",80],["Primeval Whirl",90],["Cobra",100]
        ]
      },
      {
        prompt: "9. Name a Closed / Defunct UK Roller Coaster",
        items: [
          ["Corkscrew",10],["Black Hole",10],["Nemesis",15],["Air",15],["The Ultimate",20],["Megafobia",20],["Knightmare",30],["Thunder Looper",35],["Wild Mouse",40],["Speed: No Limits",45],["X:\\ No Way Out",50],["Logger's Leap",60],["Drachen Fire",70],["TraumaTizer",80],["Space Invader 2",90],["Looping Star",100]
        ]
      },
      {
        prompt: "10. Name a Theme Park in California",
        items: [
          ["Disneyland Park",10,"disneyland"],["Disney California Adventure",10],["Universal Studios Hollywood",15],["Six Flags Magic Mountain",15,"magic mountain"],["Knott's Berry Farm",20,"knotts berry farm"],["SeaWorld San Diego",30],["California's Great America",35],["Legoland California",40],["Six Flags Discovery Kingdom",50],["Santa Cruz Beach Boardwalk",60],["Pacific Park",75],["Belmont Park",85],["Adventure City",95],["Castle Park",100]
        ]
      }
    ]
  },
  {
    date: "24/12/26",
    questions: [
      {
        prompt: "1. Name a UK Theme Park",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",15,"chessington"],["Legoland Windsor",15],["Blackpool Pleasure Beach",20,"blackpool"],["Drayton Manor",25],["Paultons Park",30],["Flamingo Land",35],["Lightwater Valley",45],["Fantasy Island",50],["Adventure Island",55],["Oakwood",65],["Pleasurewood Hills",75],["Great Yarmouth Pleasure Beach",85],["Brean Theme Park",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster at Thorpe Park",
        items: [
          ["Hyperia",10],["Stealth",15],["The Swarm",15,"swarm"],["Nemesis Inferno",15,"inferno"],["Saw - The Ride",15,"saw"],["Colossus",20],["The Walking Dead: The Ride",25,"walking dead"],["Flying Fish",35],["Scorpion Express",55],["Corkscrew",75]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster at Alton Towers",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["Wicker Man",15,"wickerman"],["Oblivion",15],["Rita",15],["TH13TEEN",15,"thirteen"],["Galactica",20,"air"],["Spinball Whizzer",25],["Runaway Mine Train",30],["Octonauts Rollercoaster Adventure",40,"octonauts"],["Corkscrew",55],["Black Hole",75]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster at Disney World",
        items: [
          ["Space Mountain",10],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Seven Dwarfs Mine Train",15],["TRON Lightcycle / Run",15,"tron"],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["Rock 'n' Roller Coaster",20],["Slinky Dog Dash",20],["Expedition Everest",20],["The Barnstormer",45],["Primeval Whirl",80]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster at Universal Orlando",
        items: [
          ["VelociCoaster",10],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["The Incredible Hulk Coaster",15,"hulk"],["Revenge of the Mummy",20,"the mummy"],["Harry Potter and the Escape from Gringotts",25,"gringotts"],["Stardust Racers",30],["Hollywood Rip Ride Rockit",35],["Flight of the Hippogriff",45],["Curse of the Werewolf",55],["Hiccup's Wing Gliders",65],["Dueling Dragons",75],["Trolls Trollercoaster",90]
        ]
      },
      {
        prompt: "6. Name a Theme Park in the Netherlands or Belgium",
        items: [
          ["Efteling",10],["Walibi Holland",15],["Walibi Belgium",15],["Toverland",25],["Plopsaland De Panne",25],["Bobbejaanland",35],["Slagharen",45],["Duinrell",55],["Bellewaerde",65],["Hellendoorn",75],["Drievliet",85],["Plopsa Coo",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster with 10 or More Inversions",
        items: [
          ["The Smiler",10,"smiler"],["Colossus",15],["Sik",25],["Altair",45],["10 Inversion Roller Coaster",65],["Velikolukskiy Myasokombinat-2",85],["Crazy Coaster",100]
        ]
      },
      {
        prompt: "8. Name an Inverted Roller Coaster (Track Above Your Head)",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["Nemesis Inferno",10],["Black Mamba",15],["Banshee",15],["Raptor",15],["Montu",20],["Alpengeist",20],["OzIris",25],["Batman: The Ride",25],["Infusion",30],["Kumali",30],["Vampire",35],["Afterburn",40],["Great Bear",40],["Silver Bullet",45],["Katun",50],["Hals-über-Kopf",55],["Flight Deck",60],["The Bat",65],["Dragon Challenge",70],["Monster",75],["Condor",80],["Blue Tornado",85],["Iron Dragon",90],["Volcano: The Blast Coaster",100]
        ]
      },
      {
        prompt: "9. Name a Water Ride at Any Theme Park",
        items: [
          ["Valhalla",10],["Tidal Wave",10],["Splash Mountain",15],["Tiana's Bayou Adventure",15],["Jurassic Park River Adventure",20],["Pirates of the Caribbean",20],["Rumba Rapids",25],["Congo River Rapids",25],["Loggers Leap",30],["Tiger Rock",35],["Dudley Do-Right's Ripsaw Falls",40],["Popeye & Bluto's Bilge-Rat Barges",45],["Chiapas",50],["River Quest",55],["De Vliegende Hollander",60],["Poseidon",65],["Atlantica SuperSplash",70],["Kali River Rapids",75],["Grizzly River Run",80],["Journey to Atlantis",85],["Infinity Falls",90],["Storm Force Accelatron",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster That Opened in 2024 or 2025",
        items: [
          ["Hyperia",10],["Nemesis Reborn",10],["Voltron Nevera",10,"voltron"],["Gold Rush",20],["Minifigure Speedway",25],["Top Thrill 2",25],["Stardust Racers",30],["Siren's Curse",35],["AlpenFury",40],["Wrath of Rakshasa",45],["Rapterra",50],["Iron Menace",55],["Good Gravy!",60],["Bobcat",65],["Phoenix Rising",70],["Penguin Trek",75],["YoY",80],["Hiccup's Wing Gliders",85],["Curse of the Werewolf",90],["Falcons Flight",100]
        ]
      }
    ]
  },
  {
    date: "25/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster Named After Fire, Ice, Snow, or Winter",
        items: [
          ["Blue Fire",10],["Ice Breaker",15],["Avalanche",20],["Wildfire",25],["Mr. Freeze",30],["FireChaser Express",35],["Firebird",40],["Polar X-plorer",50],["Matterhorn Bobsleds",55],["Expedition Everest",60],["Frozen Ever After",70],["Glacier Run",80],["Frostbite",90],["Ice Mountain",100]
        ]
      },
      {
        prompt: "2. Name a Theme Park That Opens for a Christmas / Winter Event",
        items: [
          ["Alton Towers",10],["Thorpe Park",15],["Chessington World of Adventures",15,"chessington"],["Legoland Windsor",15],["Disneyland Paris",15],["Europa-Park",20],["Efteling",20],["Phantasialand",20],["Magic Kingdom",20],["Drayton Manor",25],["Paultons Park",25],["Blackpool Pleasure Beach",30],["PortAventura Park",35],["Liseberg",40],["Tivoli Gardens",45],["Dollywood",50],["Hersheypark",55],["Silver Dollar City",60],["Universal Studios Florida",65],["Tokyo Disneyland",75],["Busch Gardens Williamsburg",85],["Cedar Point",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster with a Red Track",
        items: [
          ["The Big One",10],["Nemesis Reborn",10],["Rita",15],["Stealth",15],["Maverick",20],["Taron",20],["Red Force",20],["Furius Baco",25],["Dragon Khan",25],["Intimidator 305",30,"pantherian"],["SheiKra",30],["Diamondback",30],["X2",35],["El Toro",35],["Storm Runner",40],["Superman: Ride of Steel",45],["Magnum XL-200",50],["Expedition GeForce",55],["Cannibal",60],["iSpeed",65],["Formula Rossa",70],["Viper",75],["Flash: Vertical Velocity",85],["Ninja",90],["Zokkon",100]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Spain, Italy, or France",
        items: [
          ["Disneyland Paris",10],["PortAventura Park",10,"portaventura"],["Parc Astérix",15],["Gardaland",15],["Mirabilandia",25],["Parque Warner Madrid",25],["Walt Disney Studios Park",30],["Ferrari Land",35],["Futuroscope",45],["Nigloland",55],["Le Pal",65],["Walibi Rhône-Alpes",75],["Cinecittà World",85],["Isla Mágica",95],["Terra Mítica",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster Manufactured by Arrow Dynamics",
        items: [
          ["The Big One",10],["Vampire",10],["Revolution",15],["Magnum XL-200",15],["Loch Ness Monster",20],["X2",20],["Space Mountain",25],["Big Thunder Mountain Railroad",25],["Matterhorn Bobsleds",30],["Corkscrew",30],["Gemini",35],["Iron Dragon",40],["Viper",45],["Tennessee Tornado",50],["The Bat",55],["Ninja",60],["Anaconda",65],["Canyon Blaster",70],["Carolina Cyclone",75],["Demon",80],["Cedar Creek Mine Ride",85],["Desperado",90],["Drachen Fire",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Busch Gardens (Tampa or Williamsburg)",
        items: [
          ["Iron Gwazi",10],["SheiKra",10],["Montu",15],["Cheetah Hunt",15],["Pantheon",15],["Griffon",15],["Alpengeist",20],["Apollo's Chariot",20],["Kumba",25],["Loch Ness Monster",25],["Verbolten",30],["Tigris",35],["Cobra's Curse",40],["Tempesto",45],["InvadR",55],["DarKoaster",65],["Phoenix Rising",75],["Big Bad Wolf",85],["Scorpion",95],["Grover's Alpine Express",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster with a White Track",
        items: [
          ["Hyperia",10],["Stealth",15],["The Swarm",15],["Silver Star",20],["Icon",20],["GateKeeper",25],["Full Throttle",30],["Colossus",35],["Python",40],["Revolution",45],["Blue Fire",50],["Space Mountain",55],["Avalanche",60],["Dodonpa",70],["Hakugei",80],["Powder Keg",90],["Scream!",100]
        ]
      },
      {
        prompt: "8. Name a Family / Kiddie Roller Coaster",
        items: [
          ["Flying Fish",10],["Octonauts Rollercoaster Adventure",10],["Runaway Mine Train",15],["Scorpion Express",15],["Seven Dwarfs Mine Train",20],["Slinky Dog Dash",20],["The Barnstormer",25],["Big Bear Mountain",30],["Storm Chaser",35],["Flight of the Pterosaur",40],["Pégase Express",45],["Arthur",50],["Max & Moritz",55],["Ba-a-a-Express",65],["Woodstock Express",70],["Gadget's Go Coaster",80],["Wacky Worm",90],["Blue Flyer",100]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster with a Launch Track Inside a Building / Tunnel",
        items: [
          ["The Walking Dead: The Ride",10],["Revenge of the Mummy",10],["Space Mountain",15],["Rock 'n' Roller Coaster",15],["Guardians of the Galaxy: Cosmic Rewind",20],["TRON Lightcycle / Run",20],["Incredible Hulk Coaster",25],["Flight of Fear",30],["Hagrid's Magical Creatures Motorbike Adventure",35],["Harry Potter and the Escape from Gringotts",40],["Uncharted",50],["Psyké Underground",55],["Fluch von Novgorod",60],["Avengers Assemble: Flight Force",65],["Backlot Stunt Coaster",75],["Poltergeist",85],["Star Trek: Operation Enterprise",95],["Mission Ferrari",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster at Blackpool Pleasure Beach",
        items: [
          ["The Big One",10],["Icon",10],["Infusion",15],["Big Dipper",20],["Grand National",20],["Revolution",25],["Nickelodeon Streak",30],["Avalanche",35],["Blue Flyer",45],["Steeplechase",55],["Wild Mouse",70],["Space Invader 2",85],["TraumaTizer",100]
        ]
      }
    ]
  },
  {
    date: "26/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster Named After a Color",
        items: [
          ["Black Mamba",10],["Blue Fire",10],["Silver Star",15],["Silver Bullet",20],["Blue Streak",25],["Black Hole",30],["Green Lantern",35],["Red Force",40],["White Lightning",50],["Gold Striker",55],["Blue Flyer",60],["Blue Tornado",65],["Purple Haze",75],["Golden Lasso",85],["Yellow Submarine",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster at Six Flags Magic Mountain",
        items: [
          ["X2",10],["Tatsu",10],["Twisted Colossus",15],["Full Throttle",15],["Goliath",20],["Batman: The Ride",20],["Superman: Escape from Krypton",25],["Riddler's Revenge",30],["Viper",35],["West Coast Racers",40],["Wonder Woman Flight of Courage",45],["New Revolution",55],["Scream!",60],["Apocalypse",65],["Ninja",75],["Gold Rusher",85],["Canyon Blaster",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster with a Number in Its Name",
        items: [
          ["TH13TEEN",10,"thirteen"],["Fury 325",10],["Baron 1898",15],["Magnum XL-200",15],["Top Thrill 2",15],["X2",20],["Intimidator 305",25],["Steel Dragon 2000",30],["Hades 360",40],["ArieForce One",45],["Big One",50],["Racer 75",60],["Space Invader 2",70],["10 Inversion Roller Coaster",80],["Ravine Flyer II",90],["1066",100]
        ]
      },
      {
        prompt: "4. Name a Theme Park in the Middle East or Asia (Outside Japan)",
        items: [
          ["Ferrari World Abu Dhabi",10],["Warner Bros. World Abu Dhabi",15],["Hong Kong Disneyland",15],["Shanghai Disneyland",15],["Universal Studios Beijing",20],["Universal Studios Singapore",20],["Everland",30],["Lotte World",35],["Ocean Park Hong Kong",40],["Motiongate Dubai",45],["IMG Worlds of Adventure",50],["Chimelong Ocean Kingdom",60],["Chimelong Paradise",65],["Six Flags Qiddiya City",75],["Happy Valley Beijing",85],["Genting SkyWorlds",95],["Sunway Lagoon",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster Manufactured by GCI (Great Coasters International)",
        items: [
          ["Wicker Man",10],["Wodan Timburcoaster",15,"wodan"],["Mystic Timbers",15],["Troy",20],["Joris en de Draak",25],["Thunderhead",30],["Gold Striker",35],["Renegade",45],["Prowler",50],["InvadR",55],["White Lightning",60],["Texas Stingray",65],["Lightning Racer",70],["Apocalypse",75],["Kentucky Rumbler",80],["Heidi The Ride",85],["Roar",90],["Wildcat",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster with Over-the-Shoulder Restraints (OTSRs)",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["Colossus",15],["The Swarm",15],["Oblivion",15],["Saw - The Ride",20],["Infusion",20],["Kumali",20],["Black Mamba",25],["Baron 1898",25],["Incredible Hulk Coaster",25],["Raptor",30],["Banshee",30],["Dragon Khan",35],["Vampire",40],["Kraken",45],["SheiKra",50],["Griffon",50],["Valravn",50],["Maverick",55],["Kingda Ka",60],["Fahrenheit",65],["Boomerang",70],["Viper",75],["Cobra",85],["Condor",90],["Goudurix",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster at Kings Island or Canada's Wonderland",
        items: [
          ["Orion",10],["Banshee",10],["Diamondback",15],["The Beast",15],["Mystic Timbers",15],["Leviathan",15],["Behemoth",20],["Yukon Striker",20],["Flight of Fear",30],["The Bat",35],["Racer",40],["AlpenFury",45],["Vortex",50],["Backlot Stunt Coaster",55],["Invertigo",65],["Adventure Express",75],["Mighty Canadian Minebuster",85],["Wild Beast",95],["Ghoster Coaster",100]
        ]
      },
      {
        prompt: "8. Name a Theme Park Ride Based on a Movie or TV Show",
        items: [
          ["Saw - The Ride",10],["The Walking Dead: The Ride",10],["TRON Lightcycle / Run",15],["Guardians of the Galaxy: Cosmic Rewind",15],["Hagrid's Magical Creatures Motorbike Adventure",15],["Star Wars: Rise of the Resistance",20],["Avatar Flight of Passage",20],["Harry Potter and the Forbidden Journey",20],["Incredible Hulk Coaster",20],["Incredicoaster",25],["Revenge of the Mummy",25],["Transformers: The Ride",30],["Jurassic World VelociCoaster",30],["Slinky Dog Dash",35],["Ratatouille: The Adventure",40],["TMNT Shellraiser",45],["Batman: The Ride",50],["Superman: Ride of Steel",50],["Octonauts Rollercoaster Adventure",55],["Gruffalo River Ride Adventure",60],["Arthur",65],["Star Trek: Operation Enterprise",70],["Van Helsing's Factory",80],["SpongeBob's Rock Bottom Plunge",90],["Wallace & Gromit's Thrill-O-Matic",100]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster with a Switch Track or Drop Track",
        items: [
          ["TH13TEEN",10,"thirteen"],["Hagrid's Magical Creatures Motorbike Adventure",10,"hagrids"],["Expedition Everest",15],["Pantheon",20],["Toutatis",20],["Gold Rush",25],["Verbolten",30],["Polar X-plorer",40],["Objectif Mars",50],["Pulsar",55],["Uncharted",60],["Big Grizzly Mountain",65],["Darkoaster",75],["Circuit Breaker",85],["Siren's Curse",90],["Winja's Fear",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster at Chessington or Drayton Manor",
        items: [
          ["Vampire",10],["Dragon's Fury",10],["Mandrill Mayhem",15],["Gold Rush",15],["The Wave",20,"shockwave"],["Rattlesnake",25],["Accelerator",30],["Scorpion Express",35],["Jormungandr",45],["Troublesome Trucks Runaway Coaster",60],["G-Force",75],["Apocalypse",90],["Klondike Gold Mine",100]
        ]
      }
    ]
  },
  {
    date: "27/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster That Goes Backwards at Some Point",
        items: [
          ["Expedition Everest",10],["Pantheon",15],["Toutatis",15],["The Swarm",15],["Hagrid's Magical Creatures Motorbike Adventure",20],["Gold Rush",20],["Boomerang",25],["Speed of Sound",25],["Ice Breaker",30],["Mr. Freeze",35],["Fury",40],["DC Rivals HyperCoaster",45],["Revenge of the Mummy",50],["Euro-Mir",55],["Top Thrill 2",60],["Superman: Escape from Krypton",65],["Montezooma's Revenge",75],["Wicked Twister",80],["Volcano",90],["Hollywood Dream: Backdrop",100]
        ]
      },
      {
        prompt: "2. Name a Theme Park in the UK With at Least 3 Roller Coasters",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Blackpool Pleasure Beach",15],["Chessington World of Adventures",15,"chessington"],["Flamingo Land",20],["Drayton Manor",20],["Paultons Park",25],["Fantasy Island",35],["Adventure Island",40],["Legoland Windsor",45],["Lightwater Valley",55],["Brean Theme Park",70],["Great Yarmouth Pleasure Beach",80],["Gulliver's World",90],["Pleasurewood Hills",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster with a Black Track",
        items: [
          ["The Smiler",10],["Oblivion",10],["Nemesis Reborn",15],["Black Mamba",15],["Saw - The Ride",20],["The Swarm",20],["Taron",25],["F.L.Y.",25],["VelociCoaster",30],["Batman: The Ride",35],["Flight of Fear",40],["Revenge of the Mummy",45],["Space Mountain",50],["Karacho",60],["Der Schwur des Kärnan",65],["Mystery Mine",75],["Kondaa",80],["Anubis: The Ride",90],["Vampire",100]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster at SeaWorld (Orlando, San Diego, San Antonio, or Abu Dhabi)",
        items: [
          ["Mako",10],["Manta",10],["Kraken",15],["Pipeline: The Surf Coaster",20],["Ice Breaker",20],["Emperor",30],["Electric Eel",35],["Journey to Atlantis",40],["Penguin Trek",45],["Texas Stingray",55],["Steel Eel",60],["Great White",65],["Wave Breaker",75],["Eel Racing Coaster",85],["Super Grover's Box Car Derby",95],["Arctic Rescue",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster Manufactured by Schwarzkopf",
        items: [
          ["Olympia Looping",10],["Psyké Underground",20,"sirocco","turbine"],["Mindbender",25],["sooperdooperLooper",30],["Shock Wave",35],["Whizzer",40],["Revolution",45],["Montezooma's Revenge",50],["Alpina Bahn",55],["Nessie",60],["Jetline",65],["Lisebergbanan",70],["Colossus the Fire Dragon",75],["Knightmare",80],["Thunder Looper",85],["Looping Star",90],["Laser",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster Named After Mythology, a God, or a Legend",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["Apollo's Chariot",15],["Pantheon",15],["Hydra the Revenge",20],["Medusa",20],["Wodan Timburcoaster",25],["Valkyria",25],["Zeus",30],["Poseidon",35],["Kronos",40],["Loki",45],["Thor",50],["Anubis: The Ride",55],["OzIris",60],["Pegasus",65],["Hercules",70],["Kraken",75],["Leviathan",80],["Behemoth",85],["Cyclops",90],["Hades 360",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster with a Single-Rail Track (RMC Raptor or Intamin Hot Racer)",
        items: [
          ["RailBlazer",15],["Jersey Devil Coaster",15],["Wonder Woman Golden Lasso Coaster",20],["Wonder Woman Flight of Courage",20],["Stunt Pilot",35],["YoY",45],["Fire Runner",65],["Mahuka",80],["Big Dipper (Luna Park Sydney)",100]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster at Phantasialand or Efteling",
        items: [
          ["Taron",10],["F.L.Y.",10],["Black Mamba",10],["Baron 1898",10],["Python",15],["Joris en de Draak",15],["De Vliegende Hollander",20],["Colorado Adventure",20],["Winja's Fear",25],["Vogel Rok",25],["Max & Moritz",35],["Crazy Bats",40],["Raik",55],["Winja's Force",75]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster That Hits 80 mph or Faster",
        items: [
          ["Hyperia",10],["Stealth",10],["Formula Rossa",10],["Kingda Ka",10],["Top Thrill 2",10],["Millennium Force",15],["Fury 325",15],["Red Force",15],["Hyperion",20],["Shambhala",20],["Furius Baco",25],["Orion",25],["Leviathan",25],["Pantherian",30],["Diamondback",30],["Nitro",35],["Xcelerator",35],["Phantom's Revenge",40],["Steel Dragon 2000",45],["Titan",50],["Goliath",50],["Yukon Striker",55],["Do-Dodonpa",65],["Fujiyama",75],["Superman: Escape from Krypton",85],["Falcons Flight",100]
        ]
      },
      {
        prompt: "10. Name a Theme Park Flat Ride (Non-Coaster Thrill Ride)",
        items: [
          ["Detonator",10],["Vortex",15],["Rush",15],["Samurai",15],["Zodiac",20],["Quantum",20],["The Blade",25],["Enterprise",25],["Toxicator",30],["Falcon's Fury",35],["Talocan",40],["Mystery Castle",45],["Croc Drop",50],["Maelstrom",55],["Air Race",60],["Pandemonium",65],["Edge",70],["Drop Tower",75],["WindSeeker",80],["Giant Frisbee",85],["SkyScreamer",90],["Top Scan",100]
        ]
      }
    ]
  },
  {
    date: "28/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster at Disneyland Paris (Disneyland Park or Studios)",
        items: [
          ["Hyperspace Mountain",10,"space mountain"],["Big Thunder Mountain",10],["Crush's Coaster",15],["Avengers Assemble: Flight Force",15,"rock n roller coaster"],["Indiana Jones and the Temple of Peril",25],["RC Racer",35],["Casey Jr.",55]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster with a Gold or Yellow Track",
        items: [
          ["Hyperia",10],["The Smiler",10],["Skyrush",15],["Nitro",20],["Steel Curtain",25],["Loch Ness Monster",30],["Top Thrill 2",35],["Montu",40],["Cheetah Hunt",45],["Hair Raiser",55],["Behemoth",60],["Georgia Scorcher",65],["Batman: The Ride",70],["Raging Bull",75],["Impulse",85],["Freedom Flyer",90],["Desperado",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Manufactured by Premier Rides",
        items: [
          ["Revenge of the Mummy",10],["Full Throttle",15],["Flight of Fear",20],["Tigris",25],["Tempesto",25],["Ice Breaker",30],["Poltergeist",35],["Mr. Freeze",40],["West Coast Racers",45],["Backlot Stunt Coaster",50],["Electric Eel",55],["AlpenFury",60],["Sky Rocket",65],["Phobia Phear Coaster",75],["Zombie Ride",85],["Joker's Jinx",90],["Hype",100]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Canada, Mexico, or Brazil",
        items: [
          ["Canada's Wonderland",10],["La Ronde",20],["Playland",30],["Six Flags Mexico",35],["Beto Carrero World",45],["Hopi Hari",55],["Calaway Park",65],["Galaxyland",75],["Parque Plaza Sésamo",85],["Mirabilandia Brazil",95],["Parque Guanabara",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster That Has a Mid-Course Brake Run (MCBR)",
        items: [
          ["The Smiler",10],["Colossus",15],["Silver Star",15],["Shambhala",15],["Dragon Khan",20],["Steel Vengeance",20],["Valravn",25],["GateKeeper",25],["Raptor",25],["Banshee",25],["Diamondback",30],["Mako",30],["Incredible Hulk Coaster",35],["SheiKra",35],["Griffon",35],["Kumba",40],["Montu",40],["Alpengeist",40],["Apollo's Chariot",45],["Nitro",45],["Behemoth",50],["Yukon Striker",50],["Candymonium",55],["Wild Eagle",60],["X2",65],["Goliath",70],["Hyperion",75],["Der Schwur des Kärnan",85],["Space Mountain",90],["Big Thunder Mountain Railroad",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Knott's Berry Farm or Carowinds",
        items: [
          ["GhostRider",10],["Fury 325",10],["Xcelerator",15],["HangTime",15],["Copperhead Strike",15],["Silver Bullet",20],["Afterburn",20],["Montezooma's Revenge",30],["Intimidator",30,"thunder striker"],["Sierra Sidewinder",40],["Pony Express",45],["Carolina Cyclone",55],["Jaguar!",60],["Coast Rider",70],["Hurler",80],["Vortex",85],["Ricochet",95],["Timberline Twister",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster with a Blue Track",
        items: [
          ["The Swarm",10],["Blue Fire",10],["Millennium Force",15],["Orion",15],["GateKeeper",20],["Manta",20],["Griffon",25],["Corkscrew",30],["Hyperion",35],["Fēnix",40],["Banshee",45],["Kumali",50],["Infusion",55],["Galactica",60],["Superman: Ultimate Flight",65],["Mr. Freeze",70],["Taiga",75],["Electric Eel",80],["Tempesto",85],["Alpengeist",90],["Patriot",100]
        ]
      },
      {
        prompt: "8. Name a Coaster Element or Inversion Type",
        items: [
          ["Vertical Loop",10,"loop"],["Corkscrew",10],["Cobra Roll",15],["Zero-G Roll",15],["Immelmann",20],["Top Hat",20],["Airtime Hill",20],["Camelback",25],["Heartline Roll",25],["Dive Loop",30],["Barrel Roll",30],["Helix",35],["Hammerhead Turn",40],["Overbanked Turn",45],["Stengel Dive",50],["Zero-G Stall",55],["Banana Roll",60],["Norwegian Loop",65],["Pretzel Loop",70],["Sea Serpent Roll",75],["Batwing",80],["Butterfly",85],["Raven Turn",90],["Mosasaurus Roll",95],["Non-Inverting Loop",100]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster at Six Flags Great Adventure or Six Flags Great America",
        items: [
          ["Kingda Ka",10],["El Toro",10],["Nitro",15],["Raging Bull",15],["Maxx Force",20],["Jersey Devil Coaster",20],["Goliath",20],["Batman: The Ride",25],["Superman: Ultimate Flight",25],["X-Flight",30],["Medusa",35],["Wrath of Rakshasa",40],["Viper",45],["American Eagle",50],["Whizzer",55],["Flash: Vertical Velocity",60],["The Joker",65],["Green Lantern",70],["Skull Mountain",80],["Demon",85],["Runaway Mine Train",90],["Little Dipper",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster With a Green Track",
        items: [
          ["Incredible Hulk Coaster",10],["Raptor",15],["Kingda Ka",15],["Cheetah Hunt",20],["Hydra the Revenge",25],["Riddler's Revenge",30],["Green Lantern",30],["Helix",35],["Medusa",40],["Joris en de Draak",45],["Mindbender",50],["Monster",55],["Python",60],["Shockwave",65],["Tatsu",70],["Matugani",80],["Poltergeist",85],["Viking",90],["Wild Thing",100]
        ]
      }
    ]
  },
  {
    date: "29/12/26",
    questions: [
      {
        prompt: "1. Name a Roller Coaster at Walt Disney World",
        items: [
          ["Space Mountain",10],["Big Thunder Mountain Railroad",10,"big thunder mountain"],["Seven Dwarfs Mine Train",15],["TRON Lightcycle / Run",15,"tron"],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["Rock 'n' Roller Coaster",20],["Slinky Dog Dash",20],["Expedition Everest",20],["The Barnstormer",50],["Primeval Whirl",85]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster Named After Music, a Band, or a Song",
        items: [
          ["Rock 'n' Roller Coaster",10],["Hollywood Rip Ride Rockit",15],["The Ride to Happiness",20],["Eurosat - CanCan Coaster",25],["Guardians of the Galaxy: Cosmic Rewind",30],["Led Zeppelin: The Ride",45],["Twist and Shout",60],["Eagles Life in the Fast Lane",75],["Slippery When Wet",85],["Maximum RPM!",100]
        ]
      },
      {
        prompt: "3. Name a Theme Park in the North of England",
        items: [
          ["Blackpool Pleasure Beach",10],["Flamingo Land",10],["Lightwater Valley",20],["Gulliver's World",25],["Gulliver's Valley",30],["Southport Pleasureland",35],["Camelot",45],["Pleasure Island",55],["Ocean Beach Pleasure Park",65],["Diggerland Durham",75],["Frontierland",85],["Metroland",100]
        ]
      },
      {
        prompt: "4. Name a Roller Coaster That Has Been Renamed",
        items: [
          ["Galactica",10,"air"],["Nemesis Reborn",10,"nemesis"],["The Walking Dead: The Ride",15,"x"],["Steel Vengeance",15,"mean streak"],["Rougarou",15,"mantis"],["Top Thrill 2",15,"top thrill dragster"],["Incredicoaster",20,"california screamin"],["Avengers Assemble: Flight Force",25],["Hyperspace Mountain",25],["Crazy Bats",30],["Iron Gwazi",30],["Twisted Colossus",35],["Scorpion Express",40],["Nickelodeon Streak",45],["Eurosat - CanCan Coaster",50],["Untamed",55],["Psyké Underground",60],["Medusa",65],["New Texas Giant",70],["Wicked Cyclone",75],["Phantom's Revenge",80],["Dominator",85],["The Bat",90],["Dragon Challenge",100]
        ]
      },
      {
        prompt: "5. Name a Theme Park Chain / Operator",
        items: [
          ["Disney",10],["Universal",10],["Six Flags",10],["Merlin Entertainments",15,"merlin"],["Cedar Fair",15],["SeaWorld",20],["Parques Reunidos",30],["Compagnie des Alpes",35],["Plopsa",40],["Herschend Family Entertainment",45,"herschend"],["Looping Group",55],["Aspro Parks",60],["Palace Entertainment",65],["Miral",70],["Oriental Land Company",75],["Village Roadshow",80],["Chimelong",85],["OCT Parks",90],["Fantawild",95],["Fun Spot America",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster with a Zero-G Roll or Cobra Roll",
        items: [
          ["Nemesis Reborn",10,"nemesis"],["The Smiler",10,"smiler"],["Colossus",15],["The Swarm",15],["Nemesis Inferno",15],["VelociCoaster",20],["Incredible Hulk Coaster",20],["Sik",25],["Kumali",25],["Infusion",25],["Black Mamba",30],["F.L.Y.",30],["Voltron Nevera",30],["Dragon Khan",35],["Untamed",35],["Zadra",40],["Montu",40],["Kumba",40],["Iron Gwazi",45],["Steel Vengeance",45],["GateKeeper",50],["Raptor",50],["Banshee",50],["Twisted Colossus",55],["Batman: The Ride",60],["Alpengeist",65],["Dominator",70],["Boomerang",75],["Rougarou",80],["Medusa",85],["Riddler's Revenge",90],["Katun",95],["Speed: No Limits",100]
        ]
      },
      {
        prompt: "7. Name a Theme Park in Australia, South America, or Africa",
        items: [
          ["Warner Bros. Movie World",10,"movie world"],["Dreamworld",15],["Sea World",20],["Gold Reef City",30],["Beto Carrero World",35],["Adventure World",40],["Luna Park Sydney",45],["Luna Park Melbourne",50],["Hopi Hari",55],["Parque del Café",65],["Fantasilandia",70],["Aussie World",75],["Gumbuya World",85],["Ratanga Junction",95],["Dream Park",100]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster at Hersheypark or Dollywood",
        items: [
          ["Candymonium",10],["Skyrush",10],["Lightning Rod",10],["Wild Eagle",15],["Fahrenheit",15],["Storm Runner",20],["Great Bear",20],["Wildcat's Revenge",20],["Thunderhead",25],["Tennessee Tornado",30],["Mystery Mine",35],["Big Bear Mountain",40],["FireChaser Express",45],["Lightning Racer",50],["Comet",55],["sooperdooperLooper",60],["Jolly Rancher Remix",70],["Dragonflier",75],["Blazing Fury",80],["Laff Trakk",85],["Trailblazer",90],["Wild Mouse",100]
        ]
      },
      {
        prompt: "9. Name a Roller Coaster Featuring a Tunnel or Underground Section",
        items: [
          ["Oblivion",10],["The Smiler",10],["Space Mountain",10],["Big Thunder Mountain Railroad",15],["Expedition Everest",15],["Revenge of the Mummy",15],["The Walking Dead: The Ride",20],["Baron 1898",20],["Taron",25],["Black Mamba",25],["F.L.Y.",25],["Blue Fire",30],["The Beast",30],["Voyage",35],["Hades 360",35],["Millennium Force",40],["Maverick",40],["VelociCoaster",40],["Incredicoaster",45],["Nemesis Reborn",50],["TH13TEEN",55],["Saw - The Ride",60],["De Vliegende Hollander",65],["Voltron Nevera",70],["Der Schwur des Kärnan",75],["Helix",80],["OzIris",85],["Yukon Striker",90],["Verbolten",95],["Boulder Dash",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Manufactured by RMC",
        items: [
          ["Steel Vengeance",10],["Iron Gwazi",10],["Zadra",15],["Untamed",15],["Twisted Colossus",20],["New Texas Giant",20],["Iron Rattler",25],["Wildcat's Revenge",25],["Lightning Rod",30],["Outlaw Run",30],["Goliath",35],["Wildfire",35],["Hakugei",40],["Wicked Cyclone",45],["Twisted Timbers",50],["Storm Chaser",55],["The Joker",60],["ArieForce One",65],["Wonder Woman Golden Lasso Coaster",70],["RailBlazer",75],["Jersey Devil Coaster",80],["Wonder Woman Flight of Courage",85],["Medusa Steel Coaster",90],["Stunt Pilot",95],["YoY",100]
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
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",15,"chessington"],["Legoland Windsor",15],["Drayton Manor",20],["Paultons Park",20],["Adventure Island",30],["Fantasy Island",35],["West Midland Safari Park",45],["Gulliver's Kingdom",50],["Crealy",55],["Brean Theme Park",60],["Pleasurewood Hills",65],["Great Yarmouth Pleasure Beach",70],["Wicksteed Park",80],["Sundown Adventureland",90],["Drusillas Park",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster That Launches Without a Chain Lift",
        items: [
          ["Stealth",10],["Rita",10],["Icon",15],["Taron",15],["F.L.Y.",15],["Blue Fire",15],["Voltron Nevera",15],["Red Force",20],["Furius Baco",20],["Top Thrill 2",20],["Maverick",20],["Kingda Ka",20],["VelociCoaster",20],["Hagrid's Magical Creatures Motorbike Adventure",25],["Incredible Hulk Coaster",25],["Guardians of the Galaxy: Cosmic Rewind",25],["TRON Lightcycle / Run",30],["Rock 'n' Roller Coaster",30],["Formula Rossa",30],["Mandrill Mayhem",40],["Toutatis",45],["Helix",50],["Xcelerator",55],["Pantheon",60],["Cheetah Hunt",65],["Copperhead Strike",70],["Maxx Force",75],["Do-Dodonpa",80],["Pulsar",85],["Karacho",90],["Stardust Racers",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Named After a Monster, Ghost, or Horror Theme",
        items: [
          ["Saw - The Ride",10],["The Walking Dead: The Ride",10],["Vampire",15],["TH13TEEN",15],["Nemesis Reborn",15],["Wicker Man",20],["Kraken",25],["Leviathan",25],["Banshee",25],["GhostRider",30],["Poltergeist",35],["Phantom's Revenge",35],["The Beast",40],["Revenge of the Mummy",40],["Monster",45],["The Bat",50],["Jersey Devil Coaster",55],["Curse of the Werewolf",60],["Flug der Dämonen",65],["Loch Ness Monster",70],["Medusa",75],["Van Helsing's Factory",85],["Werewolf",90],["Ghoster Coaster",100]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Japan",
        items: [
          ["Tokyo Disneyland",10],["Tokyo DisneySea",10],["Universal Studios Japan",15],["Fuji-Q Highland",20],["Nagashima Spa Land",25],["Legoland Japan",35],["Yomiuriland",45],["Tokyo Dome City",50],["Yokohama Cosmoworld",55],["Sanrio Puroland",60],["Tobu Zoo",70],["Hirakata Park",75],["Shima Spain Village",80],["Hanayashiki",90],["Nasu Highland Park",100]
        ]
      },
      {
        prompt: "5. Name a Flying or Wing Roller Coaster",
        items: [
          ["Galactica",10,"air"],["The Swarm",10,"swarm"],["F.L.Y.",15,"fly"],["Tatsu",15],["Manta",20],["GateKeeper",20],["Raptor",25],["Flug der Dämonen",30],["Fēnix",35,"fenix"],["Superman: Ultimate Flight",40],["The Flying Dinosaur",45],["Wild Eagle",50],["X-Flight",55],["Thunderbird",60],["Maximus",70],["Rapterra",75],["Batwing",80],["Firehawk",85],["Nighthawk",90],["Time Warp",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at PortAventura World",
        items: [
          ["Shambhala",10],["Dragon Khan",10],["Furius Baco",15],["Red Force",15],["Uncharted: The Enigma of Penitence",25,"uncharted"],["Stampida",35],["Tomahawk",50],["El Diablo - Tren de la Mina",65,"el diablo"],["Tami-Tami",85],["Junior Red Force",100]
        ]
      },
      {
        prompt: "7. Name a Drop Tower Ride at Any Theme Park",
        items: [
          ["The Twilight Zone Tower of Terror",10,"tower of terror"],["Detonator",10],["Apocalypse",20],["Nemesis Sub-Terra",20],["Croc Drop",25],["Guardians of the Galaxy – Mission: BREAKOUT!",25],["Doctor Doom's Fearfall",30],["Falcon's Fury",35],["Drop Tower",40],["Power Tower",45],["Lex Luthor: Drop of Doom",50],["Zumanjaro",55],["Ice Blast",60],["Hurakan Condor",65],["Mystery Castle",70],["Scream",75],["Highlander",80],["Dalton Terror",85],["AtmosFear",90],["Ikaros",100]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster with 5 or More Inversions",
        items: [
          ["The Smiler",10],["Colossus",10],["Sik",15],["Dragon Khan",20],["Voltron Nevera",20],["Infusion",25],["Kumali",25],["Incredible Hulk Coaster",30],["Kumba",30],["Montu",35],["Viper",35],["Scream!",40],["Medusa",40],["Kraken",45],["Alpengeist",45],["Riddler's Revenge",50],["Raptor",50],["Banshee",55],["Batman: The Ride",60],["Odyssey",65],["Goudurix",70],["Dominator",75],["Superman: Krypton Coaster",80],["Steel Curtain",85],["Altair",95],["10 Inversion Roller Coaster",100]
        ]
      },
      {
        prompt: "9. Name a Theme Park Resort That Has On-Site Hotels",
        items: [
          ["Alton Towers",10],["Thorpe Park",10],["Chessington World of Adventures",15,"chessington"],["Legoland Windsor",15],["Blackpool Pleasure Beach",15],["Disneyland Paris",15],["Europa-Park",20],["Efteling",20],["Phantasialand",20],["PortAventura World",20],["Walt Disney World",20],["Disneyland Resort",25],["Universal Orlando Resort",25],["Cedar Point",25],["Drayton Manor",35],["Flamingo Land",40],["Parc Astérix",45],["Gardaland",50],["Heide Park",55],["Liseberg",60],["Tivoli Gardens",65],["Hersheypark",70],["Dollywood",75],["Knott's Berry Farm",80],["Tokyo Disney Resort",85],["Energylandia",90],["Legoland Billund",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster Manufactured by Gerstlauer",
        items: [
          ["The Smiler",10],["Saw - The Ride",10],["Rage",20],["Speed: No Limits",25],["Der Schwur des Kärnan",30,"karnan"],["Fluch von Novgorod",35],["Karacho",40],["Takabisha",45],["TMNT Shellraiser",50],["Mystery Mine",55],["HangTime",60],["Van Helsing's Factory",65],["Anubis: The Ride",70],["Fury",75],["Gold Rush",80],["Pégase Express",85],["Monster",90],["Drakon",100]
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
          ["Alton Towers",10,"scarefest"],["Thorpe Park",10,"fright nights"],["Chessington World of Adventures",15,"howloween"],["Universal Studios Florida",15,"halloween horror nights"],["Universal Studios Hollywood",20],["Magic Kingdom",20],["Disneyland Paris",20],["Europa-Park",25,"traumatica"],["PortAventura Park",25],["Blackpool Pleasure Beach",30],["Knott's Berry Farm",30,"knotts scary farm"],["Cedar Point",35,"halloweekends"],["Six Flags Magic Mountain",35,"fright fest"],["Busch Gardens Tampa",40],["Busch Gardens Williamsburg",40],["Movie Park Germany",50],["Walibi Belgium",55],["Walibi Holland",55],["Parc Astérix",60],["Toverland",65],["Liseberg",70],["Kings Island",75],["Carowinds",80],["Drayton Manor",85],["Paultons Park",90],["Energylandia",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster With Onboard Audio / Music",
        items: [
          ["Rock 'n' Roller Coaster",10],["Hollywood Rip Ride Rockit",15],["Guardians of the Galaxy: Cosmic Rewind",15,"cosmic rewind"],["Space Mountain",20],["Incredicoaster",20],["The Walking Dead: The Ride",25],["Avengers Assemble: Flight Force",30],["Eurosat - CanCan Coaster",35],["Euro-Mir",40],["Blue Fire",45],["F.L.Y.",50],["The Ride to Happiness",55],["TRON Lightcycle / Run",60],["Incredible Hulk Coaster",65],["X2",70],["Arthur",75],["Crazy Bats",80],["Hagrid's Magical Creatures Motorbike Adventure",85],["Hollywood Dream",95],["Bizarro",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster Located in the UK",
        items: [
          ["The Smiler",10],["Nemesis Reborn",10],["Hyperia",10],["Stealth",10],["The Swarm",15],["Oblivion",15],["Wicker Man",15],["Colossus",15],["Saw - The Ride",15],["The Big One",15],["Icon",15],["Vampire",20],["Galactica",20],["Rita",20],["TH13TEEN",20],["Nemesis Inferno",25],["Infusion",30],["Revolution",30],["Big Dipper",35],["Grand National",35],["Dragon's Fury",40],["Mandrill Mayhem",40],["Sik",45],["Mumbo Jumbo",50],["Megafobia",55],["Spinball Whizzer",60],["Storm Chaser",65],["Gold Rush",70],["The Wave",75],["Kumali",80],["Odyssey",85],["Rage",90],["Drakon",100]
        ]
      },
      {
        prompt: "4. Name a Dive Coaster",
        items: [
          ["Oblivion",10],["SheiKra",15],["Griffon",15],["Valravn",15],["Baron 1898",20],["Krake",25],["Yukon Striker",25],["Valkyria",30],["Emperor",35],["Oblivion: The Black Hole",40],["Dr. Diabolical's Cliffhanger",50],["Iron Menace",60],["Wrath of Rakshasa",70],["Tormenta Rampaging Run",85],["Diving Coaster",100]
        ]
      },
      {
        prompt: "5. Name a Theme Park in Scandinavia or Eastern Europe",
        items: [
          ["Liseberg",10],["Tivoli Gardens",15],["Gröna Lund",15,"grona lund"],["Energylandia",15],["Legoland Billund",25],["Bakken",30],["TusenFryd",35],["Linnanmäki",40],["Djurs Sommerland",45],["Fårup Sommerland",50],["Kolmården",55],["Särkänniemi",60],["Legendia",65],["BonBon-Land",75],["PowerPark",85],["Mandoria",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster Named After a Royal Title",
        items: [
          ["Kingda Ka",10],["Baron 1898",15],["Emperor",30],["King Cobra",50],["Queen Bee",75],["Dragon King",100]
        ]
      },
      {
        prompt: "7. Name a Roller Coaster at Efteling, Phantasialand, or Europa-Park",
        items: [
          ["Taron",10],["F.L.Y.",10],["Black Mamba",10],["Baron 1898",10],["Python",15],["Voltron Nevera",15],["Silver Star",15],["Blue Fire",15],["Wodan Timburcoaster",20],["Joris en de Draak",25],["De Vliegende Hollander",25],["Vogel Rok",30],["Max & Moritz",35],["Colorado Adventure",40],["Winja's Fear",45],["Crazy Bats",50],["Euro-Mir",55],["Eurosat - CanCan Coaster",60],["Arthur",65],["Poseidon",75],["Raik",85],["Alpenexpress Enzian",100]
        ]
      },
      {
        prompt: "8. Name a Twin / Dueling / Racing Roller Coaster",
        items: [
          ["Grand National",10],["Steeplechase",15],["Joris en de Draak",15],["Dragon Challenge",20,"dueling dragons"],["Gemini",20],["Matterhorn Bobsleds",25],["Twisted Colossus",25],["Minifigure Speedway",30],["Max & Moritz",35],["Winja's Fear",40],["Stampida",45],["YoY",50],["Stardust Racers",55],["Space Mountain",60],["Racer",65],["Lightning Racer",70],["West Coast Racers",75],["Superman: Escape from Krypton",80],["American Eagle",90],["Battlestar Galactica",100]
        ]
      },
      {
        prompt: "9. Name a Dark Ride at Any Theme Park",
        items: [
          ["Pirates of the Caribbean",10],["Haunted Mansion",10],["It's a Small World",15],["Star Wars: Rise of the Resistance",15],["Harry Potter and the Forbidden Journey",15],["The Amazing Adventures of Spider-Man",20],["Valhalla",20],["The Curse at Alton Manor",20],["Peter Pan's Flight",25],["Toy Story Midway Mania!",30],["Ratatouille: The Adventure",30],["Mickey & Minnie's Runaway Railway",35],["Indiana Jones Adventure",35],["Radiator Springs Racers",40],["Transformers: The Ride-3D",40],["Mario Kart: Bowser's Challenge",45],["Men in Black: Alien Attack",50],["Wallace & Gromit's Thrill-O-Matic",55],["Ghost Train",60],["Gangsta Granny: The Ride",65],["Tomb Blaster",70],["Droomvlucht",75],["Symbolica",80],["Fata Morgana",85],["Monsters Unchained",90],["Danse Macabre",100]
        ]
      },
      {
        prompt: "10. Name a Roller Coaster That Broke a World Record When It Opened",
        items: [
          ["Kingda Ka",10],["Top Thrill Dragster",10],["Formula Rossa",15],["Falcons Flight",15],["Millennium Force",15],["The Smiler",15],["Colossus",20],["The Big One",20],["Magnum XL-200",20],["Oblivion",25],["The Beast",25],["Steel Vengeance",30],["Steel Dragon 2000",35],["Superman: Escape from Krypton",40],["Fury 325",45],["Red Force",50],["Hyperia",55],["Do-Dodonpa",60],["Dragon Khan",65],["Takabisha",70],["TMNT Shellraiser",75],["Mumbo Jumbo",80],["Son of Beast",85],["Corkscrew",90],["Desperado",100]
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
          ["Alton Towers",10],["Thorpe Park",10],["Magic Kingdom",10],["Disneyland Park",10,"disneyland"],["Disneyland Paris",10],["Europa-Park",15],["Cedar Point",15],["Universal Studios Florida",15],["Universal Islands of Adventure",15],["Chessington World of Adventures",15,"chessington"],["Blackpool Pleasure Beach",15],["Efteling",20],["Phantasialand",20],["PortAventura Park",20],["Kings Island",20],["Six Flags Magic Mountain",20],["Legoland Windsor",25],["Paultons Park",25],["Drayton Manor",30],["Flamingo Land",30],["EPCOT",30],["Disney's Hollywood Studios",35],["Disney's Animal Kingdom",35],["Universal Epic Universe",35],["Busch Gardens Tampa Bay",40],["Busch Gardens Williamsburg",40],["SeaWorld Orlando",45],["Hersheypark",45],["Dollywood",50],["Knott's Berry Farm",50],["Six Flags Great Adventure",55],["Canada's Wonderland",55],["Tokyo Disneyland",60],["Tokyo DisneySea",65],["Universal Studios Japan",70],["Ferrari World Abu Dhabi",75],["Gardaland",80],["Heide Park",85],["Parc Astérix",90],["Liseberg",95],["Energylandia",100]
        ]
      },
      {
        prompt: "2. Name a Roller Coaster That Opened in the 2020s (2020–2026)",
        items: [
          ["Hyperia",10],["Nemesis Reborn",10],["Voltron Nevera",10],["VelociCoaster",15],["Iron Gwazi",15],["Guardians of the Galaxy: Cosmic Rewind",15],["TRON Lightcycle / Run",15],["F.L.Y.",15],["Kondaa",20],["Toutatis",20],["Stardust Racers",20],["Top Thrill 2",20],["Gold Rush",25],["Mandrill Mayhem",25],["The Ride to Happiness",30],["Pantheon",30],["Orion",30],["Candymonium",35],["Wildcat's Revenge",35],["AlpenFury",40],["Siren's Curse",40],["Falcons Flight",45],["Minifigure Speedway",50],["Sik",55],["Storm Chaser",60],["Uncharted",65],["Ice Breaker",70],["Pipeline: The Surf Coaster",75],["ArieForce One",80],["Iron Menace",85],["Wrath of Rakshasa",90],["Rapterra",95],["Drakon",100]
        ]
      },
      {
        prompt: "3. Name a Roller Coaster with \"Big\", \"Giant\", \"Mega\", or \"Super\" in Its Name",
        items: [
          ["The Big One",10,"big one"],["Big Dipper",15],["Big Thunder Mountain Railroad",15,"big thunder mountain"],["Superman: Escape from Krypton",20,"superman"],["New Texas Giant",25,"texas giant"],["Blue Fire Megacoaster",30,"blue fire"],["Big Bad Wolf",40],["Big Bear Mountain",45],["Giant Dipper",55],["Megafobia",65],["Superman: Ultimate Flight",75],["Superman: Krypton Coaster",85],["Mega Zeph",100]
        ]
      },
      {
        prompt: "4. Name a Theme Park in Texas, Ohio, or Pennsylvania",
        items: [
          ["Cedar Point",10],["Kings Island",10],["Hersheypark",15],["Kennywood",20],["Six Flags Over Texas",20],["Six Flags Fiesta Texas",25],["Dorney Park",35],["Knoebels",40],["SeaWorld San Antonio",50],["Dutch Wonderland",60],["Waldameer",70],["Idlewild",80],["Kemah Boardwalk",90],["COTALAND",100]
        ]
      },
      {
        prompt: "5. Name a Roller Coaster That Goes Over Water or a Lake",
        items: [
          ["Hyperia",10],["The Swarm",10],["Colossus",15],["VelociCoaster",15],["Incredible Hulk Coaster",15],["Shambhala",20],["Furius Baco",20],["De Vliegende Hollander",25],["Loch Ness Monster",25],["Sik",30],["Kumali",30],["Blue Fire",35],["Kondaa",35],["Pulsar",40],["The Ride to Happiness",40],["Anubis: The Ride",45],["OzIris",50],["Mako",50],["Manta",55],["SheiKra",55],["Griffon",60],["Alpengeist",60],["Millennium Force",65],["Maverick",65],["Iron Dragon",70],["Diamondback",75],["Yukon Striker",80],["Poseidon",85],["Baron 1898",90],["Valkyria",95],["Stardust Racers",100]
        ]
      },
      {
        prompt: "6. Name a Roller Coaster at Universal Studios Hollywood or Universal Studios Japan",
        items: [
          ["Revenge of the Mummy",10,"the mummy"],["The Flying Dinosaur",15],["Hollywood Dream - The Ride",25,"hollywood dream"],["Flight of the Hippogriff",35],["Donkey Kong: Mine-Cart Madness",45,"mine cart madness"],["Space Fantasy - The Ride",65,"space fantasy"],["Fast & Furious: Hollywood Drift",80,"hollywood drift"],["Snoopy's Great Race",100]
        ]
      },
      {
        prompt: "7. Name a Classic / Historic Roller Coaster Over 50 Years Old (Opened 1976 or Earlier)",
        items: [
          ["Big Dipper",10],["Grand National",15],["Nickelodeon Streak",20],["Blue Flyer",25],["Matterhorn Bobsleds",25],["Space Mountain",25],["Coney Island Cyclone",30,"cyclone"],["Rutschebanen",35],["Blue Streak",40],["Corkscrew",45],["Cedar Creek Mine Ride",50],["Racer",55],["The New Revolution",60,"revolution"],["Gold Rusher",65],["Leap-The-Dips",75],["Jack Rabbit",80],["Thunderbolt",85],["Whizzer",90],["Wild One",100]
        ]
      },
      {
        prompt: "8. Name a Roller Coaster Featuring \"Mountain\", \"Canyon\", or \"Valley\" in Its Name",
        items: [
          ["Space Mountain",10,"hyperspace mountain"],["Big Thunder Mountain Railroad",15,"big thunder mountain"],["Expedition Everest",25],["Big Grizzly Mountain Runaway Mine Cars",40],["Big Bear Mountain",50],["Canyon Blaster",65],["Dragon Mountain",80],["Desperado",100]
        ]
      },
      {
        prompt: "9. Name a Famous Theme Park Land / Area",
        items: [
          ["The Wizarding World of Harry Potter",10,"wizarding world"],["Tomorrowland",10],["Fantasyland",15],["Frontierland",15],["Adventureland",15],["Star Wars: Galaxy's Edge",20,"galaxys edge"],["Toy Story Land",25],["Super Nintendo World",25],["Jurassic Park",30],["Forbidden Valley",30],["CBeebies Land",35],["Marvel Avengers Campus",35],["Cars Land",40],["Pandora - The World of Avatar",45],["Main Street, U.S.A.",50],["Mutiny Bay",55],["Dark Forest",60],["X-Sector",65],["Klugheim",70],["Rookburgh",75],["Nickelodeon Land",80],["Thomas Land",85],["Camp Snoopy",90],["Ghost Town",100]
        ]
      },
      {
        prompt: "10. Name Any Operating Roller Coaster Worldwide",
        items: [
          ["Hyperia",10],["Nemesis Reborn",10],["The Smiler",10],["VelociCoaster",15],["Steel Vengeance",15],["Millennium Force",15],["Fury 325",15],["Taron",15],["Voltron Nevera",15],["Icon",20],["Stealth",20],["The Swarm",20],["Wicker Man",20],["Oblivion",25],["The Big One",25],["F.L.Y.",25],["Ride to Happiness",30],["Kondaa",30],["Toutatis",30],["Zadra",35],["Hyperion",35],["Shambhala",35],["Red Force",40],["Formula Rossa",40],["Maverick",40],["Top Thrill 2",45],["Iron Gwazi",45],["Hagrid's Magical Creatures Motorbike Adventure",45],["El Toro",50],["Voyage",50],["Phantom's Revenge",55],["X2",55],["Tatsu",60],["Helix",60],["Wildfire",65],["Balder",65],["Untamed",70],["Baron 1898",70],["Expedition GeForce",75],["Der Schwur des Kärnan",80],["Blue Fire",80],["Silver Star",85],["Black Mamba",85],["Dragon Khan",90],["Furius Baco",90],["DC Rivals HyperCoaster",95],["Falcons Flight",100]
        ]
      }
    ]
  }
];
