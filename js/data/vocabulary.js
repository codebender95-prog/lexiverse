// =========================================================
// VOCABULARY DATABASE
// Each entry is keyed by objectId (matches worlds.js object ids).
// translations{} holds word + IPA per supported language code.
// In production this would be served from the DB (see backend/models/schema.sql,
// table `vocabulary` + `pronunciations`) — kept as a static module here so the
// experience runs standalone with zero backend dependency.
// =========================================================

export const VOCAB = {
  // ---------------- HOME ----------------
  chair: {
    emoji: "🪑", english: "Chair", pos: "noun", difficulty: "easy", category: "Furniture",
    definition: "A separate seat for one person, typically with a back and four legs.",
    example: "She pulled the chair closer to the table.",
    synonyms: ["Seat", "Stool"], antonyms: [],
    fact: "The oldest known chairs date back over 5,000 years to ancient Egypt.",
    translations: {
      es: { word: "Silla", ipa: "/ˈsi.ʝa/" }, fr: { word: "Chaise", ipa: "/ʃɛz/" },
      de: { word: "Stuhl", ipa: "/ʃtuːl/" }, ja: { word: "椅子 (Isu)", ipa: "/i.sɯ/" },
      ur: { word: "کرسی (Kursi)", ipa: "/kur.si/" }
    }
  },
  table: {
    emoji: "🪵", english: "Table", pos: "noun", difficulty: "easy", category: "Furniture",
    definition: "A piece of furniture with a flat top, supported by legs, used for meals or work.",
    example: "We gathered around the table for dinner.",
    synonyms: ["Desk", "Bench"], antonyms: [],
    fact: "Round tables became popular in medieval times partly to avoid seating hierarchy.",
    translations: {
      es: { word: "Mesa", ipa: "/ˈme.sa/" }, fr: { word: "Table", ipa: "/tabl/" },
      de: { word: "Tisch", ipa: "/tɪʃ/" }, ja: { word: "テーブル (Tēburu)", ipa: "/te̞ːbɯɾɯ/" },
      ur: { word: "میز (Mez)", ipa: "/meːz/" }
    }
  },
  sofa: {
    emoji: "🛋️", english: "Sofa", pos: "noun", difficulty: "easy", category: "Furniture",
    definition: "A long upholstered seat for more than one person.",
    example: "He fell asleep on the sofa watching a movie.",
    synonyms: ["Couch", "Settee"], antonyms: [],
    fact: "The word 'sofa' comes from the Arabic 'suffah', meaning a bench made of stone.",
    translations: {
      es: { word: "Sofá", ipa: "/soˈfa/" }, fr: { word: "Canapé", ipa: "/kanape/" },
      de: { word: "Sofa", ipa: "/ˈzoːfa/" }, ja: { word: "ソファ (Sofa)", ipa: "/so.ɸa/" },
      ur: { word: "صوفہ (Sofa)", ipa: "/soː.fɑː/" }
    }
  },
  lamp: {
    emoji: "💡", english: "Lamp", pos: "noun", difficulty: "easy", category: "Furniture",
    definition: "A device for producing light, usually with a shade over a bulb.",
    example: "She switched on the lamp beside her bed.",
    synonyms: ["Light", "Lantern"], antonyms: [],
    fact: "Before electricity, lamps burned oil or gas — the electric lamp only became common in the 1880s.",
    translations: {
      es: { word: "Lámpara", ipa: "/ˈlam.pa.ɾa/" }, fr: { word: "Lampe", ipa: "/lɑ̃p/" },
      de: { word: "Lampe", ipa: "/ˈlampə/" }, ja: { word: "ランプ (Ranpu)", ipa: "/ɾa.mpɯ/" },
      ur: { word: "چراغ (Chiragh)", ipa: "/tʃi.raːɣ/" }
    }
  },
  window: {
    emoji: "🪟", english: "Window", pos: "noun", difficulty: "easy", category: "Structure",
    definition: "An opening in a wall fitted with glass to let in light and air.",
    example: "Sunlight poured through the open window.",
    synonyms: ["Pane"], antonyms: ["Door", "Wall"],
    fact: "The word 'window' comes from Old Norse 'vindauga', literally 'wind eye'.",
    translations: {
      es: { word: "Ventana", ipa: "/benˈtana/" }, fr: { word: "Fenêtre", ipa: "/fənɛtʁ/" },
      de: { word: "Fenster", ipa: "/ˈfɛnstɐ/" }, ja: { word: "窓 (Mado)", ipa: "/ma.do̞/" },
      ur: { word: "کھڑکی (Khirki)", ipa: "/kʰɪɽ.ki/" }
    }
  },
  door: {
    emoji: "🚪", english: "Door", pos: "noun", difficulty: "easy", category: "Structure",
    definition: "A hinged or sliding barrier used to open and close an entrance.",
    example: "Please close the door when you leave.",
    synonyms: ["Entrance", "Gate"], antonyms: ["Window"],
    fact: "In Feng Shui, front doors are considered the 'mouth of chi', through which energy enters a home.",
    translations: {
      es: { word: "Puerta", ipa: "/ˈpweɾ.ta/" }, fr: { word: "Porte", ipa: "/pɔʁt/" },
      de: { word: "Tür", ipa: "/tyːɐ̯/" }, ja: { word: "ドア (Doa)", ipa: "/do.a/" },
      ur: { word: "دروازہ (Darwaza)", ipa: "/dər.wɑː.zɑː/" }
    }
  },

  // ---------------- KITCHEN ----------------
  apple: {
    emoji: "🍎", english: "Apple", pos: "noun", difficulty: "easy", category: "Food",
    definition: "A round fruit with red, green, or yellow skin and firm white flesh.",
    example: "An apple a day keeps the doctor away.",
    synonyms: ["Fruit"], antonyms: [],
    fact: "There are over 7,500 varieties of apples grown around the world.",
    translations: {
      es: { word: "Manzana", ipa: "/manˈθana/" }, fr: { word: "Pomme", ipa: "/pɔm/" },
      de: { word: "Apfel", ipa: "/ˈapfl̩/" }, ja: { word: "リンゴ (Ringo)", ipa: "/ɾiŋ.ɡo/" },
      ur: { word: "سیب (Seb)", ipa: "/seːb/" }
    }
  },
  cup: {
    emoji: "☕", english: "Cup", pos: "noun", difficulty: "easy", category: "Kitchenware",
    definition: "A small open container used for drinking, usually with a handle.",
    example: "He poured himself a cup of coffee.",
    synonyms: ["Mug", "Glass"], antonyms: [],
    fact: "The standard 'cup' as a measurement wasn't standardized in the US until the early 1900s.",
    translations: {
      es: { word: "Taza", ipa: "/ˈta.θa/" }, fr: { word: "Tasse", ipa: "/tas/" },
      de: { word: "Tasse", ipa: "/ˈtasə/" }, ja: { word: "カップ (Kappu)", ipa: "/kap.pɯ/" },
      ur: { word: "پیالہ (Piyala)", ipa: "/pɪ.jɑː.lɑː/" }
    }
  },
  bottle: {
    emoji: "🍾", english: "Bottle", pos: "noun", difficulty: "easy", category: "Kitchenware",
    definition: "A narrow-necked container for holding liquids, usually made of glass or plastic.",
    example: "She filled the bottle with cold water.",
    synonyms: ["Flask", "Container"], antonyms: [],
    fact: "Glass bottles have been made since around 1500 BC in Mesopotamia.",
    translations: {
      es: { word: "Botella", ipa: "/boˈteʝa/" }, fr: { word: "Bouteille", ipa: "/butɛj/" },
      de: { word: "Flasche", ipa: "/ˈflaʃə/" }, ja: { word: "ボトル (Botoru)", ipa: "/bo.to.ɾɯ/" },
      ur: { word: "بوتل (Botal)", ipa: "/boː.tal/" }
    }
  },
  plate: {
    emoji: "🍽️", english: "Plate", pos: "noun", difficulty: "easy", category: "Kitchenware",
    definition: "A flat dish used for holding food.",
    example: "He placed the sandwich on a plate.",
    synonyms: ["Dish"], antonyms: [],
    fact: "Ancient Romans used bread as an edible plate called a 'trencher'.",
    translations: {
      es: { word: "Plato", ipa: "/ˈpla.to/" }, fr: { word: "Assiette", ipa: "/asjɛt/" },
      de: { word: "Teller", ipa: "/ˈtɛlɐ/" }, ja: { word: "皿 (Sara)", ipa: "/sa.ɾa/" },
      ur: { word: "پلیٹ (Plate)", ipa: "/pleːʈ/" }
    }
  },
  kettle: {
    emoji: "🫖", english: "Kettle", pos: "noun", difficulty: "medium", category: "Kitchenware",
    definition: "A container with a spout, used for boiling water.",
    example: "The kettle whistled loudly on the stove.",
    synonyms: ["Teapot"], antonyms: [],
    fact: "The electric kettle was invented in 1891 but took decades to become a common household item.",
    translations: {
      es: { word: "Tetera", ipa: "/teˈteɾa/" }, fr: { word: "Bouilloire", ipa: "/bujwaʁ/" },
      de: { word: "Wasserkocher", ipa: "/ˈvasɐˌkɔxɐ/" }, ja: { word: "やかん (Yakan)", ipa: "/ja.kaɰ̃/" },
      ur: { word: "کیتلی (Ketli)", ipa: "/keːt.li/" }
    }
  },
  fridge: {
    emoji: "🧊", english: "Fridge", pos: "noun", difficulty: "medium", category: "Kitchenware",
    definition: "An appliance used to keep food cold and fresh.",
    example: "She put the milk back in the fridge.",
    synonyms: ["Refrigerator"], antonyms: [],
    fact: "Before refrigerators, people used 'iceboxes' cooled with blocks of harvested ice.",
    translations: {
      es: { word: "Refrigerador", ipa: "/re.fɾi.xe.ɾaˈdoɾ/" }, fr: { word: "Réfrigérateur", ipa: "/ʁefʁiʒeʁatœʁ/" },
      de: { word: "Kühlschrank", ipa: "/ˈkyːlʃʁaŋk/" }, ja: { word: "冷蔵庫 (Reizōko)", ipa: "/ɾe.i.zo̞ː.ko̞/" },
      ur: { word: "فریج (Fridge)", ipa: "/frɪdʒ/" }
    }
  },

  // ---------------- SCHOOL ----------------
  book: {
    emoji: "📘", english: "Book", pos: "noun", difficulty: "easy", category: "School",
    definition: "A written or printed work consisting of bound pages.",
    example: "She read a book before falling asleep.",
    synonyms: ["Novel", "Text"], antonyms: [],
    fact: "The Guinness World Record for longest novel is over 2.5 million words long.",
    translations: {
      es: { word: "Libro", ipa: "/ˈli.β̞ɾo/" }, fr: { word: "Livre", ipa: "/livʁ/" },
      de: { word: "Buch", ipa: "/buːx/" }, ja: { word: "本 (Hon)", ipa: "/ho̞ɴ/" },
      ur: { word: "کتاب (Kitab)", ipa: "/kɪ.taːb/" }
    }
  },
  pencil: {
    emoji: "✏️", english: "Pencil", pos: "noun", difficulty: "easy", category: "School",
    definition: "A thin instrument used for writing or drawing, containing a graphite core.",
    example: "He sharpened his pencil before the exam.",
    synonyms: ["Crayon"], antonyms: ["Pen"],
    fact: "Pencils don't actually contain lead — the core is made of graphite.",
    translations: {
      es: { word: "Lápiz", ipa: "/ˈla.pis/" }, fr: { word: "Crayon", ipa: "/kʁɛjɔ̃/" },
      de: { word: "Bleistift", ipa: "/ˈblaɪˌʃtɪft/" }, ja: { word: "鉛筆 (Enpitsu)", ipa: "/e.mpi.tsɯ/" },
      ur: { word: "پنسل (Pencil)", ipa: "/pɛn.sɪl/" }
    }
  },
  backpack: {
    emoji: "🎒", english: "Backpack", pos: "noun", difficulty: "medium", category: "School",
    definition: "A bag with straps carried on the back, used to hold books or supplies.",
    example: "She packed her backpack for the first day of school.",
    synonyms: ["Rucksack", "Bag"], antonyms: [],
    fact: "The modern internal-frame backpack was popularized by hikers in the 1960s.",
    translations: {
      es: { word: "Mochila", ipa: "/moˈtʃila/" }, fr: { word: "Sac à dos", ipa: "/sak a do/" },
      de: { word: "Rucksack", ipa: "/ˈʁʊkzak/" }, ja: { word: "リュック (Ryukku)", ipa: "/ɾjɯk.kɯ/" },
      ur: { word: "بستہ (Basta)", ipa: "/bəs.tɑː/" }
    }
  },
  computer: {
    emoji: "💻", english: "Computer", pos: "noun", difficulty: "medium", category: "School",
    definition: "An electronic device used for processing data and running programs.",
    example: "She typed her essay on the computer.",
    synonyms: ["PC", "Laptop"], antonyms: [],
    fact: "The word 'computer' originally referred to a person who performed calculations by hand.",
    translations: {
      es: { word: "Computadora", ipa: "/kom.pu.taˈðo.ɾa/" }, fr: { word: "Ordinateur", ipa: "/ɔʁdinatœʁ/" },
      de: { word: "Computer", ipa: "/kɔmˈpjuːtɐ/" }, ja: { word: "コンピュータ (Konpyūta)", ipa: "/ko̞m.pjɯː.ta/" },
      ur: { word: "کمپیوٹر (Computer)", ipa: "/kəm.pjuː.ʈər/" }
    }
  },
  clock: {
    emoji: "🕰️", english: "Clock", pos: "noun", difficulty: "easy", category: "School",
    definition: "An instrument used to indicate or measure time.",
    example: "The clock on the wall read three o'clock.",
    synonyms: ["Timepiece"], antonyms: [],
    fact: "The first mechanical clocks appeared in European monasteries in the 13th century to mark prayer times.",
    translations: {
      es: { word: "Reloj", ipa: "/reˈlox/" }, fr: { word: "Horloge", ipa: "/ɔʁlɔʒ/" },
      de: { word: "Uhr", ipa: "/uːɐ̯/" }, ja: { word: "時計 (Tokei)", ipa: "/to̞.ke̞ː/" },
      ur: { word: "گھڑی (Ghari)", ipa: "/ɣəɽ.i/" }
    }
  },
  globe: {
    emoji: "🌍", english: "Globe", pos: "noun", difficulty: "medium", category: "School",
    definition: "A spherical model of the Earth showing continents and countries.",
    example: "The teacher pointed to Japan on the globe.",
    synonyms: ["Sphere"], antonyms: [],
    fact: "The oldest surviving terrestrial globe, the Erdapfel, was built in 1492 — before Columbus's discoveries reached Europe.",
    translations: {
      es: { word: "Globo terráqueo", ipa: "/ˈɡlo.βo teˈra.ke.o/" }, fr: { word: "Globe", ipa: "/ɡlɔb/" },
      de: { word: "Globus", ipa: "/ˈɡloːbʊs/" }, ja: { word: "地球儀 (Chikyūgi)", ipa: "/tɕi.kʲɯː.ɡi/" },
      ur: { word: "گلوب (Globe)", ipa: "/ɡloːb/" }
    }
  },

  // ---------------- FOREST ----------------
  tree: {
    emoji: "🌳", english: "Tree", pos: "noun", difficulty: "easy", category: "Nature",
    definition: "A tall plant with a trunk and branches, usually living for many years.",
    example: "Birds built a nest high in the tree.",
    synonyms: ["Oak", "Pine"], antonyms: [],
    fact: "The oldest known individual tree, a bristlecone pine, is over 4,800 years old.",
    translations: {
      es: { word: "Árbol", ipa: "/ˈaɾ.βol/" }, fr: { word: "Arbre", ipa: "/aʁbʁ/" },
      de: { word: "Baum", ipa: "/baʊ̯m/" }, ja: { word: "木 (Ki)", ipa: "/ki/" },
      ur: { word: "درخت (Darakht)", ipa: "/dɪ.rəxt/" }
    }
  },
  flower: {
    emoji: "🌸", english: "Flower", pos: "noun", difficulty: "easy", category: "Nature",
    definition: "The colorful, often fragrant reproductive part of a plant.",
    example: "She picked a flower from the garden.",
    synonyms: ["Blossom", "Bloom"], antonyms: [],
    fact: "The corpse flower can grow over 3 meters tall and smells like rotting meat.",
    translations: {
      es: { word: "Flor", ipa: "/floɾ/" }, fr: { word: "Fleur", ipa: "/flœʁ/" },
      de: { word: "Blume", ipa: "/ˈbluːmə/" }, ja: { word: "花 (Hana)", ipa: "/ha.na/" },
      ur: { word: "پھول (Phool)", ipa: "/pʰuːl/" }
    }
  },
  bird: {
    emoji: "🐦", english: "Bird", pos: "noun", difficulty: "easy", category: "Nature",
    definition: "A warm-blooded animal with feathers, wings, and a beak.",
    example: "A bird sang sweetly outside the window.",
    synonyms: ["Sparrow", "Robin"], antonyms: [],
    fact: "Hummingbirds are the only birds that can fly backwards.",
    translations: {
      es: { word: "Pájaro", ipa: "/ˈpa.xa.ɾo/" }, fr: { word: "Oiseau", ipa: "/wazo/" },
      de: { word: "Vogel", ipa: "/ˈfoːɡl̩/" }, ja: { word: "鳥 (Tori)", ipa: "/to.ɾi/" },
      ur: { word: "پرندہ (Parinda)", ipa: "/pə.rɪn.dɑː/" }
    }
  },
  mushroom: {
    emoji: "🍄", english: "Mushroom", pos: "noun", difficulty: "medium", category: "Nature",
    definition: "A fungus with a stem and a cap, often growing on the forest floor.",
    example: "They found a red mushroom near the old log.",
    synonyms: ["Fungus", "Toadstool"], antonyms: [],
    fact: "The largest living organism on Earth is a single honey fungus in Oregon, spanning 3.8 square miles.",
    translations: {
      es: { word: "Hongo", ipa: "/ˈoŋ.ɡo/" }, fr: { word: "Champignon", ipa: "/ʃɑ̃piɲɔ̃/" },
      de: { word: "Pilz", ipa: "/pɪlts/" }, ja: { word: "キノコ (Kinoko)", ipa: "/ki.no̞.ko̞/" },
      ur: { word: "کھمبی (Khumbi)", ipa: "/xʊm.bi/" }
    }
  },
  pond: {
    emoji: "🪷", english: "Pond", pos: "noun", difficulty: "medium", category: "Nature",
    definition: "A small body of still water, often found in a forest or garden.",
    example: "Frogs jumped into the pond as we approached.",
    synonyms: ["Lake", "Puddle"], antonyms: [],
    fact: "Some ponds freeze completely in winter, yet fish survive by slowing their metabolism.",
    translations: {
      es: { word: "Estanque", ipa: "/esˈtaŋ.ke/" }, fr: { word: "Étang", ipa: "/etɑ̃/" },
      de: { word: "Teich", ipa: "/taɪ̯ç/" }, ja: { word: "池 (Ike)", ipa: "/i.ke̞/" },
      ur: { word: "تالاب (Talaab)", ipa: "/taː.laːb/" }
    }
  },
  log: {
    emoji: "🪵", english: "Log", pos: "noun", difficulty: "easy", category: "Nature",
    definition: "A section of a tree trunk or branch that has fallen or been cut.",
    example: "A squirrel scurried across the fallen log.",
    synonyms: ["Trunk", "Timber"], antonyms: [],
    fact: "Fallen logs can take decades to decompose, providing homes for insects and fungi the whole time.",
    translations: {
      es: { word: "Tronco", ipa: "/ˈtɾoŋ.ko/" }, fr: { word: "Bûche", ipa: "/byʃ/" },
      de: { word: "Baumstamm", ipa: "/ˈbaʊ̯mˌʃtam/" }, ja: { word: "丸太 (Maruta)", ipa: "/ma.ɾɯ.ta/" },
      ur: { word: "لکڑی کا لٹھا (Lakri ka Lattha)", ipa: "/lək.ɽi kaː lət.tʰaː/" }
    }
  },

  // ---------------- SPACE ----------------
  rocket: {
    emoji: "🚀", english: "Rocket", pos: "noun", difficulty: "medium", category: "Space",
    definition: "A vehicle propelled by engines that burn fuel, used to travel into space.",
    example: "The rocket launched into orbit at dawn.",
    synonyms: ["Spacecraft"], antonyms: [],
    fact: "The Saturn V rocket remains the tallest, heaviest, and most powerful rocket ever brought to operational status.",
    translations: {
      es: { word: "Cohete", ipa: "/koˈe.te/" }, fr: { word: "Fusée", ipa: "/fyze/" },
      de: { word: "Rakete", ipa: "/ʁaˈkeːtə/" }, ja: { word: "ロケット (Roketto)", ipa: "/ɾo̞.ket.to̞/" },
      ur: { word: "راکٹ (Rocket)", ipa: "/raː.kɪʈ/" }
    }
  },
  planet: {
    emoji: "🪐", english: "Planet", pos: "noun", difficulty: "medium", category: "Space",
    definition: "A large celestial body that orbits a star.",
    example: "Saturn is the sixth planet from the Sun.",
    synonyms: ["World"], antonyms: [],
    fact: "Neptune takes 165 Earth years to complete a single orbit of the Sun.",
    translations: {
      es: { word: "Planeta", ipa: "/plaˈne.ta/" }, fr: { word: "Planète", ipa: "/planɛt/" },
      de: { word: "Planet", ipa: "/plaˈneːt/" }, ja: { word: "惑星 (Wakusei)", ipa: "/wa.kɯ.se̞ː/" },
      ur: { word: "سیارہ (Sayara)", ipa: "/sɪ.jɑː.rɑː/" }
    }
  },
  star: {
    emoji: "⭐", english: "Star", pos: "noun", difficulty: "easy", category: "Space",
    definition: "A luminous ball of gas, held together by gravity, that shines in the night sky.",
    example: "They wished upon the brightest star.",
    synonyms: [], antonyms: [],
    fact: "The light from some stars we see today left them thousands of years ago.",
    translations: {
      es: { word: "Estrella", ipa: "/esˈtɾe.ʝa/" }, fr: { word: "Étoile", ipa: "/etwal/" },
      de: { word: "Stern", ipa: "/ʃtɛʁn/" }, ja: { word: "星 (Hoshi)", ipa: "/ho.ɕi/" },
      ur: { word: "ستارہ (Sitara)", ipa: "/sɪ.taː.rɑː/" }
    }
  },
  astronaut: {
    emoji: "🧑‍🚀", english: "Astronaut", pos: "noun", difficulty: "hard", category: "Space",
    definition: "A person trained to travel and work in space.",
    example: "The astronaut floated gently outside the station.",
    synonyms: ["Cosmonaut"], antonyms: [],
    fact: "Astronauts can grow up to 5 cm taller in space because there's no gravity compressing their spine.",
    translations: {
      es: { word: "Astronauta", ipa: "/as.tɾoˈnaw.ta/" }, fr: { word: "Astronaute", ipa: "/astʁonot/" },
      de: { word: "Astronaut", ipa: "/ˌastʁoˈnaʊ̯t/" }, ja: { word: "宇宙飛行士 (Uchū Hikōshi)", ipa: "/ɯ.tɕɯː çi.ko̞ː.ɕi/" },
      ur: { word: "خلا باز (Khala Baz)", ipa: "/xə.laː baːz/" }
    }
  },
  satellite: {
    emoji: "🛰️", english: "Satellite", pos: "noun", difficulty: "hard", category: "Space",
    definition: "An object that orbits a planet, either natural or artificial.",
    example: "The satellite transmits signals back to Earth.",
    synonyms: [], antonyms: [],
    fact: "There are more than 8,000 active satellites currently orbiting Earth.",
    translations: {
      es: { word: "Satélite", ipa: "/saˈte.li.te/" }, fr: { word: "Satellite", ipa: "/satelit/" },
      de: { word: "Satellit", ipa: "/zateˈliːt/" }, ja: { word: "衛星 (Eisei)", ipa: "/e̞ː.se̞ː/" },
      ur: { word: "مصنوعی سیارہ (Masnoi Sayara)", ipa: "/məs.nu.iː sɪ.jɑː.rɑː/" }
    }
  },
  moon: {
    emoji: "🌙", english: "Moon", pos: "noun", difficulty: "easy", category: "Space",
    definition: "The natural satellite that orbits the Earth, visible at night.",
    example: "The moon glowed brightly over the quiet lake.",
    synonyms: [], antonyms: ["Sun"],
    fact: "The Moon is slowly drifting away from Earth at a rate of about 3.8 cm per year.",
    translations: {
      es: { word: "Luna", ipa: "/ˈlu.na/" }, fr: { word: "Lune", ipa: "/lyn/" },
      de: { word: "Mond", ipa: "/moːnt/" }, ja: { word: "月 (Tsuki)", ipa: "/tsɯ.ki/" },
      ur: { word: "چاند (Chand)", ipa: "/tʃaːnd/" }
    }
  }
};
