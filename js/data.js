/* Deep Stacks: prompt and answer data.
 *
 * Each prompt lists its answers by tier. Every tier is worth a fixed number of feet
 * (the numbers live in js/core.js):
 *   veritas        100   the one hand-picked gem for the prompt (exactly one)
 *   deepcut         75   few people would name it
 *   concentrator    50   takes real familiarity
 *   firstyear       25   anyone who has been on campus a semester would know it
 *   tourist         10   the obvious answers
 *   clever          10   the go-to "obscure" pick that is not actually obscure (at most one)
 * To re-rank an answer, move it from one list to another.
 *
 * An answer is a name, or [name, alias, alias, ...] when other names should count too.
 * Matching already ignores capitals, accents, punctuation, spaces, "the" and "and", and it
 * forgives small typos, so aliases are only needed for nicknames and different names.
 * Text in parentheses is shown to the player but ignored when matching a guess.
 *
 *   strip         filler words ignored when matching guesses for that prompt
 *   veritasNote   one line about the veritas answer, shown once the prompt is over
 */
var DS_PROMPTS = [

  /* ---------- The Yard and the Houses ---------- */

  {
    id: "houses",
    prompt: "Name a Harvard undergraduate House.",
    short: "Undergraduate House",
    strip: ["house"],
    veritasNote: "The thirteenth option: the Dudley Community, home of the Dudley Co-op, for undergraduates living outside the twelve Houses.",
    answers: {
      veritas: [["Dudley", "dudley community", "dudley co-op", "the co-op"]],
      deepcut: [],
      concentrator: ["Cabot", "Currier"],
      firstyear: [
        "Winthrop", "Kirkland", "Quincy", ["Dunster", "dunst"], "Mather", ["Leverett", "lev"]
      ],
      tourist: ["Lowell", "Adams", "Eliot"],
      clever: [["Pforzheimer", "pfoho", "pforz", "pfo"]]
    }
  },

  {
    id: "dorms",
    prompt: "Name a first-year dorm.",
    short: "First-year dorm",
    strip: ["hall"],
    veritasNote: "Apley Court sits outside the Yard entirely, on Holyoke Street.",
    answers: {
      veritas: [["Apley Court", "apley"]],
      deepcut: [],
      concentrator: ["Greenough", "Lionel", ["Pennypacker", "penny"], "Mower", "Hurlbut"],
      firstyear: [
        ["Wigglesworth", "wigg"], "Holworthy", "Hollis", ["Straus", "strauss"], "Stoughton"
      ],
      tourist: ["Weld", "Matthews", "Canaday", "Thayer", ["Grays", "greys"]],
      clever: [["Massachusetts Hall", "mass hall"]]
    }
  },

  {
    id: "yard",
    prompt: "Name a building in Harvard Yard.",
    short: "Yard building",
    strip: ["hall", "house", "library"],
    veritasNote: "Holden Chapel dates to 1744, making it the third-oldest building at Harvard.",
    answers: {
      veritas: [["Holden Chapel", "holden"]],
      deepcut: [],
      concentrator: [
        ["Phillips Brooks House", "pbh"], "Robinson Hall", "Lionel", "Mower", "Lehman Hall",
        "Loeb House", "Wadsworth House"
      ],
      firstyear: [
        "Weld", "Matthews", "Lamont Library", "Thayer", "Sever Hall", "Canaday", ["Grays", "greys"],
        "Emerson Hall", "Harvard Hall", "Holworthy", "Hollis", ["Wigglesworth", "wigg"],
        "Houghton Library", "Stoughton", ["Straus", "strauss"], "Boylston Hall", "Pusey Library"
      ],
      tourist: ["Widener Library", ["Memorial Church", "memchurch", "church"], "University Hall"],
      clever: [["Massachusetts Hall", "mass hall"]]
    }
  },

  {
    id: "gates",
    prompt: "Name a gate into Harvard Yard.",
    short: "Yard gate",
    strip: ["gate", "class", "classes", "of", "memorial"],
    veritasNote: "Bradstreet Gate was dedicated in 1997, 25 years after women first lived in the Yard, and is named for the poet Anne Bradstreet.",
    answers: {
      veritas: [["Bradstreet Gate", "anne bradstreet"]],
      deepcut: [
        "Class of 1870 Gate", "Class of 1874 Gate", "Class of 1886 Gate", "Class of 1881 Gate",
        "Class of 1885 Gate", "Class of 1889 Gate",
        ["Classes of 1887 and 1888 Gate", "1887", "1888"], "Fire Station Gate", "Robinson Gate",
        "Emerson Gate", "Loeb House Gate", ["17 Quincy Drive Gate", "17 quincy", "quincy drive"],
        "Dudley Memorial Gate"
      ],
      concentrator: [
        ["Holworthy Gate (Class of 1876)", "1876"],
        ["McKean Gate (Porcellian)", "porcellian", "porcellian club gate", "boar gate"],
        ["Morgan Gate (Class of 1877)", "1877", "widener gate"], "Class of 1857 Gate",
        ["Eliot Gate (Class of 1908)", "1908", "charles william eliot gate"],
        ["Bacon Gate (Class of 1880)", "1880"], "Class of 1875 Gate"
      ],
      firstyear: [
        ["Dexter Gate (Class of 1890)", "1890", "enter to grow in wisdom"],
        ["Meyer Gate (Class of 1879)", "1879"]
      ],
      tourist: [["Johnston Gate", "johnson gate"]],
      clever: []
    }
  },

  {
    id: "mascots",
    prompt: "Name a House mascot.",
    short: "House mascot",
    strip: ["house", "mascot"],
    veritasNote: "Lowell's mascot is the Blue Man, a masked figure who by tradition never speaks while in costume.",
    answers: {
      veritas: [
        ["Blue Man (Lowell)", "lowell blue man", "blue men", "blue guy", "lowell blue guy"]
      ],
      deepcut: [
        ["Tree (Currier)", "trees", "currier tree", "currier trees", "apple tree", "currier apple tree", "golden apple tree", "woody", "woody evergreen", "woody the tree"],
        ["Acorn (Adams)", "acorns", "adams acorn", "adams acorns", "fighting acorns"]
      ],
      concentrator: [
        ["Fish (Cabot)", "cod", "codfish", "red cod", "fishes", "cabot fish", "cabot cod", "cabot codfish", "cabot red cod"],
        ["Boar (Kirkland)", "boars", "wild boar", "kirkland boar", "kirkland boars", "warthog", "pumbaa", "kirkland warthog", "kirkland pumbaa"],
        ["Mastodon (Eliot)", "mastodons", "eliot mastodon", "eliot mastodons", "elephant", "eliot elephant"]
      ],
      firstyear: [
        ["Gorilla (Mather)", "gorillas", "mather gorilla", "mather gorillas", "mather lion"],
        ["Lion (Winthrop)", "lions", "winthrop lion", "winthrop lions"],
        ["Hare (Leverett)", "hares", "rabbit", "rabbits", "bunny", "bunnies", "bunny rabbit", "leverett hare", "leverett hares", "leverett rabbit", "leverett rabbits", "leverett bunny", "leverett bunnies", "lev hare", "lev rabbit", "lev bunny"]
      ],
      tourist: [
        ["Polar Bear (Pforzheimer)", "polar bears", "bear", "bears", "pfoho polar bear", "pfoho polar bears", "pfoho bear", "pfoho bears", "pforzheimer polar bear", "pforzheimer polar bears", "pforzheimer bear"],
        ["Penguin (Quincy)", "penguins", "quincy penguin", "quincy penguins"],
        ["Moose (Dunster)", "meese", "dunster moose", "dunster meese"]
      ],
      clever: []
    }
  },

  {
    id: "tourstops",
    prompt: "Name a stop on the Harvard campus tour.",
    short: "Tour stop",
    strip: ["house", "building", "dorm", "dormitory"],
    veritasNote: "The oak pump near Hollis Hall is a replica given by Radcliffe for Harvard's 350th; the original, installed in 1764, was destroyed in 1901.",
    answers: {
      veritas: [
        ["The College Pump (Old Yard)", "pump", "water pump", "old yard pump", "yard pump", "harvard yard pump", "hollis pump", "wooden pump", "old pump", "harvard pump", "old yard water pump", "wooden water pump"]
      ],
      deepcut: [
        ["Harvard Indian College Site", "indian college", "harvard indian college", "indian college plaque", "indian college site"],
        ["Johnston Gate Guardhouse", "guardhouse", "guard house", "gatehouse", "guard shack", "guard booth", "security booth", "johnston guardhouse"],
        ["Canaday Hall", "canaday"], ["Porcellian Club", "porcellian", "porc"],
        ["Agassiz House (Radcliffe Yard)", "radcliffe yard"],
        ["Carpenter Center for the Visual Arts", "carpenter center", "carpenter", "ccva", "le corbusier building", "corbusier"],
        ["Barker Center", "barker", "barker center for the humanities"], "The Harvard Shop",
        ["Cambridge Common", "common"]
      ],
      concentrator: [
        "Wadsworth House", ["Hollis Hall", "hollis"], ["Holden Chapel", "holden"],
        ["Matthews Hall (Matt Damon's first-year dorm)", "matthews", "matt damon's dorm", "matt damon dorm", "matt damons room", "damon's dorm"],
        ["Weld Hall (JFK's first-year dorm)", "weld", "jfk's dorm", "jfk dorm", "jfks room", "kennedy's dorm", "kennedys room"],
        ["Kirkland House (where Facebook began)", "zuckerberg's dorm", "zuckerbergs room", "mark zuckerberg's dorm", "facebook dorm", "zuckerberg dorm"],
        ["Lowell House Bell Tower", "lowell house", "lowell tower", "lowell bells", "bell tower", "russian bells"],
        ["Lamont Library", "lamont"],
        ["Harvard Art Museums", "harvard art museum", "art museums", "art museum", "fogg", "fogg museum", "fogg art museum", "ham"],
        ["The Coop", "harvard coop", "harvard cooperative society"]
      ],
      firstyear: [
        ["Massachusetts Hall", "mass hall", "massachusetts", "mass"],
        ["University Hall", "uhall", "university"], "Harvard Hall",
        ["Annenberg Hall", "annenberg", "berg", "annenberg dining hall", "first-year dining hall", "freshman dining hall"],
        ["Sanders Theatre", "sanders", "sanders theater"],
        ["Tercentenary Theatre", "tercentenary theater", "tercentenary"],
        ["The Old Yard", "yard dorms", "old yard dorms"],
        ["Sever Hall", "sever", "whispering arch", "sever arch", "sever hall arch", "sever whispering arch"],
        ["Smith Campus Center", "smith center", "campus center", "holyoke center", "visitor center", "harvard visitor center", "information center", "harvard information center", "smith"],
        ["Lampoon Castle", "lampoon", "harvard lampoon", "harvard lampoon castle", "castle"]
      ],
      tourist: [
        ["John Harvard Statue", "john harvard", "statue", "harvard statue", "statue of john harvard", "statue of three lies", "statue of 3 lies", "three lies", "three lies statue"],
        ["Widener Library", "widener", "widener memorial library", "harry elkins widener memorial library", "widener steps"],
        ["Harvard Yard", "yard"], ["Johnston Gate", "johnston", "main gate"],
        ["Memorial Hall", "mem hall", "memorial"], ["Memorial Church", "memchurch"],
        ["Science Center (Zimmer Hall)", "harvard science center", "science center plaza", "science centre", "sci center", "plaza", "zimmer hall", "zimmer"],
        ["Harvard Square", "square", "out of town news", "kiosk", "harvard square kiosk", "harvard t stop", "harvard station", "t stop"]
      ],
      clever: []
    }
  },

  /* ---------- Around campus ---------- */

  {
    id: "libraries",
    prompt: "Name a Harvard library.",
    short: "Library",
    strip: ["library", "harvard", "memorial"],
    veritasNote: "Tozzer is the anthropology library, up on Divinity Avenue.",
    answers: {
      veritas: [["Tozzer", "anthropology library"]],
      deepcut: [
        ["Harvard Map Collection", "maps"], ["Dumbarton Oaks", "dumbarton oaks research library"],
        ["Ernst Mayr Library", "mayr", "mcz library"],
        ["Birkhoff Mathematical Library", "birkhoff", "math library", "mathematics library"],
        ["Robbins Library of Philosophy", "robbins", "philosophy library"],
        ["Botany Libraries", "botany"], "Child Memorial Library",
        ["Fung Library", "hc fung library"]
      ],
      concentrator: [
        ["Gutman", "education library"], ["Loeb Music Library", "music library"],
        "Fine Arts Library", "Harvard-Yenching", ["University Archives", "archives"],
        ["Schlesinger", "radcliffe library"],
        ["Divinity School Library", "andover-harvard", "andover-harvard theological library", "divinity library"],
        ["Frances Loeb Library", "design library", "gsd library", "loeb design", "loeb"],
        ["Kennedy School Library", "hks library", "kennedy"]
      ],
      firstyear: [
        ["Cabot Science Library", "cabot"], "Pusey",
        ["Baker Library", "baker bloomberg", "business school library", "hbs library", "baker library bloomberg center"],
        ["Langdell (Law School Library)", "law school library", "law library"],
        ["Countway", "countway library of medicine", "medical library", "medical school library"]
      ],
      tourist: ["Widener", "Lamont"],
      clever: ["Houghton"]
    }
  },

  {
    id: "museums",
    prompt: "Name a Harvard museum or collection.",
    short: "Museum",
    strip: ["museum", "museums", "harvard", "of"],
    veritasNote: "The Collection of Historical Scientific Instruments lives in the Science Center, now being renamed Zimmer Hall.",
    answers: {
      veritas: [
        ["Collection of Historical Scientific Instruments", "scientific instruments", "historical scientific instruments", "chsi", "putnam gallery"]
      ],
      deepcut: [
        ["Mineralogical and Geological Museum", "mineralogical", "geological museum", "harvard mineral collection"],
        ["Harvard University Herbaria", "herbaria", "herbarium"],
        ["Warren Anatomical Museum", "warren"], "Dumbarton Oaks", "Harvard Map Collection",
        ["Harvard University Archives", "harvard archives"], "Harvard Theatre Collection",
        "Woodberry Poetry Room",
        ["Schlesinger Library", "schlesinger", "radcliffe schlesinger library"],
        ["Harvard Forest (Fisher Museum)", "fisher museum"]
      ],
      concentrator: [
        ["Carpenter Center", "carpenter", "carpenter center for the visual arts"],
        ["Museum of the Ancient Near East", "semitic museum", "hmane"],
        ["Harvard Film Archive", "hfa"], ["Houghton Library", "houghton"]
      ],
      firstyear: [
        ["Peabody Museum", "peabody museum of archaeology and ethnology"],
        ["Museum of Comparative Zoology", "mcz", "zoology"], ["Arnold Arboretum", "arboretum"]
      ],
      tourist: [
        ["Harvard Art Museums", "fogg", "ham", "busch-reisinger", "sackler", "arthur m. sackler museum", "arthur sackler museum"],
        ["Museum of Natural History", "hmnh", "glass flowers", "botanical museum", "ware collection of blaschka glass models"]
      ],
      clever: []
    }
  },

  {
    id: "stages",
    prompt: "Name a Harvard theater or concert space.",
    short: "Theater or stage",
    strip: ["theater", "theatre"],
    veritasNote: "The Adams Pool Theatre is a stage built inside the House's old swimming pool.",
    answers: {
      veritas: [["Adams Pool Theatre", "pool", "adams house pool theatre"]],
      deepcut: [
        ["Leverett Library Theater", "leverett old library", "lev library", "leverett house theater"],
        ["Queen's Head", "queens head pub", "cambridge queens head"], "ArtLab",
        ["Harvard Film Archive", "hfa", "film archive"],
        ["Goel Center for Creativity & Performance (A.R.T., opens 2027)", "goel center", "a.r.t. allston", "goel", "allston art"]
      ],
      concentrator: [
        ["Loeb Experimental Theater", "loeb ex", "the ex"],
        ["Lowell Lecture Hall", "lowell lecture"], ["Holden Chapel", "holden"],
        ["Oberon", "club oberon"], ["Harvard Dance Center", "dance center"]
      ],
      firstyear: [
        ["Agassiz Theatre", "the ag"],
        ["Farkas Hall", "farkas", "hasty pudding theatre", "new college theatre"],
        ["Paine Hall", "paine", "john knowles paine concert hall"],
        ["Memorial Church", "memchurch"], "Tercentenary Theatre"
      ],
      tourist: [
        ["Sanders Theatre", "memorial hall", "mem hall"],
        ["Loeb Drama Center", "loeb", "loeb mainstage", "american repertory theater", "a.r.t."]
      ],
      clever: []
    }
  },

  {
    id: "athleticvenues",
    prompt: "Name a Harvard athletic facility.",
    short: "Athletic facility",
    strip: [],
    veritasNote: "Red Top is the Harvard crews' training camp on the Thames River in Connecticut, used before the Harvard-Yale Regatta.",
    answers: {
      veritas: ["Red Top"],
      deepcut: [
        ["Mignone Field", "mignone"], ["Ohiri Field", "ohiri"],
        ["Cumnock Field", "cumnock", "cumnock fields"],
        ["Harvard Sailing Center", "sailing center"], ["Berylson Field", "berylson"],
        ["Carey Cage", "carey"], ["Shad Hall", "hbs gym", "shad"]
      ],
      concentrator: [
        ["Jordan Field", "jordan"], ["O'Donnell Field", "odonnell"],
        ["Gordon Indoor Track", "gordon track", "gordon"], ["McCurdy Track", "mccurdy"],
        ["Beren Tennis Center", "beren"], ["Dillon Field House", "dillon"], "Soldiers Field",
        ["QRAC", "quadrangle recreational athletic center", "quad rac"],
        ["Palmer Dixon Strength and Conditioning Center", "palmer dixon strength center", "palmer dixon"]
      ],
      firstyear: [
        ["Lavietes Pavilion", "lavietes", "briggs cage", "briggs athletic center", "briggs"],
        ["Bright-Landry Hockey Center", "bright", "bright landry", "bright hockey center", "bright arena", "watson rink", "watson"],
        ["Blodgett Pool", "blodgett"], ["Hemenway Gymnasium", "hemenway", "hemenway gym"],
        ["Weld Boathouse", "weld"], ["Newell Boathouse", "newell"], ["Murr Center", "murr"]
      ],
      tourist: [
        ["Harvard Stadium", "stadium"],
        ["Malkin Athletic Center", "mac", "malkin", "indoor athletic building", "iab"]
      ],
      clever: []
    }
  },

  {
    id: "megaprojects",
    prompt: "Name one of Harvard's biggest building projects.",
    short: "Building megaproject",
    strip: ["harvard", "house", "hall", "center", "building", "renewal", "renovation", "renovations", "project", "campus", "library", "expansion", "centre"],
    veritasNote: "The Medical School's $260 million New Research Building, the largest Harvard had ever built when it opened in 2003, was renamed the Veritas Science Center in 2025.",
    answers: {
      veritas: [
        ["New Research Building (now the Veritas Science Center)", "nrb", "veritas science center", "hms new research building", "medical school new research building", "medical school research building"]
      ],
      deepcut: [
        ["Northwest Building", "northwest science building", "northwest labs", "northwest lab", "northwest laboratory", "northwest laboratories"],
        ["Wasserstein Hall (Law School's WCC)", "wcc", "caspersen", "caspersen student center", "wasserstein caspersen", "wasserstein hall caspersen student center", "wasserstein hall caspersen student center clinical wing", "wasserstein caspersen clinical", "northwest corner", "law school northwest corner"],
        ["LISE (Laboratory for Integrated Science and Engineering)", "laboratory for integrated science and engineering", "lab for integrated science and engineering", "lise lab"],
        ["CGIS (Center for Government and International Studies)", "center for government and international studies", "government and international studies", "knafel", "cgis knafel", "cgis south", "cgis north"],
        ["Klarman Hall (Business School)", "hbs klarman"],
        ["Tata Hall (Business School)", "hbs tata"],
        ["Soldiers Field Park renovation", "soldier field park", "soldiers field park apartments", "sfp"]
      ],
      concentrator: [
        ["Winthrop House renewal", "beren", "winthrop beren"], "Dunster House renewal",
        ["Quincy House renewal (Stone Hall)", "stone hall", "old quincy"],
        ["Leverett House renewal (McKinlock Hall)", "mckinlock", "old leverett"],
        ["Goel Center (new home of the A.R.T.)", "new art", "art theater", "art theatre", "new art theater", "american repertory theater", "american repertory theatre", "american rep", "goel center for creativity and performance", "david and stacey goel center", "art allston"],
        ["Pritzker Hall (new economics building)", "economics building", "new economics building", "econ building", "new econ building", "pritzker economics building", "economics department building"],
        ["Kennedy School campus transformation", "kennedy school", "hks", "kennedy", "kennedy school of government"],
        ["Widener Library renovation (1999-2004)", "widener stacks"]
      ],
      firstyear: [
        "Adams House renewal", "Eliot House renewal", "Lowell House renewal",
        ["Harvard Art Museums renovation", "art museum", "fogg", "fogg museum", "fogg art museum", "ham"],
        ["Enterprise Research Campus (and its Rubenstein Treehouse)", "erc", "allston erc", "treehouse", "rubenstein treehouse", "david rubenstein treehouse", "rubenstein", "enterprise campus", "treehouse conference center", "rubenstein treehouse conference center"]
      ],
      tourist: [
        ["Science and Engineering Complex (SEC)", "sec", "allston sec", "sec allston", "science complex", "allston science complex", "engineering complex", "seas", "seas complex", "engineering building", "science and engineering center", "sec complex"],
        ["Smith Campus Center", "campus center", "scc", "holyoke center"],
        ["House Renewal", "house renovation", "house renovations", "house renewals", "house renewal program", "house renewal project", "river house renewal", "renewal"],
        ["Allston campus expansion", "allston development"]
      ],
      clever: []
    }
  },

  {
    id: "megadonors",
    prompt: "Name a donor who has given Harvard $100 million or more.",
    short: "Nine-figure donor",
    strip: [],
    veritasNote: "David Rockefeller '36 pledged $100 million in 2008, then the largest gift from an alumnus in Harvard's history, mostly to send undergraduates abroad.",
    answers: {
      veritas: [["David Rockefeller", "rockefeller", "david rockefeller sr"]],
      deepcut: [
        ["Eli and Edythe Broad", "broad", "eli broad", "edythe broad", "broads", "eli l broad", "edythe and eli broad", "broad foundation", "eli and edythe broad foundation"],
        ["Les Wexner", "wexner", "leslie wexner", "leslie h wexner", "les and abigail wexner", "leslie and abigail wexner", "abigail and leslie wexner", "abigail wexner", "wexners", "wexner foundation"],
        ["Ludwig Cancer Research", "ludwig", "daniel ludwig", "daniel k ludwig", "d k ludwig", "ludwig fund", "ludwig institute", "ludwig institute for cancer research"],
        ["Terry and Susan Ragon", "ragon", "terry ragon", "susan ragon", "phillip ragon", "phillip terry ragon", "susan and terry ragon", "ragons", "ragon institute", "ragon foundation"]
      ],
      concentrator: [
        ["Len Blavatnik", "blavatnik", "leonard blavatnik", "sir leonard blavatnik", "sir len blavatnik", "blavatnik family foundation", "blavatnik foundation", "blavatnik family"],
        ["Hansjörg Wyss", "wyss", "hansjoerg wyss", "hans wyss", "hansjorg", "wyse", "wyss foundation"],
        ["Melanie and Jean Salata", "salata", "jean salata", "melanie salata", "jean eric salata", "jean and melanie salata", "melanie and jean eric salata", "salatas", "salata family"],
        ["David and Stacey Goel", "goel", "david goel", "stacey goel", "david e goel", "stacey and david goel", "goels"]
      ],
      firstyear: [
        ["Gerald Chan (Morningside Foundation)", "gerald l chan", "morningside", "morningside foundation", "gerald and ronnie chan", "ronnie and gerald chan", "chan family", "chan brothers", "th chan"],
        ["Michael Bloomberg", "bloomberg", "mike bloomberg", "michael r bloomberg", "bloomberg philanthropies", "bloomberg family foundation", "bloomberg foundation"],
        ["Penny Pritzker", "pritzker", "penny s pritzker"],
        ["Stuart and Jennifer Zimmer", "zimmer", "stuart zimmer", "jennifer zimmer", "stu zimmer", "jennifer and stuart zimmer", "zimmers", "zimmer family foundation", "zimmer family", "zimmer foundation"]
      ],
      tourist: [
        ["Ken Griffin", "griffin", "kenneth griffin", "kenneth c griffin", "ken c griffin"],
        ["Mark Zuckerberg and Priscilla Chan", "zuckerberg", "mark zuckerberg", "zuck", "priscilla chan", "priscilla chan and mark zuckerberg", "zuckerberg and chan", "chan zuckerberg", "chan zuckerberg initiative", "czi", "zuckerbergs", "chan zuckerberg foundation"],
        ["John Paulson", "paulson", "john a paulson"]
      ],
      clever: []
    }
  },

  {
    id: "hospitals",
    prompt: "Name a Harvard-affiliated hospital.",
    short: "Teaching hospital",
    strip: ["hospital", "center", "medical"],
    veritasNote: "At the Peter Bent Brigham Hospital, now part of Brigham and Women's, surgeons performed the first successful human organ transplant, a kidney, in 1954.",
    answers: {
      veritas: [
        ["Peter Bent Brigham Hospital", "peter bent", "peter brigham", "peter b brigham", "pbbh"]
      ],
      deepcut: [
        ["Hebrew SeniorLife", "hebrew rehabilitation center", "hebrew rehab center", "hsl"],
        ["Baker Center for Children and Families", "baker center", "judge baker", "judge baker children's center", "judge baker guidance center"],
        ["Harvard Pilgrim Health Care Institute", "harvard pilgrim", "harvard pilgrim health care", "harvard pilgrim institute", "hphci"],
        ["Schepens Eye Research Institute", "schepens", "schepens eye", "schepens eye institute", "schepens institute"],
        ["New England Deaconess Hospital", "deaconess", "ne deaconess"],
        ["Boston Lying-In Hospital", "lying in"], ["Free Hospital for Women", "free hospital"],
        "Boston Hospital for Women",
        ["Robert Breck Brigham Hospital", "robert breck", "robert brigham", "robert b brigham", "rbbh"]
      ],
      concentrator: [
        ["Massachusetts Eye and Ear", "mass eye and ear", "mee", "meei", "massachusetts eye and ear infirmary", "mass eye and ear infirmary", "eye and ear", "eye and ear infirmary", "mass eye", "mees"],
        ["Cambridge Health Alliance", "cha", "cambridge hospital", "cambridge city hospital", "cambridge health", "cha cambridge", "somerville hospital", "cha somerville", "everett hospital", "cha everett"],
        ["Joslin Diabetes Center", "joslin", "joslin clinic"],
        ["Spaulding Rehabilitation Hospital", "spaulding", "spaulding rehab", "spaulding rehabilitation network"],
        ["VA Boston Healthcare System", "va", "va boston", "boston va", "veterans affairs", "veterans affairs boston", "veterans affairs boston healthcare system", "veterans administration", "veterans hospital", "west roxbury va", "west roxbury", "jamaica plain va"]
      ],
      firstyear: [
        ["Dana-Farber Cancer Institute", "dana farber", "dfci", "farber", "dana farber cancer center", "dana farber institute", "sidney farber cancer institute", "sidney farber"],
        ["Beth Israel Deaconess Medical Center", "beth israel", "bidmc", "bi", "bid", "bi deaconess"],
        ["Mount Auburn Hospital", "mt auburn"]
      ],
      tourist: [
        ["Massachusetts General Hospital", "mgh", "mass general", "mass gen", "mass general for children", "mghfc"],
        ["Brigham and Women's Hospital", "brigham", "brighams", "bwh", "brigham and women"],
        ["Boston Children's Hospital", "children's", "children's hospital boston", "bch"]
      ],
      clever: [["McLean Hospital", "mclean asylum", "mcleans"]]
    }
  },

  {
    id: "centers",
    prompt: "Name a Harvard research center or institute.",
    short: "Research center",
    strip: ["center", "institute", "for", "harvard", "of", "on", "initiative", "program"],
    veritasNote: "Villa I Tatti, in the hills outside Florence, is Harvard's center for Italian Renaissance studies, left to it by Bernard Berenson.",
    answers: {
      veritas: [["Villa I Tatti", "i tatti", "tatti", "italian renaissance studies"]],
      deepcut: [
        ["Mossavar-Rahmani Center", "mrcbg"], "Taubman Center",
        ["Bloomberg Center for Cities", "bloomberg"],
        ["Center for International Development", "cid"], "Reischauer Institute", "Korea Institute",
        "Asia Center", "Harvard-Yenching Institute",
        ["Lakshmi Mittal and Family South Asia Institute", "mittal", "south asia", "mittal south asia institute", "lakshmi mittal south asia institute", "lakshmi mittal"],
        ["Center for Middle Eastern Studies", "cmes"], "Center for African Studies",
        ["Charles Warren Center", "warren"], "Rowland Institute", "Black Hole Initiative",
        "Harvard Forest", "Dumbarton Oaks", ["Center for Hellenic Studies", "chs"],
        ["Ukrainian Research Institute", "huri"],
        ["Joint Center for Housing Studies", "jchs", "housing studies"], "Petrie-Flom Center",
        ["Program on Negotiation", "pon"], "Center on the Developing Child", "FXB Center",
        ["Center for Brain Science", "cbs"], ["Center for Nanoscale Systems", "cns"],
        ["Harvard Quantum Initiative", "hqi"], ["Harvard Data Science Initiative", "hdsi"],
        "Project Zero", "Human Flourishing Program", "Ragon Institute", "Center for Jewish Studies",
        ["Center for the Study of World Religions", "cswr", "world religions"],
        ["Mind Brain Behavior Interfaculty Initiative", "mind brain behavior", "mbb"],
        ["Harvard Global Health Institute", "ghi", "hghi"],
        ["Center for Geographic Analysis", "cga"]
      ],
      concentrator: [
        "Shorenstein Center", ["Ash Center", "harvard kennedy school ash center"],
        ["Weatherhead Center", "wcfia"], ["Hutchins Center", "du bois institute"],
        ["Safra Center for Ethics", "safra", "edmond and lily safra center for ethics", "ethics"],
        "Kempner Institute", "Salata Institute",
        ["Mahindra Humanities Center", "mahindra", "humanities"],
        ["Davis Center", "davis center for russian and eurasian studies"], "Fairbank Center",
        ["David Rockefeller Center for Latin American Studies", "drclas", "rockefeller", "latin american studies"],
        "Opportunity Insights", ["Harvard Stem Cell Institute", "hsci"],
        ["Institute for Quantitative Social Science", "iqss"], ["Nieman Foundation", "nieman"],
        ["Center for European Studies", "ces", "minda de gunzburg center for european studies"],
        ["Carr-Ryan Center for Human Rights", "carr", "carr ryan", "carr center for human rights policy"],
        ["Harvard University Center for the Environment", "huce", "center for the environment"],
        ["Center for American Political Studies", "caps"]
      ],
      firstyear: [
        ["Berkman Klein Center", "berkman", "berkman center for internet and society"],
        "Belfer Center", "Broad Institute", "Wyss Institute",
        ["Radcliffe Institute", "radcliffe institute for advanced study"],
        ["Harvard Innovation Labs", "i-lab", "innovation lab"],
        ["Center for Astrophysics", "cfa", "harvard-smithsonian", "harvard smithsonian center for astrophysics"]
      ],
      tourist: [["Institute of Politics", "iop"]],
      clever: []
    }
  },

  /* ---------- Classes and honors ---------- */

  {
    id: "concentrations",
    prompt: "Name a Harvard College concentration.",
    short: "Concentration",
    strip: ["studies", "of"],
    veritasNote: "Chemistry and Physics is a single concentration, not two.",
    answers: {
      veritas: [["Chemistry and Physics", "chem and physics", "chem phys"]],
      deepcut: [
        ["Germanic Languages and Literatures", "german", "germanic studies", "germanic languages", "germanic languages and literature"],
        "South Asian Studies",
        ["Slavic Literatures and Cultures", "slavic", "slavic languages and literatures"],
        ["Energy, Climate, and the Environment", "ence", "energy and environment"]
      ],
      concentrator: [
        ["Engineering Sciences", "es", "engineering"], ["East Asian Studies", "eas", "ealc"],
        ["Earth and Planetary Sciences", "eps"],
        ["Environmental Science and Public Policy", "espp"],
        ["Studies of Women, Gender, and Sexuality", "wgs", "women's studies", "gender studies"],
        ["Environmental Science and Engineering", "ese"],
        ["Art, Film, and Visual Studies", "afvs", "arts film and visual studies", "ves", "film", "visual and environmental studies"],
        ["Comparative Study of Religion", "religion", "comparative religion"],
        ["Chemical and Physical Biology", "cpb"],
        ["Romance Languages and Literatures", "romance languages", "rll", "romance studies", "romance languages and literature"],
        ["Theater, Dance, and Media", "tdm", "theater", "theatre"],
        ["Special Concentrations", "special concentration"],
        ["Near Eastern Languages and Civilizations", "nelc", "near eastern studies"]
      ],
      firstyear: [
        "Social Studies", ["Sociology", "soc"], ["Philosophy", "phil"],
        ["Mechanical Engineering", "mech e"], ["Electrical Engineering", "ee"],
        ["Molecular and Cellular Biology", "mcb", "molecular biology"], ["Anthropology", "anthro"],
        "Classics", ["Biomedical Engineering", "bme"], ["History and Literature", "hist and lit"],
        "Music", ["Linguistics", "ling"], ["Integrative Biology", "ib", "oeb"],
        ["History and Science", "hist sci", "hos"],
        ["History of Art and Architecture", "haa", "art history", "history of art", "history of arts and architecture", "hist of art"],
        ["Human Developmental and Regenerative Biology", "hdrb"],
        ["Human Biology, Behavior, and Evolution", "heb", "hbbe", "human evolutionary biology", "hebs"],
        ["Astrophysics", "astro", "astronomy"],
        ["African and African American Studies", "aaas", "afam", "african american studies"],
        ["Comparative Literature", "comp lit"]
      ],
      tourist: [
        ["Economics", "econ", "ec"], ["Computer Science", "cs", "comp sci"], ["Government", "gov"],
        ["Psychology", "psych"], ["Mathematics", "math", "maths"], "History", "English",
        ["Neuroscience", "neuro"], ["Applied Mathematics", "applied math", "am"], "Physics",
        ["Statistics", "stat", "stats"], ["Chemistry", "chem"]
      ],
      clever: [["Folklore and Mythology", "folk and myth", "folklore"]]
    }
  },

  {
    id: "schools",
    prompt: "Name one of Harvard's schools.",
    short: "School",
    strip: ["harvard", "school", "of", "graduate"],
    veritasNote: "The School of Dental Medicine was founded in 1867.",
    answers: {
      veritas: [["School of Dental Medicine", "dental", "hsdm"]],
      deepcut: [["Radcliffe Institute", "radcliffe", "radcliffe institute for advanced study"]],
      concentrator: [
        ["Extension School", "hes", "dce", "continuing education", "division of continuing education"]
      ],
      firstyear: [
        ["Graduate School of Arts and Sciences", "gsas", "griffin gsas", "kenneth c griffin graduate school of arts and sciences"],
        ["School of Engineering and Applied Sciences", "seas", "engineering", "paulson"],
        ["Graduate School of Education", "hgse", "gse", "ed school"],
        ["T.H. Chan School of Public Health", "public health", "hsph", "chan", "th chan"],
        ["Graduate School of Design", "gsd"]
      ],
      tourist: [
        "Harvard College", ["Law School", "hls"], ["Business School", "hbs"],
        ["Medical School", "hms", "med school", "medicine"],
        ["Kennedy School", "hks", "kennedy school of government", "ksg"]
      ],
      clever: [["Divinity School", "hds"]]
    }
  },

  {
    id: "courses",
    prompt: "Name a famous Harvard course.",
    short: "Course",
    strip: ["harvard", "course", "class", "of", "to"],
    veritasNote: "In First Nights, Thomas Forrest Kelly's course on five famous premieres, the final lecture was the first performance of a piece commissioned for the class.",
    answers: {
      veritas: [
        ["First Nights (Literature and Arts B-51)", "first night", "first nights five performance premieres", "first nights five musical premieres", "literature and arts b 51", "lit and arts b 51", "kellys first nights"]
      ],
      deepcut: [
        ["Ec 1011 (advanced intermediate theory: 1011a, 1011b)", "econ 1011", "economics 1011", "ec 1011a", "econ 1011a", "economics 1011a", "ec 1011b", "econ 1011b", "economics 1011b", "advanced intermediate micro", "advanced intermediate macro"],
        ["PS 2 and PS 3 (Physical Sciences 2 and 3)", "ps 2", "phys sci 2", "physical sciences 2", "physical science 2", "physci 2", "ps 3", "phys sci 3", "physical sciences 3", "physical science 3", "physci 3", "ps 2 and 3", "premed physics"],
        ["Chem 30 (Organic Chemistry)", "chemistry 30"],
        ["Stat 139 (Linear Models)", "stats 139", "statistics 139", "linear models"],
        ["CS 32 (Computational Thinking and Problem Solving)", "compsci 32", "computer science 32", "computational thinking and problem solving", "computational thinking"],
        ["CS 1 (Great Ideas in Computer Science)", "compsci 1", "computer science 1", "great ideas in computer science", "great ideas", "great ideas in cs"],
        ["LS 50 (Integrated Science)", "life sci 50", "life sciences 50", "life science 50", "ls 50a", "life sci 50a", "life sciences 50a", "life science 50a", "ls 50b", "life sci 50b", "life sciences 50b", "life science 50b", "integrated science"],
        ["AP 50 (Physics as a Foundation for Science and Engineering)", "applied physics 50", "apphy 50", "ap 50a", "applied physics 50a", "apphy 50a", "ap 50b", "applied physics 50b", "apphy 50b", "physics as a foundation for science and engineering"],
        ["ECE 50 (Intro to Electrical Engineering; formerly ES 50)", "es 50", "engineering sciences 50", "eng sci 50", "engineering science 50", "electrical engineering 50", "electrical and computer engineering 50", "intro electrical engineering", "introduction to electrical engineering", "introductory electrical engineering"],
        ["Math 23 (Linear Algebra and Real Analysis)", "mathematics 23", "maths 23", "math 23a", "mathematics 23a", "maths 23a", "math 23b", "mathematics 23b", "maths 23b", "math 23c", "mathematics 23c", "maths 23c", "linear algebra and real analysis"],
        ["Applied Math 22a (Solving and Optimizing)", "am 22a", "applied mathematics 22a", "apmth 22a", "apmath 22a", "am 22", "applied math 22", "applied mathematics 22", "apmth 22", "apmath 22", "am 22b", "applied math 22b", "applied mathematics 22b", "apmth 22b", "apmath 22b", "am 21a", "applied math 21a", "applied mathematics 21a", "apmth 21a", "apmath 21a", "am 21b", "applied math 21b", "applied mathematics 21b", "apmth 21b", "apmath 21b", "am 21", "applied math 21", "applied mathematics 21", "apmth 21", "apmath 21", "solving and optimizing", "integrating and approximating"],
        ["Gov 10 (Foundations of Political Theory)", "government 10", "govt 10", "foundations of political theory", "foundations of political thought", "political theory", "political thought", "intro political theory", "introduction to political theory", "introductory political theory", "intro political thought", "introduction to political thought", "introductory political thought"],
        ["Anime as Global Popular Culture (Gen Ed 1042)", "gen ed 1042", "general education 1042", "anime"],
        ["Rationality (Gen Ed 1066)", "gen ed 1066", "general education 1066", "pinkers rationality", "pinker rationality"],
        ["Positive Psychology (Psychology 1504)", "psych 1504", "psychology 1504", "psy 1504", "positive psych", "pos psych"],
        ["Fairy Tale, Myth, and Fantasy Literature (Folk & Myth 128)", "fairy tales", "fairy tale", "fairy tales and fantasy literature", "fairy tales and childrens literature", "folklore and mythology 128", "folk and myth 128", "tatars fairy tales", "tatar fairy tales"],
        ["The Magic of Numbers (Quantitative Reasoning 28)", "qr 28", "quantitative reasoning 28"],
        ["Rice Paddies (Fairbank and Reischauer's East Asia survey)", "rice paddy", "history of east asian civilization", "east asian civilization", "east asian civilizations", "soc sci 11", "social sciences 11"]
      ],
      concentrator: [
        ["Math Ma and Mb (Introduction to Functions and Calculus)", "math ma", "math mb", "mathematics ma", "mathematics mb", "math ma5", "functions and calculus", "intro functions and calculus", "introduction to functions and calculus", "introductory functions and calculus"],
        ["CS 1200 (Intro to Algorithms, Computability, and Complexity; formerly CS 120)", "compsci 1200", "computer science 1200", "cs 120", "compsci 120", "computer science 120", "algorithms and their limitations", "intro algorithms and their limitations", "introduction to algorithms and their limitations", "introductory algorithms and their limitations", "intro algorithms", "introduction to algorithms", "introductory algorithms"],
        ["CS 1090 (Data Science 1 and 2; formerly CS 109a/b)", "compsci 1090", "computer science 1090", "cs 1090a", "compsci 1090a", "computer science 1090a", "cs 1090b", "compsci 1090b", "computer science 1090b", "cs 109", "compsci 109", "computer science 109", "cs 109a", "compsci 109a", "computer science 109a", "cs 109b", "compsci 109b", "computer science 109b", "stat 109", "stats 109", "statistics 109", "stat 109a", "stats 109a", "statistics 109a", "stat 109b", "stats 109b", "statistics 109b", "ac 209", "ac 209a", "ac 209b", "data science", "data science 1", "data science 2", "intro data science", "introduction to data science", "introductory data science"],
        ["CS 1810 (Machine Learning; formerly CS 181)", "compsci 1810", "computer science 1810", "cs 181", "compsci 181", "computer science 181", "machine learning", "intro machine learning", "introduction to machine learning", "introductory machine learning"],
        ["CS 1820 (Artificial Intelligence; formerly CS 182)", "compsci 1820", "computer science 1820", "cs 182", "compsci 182", "computer science 182", "planning and learning methods in ai", "artificial intelligence", "intro artificial intelligence", "introduction to artificial intelligence", "introductory artificial intelligence"],
        ["CS 20 (Discrete Mathematics for Computer Science)", "compsci 20", "computer science 20", "discrete mathematics for computer science", "discrete math for computer science", "discrete mathematics", "discrete math", "discrete"],
        ["Physics 16 (Mechanics and Special Relativity)", "phys 16", "mechanics and special relativity"],
        ["LPS A (Life and Physical Sciences A)", "lps", "life and physical sciences a", "life and physical sciences", "foundational chemistry and biology"],
        ["PS 11 (Foundations and Frontiers of Modern Chemistry)", "phys sci 11", "physical sciences 11", "physical science 11", "physci 11", "foundations and frontiers of modern chemistry", "general chemistry", "gen chem", "general chem", "intro chem", "introduction to chem", "introductory chem", "intro chemistry", "introduction to chemistry", "introductory chemistry"],
        ["Chem 20 (Organic Chemistry)", "chemistry 20"],
        ["Ec 1010 (Intermediate Micro and Macro: 1010a, 1010b)", "econ 1010", "economics 1010", "ec 1010a", "econ 1010a", "economics 1010a", "ec 1010b", "econ 1010b", "economics 1010b", "intermediate micro", "intermediate macro", "intermediate microeconomics", "intermediate macroeconomics", "intermediate theory", "intermediate economics"],
        ["Ec 970 (the economics sophomore tutorial)", "econ 970", "economics 970", "economics sophomore tutorial", "econ sophomore tutorial", "ec sophomore tutorial", "econ tutorial", "economics tutorial", "sophomore tutorial"],
        ["Ec 50 (Using Big Data to Solve Economic and Social Problems)", "econ 50", "economics 50", "ec 50a", "econ 50a", "economics 50a", "ec 1152", "econ 1152", "economics 1152", "using big data to solve economic and social problems", "using big data", "big data", "chetty", "chettys class"],
        ["Gov 50 (Data Science for the Social Sciences)", "government 50", "govt 50", "data science for the social sciences"],
        ["Gov 97 (the Government sophomore tutorial)", "government 97", "govt 97", "government sophomore tutorial", "gov sophomore tutorial", "sophomore tutorial in government", "gov tutorial", "government tutorial"],
        ["Social Studies 10 (Introduction to Social Studies)", "ss 10", "soc stud 10", "soc studies 10", "socstd 10", "social studies 10a", "ss 10a", "soc stud 10a", "soc studies 10a", "socstd 10a", "social studies 10b", "ss 10b", "soc stud 10b", "soc studies 10b", "socstd 10b", "social studies sophomore tutorial", "social studies tutorial", "intro social studies", "introduction to social studies", "introductory social studies"],
        ["Neuro 80 (Neurobiology of Behavior)", "neuroscience 80", "mcb 80", "molecular and cellular biology 80", "neurobiology of behavior", "neurobiology", "neurobio", "intro neuro", "introduction to neuro", "introductory neuro", "intro neuroscience", "introduction to neuroscience", "introductory neuroscience", "intro neurobiology", "introduction to neurobiology", "introductory neurobiology"],
        ["Classical Chinese Ethical and Political Theory (Gen Ed 1091)", "gen ed 1091", "general education 1091", "er 18", "ethical reasoning 18", "chinese philosophy", "classical chinese philosophy", "chinese phil", "chinese ethical and political theory", "classical chinese ethics", "chinese ethics", "puett", "puetts class", "puetts chinese philosophy"],
        ["Tech Ethics (Gen Ed 1058)", "gen ed 1058", "general education 1058", "tech ethics ai biotech and the future of human nature", "technology ethics", "sandels tech ethics"],
        ["Gov 30 (American Government)", "government 30", "govt 30", "american government", "american government a new perspective", "american politics", "intro american government", "introduction to american government", "introductory american government", "intro american politics", "introduction to american politics", "introductory american politics"],
        ["Gov 40 (International Conflict and Cooperation)", "government 40", "govt 40", "international conflict and cooperation", "international conflict and cooperation in the modern world", "international relations", "intro international relations", "introduction to international relations", "introductory international relations"],
        ["Taylor Swift and Her World (English 183ts)", "taylor swift", "english 183ts"],
        ["Ec 1123 (Introduction to Econometrics)", "econ 1123", "economics 1123", "econometrics", "introduction to econometrics", "intro econometrics"]
      ],
      firstyear: [
        ["Math 1a (Introduction to Calculus)", "mathematics 1a", "maths 1a", "math 1", "mathematics 1", "maths 1", "calculus", "calc", "calculus 1", "calc 1", "intro calculus", "introduction to calculus", "introductory calculus", "intro calc", "introduction to calc", "introductory calc"],
        ["Math 1b (Integration, Series and Differential Equations)", "mathematics 1b", "maths 1b", "calculus 2", "calc 2", "integration series and differential equations", "calculus series and differential equations"],
        ["Math 22 (Vector Calculus and Linear Algebra)", "mathematics 22", "maths 22", "math 22a", "mathematics 22a", "maths 22a", "math 22b", "mathematics 22b", "maths 22b", "vector calculus and linear algebra"],
        ["Math 25 (Theoretical Linear Algebra and Real Analysis)", "mathematics 25", "maths 25", "math 25a", "mathematics 25a", "maths 25a", "math 25b", "mathematics 25b", "maths 25b", "theoretical linear algebra and real analysis", "honors linear algebra and real analysis"],
        ["CS 51 (Abstraction and Design in Computation)", "compsci 51", "computer science 51", "abstraction and design in computation", "abstraction and design"],
        ["CS 61 (Systems Programming and Machine Organization)", "compsci 61", "computer science 61", "systems programming and machine organization", "systems programming"],
        ["CS 1210 (Theoretical Computer Science; formerly CS 121)", "compsci 1210", "computer science 1210", "cs 121", "compsci 121", "computer science 121", "theoretical computer science", "theoretical cs", "theory of computation", "intro theoretical computer science", "introduction to theoretical computer science", "introductory theoretical computer science", "intro theoretical cs", "introduction to theoretical cs", "introductory theoretical cs", "intro theory of computation", "introduction to theory of computation", "introductory theory of computation"],
        ["CS 1240 (Data Structures and Algorithms; formerly CS 124)", "compsci 1240", "computer science 1240", "cs 124", "compsci 124", "computer science 124", "data structures and algorithms", "algorithms and data structures", "data structures", "algorithms", "algo", "algos"],
        ["Stat 111 (Introduction to Theoretical Statistics)", "stats 111", "statistics 111", "statistical inference", "inference", "intro statistical inference", "introduction to statistical inference", "introductory statistical inference", "intro inference", "introduction to inference", "introductory inference"],
        ["Stat 104 (Quantitative Methods for Economics)", "stats 104", "statistics 104", "quantitative methods for economics", "introduction to quantitative methods for economics", "intro to quantitative methods for economics"],
        ["Chem 17 (Principles of Organic Chemistry)", "chemistry 17", "principles of organic chemistry", "organic chemistry", "organic chem", "orgo", "ochem", "orgo 1"],
        ["Chem 27 (Organic Chemistry of Life)", "chemistry 27", "organic chemistry of life", "orgo 2"],
        ["Gov 20 (Foundations of Comparative Politics)", "government 20", "govt 20", "foundations of comparative politics", "comparative politics", "intro comparative politics", "introduction to comparative politics", "introductory comparative politics"],
        ["Psych 1 (Introduction to Psychological Science)", "psychology 1", "psy 1", "psychological science", "sls 20", "science of living systems 20", "intro psychological science", "introduction to psychological science", "introductory psychological science", "intro psychology", "introduction to psychology", "introductory psychology", "intro psych", "introduction to psych", "introductory psych"],
        ["Hum 10 (A Humanities Colloquium)", "humanities 10", "human 10", "hum 10a", "humanities 10a", "human 10a", "hum 10b", "humanities 10b", "human 10b", "humanities colloquium", "a humanities colloquium", "humanities colloquium from homer to joyce"],
        ["Science and Cooking (Gen Ed 1104)", "gen ed 1104", "general education 1104", "cooking", "science and cooking from haute cuisine", "spu 27", "science of the physical universe 27", "sci and cooking"],
        ["Physics 15 (15a, 15b and 15c)", "phys 15", "physics 15a", "phys 15a", "physics 15b", "phys 15b", "physics 15c", "phys 15c", "introductory mechanics and relativity", "introductory electromagnetism", "wave phenomena"],
        ["The Ancient Greek Hero (Gen Ed 1074)", "gen ed 1074", "general education 1074", "greek hero", "greek heroes", "ancient greek heroes", "heroes for zeroes", "heroes for zeros", "heroes", "hero", "cb 22", "culture and belief 22", "concept of the hero in greek civilization", "the concept of the hero", "the ancient greek hero in 24 hours"],
        ["Sleep (Gen Ed 1038)", "gen ed 1038", "general education 1038", "science of sleep"]
      ],
      tourist: [
        ["CS50 (Introduction to Computer Science)", "compsci 50", "computer science 50", "cs fifty", "cs50x", "intro cs", "intro computer science", "introduction to computer science", "introductory computer science", "intro compsci", "introduction to compsci", "introductory compsci"],
        ["Ec 10 (Principles of Economics)", "econ 10", "economics 10", "ec 10a", "econ 10a", "economics 10a", "ec 10b", "econ 10b", "economics 10b", "principles of economics", "principles of econ", "social analysis 10", "sa 10", "intro economics", "introduction to economics", "introductory economics", "intro econ", "introduction to econ", "introductory econ"],
        ["Justice (Gen Ed 1200)", "gen ed 1200", "general education 1200", "moral reasoning 22", "mr 22", "ethical reasoning 22", "er 22", "sandel", "sandels justice", "sandel justice", "justice with michael sandel", "justice with sandel", "justice ethical reasoning in polarized times", "justice whats the right thing to do"],
        ["Stat 110 (Introduction to Probability)", "stats 110", "statistics 110", "probability", "intro probability", "introduction to probability", "introductory probability"],
        ["Expos 20 (Expository Writing)", "expository writing 20", "expos", "expository writing"],
        ["LS 1a (Life Sciences 1a)", "life sci 1a", "life sciences 1a", "life science 1a", "ls 1", "life sci 1", "life sciences 1", "life science 1", "intro bio", "introduction to bio", "introductory bio", "intro biology", "introduction to biology", "introductory biology", "intro life sciences", "introduction to life sciences", "introductory life sciences", "intro life sci", "introduction to life sci", "introductory life sci"],
        ["LS 1b (Life Sciences 1b)", "life sci 1b", "life sciences 1b", "life science 1b"],
        ["Math 21a (Multivariable Calculus)", "mathematics 21a", "maths 21a", "math 21", "mathematics 21", "maths 21", "multivariable calculus", "multivariable calc", "multivariable", "multivar", "multi", "multi calc", "multivariate calculus"],
        ["Math 21b (Linear Algebra and Differential Equations)", "mathematics 21b", "maths 21b", "linear algebra and differential equations", "linear algebra", "lin alg"]
      ],
      clever: [
        ["Math 55", "mathematics 55", "maths 55", "math 55a", "mathematics 55a", "maths 55a", "math 55b", "mathematics 55b", "maths 55b", "honors abstract algebra", "honors real and complex analysis", "studies in algebra and group theory", "studies in real and complex analysis"]
      ]
    }
  },

  {
    id: "languages",
    prompt: "Name a language you can study at Harvard.",
    short: "Language",
    strip: ["language"],
    veritasNote: "Harvard hired its first preceptor in Tagalog (Filipino) in 2023, and classes began that fall.",
    answers: {
      veritas: [["Tagalog", "filipino"]],
      deepcut: [
        "Akkadian", "Sumerian", ["Egyptian", "ancient egyptian", "hieroglyphs", "middle egyptian"],
        "Coptic", "Syriac", "Aramaic", "Ugaritic", "Hittite",
        ["Old Church Slavonic", "ocs", "old church slavic"], "Manchu", "Mongolian", "Uyghur",
        ["Classical Chinese", "literary chinese"], "Pali", ["Welsh", "middle welsh"], "Old Irish",
        ["Scottish Gaelic", "scots gaelic"], ["Old Norse", "old icelandic"], ["Gikuyu", "kikuyu"],
        ["Xhosa", "isixhosa"], "Afrikaans", "Somali", "Kinyarwanda",
        ["Bosnian/Croatian/Serbian", "bcs", "serbian", "croatian", "bosnian", "serbo-croatian"],
        "Shona", ["Jamaican Patois", "patois", "jamaican"], "Albanian", ["Chaghatay", "chagatay"],
        "Gullah"
      ],
      concentrator: [
        ["Hindi-Urdu", "hindi", "urdu"], ["Swahili", "kiswahili"], "Sanskrit",
        ["Turkish", "ottoman turkish"], ["Persian", "farsi"], "Vietnamese", "Thai", "Polish",
        "Yiddish", "Swedish", ["Modern Greek", "greek"], "Cantonese",
        ["Indonesian", "bahasa indonesia", "bahasa"], "Ukrainian", "Czech", "Yoruba",
        ["Irish", "modern irish", "irish gaelic", "gaelic"], "Tibetan", ["Bengali", "bangla"],
        "Tamil", "Nepali", "Catalan", "Armenian", ["Haitian Creole", "kreyol", "haitian", "creole"],
        ["Twi", "akan"], ["Zulu", "isizulu"], "Igbo", "Amharic", "Hausa", "Wolof",
        ["Old English", "anglo-saxon"]
      ],
      firstyear: [
        "German", "Italian", "Latin", "Japanese", "Korean", "Arabic", "Russian", "Portuguese",
        ["Hebrew", "modern hebrew", "biblical hebrew", "classical hebrew"],
        ["Ancient Greek", "classical greek"], ["American Sign Language", "asl", "sign language"]
      ],
      tourist: ["Spanish", "French", ["Chinese", "mandarin", "mandarin chinese"]],
      clever: []
    }
  },

  {
    id: "prizes",
    prompt: "Name a prize, honor or fellowship Harvard undergraduates compete for.",
    short: "Prize or fellowship",
    strip: ["prize", "scholarship", "fellowship", "scholar", "scholars", "award"],
    veritasNote: "The Sophia Freund Prize goes each year to the highest-ranking graduating senior, or seniors: the top grades in the class.",
    answers: {
      veritas: [["Sophia Freund Prize", "freund"]],
      deepcut: [
        ["Fay Prize", "captain jonathan fay prize"], "Bowdoin Prize",
        ["Boylston Prize", "boylston prizes for elocution"],
        ["Wendell Prize", "jacob wendell scholarship prize"], "Ames Award",
        ["Sudler Prize", "louis sudler prize"],
        ["Michael C. Rockefeller Fellowship", "rockefeller", "michael rockefeller fellowship"],
        ["Sheldon Fellowship", "frederick sheldon traveling fellowship"], "Luce Scholars",
        ["Soros Fellowship", "pd soros", "paul and daisy soros"], "Hertz Fellowship",
        ["NSF Graduate Research Fellowship", "nsf", "nsf grfp", "grfp"], "Beinecke Scholarship",
        ["Yenching Scholars", "yenching academy"], ["Senior 48", "senior forty-eight"],
        ["Mellon Mays Undergraduate Fellowship", "mellon mays", "mmuf"],
        ["Commencement oration", "latin oration", "latin salutatory", "senior english oration"],
        "Boren Scholarship", ["Critical Language Scholarship", "cls"], "Gilman Scholarship",
        "Udall Scholarship", ["Herchel Smith Harvard Scholarship", "herchel smith"],
        ["Le Baron Russell Briggs Prize", "briggs prize", "briggs traveling prize"]
      ],
      concentrator: [
        ["Hoopes Prize", "thomas t hoopes prize"], "Schwarzman Scholars",
        ["Gates Cambridge", "gates"], "Goldwater Scholarship", "Knight-Hennessy",
        "John Harvard Scholar", "Harvard College Scholar", ["Junior 24", "junior twenty-four"],
        ["Detur Book Prize", "detur"], ["class marshal", "first marshal", "senior class marshal"],
        ["Mitchell Scholarship", "george mitchell", "george j mitchell scholarship"],
        "Churchill Scholarship", ["PRISE", "program for research in science and engineering"]
      ],
      firstyear: [
        "Marshall Scholarship", ["Fulbright", "fulbright grant", "fulbright program"],
        "Truman Scholarship", ["magna cum laude", "magna"], "cum laude"
      ],
      tourist: ["Rhodes Scholarship", ["Phi Beta Kappa", "pbk"], ["summa cum laude", "summa"]],
      clever: []
    }
  },

  /* ---------- Food ---------- */

  {
    id: "dininghalls",
    prompt: "Name a Harvard dining hall or campus café, past or present.",
    short: "Dining hall or café",
    strip: ["dining", "hall", "house", "dhall", "d", "harvard"],
    veritasNote: "Until Annenberg opened in 1996, first-years ate in the Freshman Union, the building that is now the Barker Center.",
    answers: {
      veritas: [["Freshman Union", "harvard union", "frosh union", "freshmen union", "old union"]],
      deepcut: [
        ["Eliot Grille", "eliot grill", "inferno", "eliot inferno", "inferno grille"],
        ["Greenhouse Café (Science Center, closed 2016)", "greenhouse"], ["Loker Commons", "loker"],
        ["HKS Café (Kennedy School)", "hks", "kennedy school cafe", "kennedy school cafeteria", "kennedy school", "hks cafeteria", "cafe at hks"],
        ["HDS Commons (Divinity School)", "hds cafe", "divinity school cafe", "div school cafe", "divinity cafe", "swartz hall cafe", "divinity school commons", "divinity school", "div school", "hds"],
        ["Rock Café (Divinity School, former)", "rock", "rockefeller cafe"],
        ["Sebastian's Café (Chan School)", "sebastians", "sebastian", "sebastian cafe", "chan school cafe", "hsph cafe", "public health cafe", "school of public health cafe", "kresge cafe", "kresge cafeteria", "chan school", "hsph", "school of public health", "public health school"],
        ["Commons Café (Gutman, Ed School)", "gutman cafe", "gutman commons", "gutman", "cafe at gutman", "ed school cafe", "hgse cafe", "education school cafe", "ed school", "hgse", "education school"],
        ["Courtyard Café (Medical School)", "courtyard", "medical school cafe", "med school cafe", "hms cafe", "medical school", "med school", "hms"],
        ["Elements Café (Medical School)", "elements"],
        ["CGIS Café (closed 2020)", "cgis", "knafel cafe", "fisher family commons", "cgis knafel cafe"],
        ["Bauer Café (former)", "bauer", "bauer life sciences cafe", "bauer lab cafe"],
        ["Cronkhite (Graduate Center dining room)", "cronkhite cafe", "cronkhite graduate center", "cronkhite center", "cronkite"],
        "Randall Hall (dining hall from 1899)",
        ["The Inn at Harvard (swing House dining hall)", "the inn"],
        ["Swissbäkers (Smith Campus Center, former)", "swissbaker", "swiss bakery"],
        ["Whole Heart Provisions (Smith Campus Center, former)", "whole heart"],
        "Las Palmas (Smith Campus Center, former)",
        ["Kome (Smith Campus Center)", "kome sushi", "kome sushi and bowl"],
        ["Oggi Gourmet (Smith Campus Center)", "oggi"],
        "The Heights (Smith Campus Center, 2019-2020)",
        ["Jenny's Cafe (Harvard Art Museums)", "jennys", "jenny cafe", "art museum cafe", "art museums cafe", "ham cafe", "fogg cafe"]
      ],
      concentrator: [
        "Cabot Café", ["Dunster Grille", "dunster grill"],
        ["Winthrop Grille", "winthrop grill", "throp grille", "throp grill"],
        ["Quad Grille", "quad grill", "pfoho grille", "pfoho grill", "pforzheimer grille", "pforzheimer grill", "quad"],
        ["Cambridge Queen's Head", "queens head", "queens head pub", "cambridge queens head pub", "the pub", "queen head"],
        ["Café Gato Rojo", "gato rojo", "gato", "gato rojo cafe"],
        ["The Commons at Lehman Hall", "lehman hall", "lehman commons", "dudley cafe", "gsas commons", "gsas dining hall", "gsas cafe", "graduate dining hall", "dudley"],
        ["SEC Café", "sec", "science and engineering complex", "science and engineering complex cafe", "sec cafeteria", "seas cafe"],
        ["Northwest Café", "northwest", "northwest labs cafe", "northwest building cafe", "northwest labs", "nw cafe"],
        ["LISE Café (Buckminster's)", "lise", "buckminsters", "buckminster", "buckminsters cafe", "buckminster cafe", "bucky's"],
        ["Blackbird Doughnuts (Smith Campus Center)", "blackbird", "blackbird donuts"],
        "Bon Me (Smith Campus Center)", ["Saloniki (Smith Campus Center)", "saloniki greek"],
        ["Chauhaus (Design School)", "chauhaus cafe", "gsd cafe", "design school cafe", "gund hall cafe"],
        ["Harkness Commons (Law School)", "harkness", "the hark", "hark cafe", "harkness cafe", "harkness dining room", "law school dining hall", "law school cafe", "law school cafeteria", "hls dining hall", "hls cafe", "hls pub", "law school pub"],
        ["Spangler (Business School)", "spangler center", "spangler grille", "spangler grill", "spangler food court", "spangler cafeteria", "business school dining hall", "business school cafeteria", "hbs dining hall", "hbs cafeteria", "hbs cafe"]
      ],
      firstyear: [
        "Kirkland House", "Dunster House", "Mather House", "Currier House", "Cabot House",
        ["Pforzheimer House", "pfoho"],
        ["Lamont Café", "lamont", "lamcaf", "lamont library cafe", "lamont library"],
        ["Quincy Grille", "quincy grill"],
        ["Harvard Hillel (kosher dining hall)", "kosher dining hall", "rosovsky hall", "hillel kosher kitchen", "kosher kitchen"],
        ["Barker Café", "barker", "barker center", "barker center cafe"],
        ["Clover (Zimmer Hall, the former Science Center)", "clover food lab", "science center clover", "clover science center", "science center cafe", "zimmer hall cafe", "clover zimmer hall"],
        ["Pavement Coffeehouse (Smith Campus Center)", "pavement", "pavement coffee", "pavement cafe"]
      ],
      tourist: [
        ["Annenberg", "berg", "memorial hall", "mem hall", "freshman dining hall", "first-year dining hall"],
        "Quincy House", "Adams House", "Lowell House", "Eliot House", ["Winthrop House", "throp"],
        ["Leverett House", "lev"]
      ],
      clever: [["Fly-By", "fly-by lunch"]]
    }
  },

  {
    id: "hudsfood",
    prompt: "Name something on the menu in a Harvard dining hall.",
    short: "Dining hall food",
    strip: ["huds", "harvard", "bar", "station"],
    veritasNote: "Swai, a mild white fish, was a HUDS regular for years, turning up a few times in every four-week menu cycle.",
    answers: {
      veritas: [["Swai", "swai fish", "swai sandwich"]],
      deepcut: [
        ["Chickwich", "chickwiches", "chicken patty sandwich", "chickwhich", "chikwich"],
        ["Broccoli-stuffed chicken (Sunday brunch)", "broccoli chicken", "brunch chicken", "stuffed chicken", "brunch broccoli chicken", "broccoli cheese chicken", "broccoli stuffed chicken breast"],
        ["Mississippi mud squares", "mississippi mud", "mud squares", "mississippi mud square", "mississippi mud bars", "mississippi mud pie", "mud pie"],
        "Tiramisu", ["Beef stroganoff", "stroganoff"], ["Seitan", "seitan pepper sizzle"],
        ["Jackfruit burger", "jackfruit"], ["Palak paneer", "paneer", "saag paneer"],
        ["Pork belly bao", "bao", "bao bun", "bao buns", "pork belly", "hoisin pork belly", "hoisin braised pork belly", "pork bao"],
        ["Dan dan noodles", "dan dan"], ["Kimchi", "napa kimchi", "kimchee"],
        ["Eggs Benedict", "egg benedict", "benedict"], ["Plantains", "plantain", "fried plantains"],
        ["Boston baked beans", "baked beans"], ["Jerk chicken", "caribbean jerk chicken", "jerk"],
        ["Burritos", "burrito", "chicken tinga burrito", "chicken burrito"], "Naan"
      ],
      concentrator: [
        ["Nashville hot chicken sandwich", "nashville hot chicken", "nashville hot", "nashville chicken sandwich", "nashville chicken", "hot chicken sandwich", "nashville"],
        "Popcorn chicken",
        ["Fried chicken", "fried buttermilk chicken", "buttermilk fried chicken", "buttermilk chicken"],
        ["Chicken tikka masala", "tikka masala", "chicken tikka", "tikka"], "Butter chicken",
        ["Orange chicken", "orange ginger chicken"],
        ["Chicken wings", "wings", "smokey chicken wings", "buffalo wings"],
        ["Sweet potato fries", "sweet potato fry"], ["Tater tots", "tots", "tater tot"],
        "Garlic bread", ["Mashed potatoes", "mashed potato", "garlic mashed potatoes", "mashed"],
        ["Carnival cookie", "carnival cookies", "m&m cookie", "m&m cookies"],
        ["Tres leches cake", "tres leches", "tres leche cake", "tres leche"],
        ["Boom Boom sauce", "boom sauce", "boom boom", "boom"],
        ["Potstickers", "potsticker", "dumplings", "dumpling", "edamame potstickers", "pork potstickers", "chicken potstickers", "gyoza"],
        ["Korean beef bulgogi", "bulgogi", "beef bulgogi", "korean beef", "korean bbq"],
        ["Pad thai", "shrimp pad thai", "tofu pad thai"],
        ["Stir-fry", "chicken stir fry", "stir fry vegetables", "veggie stir fry"],
        ["Chili", "beef chili", "vegetarian chili", "veggie chili", "three bean chili", "chilli"],
        ["Cornbread", "buttermilk cornbread"], "Falafel", ["Salmon", "tandoori salmon"],
        ["Meatballs", "meatball", "meatballs in marinara", "meatball sub", "spaghetti and meatballs"],
        ["Tomato basil raviolini soup", "tomato basil soup", "tomato soup", "ravioli soup", "tomato ravioli soup", "tomato basil ravioli", "tomato basil", "raviolini soup"],
        ["Smoothies", "smoothie", "fruit smoothie"],
        ["Avocado", "avocados", "sliced avocado", "avocado toast", "guacamole", "guac"],
        ["Roast turkey", "turkey", "roast turkey breast", "turkey breast", "turkey dinner", "thanksgiving dinner", "turkey and stuffing"],
        ["Barbecue (ribs)", "bbq", "ribs", "brisket", "pulled pork", "bbq chicken", "bbq ribs", "beef brisket", "bbq brisket", "honey glazed ribs", "bbq pulled pork"],
        ["Lasagna", "lasagne", "vegetable lasagna"], "Cheesecake"
      ],
      firstyear: [
        ["General Gao's chicken", "general gao", "general gaos", "general gao chicken", "general tso", "general tsos", "general tso chicken", "general tsos chicken", "gen gao", "gen gaos chicken", "gen gao chicken", "general gau", "general gaus chicken", "general gau chicken", "general tsos tofu", "general gaos tofu", "general tso tofu", "general gao tofu", "generals chicken", "gao", "tso", "gaos"],
        ["Veritaffle", "veritaffles", "veritas waffle", "veritas waffles", "veritawaffle", "shield waffle", "crest waffle", "veritas waffle iron", "veritafle"],
        ["Soft serve (fro-yo)", "froyo", "frozen yogurt", "soft serve ice cream", "froyo machine"],
        ["Ice cream (Sunday sundae bar)", "sundae", "sundaes", "sunday sundae", "sundae sunday", "ice cream sundae", "hot fudge sundae"],
        ["Waffles", "waffle", "belgian waffle", "belgian waffles", "malted waffles"],
        ["Pancakes", "pancake", "chocolate chip pancakes"], "French toast",
        ["Chicken tenders", "chicken fingers", "tenders", "tendies", "chicken tendies", "chicken strips", "chicken nuggets", "nuggets", "chicken tender", "chicken finger"],
        ["Mac and cheese", "macaroni and cheese", "mac n cheese", "mac", "macaroni", "buffalo chicken mac and cheese", "vegan mac and cheese"],
        ["Grilled cheese", "grilled cheese sandwich", "french onion grilled cheese"],
        ["Quesadilla", "quesadillas", "cheese quesadilla", "chicken quesadilla", "beef fajita quesadilla", "quesadila"],
        ["Hot dogs", "hot dog", "frankfurter"],
        ["Cookies", "cookie", "chocolate chip cookie", "chocolate chip cookies", "oatmeal raisin cookie", "oatmeal raisin cookies", "sugar cookie", "sugar cookies", "double chocolate chip cookies"],
        ["Cake", "salted caramel cake", "strawberry cream cake", "carrot cake"],
        ["Tofu", "sesame tofu", "tofu with sesame glaze", "tofu scramble", "scrambled tofu", "grilled tofu"],
        ["PB&J", "peanut butter and jelly", "peanut butter", "peanut butter sandwich", "peanut butter and jelly sandwich", "sunbutter", "sunbutter and jelly", "jelly", "pb"],
        ["Yogurt and granola", "yogurt", "granola", "greek yogurt", "chobani", "yogurt parfait", "parfait", "plain yogurt", "soy yogurt", "yoghurt"],
        ["Oatmeal", "steel cut oatmeal", "steel cut oats", "oats", "overnight oats", "overnight oatmeal"],
        ["Clam chowder", "new england clam chowder", "chowder", "clam chowda", "chowda", "seafood chowder"],
        ["Catch of the day (Red's Best local fish)", "fish", "fresh catch", "reds best", "reds best fresh catch", "reds best catch", "locally caught fish", "local fish", "fresh fish", "fish and chips", "fried fish", "fish friday", "fish fridays", "battered fish", "cod", "haddock", "pollock", "white fish", "catch of the week", "catch"],
        ["Chicken parm", "chicken parmesan", "chicken parmigiana", "chicken parmesean", "chicken parma"],
        ["Bacon and sausage", "bacon", "sausage", "turkey bacon", "breakfast sausage", "pork sausage", "chicken sausage", "sausage links", "sausage patty", "sausages"],
        ["Breakfast pastries (muffins, croissants, donuts)", "pastries", "pastry", "muffin", "muffins", "croissant", "croissants", "donut", "donuts", "doughnut", "doughnuts", "cinnamon roll", "cinnamon rolls", "scone", "scones", "danish", "beignet", "beignets", "glazed donut"],
        ["Breakfast potatoes (home fries, hash browns)", "home fries", "hash browns", "home fried potatoes", "hash brown", "potatoes"],
        ["Hummus", "hummus and pita", "pita", "humus"],
        ["Vegetables", "veggies", "vegetable", "broccoli", "steamed broccoli", "brussels sprouts", "green beans", "roasted vegetables", "steamed vegetables", "corn", "spinach", "carrots", "kale", "cauliflower", "squash", "zucchini", "peas"],
        ["Beans and lentils", "beans", "black beans", "refried beans", "pinto beans", "lentils", "chickpeas", "rice and beans", "lentil"],
        ["Tacos", "taco", "taco meat", "beef tacos"],
        ["Milk", "soy milk", "oat milk", "chocolate milk", "skim milk"],
        ["Juice and soda", "juice", "soda", "orange juice", "oj", "apple juice", "cranberry juice", "coke", "diet coke", "soft drinks", "fountain soda", "seltzer", "sparkling water"],
        ["Brownies", "brownie"], ["Pie", "pecan pie", "pumpkin pie"],
        ["Veggie burger", "vegetarian burger", "vegan burger", "plant based burger", "black bean burger", "veggie patty"]
      ],
      tourist: [
        ["Pizza", "cheese pizza", "pepperoni pizza", "flatbread pizza"],
        ["Pasta", "spaghetti", "penne", "cavatappi", "pasta with marinara", "marinara", "alfredo", "pasta alfredo", "chicken alfredo", "whole grain pasta", "noodles", "pasta and sauce", "ravioli", "cheese ravioli"],
        ["Salad bar", "salads", "caesar salad", "greens and grains", "greens n grains", "lettuce", "quinoa"],
        ["Grilled chicken", "chicken", "grilled chicken breast", "chicken breast", "halal chicken", "grilled chicken thigh", "chicken thigh", "chicken sandwich", "grilled chicken sandwich"],
        ["Burgers", "burger", "hamburger", "hamburgers", "cheeseburger", "cheeseburgers", "grilled burger", "beef burger", "halal burger"],
        ["French fries", "fries", "french fry", "waffle fries", "potato wedges"],
        ["Cereal", "cold cereal", "cheerios", "apple zings"],
        ["Bagels and toast", "bagel", "bagels", "bagel and cream cheese", "everything bagel", "plain bagel", "cream cheese", "toast", "bread"],
        ["Eggs", "egg", "scrambled eggs", "hard boiled eggs", "hard boiled egg", "fried egg", "fried eggs", "omelet", "omelette", "omelets", "omelettes", "eggs to order", "egg whites", "scrambled egg", "frittata"],
        ["Deli sandwiches", "deli sandwich", "sandwich", "sandwiches", "deli", "turkey sandwich", "ham sandwich", "panini", "cold cuts", "tuna salad", "tuna", "chicken salad", "tuna sandwich", "sub", "wrap"],
        ["Soup", "soup of the day", "soups", "chicken noodle soup", "chicken soup", "broccoli cheddar soup", "lentil soup", "black bean soup", "italian meatball soup", "kale soup", "lasagna soup", "buffalo chicken soup"],
        ["Rice", "brown rice", "white rice", "jasmine rice", "basmati rice", "sticky rice", "fried rice", "yellow rice"],
        ["Fruit", "fresh fruit", "banana", "bananas", "apple", "apples", "orange", "oranges", "fruit salad", "kiwi", "grapefruit", "pear", "strawberries", "blueberries"],
        ["Coffee and tea", "coffee", "tea", "decaf", "decaf coffee", "iced coffee", "hot tea", "herbal tea", "hot chocolate", "hot cocoa", "cocoa"]
      ],
      clever: [
        ["Red spiced chicken", "red spice chicken", "halal red spiced chicken", "red spiced chicken breast", "red chicken", "red spiced", "red spice"]
      ]
    }
  },

  {
    id: "squareeats",
    prompt: "Name a place to eat or drink in Harvard Square, past or present.",
    short: "Harvard Square eats",
    strip: [],
    veritasNote: "The Tasty, a tiny lunch counter, stood at the heart of the Square from 1916 to 1997 and has a cameo in Good Will Hunting.",
    answers: {
      veritas: [["The Tasty", "tasty sandwich shop"]],
      deepcut: [
        ["Yenching Restaurant", "yenching"], "Finale", "Tealuxe", "Casablanca",
        ["Upstairs on the Square", "upstairs", "upstairs at the pudding"],
        ["Herrell's", "herrells ice cream"], ["Toscanini's", "toscis"],
        ["Tommy's House of Pizza", "tommys"], "Elsie's", "The Wursthaus", "Cafe of India", "Rialto",
        "Sandrine's", "Night Market", "Parsnip", ["Park", "park restaurant"],
        ["Beat Brasserie", "beat hotel", "beat brew hall"], "First Printer",
        ["Pizzeria Regina", "regina"], "Crazy Dough's", "Tory Row",
        ["Cambridge 1", "cambridge one"], "En Boca", "Les Sablons", "Takemura", "Sabra Grill",
        ["Leo's Place", "leos"], "Cafe Sushi", ["Zoe's", "zoes diner"], ["Oggi Gourmet", "oggi"],
        "Pinkberry", "Flat Patties", "Arrow Street Crepes", "The Red House", "Tommy Doyle's",
        "Noir", ["Legal Sea Foods", "legal"], "Chutney's", ["Kennedy's on the Square", "kennedys"],
        ["Hi-Rise Bread Company", "hi-rise", "hi rise bakery"],
        ["Om", "om restaurant", "om restaurant and lounge"], ["Dado Tea", "dado"]
      ],
      concentrator: [
        ["Le's", "pho pasteur"], ["Spice", "spice thai"], ["Nine Tastes", "9 tastes"],
        "The Maharaja", "Source", "Alden & Harlow", "Harvest", "Toscano", "The Sinclair",
        "Daedalus", ["Grafton Street", "grafton street pub", "grafton"], ["Mike's Pastry", "mikes"],
        ["L.A. Burdick", "burdick", "burdicks"], ["Henrietta's Table", "henriettas"], "Regattabar",
        ["Shay's", "shays pub"], ["Whitney's", "whitneys cafe"], ["Hourly Oyster House", "hourly"],
        ["The Longfellow Bar", "longfellow"], "Orinoco", "Wusong Road",
        ["Black Sheep Bagel", "black sheep"], "Bluestone Lane", "Kung Fu Tea", "Gong cha",
        ["Peet's", "peets coffee"], ["Otto", "otto pizza"], "Milk Bar", ["Darwin's", "darwins ltd"],
        ["Crema Cafe", "crema"], ["Au Bon Pain", "abp"], ["Border Cafe", "border"],
        ["Cafe Pamplona", "pamplona"], ["Algiers", "cafe algiers", "algiers coffee house"],
        "Cardullo's", "Pokeworks", "Bon Me", "b.good", ["Lizzy's", "lizzys ice cream"], "Amorino",
        "Ben & Jerry's", "Boloco", "Qdoba", "Wagamama", ["Uno", "pizzeria uno", "unos"],
        "Bertucci's", "Fire + Ice",
        ["John Harvard's Brew House", "john harvards", "john harvard's brewery"], "Pura Vida",
        "About Thyme", "Cambridge Common (restaurant)"
      ],
      firstyear: [
        ["Mr. Bartley's", "bartleys", "bartley's burger cottage", "mr bartleys burger cottage"],
        "Tasty Burger", ["Hong Kong", "the kong", "hong kong restaurant"],
        ["Insomnia Cookies", "insomnia"], "Berryline", "J.P. Licks",
        ["Blue Bottle", "blue bottle coffee"], "Zinneken's", "Saloniki",
        ["Russell House Tavern", "russell house"], ["Grendel's Den", "grendels"],
        ["Charlie's Kitchen", "charlies"], "Life Alive", "Sweetgreen", "Chipotle",
        ["Joe's Pizza", "joes"], ["Flour", "flour bakery"], ["Clover", "clover food lab"],
        "Shake Shack", "Starbucks", ["Dunkin'", "dunkin donuts", "dunks"],
        ["Santouka", "hokkaido ramen santouka"], "Bonchon", "Cava"
      ],
      tourist: [
        ["Felipe's", "felipes taqueria"], ["Pinocchio's", "nochs", "pinocchios pizza"],
        ["El Jefe's", "jefes", "el jefes taqueria"], ["Tatte", "tatte bakery"]
      ],
      clever: []
    }
  },

  /* ---------- Student life ---------- */

  {
    id: "finalclubs",
    prompt: "Name a final club.",
    short: "Final club",
    strip: ["club"],
    veritasNote: "In The Social Network, the Phoenix-S.K. is the final club that punches Eduardo Saverin.",
    answers: {
      veritas: [["Phoenix-S.K.", "phoenix", "px", "sk"]],
      deepcut: ["La Vie", ["Sablière", "sab", "sabliere society"], "Seneca"],
      concentrator: ["Bee", ["Isis", "ic"], "Pleiades"],
      firstyear: ["Fly", "Spee", "Fox", "Owl", "Delphic", "A.D."],
      tourist: [["Porcellian", "porc", "pc"]],
      clever: []
    }
  },

  {
    id: "sports",
    prompt: "Name a Harvard varsity sport.",
    short: "Varsity sport",
    strip: ["mens", "womens", "men", "women", "team", "varsity"],
    veritasNote: "Harvard's sailors race out of the Harvard Sailing Center on the Charles River Basin.",
    answers: {
      veritas: ["Sailing"],
      deepcut: [],
      concentrator: ["Rugby", ["Skiing", "ski", "nordic skiing", "alpine skiing"]],
      firstyear: [
        "Volleyball", ["Cross Country", "xc"], "Wrestling", "Softball", "Fencing", "Field Hockey",
        "Golf", "Water Polo"
      ],
      tourist: [
        "Football", "Basketball", ["Ice Hockey", "hockey"], "Soccer",
        ["Crew", "rowing", "heavyweight crew", "lightweight crew", "heavyweight rowing", "lightweight rowing"],
        "Baseball", ["Lacrosse", "lax"], "Tennis",
        ["Swimming and Diving", "swimming", "diving", "swim", "swim and dive"],
        ["Track and Field", "track", "indoor track", "outdoor track"]
      ],
      clever: ["Squash"]
    }
  },

  {
    id: "publications",
    prompt: "Name a Harvard publication.",
    short: "Publication",
    strip: ["harvard"],
    veritasNote: "The Harbus is the student newspaper of Harvard Business School.",
    answers: {
      veritas: ["The Harbus"],
      deepcut: [
        ["Harvard Educational Review", "her"], "Harvard Science Review",
        ["Harvard Law Record", "the record"], ["Harvard Data Science Review", "hdsr"],
        "Harvard Theological Review", ["Harvard Undergraduate Law Review", "hulr"],
        "Harvard Review of Philosophy", ["Harvard Journal of Law & Technology", "jolt"],
        ["Harvard Journal of Law & Public Policy", "hjlpp"],
        ["Harvard Civil Rights-Civil Liberties Law Review", "crcl"],
        ["Harvard Environmental Law Review", "helr"],
        ["Harvard Journal on Legislation", "harvard journal of legislation"],
        ["Harvard Journal of Law & Gender", "harvard women's law journal"],
        ["Harvard Kennedy School Review", "hks review"],
        ["Harvard Journal of Hispanic Policy", "hks journal of hispanic policy", "harvard kennedy school journal of hispanic policy", "hjhp", "hispanic policy journal"],
        ["Harvard Journal of African American Policy", "harvard african american policy journal", "harvard journal of african american public policy", "harvard kennedy school journal of african american policy", "african american policy review"],
        ["Asian American Policy Review", "harvard journal of asian american policy review", "aapr", "asian american policy journal"],
        ["Harvard Design Magazine", "hdm"], "Harvard Divinity Bulletin", "Harvard Asia Quarterly",
        "Harvard Public Health Magazine", "Harvard Medicine Magazine", "Harvard Law Bulletin",
        ["Harvard Business School Bulletin", "hbs bulletin", "hbs magazine", "hbs alumni bulletin", "harvard business school alumni bulletin"],
        ["HBS Working Knowledge", "working knowledge", "harvard business school working knowledge"],
        ["Harvard Health Publishing", "harvard health letter", "harvard health"],
        "The Harvard Ichthus", ["The Harvard Undergraduate Research Journal", "thurj"]
      ],
      concentrator: [
        ["Satire V", "satire five"], "The Harvard Salient", ["Harvard International Review", "hir"],
        "Harvard Review"
      ],
      firstyear: [
        "Harvard Gazette", "Harvard Magazine", ["The Harvard Independent", "indy"],
        ["Harvard Political Review", "hpr"],
        ["Fifteen Minutes", "fm", "fifteen minutes magazine", "15 minutes"]
      ],
      tourist: [
        "The Harvard Crimson", ["The Harvard Lampoon", "the poon", "harvard lampoon magazine"],
        ["Harvard Business Review", "hbr"], ["Harvard Law Review", "hlr"]
      ],
      clever: ["The Harvard Advocate"]
    }
  },

  {
    id: "traditions",
    prompt: "Name a Harvard student tradition.",
    short: "Tradition",
    strip: ["harvard", "house", "annual"],
    veritasNote: "At dawn on May Day, Lowell House residents gather on the Weeks Footbridge to waltz, with champagne and strawberries.",
    answers: {
      veritas: [
        ["May Day waltz on Weeks Bridge (Lowell)", "may day", "may day waltz", "lowell may day", "lowell may day waltz", "waltz on weeks bridge", "waltzing on weeks bridge", "weeks bridge waltz", "weeks footbridge waltz", "may day waltz on the weeks footbridge", "dawn waltz", "lowell waltz"]
      ],
      deepcut: [
        ["1812 Overture in the Lowell courtyard", "1812 overture", "1812", "lowell 1812 overture", "1812 overture with kazoos", "lowell 1812"],
        ["Arbella Ball (Winthrop)", "arbella", "arabella ball", "winthrop arbella ball", "winthrop formal", "winthrop spring formal"],
        ["Thropstock (Winthrop)", "winthrop thropstock"],
        ["'80s Dance (Leverett)", "eighties dance", "leverett 80s dance", "leverett eighties dance", "lev 80s dance", "80s time warp dance", "80s time warp"],
        ["IncestFest (Kirkland)", "kirkland incestfest"],
        ["Secret Santa week (Kirkland)", "secret santa", "kirkland secret santa", "kirkland secret santa week"],
        ["Field Day and exorcism (Quincy)", "field day", "quincy field day", "exorcism", "quincy exorcism", "quincy field day and exorcism"],
        ["Messiah Sing (Dunster)", "messiah", "dunster messiah sing", "dunster messiah", "messiah singalong"],
        ["Winter Feast (Adams)", "adams winter feast"],
        ["International Polar Bear Day (Pforzheimer)", "polar bear day", "pfoho polar bear day", "pforzheimer polar bear day"],
        ["Halloween organ recital (Memorial Church)", "midnight organ recital", "midnight halloween organ recital", "halloween organ concert", "organ recital", "organ concert", "spooky organ concert"],
        ["Harvard-Yale Football Concert (Glee Clubs)", "football concert", "harvard-yale concert", "glee club football concert", "harvard yale glee club concert", "glee club concert"],
        ["An Evening with Champions (Eliot)", "evening with champions", "eliot evening with champions", "ewc"],
        ["Latin Salutatory (Commencement)", "latin oration", "latin salutatory oration", "latin address", "latin speech", "latin commencement speech", "commencement latin oration"],
        ["The Sheriff calling Commencement to order", "sheriff", "sheriff of middlesex county", "sheriff of middlesex", "middlesex sheriff", "middlesex county sheriff", "sheriff calls commencement to order", "sheriff opening commencement", "sheriff at commencement", "pray give us order"],
        ["Ivy Oration (Class Day)", "ivy orator", "ivy speech", "class day ivy oration"],
        ["Phi Beta Kappa Literary Exercises", "literary exercises", "pbk literary exercises", "phi beta kappa exercises", "pbk exercises", "phi beta kappa oration", "pbk oration"],
        ["Stealing the Lampoon's ibis", "ibis", "stealing the ibis", "lampoon ibis", "ibis theft", "stealing the lampoon ibis", "crimson stealing the ibis", "crimson lampoon rivalry", "crimson vs lampoon", "crimson lampoon prank war", "lampoon ibis stealing"],
        ["Harvard Time (classes starting seven minutes late)", "seven minutes late", "7 minutes late", "seven minutes past the hour", "7 minutes past the hour", "seven minute grace period"],
        ["First Chance Dance", "first chance", "fcd"]
      ],
      concentrator: [
        "Ghungroo", ["Stein Club", "stein", "steins", "stein night"],
        ["Drag Night (Adams)", "adams drag night", "drag show", "adams drag show", "adams drag ball"],
        ["Fête (Eliot)", "eliot fete", "eliot formal", "eliot spring formal"],
        ["Heaven and Hell (Currier)", "currier heaven and hell", "heaven hell party"],
        ["Goat Roast (Dunster, goatless since 2019)", "dunster goat roast", "goat roast and petting zoo"],
        ["Glowell (Lowell)", "glowell party"],
        ["Sunday bell-ringing (Lowell)", "lowell bells", "bell ringing", "sunday bells", "russian bells", "lowell bell ringing", "ringing the lowell bells", "the bells", "klappermeisters"],
        ["Last Chance Dance", "last chance", "last chance to dance", "lcd"],
        ["Baccalaureate", "baccalaureate service", "bacc"],
        ["Harvard-Yale Regatta", "regatta", "the race", "harvard yale race", "harvard-yale boat race", "harvard-yale crew race", "boat race"],
        ["Straus Cup (House intramurals)", "intramurals", "intramural sports", "ims", "im sports"],
        ["Shopping week", "shopping period", "shopping", "course shopping", "shopping classes", "shopping week for classes"],
        ["Family Weekend", "junior family weekend", "junior parents weekend", "first-year family weekend", "first-year parents weekend", "freshman parents weekend", "freshman family weekend", "parents weekend", "jpw"],
        ["First-Year Faculty Dinner", "faculty dinner", "faculty dinners", "freshman faculty dinner"],
        ["Love Story screening (Crimson Key)", "love story", "crimson key love story", "watching love story", "love story showing", "love story movie night"],
        ["Comp (trying out for a club)", "comping", "comps", "the comp process", "comping clubs", "comp season", "crimson comp", "crimson comp process"],
        ["Punch (final club selection)", "punching", "punch season", "final club punch", "punch process", "getting punched"],
        ["Morning Prayers", "morning prayer", "memorial church morning prayers", "memchurch morning prayers"],
        ["Brain Break", "brain breaks"],
        ["House formals", "formal", "spring formal", "winter formal", "spring formals", "house formal season", "house dance", "house dances"],
        ["CS50 Fair", "cs50 hackathon", "cs50"], ["Senior Soirée", "senior soirees"]
      ],
      firstyear: [
        ["River Run", "river run shots", "river gods", "housing day eve"],
        ["Class Day", "class day exercises", "class day speaker", "senior class day"],
        ["Convocation", "first-year convocation", "freshman convocation"],
        ["Hasty Pudding Man and Woman of the Year", "hasty pudding", "woman of the year", "man of the year", "man and woman of the year", "hasty pudding woman of the year", "hasty pudding man of the year", "woman of the year parade", "hasty pudding parade", "hasty pudding roast", "pudding pot", "hasty pudding show", "hasty pudding theatricals"],
        ["Cultural Rhythms", "cultural rhythms festival", "cultural rhythm"],
        ["Arts First (now the Harvard Arts Festival)", "arts first festival", "harvard arts festival"],
        "Eleganza", "Datamatch", "Senior Week",
        ["First-Year Formal", "freshman formal", "freshmen formal", "frosh formal"],
        ["Visitas", "visitas weekend", "admitted students weekend", "prefrosh weekend"],
        "Crimson Jam", ["Mather Lather", "lather", "foam party", "mather foam party"],
        ["Lowell Tea", "tea", "tea at lowell", "thursday tea", "lowell thursday tea"],
        ["The three things to do before graduating", "three things", "3 things", "three things before you graduate", "three things to do before you graduate", "three things before graduation", "sex in the stacks", "sex in widener", "sex in the widener stacks"],
        ["Legally Blonde on the Widener steps", "legally blonde", "legally blonde screening", "watching legally blonde", "legally blonde movie night"]
      ],
      tourist: [
        ["Primal Scream", "primal", "primal scream run", "streaking", "naked run", "streaking the yard"],
        ["Housing Day", "housing", "dorm storm", "dorm storming", "storming the yard", "housing day videos", "housing day storm", "housing day yard storm", "housing day chants", "housing day shirts", "housing day letters"],
        ["The Game (Harvard-Yale)", "harvard yale", "harvard-yale game", "harvard yale football game", "harvard-yale football", "harvard vs yale", "harvard v yale", "harvard versus yale", "harvard-yale weekend", "h-y", "tailgate", "harvard yale tailgate", "the game tailgate"],
        ["Yardfest", "spring concert", "yardfest concert", "springfest"],
        ["Commencement", "graduation", "commencement exercises", "morning exercises", "commencement day", "graduation day"],
        ["John Harvard statue (tourists rub the foot)", "john harvard", "statue", "statue of three lies", "rubbing john harvard's foot", "rubbing the foot", "rub the foot", "rub john harvard's foot", "touching john harvard's foot", "touching the foot", "john harvard's foot", "john harvard foot", "rubbing john harvard's shoe", "john harvard's shoe", "rubbing the toe", "john harvard's toe", "rubbing the statue", "rubbing the statue's foot", "foot rub", "peeing on the statue", "peeing on john harvard", "pee on the statue"]
      ],
      clever: []
    }
  },

  {
    id: "slang",
    prompt: "Name a piece of Harvard slang.",
    short: "Harvard slang",
    strip: [],
    veritasNote: "Until 2018, classes ran on \"Harvard time\" and started seven minutes past the hour.",
    answers: {
      veritas: ["Harvard time"],
      deepcut: [
        "section kid", ["n+1", "n plus one", "n plus 1"], "walkthrough",
        ["swing housing", "swing space"], ["the Inn", "inn at harvard"], "Opening Days", "the Pit",
        "gov jock", "Yardling", "Quadling", "Straus Cup"
      ],
      concentrator: [
        ["PAF", "peer advising fellow"], "entryway", ["tutor", "resident tutor", "house tutor"],
        ["Faculty Dean", "faculty deans", "house master", "house masters"],
        ["HoCo", "house committee"], ["linking", "linking group"], ["quadded", "getting quadded"],
        ["Q Guide", "the q", "q scores", "cue guide"], "Crimson Cash", "BoardPlus", "HUID",
        "the SOCH", ["Noch's", "pinocchios"], ["the Kong", "hong kong"], ["Jefe's", "el jefes"],
        "Fly-By", "Visitas", ["FOP", "first-year outdoor program"], ["Stein Club", "stein"],
        "Datamatch", ["Ad Board", "administrative board"],
        ["HUA", "harvard undergraduate association", "uc", "undergraduate council"],
        ["Wigg", "wigglesworth"], ["Pfoho", "pforzheimer"], ["Lev", "leverett"],
        ["the Statue", "john harvard statue"], "Lamonster", "prefrosh", ["J-term", "wintersession"],
        ["LamCaf", "lamont cafe"], "the SEC", "Sidechat", "CGIS", ["the River", "river houses"]
      ],
      firstyear: [
        "section", ["TF", "teaching fellow"], ["Expos", "expository writing"], "proctor",
        ["blocking group", "blocking", "block"], "Housing Day", ["the Berg", "annenberg"],
        ["secondary", "secondary field"], ["punch", "punching", "punch season"], "HUDS", "d-hall",
        "brain break", ["the Game", "harvard-yale"], "Primal Scream", "River Run", "reading period",
        ["shopping week", "shopping period", "shopping", "shop week"], "Yardfest", "the Coop",
        "the MAC", ["gem", "gem class"]
      ],
      tourist: [
        ["concentration", "concentrator"], ["the Yard", "harvard yard"], ["comp", "comping"],
        "the Quad"
      ],
      clever: [["the H-bomb", "dropping the h-bomb"]]
    }
  },

  {
    id: "musicgroups",
    prompt: "Name a Harvard a cappella group, choir, orchestra or band.",
    short: "Music group",
    strip: ["harvard", "radcliffe", "of"],
    veritasNote: "Mariachi Véritas de Harvard, founded by a first-year in 2001, is Harvard's only mariachi band.",
    answers: {
      veritas: [["Mariachi Véritas de Harvard", "mariachi veritas", "mariachi", "mariachi band"]],
      deepcut: [
        ["Brattle Street Chamber Players", "brattle street", "bscp", "brattle street players", "brattle chamber players"],
        ["Harvard Baroque Chamber Orchestra", "hbco", "baroque orchestra", "harvard baroque", "baroque chamber", "harvard college baroque chamber orchestra"],
        ["Glee Club Lite", "lite", "hgc lite"], ["'Cliffe Notes", "cliff notes"], "Mizmor Shir",
        "ApiChorus", "VoxJazz",
        ["Harvard Ferris Choral Fellows", "choral fellows", "ferris fellows"],
        ["Han Ma-Eum Korean Drum Troupe", "han ma-eum", "korean drum troupe"], "The Nostalgics",
        ["Harvard College Steelpan Ensemble", "steelpan ensemble", "steelpan", "steel band", "steel drums", "hcse"],
        ["Crimson Cellos", "harvard undergraduate crimson cellos", "cello ensemble"],
        ["Lowell House Society of Russian Bell Ringers", "lowell bell ringers", "russian bell ringers", "bell ringers", "lowell house bell ringers", "society of russian bell ringers", "klappermeisters", "lowell bells"]
      ],
      concentrator: [
        ["Mozart Society Orchestra", "mso", "mozart society", "mozsoc", "mozart orchestra"],
        ["Harvard Wind Ensemble", "hwe", "winds"],
        ["Harvard Jazz Orchestra", "hjo", "jazz band", "jazz bands", "monday jazz band", "sunday jazz band", "harvard university jazz bands", "jazz ensemble"],
        "KeyChange", "Under Construction",
        ["THUD (The Harvard Undergraduate Drummers)", "harvard undergraduate drummers", "drummers"],
        ["Harvard College Opera", "hco", "opera", "dunster house opera", "dunster opera", "dho", "harvard college opera society", "opera society"],
        ["Lowell House Opera", "lho", "lowell opera"],
        ["River Charles Ensemble", "rce", "river charles"], ["Harvard-Radcliffe Chorus", "hrc"],
        ["The Noteables", "notables"], "The Yard Bops"
      ],
      firstyear: [
        ["Harvard Opportunes", "opps"], "Harvard-Radcliffe Veritones", "Harvard Callbacks",
        "Harvard LowKeys", "Harvard Fallen Angels",
        ["Kuumba Singers", "kuumba", "kuumba singers of harvard college"],
        ["Radcliffe Choral Society", "rcs"],
        ["Harvard-Radcliffe Collegium Musicum", "collegium", "hrcm"],
        ["Harvard University Choir", "uchoir", "choir", "memorial church choir", "memchurch choir"],
        ["Bach Society Orchestra", "bachsoc", "bach society", "bach orchestra"],
        ["Harvard Pops Orchestra", "pops", "hpo"]
      ],
      tourist: [
        ["Harvard Krokodiloes", "kroks", "croks", "crocs", "crocodiloes"],
        ["Harvard Din & Tonics", "dins", "dins and tonics"], "Radcliffe Pitches",
        ["Harvard Glee Club", "hgc", "glee"],
        ["Harvard-Radcliffe Orchestra", "hro", "symphony orchestra", "pierian sodality", "pierian sodality of 1808", "pierian"],
        ["Harvard University Band", "harvard band", "hub", "marching band", "university marching band"]
      ],
      clever: []
    }
  },

  {
    id: "stagegroups",
    prompt: "Name a Harvard student theater, comedy or dance group.",
    short: "Stage group",
    strip: ["harvard", "radcliffe", "college", "undergraduate", "company", "team", "troupe", "players"],
    veritasNote: "Supreme Court Justice Ketanji Brown Jackson performed with the improv troupe On Thin Ice as a Harvard undergraduate.",
    answers: {
      veritas: [["On Thin Ice", "oti", "on thin ice improv", "thin ice"]],
      deepcut: [
        ["Mainly Jazz Dance Company", "mainly jazz"],
        ["Corcairdhearg (Harvard College Irish Dancers)", "irish dancers", "irish dance", "irish dancing"],
        ["Sunken Garden Children's Theater", "sunken garden", "sunken garden childrens theatre", "sunken garden theater", "children's theater", "childrens theatre", "sgct"],
        ["Harvard College Musical Theater", "hcmt", "musical theatre"],
        ["South Asian Dance Company", "sadc", "raunak"], ["Dankira Dance Troupe", "dankira"],
        ["Harvard Intertribal Indian Dance Troupe", "hiidt", "intertribal dance troupe", "intertribal"],
        ["Nusantara Kreasindo Indonesian Dance", "nusantara kreasindo", "nusantara", "indonesian dance"]
      ],
      concentrator: [
        ["Three Letter Acronym", "tla", "three letter acronym improv"],
        ["Harvard College Stand-Up Comic Society", "hcsucs", "husucs", "stand up comics society", "stand-up comedy society", "stand-up comedy", "stand-up comics", "stand-up", "sucs"],
        ["Harvard-Radcliffe Gilbert & Sullivan Players", "g&s", "hrgsp", "gilbert and sullivan society"],
        "TEATRO!", ["Asian Student Arts Project", "asap"],
        ["Hyperion Shakespeare Company", "hyperion", "shakespeare company", "hsc"],
        ["Harvard Deepam", "deepam bharatanatyam"],
        ["Harvard Breakers", "breakers organization", "breakdancers", "breakdancing", "harvard breakers dance"],
        ["Candela Latin Dance Troupe", "candela", "candela salsa", "harvard salsa"],
        ["Ballet Folklórico de Aztlán", "ballet folklorico", "folklorico", "raza ballet folklorico"],
        ["Passus Step Team", "passus", "step team"],
        ["Omo Naija x The Wahala Boys", "omo naija", "wahala boys", "omo naija wahala boys", "onwb"],
        ["TAPS (Harvard Undergraduate Tap Company)", "tap", "tap dance company"],
        ["Pan-African Dance and Music Ensemble", "padame", "pan african dance ensemble", "pan-african dance", "pan african dance and music"],
        ["Harvard Undergraduate Contemporary Collective", "hucc", "harvard contemporary dance"],
        ["On Harvard Time", "oht", "on harvard time sketch"]
      ],
      firstyear: [
        ["Asian American Dance Troupe", "aadt"], "Harvard Bhangra",
        ["Harvard Ballet Company", "hbc"],
        ["First-Year Musical", "freshman musical", "fym", "froshical"], "CityStep",
        ["Crimson Dance Team", "cdt"],
        ["Harvard Ballroom Dance Team", "ballroom", "ballroom dancing", "ballroom dance club", "hbdt"],
        ["BlackCAST (Black Community and Student Theater)", "black community and student theater"],
        ["Harvard-Radcliffe Modern Dance Company", "hrmdc", "modern"]
      ],
      tourist: [
        ["Hasty Pudding Theatricals", "hasty pudding", "the pudding", "hpt", "hasty pudding show"],
        ["Harvard-Radcliffe Dramatic Club", "hrdc", "drama club", "harvard-radcliffe dramatic"],
        ["Immediate Gratification Players", "igp"],
        ["Expressions Dance Company", "expressions", "edc"]
      ],
      clever: []
    }
  },

  {
    id: "yardfest",
    prompt: "Name an artist who has headlined Yardfest.",
    short: "Yardfest headliner",
    strip: ["dj"],
    veritasNote: "Wu-Tang Clan played Yardfest 2008 under the spire of Memorial Church, in front of three Veritas banners.",
    answers: {
      veritas: [["Wu-Tang Clan (2008)", "wu-tang", "wu"]],
      deepcut: [
        ["Ben Folds (2006)", "folds"], ["Third Eye Blind (2007)", "3eb", "3rd eye blind"],
        ["Gavin DeGraw (2008)", "degraw"], "Ratatat (2009)", ["Sara Bareilles (2009)", "bareilles"],
        "Far East Movement (2011)", "The Cataracs (2012)", "Das Racist (2012)",
        "Trevor Daniel (2021, virtual)"
      ],
      concentrator: [
        ["Kid Cudi (2010)", "cudi"], "Tyga (2013)", ["Janelle Monáe (2014)", "monae", "janelle"],
        "Jessie J (2015)", "Wale (2018, also on the 2010 bill)", "Bazzi (2019)", "Kiiara (2019)",
        "Aminé (2021, virtual)"
      ],
      firstyear: [
        ["Steve Aoki (2016)", "aoki"], "Tiësto (2017)", ["Lil Yachty (2018)", "yachty", "lil boat"],
        ["Swae Lee (2022)", "swae"], "Jeremih (2023)"
      ],
      tourist: [
        "Tinashe (2024)", ["Natasha Bedingfield (2025)", "bedingfield", "natasha"],
        ["Ravyn Lenae (2026)", "lenae", "ravyn"]
      ],
      clever: []
    }
  },

  {
    id: "pudding",
    prompt: "Name a Hasty Pudding Man or Woman of the Year.",
    short: "Pudding honoree",
    strip: ["jr"],
    veritasNote: "Mamie Eisenhower was named the Pudding's Woman of the Year in 1953, the year she became First Lady.",
    answers: {
      veritas: [
        ["Mamie Eisenhower (1953)", "eisenhower", "mamie", "mamie doud eisenhower", "mrs eisenhower"]
      ],
      deepcut: [
        ["Kathleen Turner (1989)", "turner"], ["Bernadette Peters (1987)", "peters"],
        ["Mikhail Baryshnikov (1987)", "baryshnikov"], ["Joan Rivers (1984)", "rivers"],
        ["Ella Fitzgerald (1982)", "fitzgerald", "ella"],
        ["James Cagney (1982)", "cagney", "jimmy cagney"],
        ["Mary Tyler Moore (1981)", "tyler moore"], ["Alan Alda (1980)", "alda"],
        ["Candice Bergen (1979)", "bergen"], ["Beverly Sills (1978)", "sills"],
        ["Richard Dreyfuss (1978)", "dreyfuss"], "Robert Blake (1976)",
        ["Valerie Harper (1975)", "harper"], ["Warren Beatty (1975)", "beatty"],
        ["Faye Dunaway (1974)", "dunaway"], ["Peter Falk (1974)", "falk"],
        ["Jack Lemmon (1973)", "lemmon"], ["Ruby Keeler (1972)", "keeler"], "Carol Channing (1971)",
        ["James Stewart (1971)", "jimmy stewart"], ["Dionne Warwick (1970)", "warwick", "dionne"],
        ["Bill Cosby (1969)", "cosby"], ["Angela Lansbury (1968)", "lansbury"],
        ["Lauren Bacall (1967)", "bacall"], ["Ethel Merman (1966)", "merman"],
        ["Lee Remick (1965)", "remick"], "Rosalind Russell (1964)",
        ["Shirley MacLaine (1963)", "maclaine"], "Piper Laurie (1962)", "Carol Lawrence (1960)",
        ["Joanne Woodward (1959)", "woodward"], "Carroll Baker (1957)",
        ["Peggy Ann Garner (1956)", "peggy garner"], "Debbie Reynolds (1955)",
        ["Shirley Booth (1954)", "booth"], ["Barbara Bel Geddes (1952)", "bel geddes"],
        "Gertrude Lawrence (1951)"
      ],
      concentrator: [
        ["Kiefer Sutherland (2013)", "sutherland", "kiefer"],
        ["Marion Cotillard (2013)", "cotillard"], ["Claire Danes (2012)", "danes"],
        ["Jay Leno (2011)", "leno"], "Julianne Moore (2011)", ["James Franco (2009)", "franco"],
        ["Renée Zellweger (2009)", "zellweger"],
        ["Christopher Walken (2008)", "walken", "chris walken"], ["Richard Gere (2006)", "gere"],
        ["Catherine Zeta-Jones (2005)", "zeta-jones", "catherine zeta"],
        ["Tim Robbins (2005)", "robbins"], ["Anjelica Huston (2003)", "huston"],
        ["Billy Crystal (2000)", "crystal"], ["Goldie Hawn (1999)", "hawn", "goldie"],
        ["Kevin Kline (1998)", "kline"], ["Sigourney Weaver (1998)", "weaver", "sigourney"],
        ["Mel Gibson (1997)", "gibson"], ["Susan Sarandon (1996)", "sarandon"],
        ["Michelle Pfeiffer (1995)", "pfeiffer"], "Meg Ryan (1994)",
        ["Chevy Chase (1993)", "chase", "chevy"], ["Michael Douglas (1992)", "douglas"],
        "Diane Keaton (1991)", ["Glenn Close (1990)", "close"], ["Kevin Costner (1990)", "costner"],
        ["Lucille Ball (1988)", "lucy", "ball", "lucy ball"], ["Sally Field (1986)", "field"],
        ["Sylvester Stallone (1986)", "stallone", "sly stallone", "sylvester"],
        ["Sean Connery (1984)", "connery"], ["Elizabeth Taylor (1977)", "liz taylor"],
        ["Johnny Carson (1977)", "carson"], ["Bette Midler (1976)", "midler"],
        ["Liza Minnelli (1973)", "minnelli", "liza"], ["Dustin Hoffman (1972)", "hoffman"],
        ["Robert Redford (1970)", "redford"], ["Carol Burnett (1969)", "burnett"],
        ["Paul Newman (1968)", "newman"], ["Bob Hope (1967)", "hope"],
        ["Jane Fonda (1961)", "fonda"], ["Katharine Hepburn (1958)", "hepburn", "kate hepburn"]
      ],
      firstyear: [
        ["Bob Odenkirk (2023)", "odenkirk"], ["Jason Bateman (2022)", "bateman"],
        ["Ben Platt (2020)", "platt"], ["Elizabeth Banks (2020)", "banks"],
        ["Bryce Dallas Howard (2019)", "bryce howard"],
        ["Milo Ventimiglia (2019)", "ventimiglia", "milo"], ["Mila Kunis (2018)", "kunis"],
        ["Octavia Spencer (2017)", "spencer", "octavia"],
        ["Joseph Gordon-Levitt (2016)", "gordon-levitt", "jgl", "joe gordon-levitt"],
        ["Kerry Washington (2016)", "washington"], ["Amy Poehler (2015)", "poehler"],
        ["Helen Mirren (2014)", "mirren"], ["Neil Patrick Harris (2014)", "nph"],
        ["Jason Segel (2012)", "segel"], ["Charlize Theron (2008)", "theron", "charlize"],
        ["Ben Stiller (2007)", "stiller"], ["Halle Berry (2006)", "berry"],
        ["Martin Scorsese (2003)", "scorsese"], ["Bruce Willis (2002)", "willis"],
        ["Sarah Jessica Parker (2002)", "sjp", "parker", "sarah parker"],
        ["Anthony Hopkins (2001)", "hopkins"], ["Drew Barrymore (2001)", "barrymore"],
        ["Jamie Lee Curtis (2000)", "curtis", "jamie lee", "jamie curtis"],
        ["Samuel L. Jackson (1999)", "samuel jackson", "sam jackson", "jackson"],
        ["Harrison Ford (1996)", "ford"], ["Whoopi Goldberg (1993)", "whoopi", "goldberg"],
        ["Jodie Foster (1992)", "foster"], ["Clint Eastwood (1991)", "eastwood", "clint"],
        ["Robin Williams (1989)", "williams"], ["Steve Martin (1988)", "martin"],
        ["Bill Murray (1985)", "murray"], "Cher (1985)", ["Julie Andrews (1983)", "andrews"],
        ["Steven Spielberg (1983)", "spielberg"], ["John Travolta (1981)", "travolta"],
        ["Robert De Niro (1979)", "de niro"]
      ],
      tourist: [
        ["Michael Keaton (2026)", "keaton"], ["Rose Byrne (2026)", "byrne"],
        ["Cynthia Erivo (2025)", "erivo"], ["Jon Hamm (2025)", "hamm"],
        ["Annette Bening (2024)", "bening"], ["Barry Keoghan (2024)", "keoghan"],
        ["Jennifer Coolidge (2023)", "coolidge"], ["Jennifer Garner (2022)", "garner"],
        ["Viola Davis (2021)", "davis", "viola"], ["Paul Rudd (2018)", "rudd"],
        ["Ryan Reynolds (2017)", "reynolds"], ["Chris Pratt (2015)", "pratt"],
        ["Anne Hathaway (2010)", "hathaway"], ["Justin Timberlake (2010)", "timberlake", "jt"],
        ["Scarlett Johansson (2007)", "johansson", "scarjo", "scarlett"],
        ["Robert Downey Jr. (2004)", "downey", "rdj", "robert downey junior"],
        ["Sandra Bullock (2004)", "bullock"], ["Julia Roberts (1997)", "roberts"],
        ["Tom Hanks (1995)", "hanks"], ["Tom Cruise (1994)", "cruise"],
        ["Meryl Streep (1980)", "streep", "meryl"]
      ],
      clever: []
    }
  },

  /* ---------- The Square and beyond ---------- */

  {
    id: "streets",
    prompt: "Name a street in or around Harvard Square.",
    short: "Street",
    strip: ["street", "st", "avenue", "ave", "drive", "dr", "place", "pl", "way"],
    veritasNote: "Bow Street bends past the Lampoon Castle.",
    answers: {
      veritas: ["Bow Street"],
      deepcut: [
        "Bennett Street", "Farwell Place", "Craigie Street", "Ash Street", "Hilliard Street",
        "Mellen Street", "Sparks Street", "Willard Street", "Waterhouse Street", "Shepard Street",
        "Ellery Street", "Francis Avenue", "Trowbridge Street"
      ],
      concentrator: [
        "Linden Street", "Divinity Avenue", "Everett Street", "Arrow Street", "Appian Way",
        "Mill Street", "Story Street", "Palmer Street", "Mason Street", "Concord Avenue"
      ],
      firstyear: [
        "Garden Street", "Church Street", "Dunster Street", "Holyoke Street", "Cambridge Street",
        "Quincy Street", "Oxford Street", "Broadway", "Plympton Street", "Kirkland Street",
        "Winthrop Street", "Eliot Street", "Prescott Street", "DeWolfe Street"
      ],
      tourist: [
        ["Massachusetts Avenue", "mass ave"],
        ["JFK Street", "john f kennedy street", "kennedy street", "boylston street", "john kennedy street"],
        "Brattle Street", ["Mount Auburn Street", "mt auburn"], ["Memorial Drive", "mem drive"]
      ],
      clever: []
    }
  },

  {
    id: "redline",
    prompt: "Name a stop on the Red Line.",
    short: "Red Line stop",
    strip: ["station"],
    veritasNote: "Shawmut is a quiet underground stop on the Ashmont branch.",
    answers: {
      veritas: ["Shawmut"],
      deepcut: [],
      concentrator: [
        "Broadway", ["Andrew", "andrew square"], ["Quincy Center", "quincy"], "North Quincy",
        "Quincy Adams", "Savin Hill", "Fields Corner", "Wollaston"
      ],
      firstyear: [
        ["Charles/MGH", "charles", "mgh"], ["Downtown Crossing", "dtx", "downtown"],
        ["JFK/UMass", "jfk", "umass"], "Ashmont"
      ],
      tourist: [
        ["Harvard", "harvard square"], ["Central", "central square"],
        ["Kendall/MIT", "kendall", "mit", "kendall square"], ["Park Street", "park st", "park"],
        ["Porter", "porter square"], ["Davis", "davis square"], "Alewife", "South Station"
      ],
      clever: ["Braintree"]
    }
  },

  {
    id: "squareshops",
    prompt: "Name a Harvard Square shop or landmark that is not a restaurant.",
    short: "Harvard Square landmark",
    strip: [],
    veritasNote: "A third-floor window above the Square still reads \"Dewey, Cheetham & Howe\", the joke law firm of NPR's Car Talk.",
    answers: {
      veritas: [
        ["Dewey, Cheetham & Howe window", "dewey cheetham and howe", "car talk", "car talk window"]
      ],
      deepcut: [
        ["Schoenhof's Foreign Books", "schoenhofs"], ["WordsWorth Books", "wordsworth"],
        ["Dickson Bros.", "dickson brothers", "dickson hardware"], "Tower Records",
        "Briggs & Briggs", ["Nini's Corner (Crimson Corner)", "ninis", "crimson corner"],
        ["Igor Fokin memorial", "doo doo", "igor fokin", "puppeteer memorial"],
        ["First Parish", "first parish church"], ["Longfellow House", "longfellow"],
        ["Abbot Building", "abbot"],
        ["Design Research building", "design research", "crate and barrel"],
        ["Globe Corner Bookstore", "globe corner"], "Tess", "Oona's", "Forty Winks",
        "Colonial Drug", "Cambridge Artists Cooperative", "Hidden Sweets",
        ["Harvard-Epworth Church", "harvard epworth", "harvard-epworth united methodist church"]
      ],
      concentrator: [
        ["Leavitt & Peirce", "leavitt", "leavitt and pierce"], ["Club Passim", "passim", "club 47"],
        ["Harvard Square Theatre", "harvard square theater", "harvard square cinema", "harvard cinema"],
        "Black Ink",
        ["Curious George store", "curious george", "world's only curious george store"],
        ["Bob Slate Stationer", "bob slate"], "J. August", "The Andover Shop", "J. Press",
        ["Grolier Poetry Book Shop", "grolier"], ["Raven Used Books", "raven"],
        ["Charles Hotel", "the charles"], "Harvard Square Hotel", "Cambridge Common",
        ["Old Burying Ground", "old burial ground", "burying ground"], "Christ Church",
        "Mint Julep", ["Goorin Bros.", "goorin"], "Planet Records",
        ["In Your Ear", "in your ear records"], "Million Year Picnic",
        ["Winthrop Park", "winthrop square"], "Brattle Square",
        ["American Repertory Theater", "a.r.t."],
        ["Lampoon Castle", "lampoon", "lampoon building", "harvard lampoon castle"], "Warby Parker",
        "Patagonia", ["Lovestruck Books", "lovestruck"], "Muji",
        ["Loeb Drama Center", "loeb", "loeb drama"]
      ],
      firstyear: [
        "Harvard Book Store",
        ["Out of Town News", "out of town", "kiosk", "harvard square kiosk", "newsstand"],
        "The Garage", ["Newbury Comics", "newbury"],
        ["Brattle Theatre", "brattle theater", "brattle"], "CVS", ["Urban Outfitters", "urban"],
        "The Harvard Shop", ["the Pit", "harvard square pit"],
        ["Harvard Station (the T)", "harvard square t stop", "harvard t stop", "harvard square station"]
      ],
      tourist: [["The Coop", "harvard coop", "harvard cooperative society"]],
      clever: []
    }
  },

  {
    id: "namedharvard",
    prompt: "Name something called Harvard that is not the university.",
    short: "Other Harvards",
    strip: ["harvard"],
    veritasNote: "Mount Harvard is the highest of Colorado's Collegiate Peaks and the third-highest summit in the Rockies, taller than nearby Mount Yale and Mount Princeton.",
    answers: {
      veritas: [
        ["Mount Harvard (Colorado)", "mt harvard", "mt harvard colorado", "harvard peak", "harvard mountain"]
      ],
      deepcut: [
        "Harvard Glacier (Alaska)",
        ["Harvard Gardens (Beacon Hill bar)", "harvard garden", "harvard gardens boston"],
        ["Harvard Bioscience (Harvard Apparatus)", "harvard biosciences", "harvard apparatus", "hbio"],
        ["Harvard sentences (speech-test phrases)", "harvard sentence"],
        ["Harvard step test", "harvard step"],
        ["Harvard spectral classification", "harvard classification", "harvard classification system", "harvard spectral classes", "harvard spectral types", "harvard spectral system", "harvard stellar classification"],
        ["Harvard Graphics", "harvard graphics software"],
        ["Harvard cocktail", "harvard cocktail drink"],
        ["North American Harvard (T-6 trainer aircraft)", "harvard trainer", "harvard aircraft", "harvard plane", "harvard airplane", "harvard aeroplane", "harvard warbird", "harvard t-6", "harvard trainer aircraft"],
        ["736 Harvard (asteroid)", "asteroid 736", "harvard asteroid", "minor planet 736 harvard"],
        ["USS Harvard (ship)", "ss harvard", "harvard ship", "harvard steamship"],
        "Harvard Common Press", ["Harvard Maintenance", "harvard maintenance inc"],
        ["Harvard-Kyoto (Sanskrit transliteration)", "harvard kyoto convention", "harvard kyoto transliteration"],
        ["Harvard clip (haircut)", "harvard haircut"],
        ["Fender Harvard (guitar amplifier)", "fender harvard amp", "harvard amp", "harvard amplifier", "harvard guitar amp"],
        ["John Harvard Library (London)", "john harvard library southwark"],
        ["Harvard Chapel (Southwark Cathedral)", "harvard chapel london", "harvard chapel southwark"],
        ["John Harvard Mall (Charlestown)", "harvard mall", "harvard mall charlestown"],
        ["Harvard Man (2001 film)", "harvard man movie", "harvard man film"],
        ["Harvard, Nebraska", "harvard ne", "harvard neb"], "Harvard, Idaho",
        ["Harvard Heights (Los Angeles)", "harvard heights la"],
        ["Harvard Gulch (Denver)", "harvard gulch park", "harvard gulch golf course", "harvard gulch golf"]
      ],
      concentrator: [
        ["Harvard Club (the alumni clubs in New York and Boston)", "harvard club of new york", "harvard club of new york city", "harvard club new york", "harvard club nyc", "harvard club of nyc", "harvard club ny", "harvard club of boston", "harvard club boston", "hcny"],
        ["Harvard beets", "harvard beet"],
        ["Harvard architecture (computing)", "harvard computer architecture"],
        "Harvard comma (the serial comma)",
        ["Harvard Classics", "five foot shelf", "dr eliot's five foot shelf"],
        ["Harvard Vanguard Medical Associates (now Atrius Health)", "harvard vanguard", "harvard vanguard medical"],
        ["Harvard, Illinois", "harvard il", "harvard ill"],
        ["John Harvard's Brewery & Ale House (Harvard Square, closed 2019)", "john harvard's", "john harvard's brewery", "john harvard's brew house", "john harvard's ale house", "john harvard's pub", "john harvard brewery", "john harvard brew house", "john harvard ale house"],
        "Stealing Harvard (2002 film)", ["Harvard mouse (OncoMouse)", "harvard mice", "oncomouse"],
        ["Harvard Beats Yale 29-29 (2008 documentary)", "harvard beats yale"]
      ],
      firstyear: [
        ["Harvard Coop", "harvard cooperative society", "harvard coop bookstore", "harvard/mit coop", "harvard/mit cooperative society"],
        ["Harvard, Massachusetts (the town)", "harvard ma", "harvard mass", "town of harvard", "harvard town", "town of harvard ma", "town of harvard massachusetts", "harvard ma town"],
        ["Harvard-Westlake School", "harvard-westlake", "harvard school", "harvard school for boys"],
        ["Harvard Pilgrim Health Care", "harvard pilgrim", "harvard pilgrim health", "harvard pilgrim insurance", "harvard pilgrim health plan", "hphc"],
        ["Harvard referencing (author-date citation style)", "harvard reference", "harvard references", "harvard style", "harvard citation", "harvard citations", "harvard citation style", "harvard citation format", "harvard reference style", "harvard referencing style", "harvard referencing system", "harvard style citation", "harvard style referencing", "harvard system", "harvard format"]
      ],
      tourist: [
        ["Harvard Square", "harvard sq", "harvard square cambridge"],
        ["Harvard Book Store", "harvard book shop"],
        ["Harvard station (Red Line)", "harvard t stop", "harvard t", "harvard t station", "harvard stop", "harvard square station", "harvard square t stop", "harvard square t", "harvard sq station", "harvard red line", "harvard red line station", "harvard red line stop", "harvard mbta", "harvard mbta station", "harvard subway", "harvard subway station", "harvard subway stop"],
        ["Harvard Bridge", "harvard bridge boston", "mass ave bridge", "massachusetts avenue bridge", "smoot bridge", "mit bridge", "harvard bridge smoot", "smoot"],
        ["Harvard Avenue (Allston)", "harvard ave", "harvard av", "harvard ave allston", "harvard avenue station", "harvard ave station", "harvard ave t stop", "harvard ave green line"],
        ["Harvard Street", "harvard st", "harvard street cambridge", "harvard st cambridge", "harvard street brookline", "harvard st brookline"]
      ],
      clever: [
        ["John Harvard (the man himself)", "rev john harvard", "reverend john harvard", "john harvard the man", "john harvard the person"]
      ]
    }
  },

  /* ---------- Faculty and leaders ---------- */

  {
    id: "presidents",
    prompt: "Name a president of Harvard University.",
    short: "Harvard president",
    strip: [],
    veritasNote: "Leonard Hoar, the third president, was the first Harvard graduate to hold the job.",
    answers: {
      veritas: [["Leonard Hoar", "hoar"]],
      deepcut: [
        ["James Walker", "walker"], ["Charles Chauncy", "chauncy", "chauncey", "charles chauncey"],
        ["Thomas Hill", "hill"], ["Benjamin Wadsworth", "wadsworth"], "Joseph Willard",
        ["Samuel Langdon", "langdon"], "Samuel Willard (acting president, 1701-1707)",
        ["Urian Oakes", "oakes"], ["Samuel Locke", "locke"], ["John Rogers", "rogers"],
        ["Samuel Webber", "webber"]
      ],
      concentrator: [
        ["Edward Everett", "everett"], ["John Leverett", "leverett"],
        ["John Thornton Kirkland", "john kirkland", "kirkland"], ["Edward Holyoke", "holyoke"],
        ["Jared Sparks", "sparks"], ["Cornelius Conway Felton", "cornelius felton", "felton"]
      ],
      firstyear: [
        ["Charles William Eliot", "charles eliot", "charles w eliot", "eliot"],
        ["Derek Bok", "bok"], ["Neil Rudenstine", "rudenstine"],
        ["A. Lawrence Lowell", "abbott lawrence lowell", "lawrence lowell", "lowell"],
        ["James Bryant Conant", "james conant", "conant"], ["Nathan Pusey", "pusey"],
        ["Increase Mather", "mather"], ["Josiah Quincy", "quincy"]
      ],
      tourist: [
        ["Claudine Gay", "gay"], ["Lawrence Summers", "larry summers", "summers"],
        ["Alan Garber", "garber"], ["Drew Gilpin Faust", "drew faust", "faust"],
        ["Lawrence Bacow", "larry bacow", "bacow"]
      ],
      clever: [["Henry Dunster", "dunster"]]
    }
  },

  {
    id: "deans",
    prompt: "Name a Harvard dean, past or present.",
    short: "Dean",
    strip: ["dean"],
    veritasNote: "McGeorge Bundy became dean of the Faculty of Arts and Sciences in 1953 at age 34, then left in 1961 to be President Kennedy's national security adviser.",
    answers: {
      veritas: [["McGeorge Bundy (Faculty of Arts and Sciences)", "mac bundy", "bundy"]],
      deepcut: [
        ["Oliver Wendell Holmes Sr. (Medical School)", "oliver wendell holmes senior", "holmes sr", "oliver wendell holmes", "holmes"],
        ["Erwin Griswold (Law School)", "erwin n griswold", "griswold"],
        ["Robert Clark (Law School)", "robert c clark", "bob clark"],
        ["James Landis (Law School)", "james m landis", "landis"],
        ["James Barr Ames (Law School)", "james ames", "ames"],
        ["Edwin Gay (Business School)", "edwin f gay", "edwin francis gay"],
        ["Wallace Donham (Business School)", "wallace b donham", "donham"],
        ["John McArthur (Business School)", "john h mcarthur", "mcarthur"],
        ["Kim Clark (Business School)", "kim b clark"],
        ["Jay Light (Business School)", "jay o light", "light"],
        ["Daniel Tosteson (Medical School)", "daniel c tosteson", "dan tosteson", "tosteson"],
        ["Joseph Martin (Medical School)", "joseph b martin", "joe martin", "martin"],
        ["Harvey Fineberg (Public Health)", "harvey v fineberg", "fineberg"],
        ["Barry Bloom (Public Health)", "barry r bloom", "bloom"],
        ["Julio Frenk (Public Health)", "frenk"], ["Kathleen McCartney (Education)", "mccartney"],
        ["Patricia Albjerg Graham (Education)", "patricia graham", "pat graham", "patricia a graham"],
        ["Josep Lluís Sert (Design)", "jose luis sert", "josep sert", "jose sert", "sert"],
        ["Joseph Hudnut (Design)", "hudnut"],
        ["David Hempton (Divinity)", "david n hempton", "hempton"],
        ["William Graham (Divinity)", "william a graham", "bill graham", "graham"],
        ["Krister Stendahl (Divinity)", "stendahl"],
        ["Cherry Murray (Engineering)", "cherry a murray", "murray"],
        ["Venkatesh Narayanamurti (Engineering)", "venky narayanamurti", "narayanamurti", "venky"],
        ["Allan Brandt (Graduate School of Arts and Sciences)", "allan m brandt", "brandt"],
        ["Christoph Wolff (Graduate School of Arts and Sciences)", "wolff"],
        ["Barbara Grosz (Radcliffe)", "barbara j grosz", "grosz"],
        ["Michael Shinagel (Continuing Education)", "shinagel"],
        ["Huntington Lambert (Continuing Education)", "hunt lambert", "huntington d lambert", "lambert"],
        ["Archie Epps (Dean of Students)", "archie c epps", "epps"],
        ["Katie O'Dair (Dean of Students)", "katherine o'dair", "odair"],
        ["LeBaron Russell Briggs (College)", "lebaron briggs", "briggs"],
        ["John Monro (College)", "john u monro", "monro"],
        ["Wilbur Bender (College and Admissions)", "wilbur j bender", "bill bender", "bender"],
        ["L. Fred Jewett (College and Admissions)", "fred jewett", "jewett"],
        ["A. Michael Spence (Faculty of Arts and Sciences)", "michael spence", "mike spence", "spence"],
        ["John Dunlop (Faculty of Arts and Sciences)", "john t dunlop", "dunlop"],
        ["Albert Carnesale (Kennedy School)", "al carnesale", "carnesale"],
        ["Jay Harris (Undergraduate Education)", "jay m harris", "harris"],
        ["Donald Pfister (College, interim)", "don pfister", "donald h pfister", "pfister"],
        ["David Pilbeam (College, interim)", "pilbeam"],
        ["R. Bruce Donoff (Dental)", "bruce donoff", "donoff"],
        ["Sean Kelly (Arts and Humanities)", "sean d kelly", "kelly"],
        ["Robin Kelsey (Arts and Humanities)", "kelsey"],
        ["Lawrence Bobo (Social Science)", "larry bobo", "lawrence d bobo", "bobo"],
        ["David Cutler (Social Science)", "david m cutler", "cutler"],
        ["David Johnston (Science)", "dave johnston", "david t johnston", "johnston"]
      ],
      concentrator: [
        ["Harry Lewis (College)", "harry r lewis", "lewis"],
        ["Benedict Gross (College)", "dick gross", "benedict h gross", "gross"],
        ["Evelynn Hammonds (College)", "evelynn m hammonds", "hammonds"],
        ["Derek Bok (Law School)", "derek c bok", "bok"],
        ["Henry Rosovsky (Faculty of Arts and Sciences)", "rosovsky"],
        ["William Kirby (Faculty of Arts and Sciences)", "william c kirby", "bill kirby", "kirby"],
        ["Jeremy Knowles (Faculty of Arts and Sciences)", "jeremy r knowles", "knowles"],
        ["Nonie Lesaux (Education)", "nonie k lesaux", "lesaux"],
        ["Sarah Whiting (Design)", "sarah m whiting", "whiting"],
        ["Marla Frederick (Divinity)", "marla f frederick", "frederick"],
        ["Andrea Baccarelli (Public Health)", "baccarelli"],
        ["Tomiko Brown-Nagin (Radcliffe)", "brown-nagin", "nagin"],
        ["Gabriella Blum (Radcliffe, interim)", "blum"],
        ["Nancy Coleman (Continuing Education)", "coleman"],
        ["Bridget Terry Long (Education)", "bridget long", "long"],
        ["James Ryan (Education)", "jim ryan", "james e ryan", "ryan"],
        ["Michelle Williams (Public Health)", "michelle a williams", "williams"],
        ["Frank Doyle (Engineering)", "francis doyle", "francis j doyle", "frank doyle iii", "doyle"],
        ["David Ellwood (Kennedy School)", "david t ellwood", "ellwood"],
        ["Joseph Nye (Kennedy School)", "joe nye", "joseph s nye", "nye"],
        ["Graham Allison (Kennedy School)", "allison"],
        ["Robert Putnam (Kennedy School)", "bob putnam", "robert d putnam", "putnam"],
        ["Jeffrey Flier (Medical School)", "jeff flier", "jeffrey s flier", "flier"],
        ["Xiao-Li Meng (Graduate School of Arts and Sciences)", "meng"],
        ["Theda Skocpol (Graduate School of Arts and Sciences)", "skocpol"],
        ["Lizabeth Cohen (Radcliffe)", "liz cohen", "cohen"],
        ["Mohsen Mostafavi (Design)", "mostafavi"],
        ["William Giannobile (Dental)", "william v giannobile", "giannobile"],
        ["Christopher Columbus Langdell (Law School)", "christopher langdell", "c c langdell", "langdell"],
        ["Roscoe Pound (Law School)", "pound"]
      ],
      firstyear: [
        ["Amanda Claybaugh (Undergraduate Education)", "claybaugh"],
        ["Thomas Dingman (Dean of Freshmen)", "tom dingman", "thomas a dingman", "dingman"],
        ["Emma Dench (Graduate School of Arts and Sciences)", "dench"],
        ["David Parkes (Engineering)", "david c parkes", "parkes"],
        ["Drew Gilpin Faust (Radcliffe)", "drew faust", "faust"],
        ["John Manning (Law School)", "john f manning", "manning"],
        ["Martha Minow (Law School)", "minow"],
        ["John Goldberg (Law School)", "john c p goldberg", "goldberg"],
        ["Srikant Datar (Business School)", "srikant m datar", "datar"],
        ["Nitin Nohria (Business School)", "nohria"],
        ["George Daley (Medical School)", "george q daley", "daley"],
        ["Michael D. Smith (Faculty of Arts and Sciences)", "michael smith", "mike smith", "smith"],
        ["Jeremy Weinstein (Kennedy School)", "jeremy m weinstein", "weinstein"],
        ["Douglas Elmendorf (Kennedy School)", "doug elmendorf", "douglas w elmendorf", "elmendorf"]
      ],
      tourist: [
        ["Rakesh Khurana (College)", "khurana", "rakesh"],
        ["David Deming (College)", "david j deming", "deming"],
        ["Hopi Hoekstra (Faculty of Arts and Sciences)", "hopi e hoekstra", "hoekstra", "hopi"],
        ["Claudine Gay (Faculty of Arts and Sciences)", "gay"],
        ["William Fitzsimmons (Admissions)", "bill fitzsimmons", "william r fitzsimmons", "fitzsimmons", "fitz"],
        ["Thomas Dunne (Dean of Students)", "tom dunne", "dunne"]
      ],
      clever: [["Elena Kagan (Law School)", "justice kagan", "kagan"]]
    }
  },

  {
    id: "professors",
    prompt: "Name a well-known Harvard professor, current or recent.",
    short: "Professor",
    strip: ["professor", "prof", "dr"],
    veritasNote: "Harry Lewis taught computer science at Harvard from 1974, and his students included both Bill Gates and Mark Zuckerberg.",
    answers: {
      veritas: [["Harry Lewis", "harry r lewis", "lewis"]],
      deepcut: [
        ["Melissa Franklin", "franklin"],
        ["George Whitesides", "george m whitesides", "whitesides"],
        ["David Liu", "david r liu", "liu"], ["Douglas Melton", "doug melton", "melton"],
        ["Cumrun Vafa", "vafa"], ["Salil Vadhan", "vadhan"], ["Barry Mazur", "mazur"],
        ["Noam Elkies", "noam d elkies", "elkies"],
        ["Benedict Gross", "dick gross", "benedict h gross", "gross"],
        ["Diana Eck", "diana l eck", "eck"], ["Ali Asani", "ali s asani", "asani"],
        "Marjorie Garber", ["Tal Ben-Shahar (Positive Psychology)", "ben-shahar", "shahar"],
        ["Stuart Shieber", "stuart m shieber", "shieber"],
        ["Michael Mitzenmacher", "mitzenmacher", "mitz"], ["Boaz Barak", "barak"],
        ["Theda Skocpol", "skocpol"],
        ["Jordan Peterson (Psychology, 1993-98)", "jordan b peterson", "peterson"],
        ["Seamus Heaney (poet)", "heaney"], ["Peter Gomes", "peter j gomes", "gomes"],
        ["Arthur Kleinman", "kleinman"], ["Pardis Sabeti", "sabeti"], ["Andrew Berry", "berry"],
        ["Oliver Knill", "knill"], "Eric Mazur",
        ["Martin Feldstein", "marty feldstein", "feldstein"],
        ["Jeffrey Miron", "jeff miron", "miron"], ["Stefanie Stantcheva", "stantcheva"],
        ["Charles Ogletree", "charles j ogletree", "ogletree"],
        ["Jeannie Suk Gersen", "jeannie suk", "jeannie gersen", "suk gersen", "suk", "gersen"],
        ["Robert Nozick", "nozick"],
        ["Samuel Huntington", "samuel p huntington", "sam huntington", "huntington"],
        ["Michael Pollan", "pollan"], ["Michael Kremer", "kremer"], ["Naomi Oreskes", "oreskes"],
        ["Rem Koolhaas (Design School)", "koolhaas"], ["James Mickens", "mickens"],
        ["Thomas Forrest Kelly", "tom kelly", "thomas kelly", "thomas f kelly", "kelly"],
        ["Laurel Thatcher Ulrich", "laurel ulrich", "ulrich"], "Roger Porter",
        ["Robert Lue", "rob lue", "lue"], ["Eric Jacobsen", "eric n jacobsen", "jacobsen"],
        ["Rosabeth Moss Kanter", "rosabeth kanter", "kanter"],
        ["Amy Edmondson", "amy c edmondson", "edmondson"],
        ["Robert C. Merton (Business School)", "robert merton", "bob merton", "merton"],
        ["Eric Lander (Medical School and Broad Institute)", "eric s lander", "lander"],
        ["David Gergen", "gergen"], ["Sendhil Mullainathan", "mullainathan", "sendhil"],
        ["Ashton Carter", "carter", "ash carter"], ["Jeffrey Sachs", "sachs", "jeff sachs"],
        ["James Engell", "engell"], ["William Kirby", "bill kirby", "kirby", "william c kirby"],
        ["Ronald Heifetz", "ron heifetz", "heifetz"],
        ["James Stock", "jim stock", "stock", "james h stock"]
      ],
      concentrator: [
        ["Noah Feldman", "feldman"], ["Jonathan Zittrain", "zittrain", "jz"],
        ["Randall Kennedy", "randy kennedy", "kennedy"], ["Annette Gordon-Reed", "gordon-reed"],
        ["Martha Minow", "minow"], ["Michael Porter", "michael e porter", "porter"],
        ["Clayton Christensen", "clay christensen", "christensen"], ["Oliver Hart", "hart"],
        ["Eric Maskin", "maskin"],
        ["Stephen Jay Gould", "stephen gould", "steven jay gould", "gould"],
        ["Atul Gawande", "gawande"], ["Helen Vendler", "vendler"], ["Louis Menand", "menand"],
        ["Jamaica Kincaid", "kincaid"], ["Maria Tatar", "tatar"], ["Tommie Shelby", "shelby"],
        ["Robert Putnam", "bob putnam", "robert d putnam", "putnam"],
        ["Joseph Nye", "joe nye", "joseph s nye", "nye"], ["Graham Allison", "allison"],
        ["Stephen Walt", "steve walt", "stephen m walt", "walt"], ["Niall Ferguson", "ferguson"],
        ["Mahzarin Banaji", "banaji"], ["Ellen Langer", "langer"],
        ["Joshua Greene", "josh greene", "greene"], ["Eddie Kohler", "edward kohler", "kohler"],
        ["Gregory Nagy", "greg nagy", "nagy"], ["Howard Georgi", "georgi"],
        ["Daniel Lieberman", "dan lieberman", "daniel e lieberman", "lieberman"],
        ["Kenneth Rogoff", "ken rogoff", "rogoff"],
        ["Edward Glaeser", "ed glaeser", "glaeser", "glazer", "ed glazer"],
        ["Howard Gardner", "gardner"], ["Daniel Ziblatt", "ziblatt"], ["Samantha Power", "power"],
        ["Roland Fryer", "roland g fryer", "fryer"], ["Stephanie Burt", "steph burt", "burt"],
        ["Henry Leitner (CS50, fall 2026)", "henry h leitner", "leitner"],
        ["David Sinclair", "david a sinclair", "sinclair"], ["John Rawls", "rawls"],
        ["Gita Gopinath", "gopinath"],
        ["Stephen Breyer (Law School)", "steve breyer", "justice breyer", "breyer"],
        ["Amy Cuddy", "cuddy", "amy j c cuddy"]
      ],
      firstyear: [
        ["Jason Furman", "furman"], ["David Laibson", "laibson"], ["Raj Chetty", "chetty"],
        ["Claudia Goldin", "goldin"],
        ["Joe Blitzstein", "joseph blitzstein", "joseph k blitzstein", "blitzstein", "blitz"],
        ["Jill Lepore", "lepore"], ["Steven Levitsky", "steve levitsky", "levitsky"],
        ["Avi Loeb", "abraham loeb", "loeb"], ["Arthur Brooks", "arthur c brooks", "brooks"],
        ["Danielle Allen", "danielle s allen", "allen"], ["Michael Puett", "puett"],
        ["Daniel Gilbert", "dan gilbert", "daniel t gilbert", "gilbert"],
        ["Lawrence Lessig", "larry lessig", "lessig"],
        ["Laurence Tribe", "larry tribe", "laurence h tribe", "tribe"],
        ["Alan Dershowitz", "dershowitz"], ["Cass Sunstein", "sunstein"], ["Amartya Sen", "sen"],
        ["Lisa Randall", "randall"], ["Rakesh Khurana", "khurana"],
        ["Hopi Hoekstra", "hopi e hoekstra", "hoekstra"],
        ["David Deming", "david j deming", "deming"],
        ["Elena Kagan (Law School)", "justice kagan", "kagan"],
        ["E.O. Wilson", "edward o wilson", "edward wilson", "edward osborne wilson", "wilson"],
        ["Paul Farmer", "farmer"], ["Stephen Greenblatt", "greenblatt"],
        ["George Church", "george m church", "church"],
        ["Harvey Mansfield", "harvey c mansfield", "mansfield"]
      ],
      tourist: [
        ["Michael Sandel", "michael j sandel", "sandel"], ["David Malan", "david j malan", "malan"],
        ["Steven Pinker", "steve pinker", "pinker"],
        ["Henry Louis Gates Jr.", "henry louis gates", "henry gates", "skip gates", "henry louis gates junior", "gates"],
        ["Greg Mankiw", "n gregory mankiw", "gregory mankiw", "n greg mankiw", "mankiw"],
        ["Lawrence Summers", "larry summers", "lawrence h summers", "summers"],
        ["Cornel West", "west"],
        ["Alan Garber (also Harvard's president)", "alan m garber", "garber"],
        ["Claudine Gay (Government)", "gay"], ["Drew Gilpin Faust (History)", "drew faust", "faust"]
      ],
      clever: [
        ["Elizabeth Warren (Law School, 1995-2012)", "liz warren", "senator warren", "warren"]
      ]
    }
  },

  {
    id: "nobels",
    prompt: "Name a Nobel laureate who has been on the Harvard faculty.",
    short: "Nobel laureate",
    strip: ["professor", "dr"],
    veritasNote: "Theodore Richards won the 1914 chemistry prize for measuring atomic weights, the first American to win in chemistry.",
    answers: {
      veritas: [["Theodore Richards (Chemistry 1914)", "richards", "theodore william richards"]],
      deepcut: [
        ["Carlo Rubbia (Physics 1984)", "rubbia"],
        ["Nicolaas Bloembergen (Physics 1981)", "bloembergen"],
        ["John Van Vleck (Physics 1977)", "van vleck"],
        ["Julian Schwinger (Physics 1965)", "schwinger"],
        ["Edward Purcell (Physics 1952)", "purcell"], ["Percy Bridgman (Physics 1946)", "bridgman"],
        ["William Lipscomb (Chemistry 1976)", "lipscomb"],
        ["Konrad Bloch (Medicine 1964)", "bloch"], ["George Wald (Medicine 1967)", "wald"],
        ["David Hubel (Medicine 1981)", "hubel"], ["Torsten Wiesel (Medicine 1981)", "wiesel"],
        ["Baruj Benacerraf (Medicine 1980)", "benacerraf"],
        ["Joseph Murray (Medicine 1990)", "murray"], ["John Enders (Medicine 1954)", "enders"],
        ["Thomas Weller (Medicine 1954)", "weller"],
        ["Frederick Robbins (Medicine 1954)", "robbins"],
        ["Fritz Lipmann (Medicine 1953)", "lipmann"], ["George Minot (Medicine 1934)", "minot"],
        ["William Murphy (Medicine 1934)", "murphy"],
        ["Wassily Leontief (Economics 1973)", "leontief"],
        ["Simon Kuznets (Economics 1971)", "kuznets"], ["Guido Imbens (Economics 2021)", "imbens"],
        ["Joshua Angrist (Economics 2021)", "angrist", "josh angrist"],
        ["Linda Buck (Medicine 2004)", "buck"], ["Victor Ambros (Medicine 2024)", "ambros"],
        ["Mario Capecchi (Medicine 2007)", "capecchi"], ["Robert Fogel (Economics 1993)", "fogel"],
        ["Geoffrey Wilkinson (Chemistry 1973)", "wilkinson"],
        ["Riccardo Giacconi (Physics 2002)", "giacconi"],
        ["Christopher Sims (Economics 2011)", "sims", "chris sims"],
        ["Ralph Bunche (Peace 1950)", "bunche", "ralph johnson bunche"]
      ],
      concentrator: [
        ["Alvin Roth (Economics 2012)", "roth", "al roth"],
        ["Roy Glauber (Physics 2005)", "glauber"], ["Sheldon Glashow (Physics 1979)", "glashow"],
        ["Steven Weinberg (Physics 1979)", "weinberg"],
        ["Martin Karplus (Chemistry 2013)", "karplus"],
        ["E.J. Corey (Chemistry 1990)", "corey", "elias corey", "elias james corey"],
        ["Dudley Herschbach (Chemistry 1986)", "herschbach"],
        ["Walter Gilbert (Chemistry 1980)", "gilbert", "wally gilbert"],
        ["William Kaelin (Medicine 2019)", "kaelin", "bill kaelin"],
        ["Robert Merton (Economics 1997)", "merton", "robert c merton"],
        ["Kenneth Arrow (Economics 1972)", "arrow"],
        ["Thomas Schelling (Economics 2005)", "schelling"],
        ["Michael Spence (Economics 2001)", "spence", "a michael spence"],
        ["Norman Ramsey (Physics 1989)", "ramsey"],
        ["Robert Burns Woodward (Chemistry 1965)", "woodward", "r b woodward", "robert woodward"],
        ["Philippe Aghion (Economics 2025)", "aghion"],
        ["James Robinson (Economics 2024)", "robinson", "james a robinson"]
      ],
      firstyear: [
        ["Oliver Hart (Economics 2016)", "hart"], ["Michael Kremer (Economics 2019)", "kremer"],
        ["Eric Maskin (Economics 2007)", "maskin"], ["James Watson (Medicine 1962)", "watson"],
        ["Seamus Heaney (Literature 1995)", "heaney"], ["Jack Szostak (Medicine 2009)", "szostak"],
        ["Gary Ruvkun (Medicine 2024)", "ruvkun"]
      ],
      tourist: [
        ["Claudia Goldin (Economics 2023)", "goldin"], ["Amartya Sen (Economics 1998)", "sen"],
        ["Henry Kissinger (Peace 1973)", "kissinger"]
      ],
      clever: []
    }
  },

  {
    id: "speakers",
    prompt: "Name a Harvard Commencement or Class Day speaker since 2000.",
    short: "Commencement speaker",
    strip: ["president", "vice", "justice", "mayor", "dean", "senator", "governor", "chancellor", "congressman", "rep", "dr", "prime", "minister", "secretary", "attorney", "general", "former", "professor"],
    veritasNote: "The seniors' 2004 Class Day speaker, Sacha Baron Cohen, delivered his address in character as Ali G.",
    answers: {
      veritas: [
        ["Sacha Baron Cohen (as Ali G, Class Day 2004)", "ali g", "baron cohen", "cohen", "sacha cohen", "sasha baron cohen", "sacha baron"]
      ],
      deepcut: [
        ["Robert Rubin (Commencement 2001)", "rubin", "bob rubin", "robert e rubin"],
        ["Daniel Patrick Moynihan (Commencement 2002)", "moynihan", "pat moynihan", "daniel moynihan"],
        ["Ernesto Zedillo (Commencement 2003)", "zedillo"],
        ["Jim Lehrer (Commencement 2006)", "lehrer"], ["Steven Chu (Commencement 2009)", "chu"],
        ["David Souter (Commencement 2010)", "souter", "david h souter"],
        ["Ellen Johnson Sirleaf (Commencement 2011)", "sirleaf", "johnson sirleaf", "ellen sirleaf"],
        ["Martin Baron (Commencement 2020, virtual)", "baron", "marty baron"],
        ["Ruth Simmons (Commencement 2021, virtual)", "simmons", "ruth j simmons"],
        ["Al Franken (Class Day 2002)", "franken"], ["Tim Russert (Class Day 2005)", "russert"],
        ["Matt Lauer (Class Day 2009)", "lauer"],
        ["Christiane Amanpour (Class Day 2010)", "amanpour"],
        ["Barney Frank (Class Day 2012)", "frank"], ["Soledad O'Brien (Class Day 2013)", "soledad"],
        ["Bill Oliverio (Class Day 2024)", "oliverio"],
        ["Ashton Kutcher (Class of 2020 Class Day dinner, 2022)", "kutcher", "ashton"],
        ["Adjoa Andoh (Class of 2021 Class Day dinner, 2022)", "andoh", "adjoa"]
      ],
      concentrator: [
        ["Amartya Sen (Commencement 2000)", "sen", "amartya"],
        ["Kofi Annan (Commencement 2004)", "annan", "kofi"],
        ["John Lithgow (Commencement 2005)", "lithgow"],
        ["Fareed Zakaria (Commencement 2012)", "zakaria", "fareed"],
        ["Deval Patrick (Commencement 2015)", "patrick", "deval"],
        ["Merrick Garland (Commencement 2022, Classes of 2020-21)", "garland", "merrick"],
        "Bono (Class Day 2001)", ["Seth MacFarlane (Class Day 2006)", "macfarlane"],
        ["Ben Bernanke (Class Day 2008)", "bernanke"], ["Andy Samberg (Class Day 2012)", "samberg"],
        ["Sheryl Sandberg (Class Day 2014)", "sandberg"],
        ["Rashida Jones (Class Day 2016)", "jones", "rashida"],
        ["Chimamanda Ngozi Adichie (Class Day 2018)", "adichie", "chimamanda adichie", "chimamanda"],
        ["Jeremy Lin (Class Day 2021, virtual)", "lin"], ["Michelle Wu (Class Day 2022)", "wu"],
        ["Larry Wilmore (Class Day 2023)", "wilmore"],
        ["William Fitzsimmons (Class Day 2024)", "fitzsimmons", "bill fitzsimmons", "william r fitzsimmons", "fitz"]
      ],
      firstyear: [
        ["Michael Bloomberg (Commencement 2014)", "bloomberg", "mike bloomberg"],
        ["John Lewis (Commencement 2018)", "lewis"],
        ["Angela Merkel (Commencement 2019)", "merkel"],
        ["Jacinda Ardern (Commencement 2022)", "ardern", "jacinda"],
        ["Maria Ressa (Commencement 2024)", "ressa"],
        ["Abraham Verghese (Commencement 2025)", "verghese", "varghese"],
        ["Bill Clinton (Class Day 2007)", "clinton", "william jefferson clinton"],
        ["Amy Poehler (Class Day 2011)", "poehler"],
        ["Natalie Portman (Class Day 2015)", "portman"],
        ["Joe Biden (Class Day 2017)", "biden", "joseph biden"],
        ["Al Gore (Class Day 2019)", "gore"],
        ["Kareem Abdul-Jabbar (Class Day 2025)", "kareem", "abdul-jabbar", "jabbar"],
        ["Ronny Chieng (Class Day 2026)", "chieng", "ronny"]
      ],
      tourist: [
        ["Conan O'Brien (Class Day 2000, Commencement 2026)", "conan", "obrien"],
        ["Bill Gates (Commencement 2007)", "gates", "william gates"],
        ["J.K. Rowling (Commencement 2008)", "rowling", "joanne rowling"],
        ["Oprah Winfrey (Commencement 2013)", "oprah", "winfrey"],
        ["Steven Spielberg (Commencement 2016)", "spielberg"],
        ["Mark Zuckerberg (Commencement 2017)", "zuckerberg", "zuck"],
        ["Tom Hanks (Commencement 2023)", "hanks"]
      ],
      clever: [["Will Ferrell (Class Day 2003)", "ferrell"]]
    }
  },

  /* ---------- Alumni ---------- */

  {
    id: "uspresidents",
    prompt: "Name a U.S. president who studied at Harvard.",
    short: "U.S. president",
    strip: [],
    veritasNote: "Rutherford B. Hayes graduated from Harvard Law School in 1845.",
    answers: {
      veritas: [["Rutherford B. Hayes", "hayes", "rutherford hayes", "rb hayes"]],
      deepcut: [],
      concentrator: [["John Quincy Adams", "jqa", "quincy adams", "john q adams"]],
      firstyear: [
        ["Theodore Roosevelt", "teddy roosevelt", "tr", "teddy", "roosevelt"],
        ["George W. Bush", "bush", "george bush", "w", "dubya", "bush jr", "george bush jr", "george w bush jr", "gw bush"],
        ["John Adams", "adams"]
      ],
      tourist: [
        ["Barack Obama", "obama", "president obama", "barry obama"],
        ["John F. Kennedy", "jfk", "kennedy", "john kennedy", "john fitzgerald kennedy", "jack kennedy"],
        ["Franklin D. Roosevelt", "fdr", "franklin roosevelt", "franklin delano roosevelt", "roosevelt"]
      ],
      clever: []
    }
  },

  {
    id: "justices",
    prompt: "Name a Supreme Court justice who studied at Harvard Law School.",
    short: "Supreme Court justice",
    strip: ["justice", "chief", "associate", "jr"],
    veritasNote: "Benjamin Robbins Curtis, Harvard Law 1832, was the first Supreme Court justice with a law degree and one of the two dissenters in Dred Scott.",
    answers: {
      veritas: [
        ["Benjamin Robbins Curtis", "benjamin curtis", "curtis", "benjamin r curtis", "ben curtis"]
      ],
      deepcut: [
        ["Melville Fuller (attended, no degree)", "fuller", "melville w fuller", "melville weston fuller"],
        ["Horace Gray", "gray", "grey", "horace grey"],
        ["Henry Billings Brown (attended, no degree)", "henry brown", "brown", "henry b brown"],
        ["William Henry Moody (attended, no degree)", "william moody", "moody", "william h moody"],
        ["Edward Terry Sanford", "edward sanford", "sanford", "edward t sanford"],
        ["Harold H. Burton", "harold burton", "burton", "harold hitz burton"],
        ["Lewis F. Powell Jr. (LL.M.)", "lewis powell", "powell"]
      ],
      concentrator: [
        ["David Souter", "souter", "david h souter"], ["Felix Frankfurter", "frankfurter"],
        ["William J. Brennan Jr.", "william brennan", "brennan", "bill brennan"],
        ["Harry Blackmun", "blackmun", "harry a blackmun"]
      ],
      firstyear: [
        ["Antonin Scalia", "scalia", "nino scalia", "nino"],
        ["Stephen Breyer", "breyer", "steve breyer", "stephen g breyer"],
        ["Anthony Kennedy", "kennedy", "anthony m kennedy", "tony kennedy"],
        ["Oliver Wendell Holmes Jr.", "holmes", "oliver holmes", "wendell holmes", "owh", "o w holmes"],
        ["Louis Brandeis", "brandeis", "louis d brandeis", "louis dembitz brandeis"]
      ],
      tourist: [
        ["John Roberts", "roberts", "john g roberts"], ["Elena Kagan", "kagan"],
        ["Ketanji Brown Jackson", "kbj", "ketanji jackson", "jackson", "ketanji", "ketanji brown", "brown jackson"],
        ["Neil Gorsuch", "gorsuch", "neil m gorsuch"]
      ],
      clever: [
        ["Ruth Bader Ginsburg (left for Columbia)", "rbg", "ginsburg", "ruth ginsburg", "bader ginsburg", "notorious rbg", "ginsberg"]
      ]
    }
  },

  {
    id: "worldleaders",
    prompt: "Name a foreign president, prime minister or monarch who studied at Harvard.",
    short: "World leader",
    strip: ["president", "prime", "minister", "king", "pm", "premier", "sheikh", "sir", "crown", "prince"],
    veritasNote: "Mackenzie King, Canada's longest-serving prime minister, earned a Harvard A.M. in 1898 and a Ph.D. in 1909.",
    answers: {
      veritas: [
        ["William Lyon Mackenzie King (Canada)", "mackenzie king", "w l mackenzie king", "wlm king", "william mackenzie king"]
      ],
      deepcut: [
        ["Eduardo Rodríguez Veltzé (Bolivia)", "rodriguez veltze", "eduardo rodriguez", "veltze", "rodriguez"],
        ["Luvsannamsrain Oyun-Erdene (Mongolia)", "oyun-erdene", "luvsannamsrai oyun-erdene", "oyun erdene luvsannamsrai"],
        ["Natalia Gavrilița (Moldova)", "gavrilita", "natalia gavrilitsa"],
        ["Vasile Tofan (Moldova)", "tofan"], ["Alfred Sant (Malta)", "sant"],
        ["Fan Noli (Albania)", "noli", "fan s noli", "fan stilian noli", "theofan stilian noli", "bishop fan noli"],
        ["Benedikt Gröndal (Iceland)", "grondal", "benedikt sigurdsson grondal", "groendal"],
        ["Geir Hallgrímsson (Iceland)", "hallgrimsson"],
        ["Tom Davis (Cook Islands)", "davis", "thomas davis", "tom davis pa tuterangi ariki"],
        ["John Haglelgam (Micronesia)", "haglelgam", "john r haglelgam"],
        ["T. V. Soong (Republic of China)", "soong", "soong tse-ven", "soong tzu-wen", "song ziwen", "tse-ven soong"],
        ["Arnulfo Arias (Panama)", "arnulfo arias madrid", "arnulfo"],
        ["Aziz Sedky (Egypt)", "sedky", "sedki", "aziz sidqi", "sidqi", "sidky"],
        ["Sheikh Mohammad Sabah Al-Salem Al-Sabah (Kuwait)", "mohammad sabah al-salem", "mohammed sabah al-salem al-sabah", "mohammed sabah al-salem", "mohammad sabah al-sabah", "mohammed sabah al-sabah", "mohammad sabah", "mohammed sabah", "mohammad al-sabah", "mohammed al-sabah"],
        ["Omar Razzaz (Jordan)", "razzaz", "omar al-razzaz", "al-razzaz"],
        ["Jafar Hassan (Jordan)", "jafar", "jaafar hassan", "jaffar hassan"],
        ["Zaid al-Rifai (Jordan)", "zaid rifai", "rifai", "al-rifai", "zayd al-rifai", "zeid rifai", "zaid rifai sr"],
        ["Samir Rifai (Jordan)", "samir al-rifai", "samir", "samir zaid al-rifai"],
        ["Abdiweli Mohamed Ali (Somalia)", "abdiweli", "abdiweli ali", "abdiweli gaas", "abdiweli mohamed ali gaas", "gaas"],
        ["Frederick Sumaye (Tanzania)", "sumaye", "frederick tluway sumaye"],
        ["Roberto Dañino (Peru)", "danino", "roberto danino zapata"],
        ["Beatriz Merino (Peru)", "merino", "beatriz merino lucero"]
      ],
      concentrator: [
        ["Han Duck-soo (South Korea)", "han", "han deok-soo", "han deok-su", "han duk-soo", "duck-soo"],
        ["Andreas Papandreou (Greece)", "papandreou"],
        ["Antonis Samaras (Greece)", "samaras", "antonios samaras"],
        ["Gro Harlem Brundtland (Norway)", "brundtland", "gro brundtland", "gro harlem", "gro"],
        ["Tshering Tobgay (Bhutan)", "tobgay", "tshering"],
        ["Tsakhiagiin Elbegdorj (Mongolia)", "elbegdorj", "tsakhia elbegdorj", "elbegdorj tsakhia"],
        ["José María Figueres (Costa Rica)", "figueres", "jose maria figueres olsen", "jose figueres", "figueres olsen"],
        ["Miguel de la Madrid (Mexico)", "de la madrid", "miguel de la madrid hurtado", "la madrid"],
        ["Álvaro Uribe (Colombia)", "uribe", "alvaro uribe velez"],
        ["Nawaf Salam (Lebanon)", "salam", "nawaf"],
        ["Duma Boko (Botswana)", "boko", "duma gideon boko"],
        ["Edward Seaga (Jamaica)", "seaga", "eddie seaga"],
        ["King Birendra (Nepal)", "birendra bir bikram shah", "birendra of nepal", "king of nepal"],
        ["Kiril Petkov (Bulgaria)", "petkov", "kiril"],
        ["Jamil Mahuad (Ecuador)", "mahuad", "jamil mahuad witt"],
        ["Luc Frieden (Luxembourg)", "frieden"],
        ["Kim Min-seok (South Korea)", "kim min-suk", "min-seok"]
      ],
      firstyear: [
        ["Ma Ying-jeou (Taiwan)", "ma", "ma ying-jiu", "ying-jeou"],
        ["Lai Ching-te (Taiwan)", "lai", "william lai", "lai qingde", "ching-te", "william lai ching-te"],
        ["Lawrence Wong (Singapore)", "wong"],
        ["Sebastián Piñera (Chile)", "pinera", "sebastian pinera echenique"],
        ["Maia Sandu (Moldova)", "sandu"], ["Daniel Noboa (Ecuador)", "noboa", "daniel noboa azin"],
        ["King Frederik X (Denmark)", "frederik", "frederik of denmark", "king of denmark", "frederik 10", "frederik the tenth", "frederik henriksen"],
        ["Carlos Salinas de Gortari (Mexico)", "salinas", "carlos salinas", "salinas de gortari"],
        ["Mary Robinson (Ireland)", "robinson"],
        ["Syngman Rhee (South Korea)", "rhee", "rhee syngman", "syngman", "lee seung-man", "yi seung-man"],
        ["Tharman Shanmugaratnam (Singapore)", "tharman", "shanmugaratnam"]
      ],
      tourist: [
        ["Mark Carney (Canada)", "carney"], ["Benazir Bhutto (Pakistan)", "bhutto", "benazir"],
        ["Pierre Trudeau (Canada)", "trudeau", "pierre elliott trudeau", "pierre e trudeau"],
        ["Ellen Johnson Sirleaf (Liberia)", "sirleaf", "ellen sirleaf", "johnson sirleaf", "ellen johnson"],
        ["Lee Hsien Loong (Singapore)", "lhl", "hsien loong", "lee", "loong", "lee hsien"],
        ["Juan Manuel Santos (Colombia)", "santos", "juan santos", "jm santos", "santos colombia"],
        ["Felipe Calderón (Mexico)", "calderon", "felipe calderon hinojosa"],
        ["Kyriakos Mitsotakis (Greece)", "mitsotakis", "kyriakos"]
      ],
      clever: []
    }
  },

  {
    id: "dropouts",
    prompt: "Name a famous person who left Harvard without graduating.",
    short: "Left without a degree",
    strip: [],
    veritasNote: "Edwin Land left Harvard and went on to found Polaroid.",
    answers: {
      veritas: [["Edwin Land", "land", "edwin h land"]],
      deepcut: [
        ["Robert Lowell", "lowell"], ["Ogden Nash", "nash"], ["Wallace Stevens", "stevens"]
      ],
      concentrator: [
        ["William Randolph Hearst", "hearst", "william hearst"],
        ["Buckminster Fuller", "fuller", "bucky fuller", "r buckminster fuller", "buckminster"],
        ["Pete Seeger", "seeger"], ["Bonnie Raitt", "raitt"],
        ["Dustin Moskovitz", "moskovitz", "dustin", "moskovitz facebook"],
        ["Gabe Newell", "newell", "gaben"]
      ],
      firstyear: [["Robert Frost", "frost", "r frost"]],
      tourist: [
        ["Bill Gates", "gates", "william gates"],
        ["Mark Zuckerberg", "zuckerberg", "zuck", "mark z"]
      ],
      clever: [["Matt Damon", "damon", "matthew damon"]]
    }
  },

  {
    id: "billionaires",
    prompt: "Name a billionaire who went to Harvard.",
    short: "Billionaire",
    strip: ["jr", "sir", "dr"],
    veritasNote: "Morris Chang, founder of chipmaker TSMC, spent his freshman year at Harvard in 1949-50 before transferring to MIT.",
    answers: {
      veritas: [
        ["Morris Chang (TSMC)", "chang", "morris c m chang", "chang chung-mou", "zhang zhongmou"]
      ],
      deepcut: [
        ["David Bonderman (TPG)", "bonderman"],
        ["Jonathan Nelson (Providence Equity)", "nelson", "jonathan m nelson"],
        ["Stephen Mandel (Lone Pine)", "mandel", "steve mandel"],
        ["Daniel D'Aniello (Carlyle)", "daniello", "dan d'aniello"],
        ["Scott Cook (Intuit)", "scott d cook"],
        ["Mort Zuckerman (Boston Properties)", "zuckerman", "mortimer zuckerman", "mortimer b zuckerman"],
        ["Barry Sternlicht (Starwood)", "sternlicht"],
        ["George Kaiser (Tulsa oil and banking)", "kaiser", "george b kaiser"],
        ["William Randolph Hearst III", "hearst", "will hearst", "william hearst iii", "william r hearst iii", "will hearst iii", "hearst iii"],
        ["Ned Johnson (Fidelity)", "edward johnson", "edward c johnson iii", "edward johnson iii", "ned johnson iii", "edward c johnson"],
        ["Rahul Bajaj (Bajaj Group)", "bajaj"],
        ["Hiroshi Mikitani (Rakuten)", "mikitani", "mickey mikitani"],
        ["Phil Falcone (Harbinger)", "falcone", "philip falcone"],
        ["Bruce Kovner (Caxton)", "kovner"],
        ["Tony James (Blackstone)", "hamilton james", "hamilton e james", "hamilton tony james"],
        ["Thomas H. Lee (private equity)", "thomas lee", "tom lee"],
        ["Bruce Wasserstein (Lazard)", "wasserstein"], ["An Wang (Wang Laboratories)", "wang an"],
        ["Alejandro Santo Domingo (Colombia)", "santo domingo", "alejandro santo domingo davila"],
        ["Jaime Gilinski (Colombia)", "gilinski", "jaime gilinski bacal"],
        ["Ananda Krishnan (Malaysia)", "krishnan", "t ananda krishnan"],
        ["Michael Kim (MBK Partners)", "michael byungju kim", "michael b kim", "kim byung-ju"],
        ["Raymond Kwok (Sun Hung Kai)", "kwok", "raymond kwok ping-luen", "kwok ping-luen"],
        ["Lee Jae-yong (Samsung)", "lee", "jay y lee", "jay lee", "jy lee", "jae-yong"],
        ["Ernesto Bertarelli (Serono)", "bertarelli"],
        ["Chris Hohn (TCI)", "hohn", "christopher hohn"],
        ["Amos Hostetter (Continental Cablevision)", "hostetter", "amos b hostetter", "bud hostetter"],
        ["John Middleton (Phillies)", "middleton", "john s middleton"],
        "Thai Lee (SHI International)",
        ["Tim Draper (venture capital)", "draper", "timothy draper"],
        ["Joseph Bae (KKR)", "bae", "joe bae", "joseph y bae"],
        ["Gerry Cardinale (RedBird Capital)", "cardinale", "gerald cardinale"],
        ["Timothy Springer (Harvard Medical School professor)", "springer", "tim springer", "timothy a springer"],
        ["Matthew Prince (Cloudflare)", "matt prince"], ["Michelle Zatlyn (Cloudflare)", "zatlyn"],
        ["Mark Pincus (Zynga)", "pincus"], ["Parker Conrad (Rippling)", "conrad"],
        ["Eric Glyman (Ramp)", "glyman"], ["Karim Atiyeh (Ramp)", "atiyeh"],
        ["Jared Kaplan (Anthropic)", "kaplan"], ["Daniel Nadler (OpenEvidence)", "nadler"]
      ],
      concentrator: [
        ["Dustin Moskovitz (Facebook)", "moskovitz"],
        ["Gabe Newell (Valve)", "newell", "gaben", "gabe"], ["Seth Klarman (Baupost)", "klarman"],
        ["Josh Kushner (Thrive Capital)", "joshua kushner"],
        ["Jim Koch (Sam Adams)", "james koch", "c james koch"],
        ["Abigail Johnson (Fidelity)", "johnson", "abby johnson", "abigail p johnson"],
        ["Meg Whitman (eBay)", "whitman", "margaret whitman"],
        ["Sumner Redstone (Viacom)", "redstone"], ["David Rockefeller", "rockefeller"],
        ["Lloyd Blankfein (Goldman Sachs)", "blankfein"],
        ["Gerald Chan (Morningside)", "chan", "gerald l chan"],
        ["Hansjörg Wyss (Synthes)", "wyss", "hansjoerg wyss", "hans wyss"],
        ["Nathan Blecharczyk (Airbnb)", "blecharczyk", "nate blecharczyk", "nathan blecharzyk"],
        ["John Collison (Stripe)", "collison"], ["Adarsh Hiremath (Mercor)", "hiremath", "adarsh"],
        ["Stéphane Bancel (Moderna)", "bancel"], ["Leon Black (Apollo)", "black"],
        ["Anand Mahindra (Mahindra Group)", "mahindra"],
        ["Jorge Paulo Lemann (3G Capital)", "lemann", "jorge lemann"],
        ["John Doerr (Kleiner Perkins)", "doerr"], ["Scott Wu (Cognition)", "wu"],
        ["Paul Singer (Elliott)", "singer"],
        ["Bom Kim (Coupang)", "kim", "bom suk kim", "kim bom-suk", "kim beom-seok"],
        ["Sebastián Piñera (Chile)", "pinera"], ["Jim Breyer (Accel)", "breyer", "james breyer"],
        ["Josh Harris (Apollo)", "harris", "joshua harris"]
      ],
      firstyear: [
        ["Ray Dalio", "dalio", "raymond dalio"], ["Jamie Dimon", "dimon", "james dimon"],
        ["Sheryl Sandberg", "sandberg"],
        ["Cameron and Tyler Winklevoss", "winklevoss", "winklevoss twins", "winklevoss brothers", "winklevii", "cameron winklevoss", "tyler winklevoss", "tyler and cameron winklevoss", "winklevosses"],
        ["Penny Pritzker", "pritzker"], ["Jared Kushner", "kushner", "jared"],
        ["Vivek Ramaswamy", "ramaswamy", "vivek"],
        ["Stephen Schwarzman (Blackstone)", "schwarzman", "steve schwarzman", "stephen a schwarzman"],
        ["Robert Kraft (Patriots)", "kraft", "bob kraft"],
        ["Len Blavatnik", "blavatnik", "leonard blavatnik", "leonid blavatnik"],
        ["Charlie Munger (Berkshire Hathaway)", "munger", "charles munger"]
      ],
      tourist: [
        ["Bill Gates", "gates", "william gates", "william h gates iii"],
        ["Mark Zuckerberg", "zuckerberg", "zuck"],
        ["Ken Griffin", "griffin", "kenneth griffin", "kenneth c griffin"],
        ["Steve Ballmer", "ballmer", "steven ballmer"], ["Bill Ackman", "ackman", "william ackman"],
        ["Michael Bloomberg", "bloomberg", "mike bloomberg"],
        ["John Paulson", "paulson", "john a paulson"]
      ],
      clever: [["Eduardo Saverin", "saverin"]]
    }
  },

  {
    id: "actors",
    prompt: "Name an actor who went to Harvard.",
    short: "Actor",
    strip: [],
    veritasNote: "Fred Gwynne, TV's Herman Munster, was president of the Harvard Lampoon and drew its cartoons.",
    answers: {
      veritas: [["Fred Gwynne", "gwynne", "herman munster"]],
      deepcut: [
        ["Wallace Shawn", "shawn"], ["Jonathan Taylor Thomas", "jtt", "taylor thomas"],
        ["Lindsay Crouse", "crouse"], ["Nestor Carbonell", "carbonell"], ["Donal Logue", "logue"],
        ["Scottie Thompson", "thompson"], ["Josh Brener", "brener"], ["Fred Grandy", "grandy"],
        ["Mo Rocca", "rocca"]
      ],
      concentrator: [
        ["Elisabeth Shue", "shue", "elizabeth shue"], ["Jack Lemmon", "lemmon"],
        ["Amy Brenneman", "brenneman"], ["Stockard Channing", "channing"], ["Ashley Judd", "judd"],
        ["Yara Shahidi", "shahidi", "yara"], ["Courtney B. Vance", "courtney vance", "vance"],
        ["Hill Harper", "harper"], ["Dean Norris", "norris"], ["Tatyana Ali", "ali", "tatiana ali"]
      ],
      firstyear: [
        ["John Lithgow", "lithgow"], ["Rashida Jones", "rashida"], ["Mira Sorvino", "sorvino"],
        ["B.J. Novak", "novak"], ["Colin Jost", "jost"]
      ],
      tourist: [["Natalie Portman", "portman"], ["Matt Damon", "damon"]],
      clever: [["Tommy Lee Jones", "tlj"]]
    }
  },

  {
    id: "writers",
    prompt: "Name a famous writer who went to Harvard.",
    short: "Writer",
    strip: [],
    veritasNote: "Harlem Renaissance poet Countee Cullen earned his master's degree at Harvard in 1926.",
    answers: {
      veritas: [["Countee Cullen", "cullen"]],
      deepcut: [
        ["Horatio Alger", "alger"], ["Conrad Aiken", "aiken"], ["Archibald MacLeish", "macleish"],
        ["Thomas Wolfe", "wolfe"], ["Robert Lowell", "lowell"], ["James Russell Lowell", "lowell"],
        ["Ogden Nash", "nash"], ["Robert Bly", "bly"], ["Donald Hall", "hall"],
        ["Kenneth Koch", "koch"], ["Richard Wilbur", "wilbur"], ["Stanley Kunitz", "kunitz"],
        ["Walter Lippmann", "lippmann"], ["John Reed", "reed"], ["Barbara Tuchman", "tuchman"],
        ["Maxine Kumin", "kumin"], ["John P. Marquand", "marquand", "john marquand"],
        ["Owen Wister", "wister"], ["Edwin Arlington Robinson", "robinson", "e a robinson"],
        ["Peter Benchley", "benchley"], ["Robert Benchley", "benchley"],
        ["George Santayana", "santayana"], ["Richard Henry Dana Jr.", "dana", "richard henry dana"],
        ["Elif Batuman", "batuman"], ["Lev Grossman", "grossman"], ["Ben Mezrich", "mezrich"],
        ["Tracy K. Smith", "tracy smith", "smith"], ["Gish Jen", "jen"],
        ["David Foster Wallace", "wallace", "dfw", "foster wallace"], ["Eugene O'Neill", "oneill"],
        ["Siddhartha Mukherjee", "mukherjee"], "Ellen Goodman"
      ],
      concentrator: [
        ["William S. Burroughs", "burroughs", "william burroughs"], ["Gertrude Stein", "stein"],
        ["Wallace Stevens", "stevens"], ["John Dos Passos", "dos passos"], ["Henry James", "james"],
        ["Susan Sontag", "sontag"], ["Erich Segal", "segal"], ["George Plimpton", "plimpton"],
        ["Doris Kearns Goodwin", "goodwin", "kearns goodwin", "doris goodwin"],
        ["James Agee", "agee"], ["Oliver Wendell Holmes Sr.", "oliver wendell holmes", "holmes"],
        ["Henry Adams", "adams"], ["Adrienne Rich", "rich"], ["John Ashbery", "ashbery"],
        ["Frank O'Hara", "ohara"], ["Ursula K. Le Guin", "le guin", "ursula le guin"],
        ["David Halberstam", "halberstam"], ["Scott Turow", "turow"], ["Atul Gawande", "gawande"],
        ["Elizabeth Wurtzel", "wurtzel"], ["Walter Isaacson", "isaacson"],
        ["Edward Gorey", "gorey", "gorey edward"]
      ],
      firstyear: [
        ["John Updike", "updike"], ["E.E. Cummings", "cummings"], ["Margaret Atwood", "atwood"],
        ["Norman Mailer", "mailer"], ["W.E.B. Du Bois", "du bois"], ["Helen Keller", "keller"],
        ["Amanda Gorman", "gorman"], ["Colson Whitehead", "whitehead"], ["Celeste Ng", "ng"]
      ],
      tourist: [
        ["T.S. Eliot", "eliot", "thomas stearns eliot"], ["Ralph Waldo Emerson", "emerson"],
        ["Henry David Thoreau", "thoreau"], ["Michael Crichton", "crichton"]
      ],
      clever: [["Robert Frost", "frost"]]
    }
  },

  {
    id: "musicians",
    prompt: "Name a musician who went to Harvard.",
    short: "Musician",
    strip: [],
    veritasNote: "Leroy Anderson, who wrote \"Sleigh Ride\", studied at Harvard and directed the Harvard Band.",
    answers: {
      veritas: [["Leroy Anderson", "anderson"]],
      deepcut: [
        ["Elliott Carter", "carter"], ["Walter Piston", "piston"], ["Virgil Thomson", "thomson"],
        ["Alan Gilbert", "gilbert"], ["John Harbison", "harbison"], ["Frederic Rzewski", "rzewski"],
        ["Matt Aucoin", "aucoin", "matthew aucoin"],
        ["Dean Wareham (Galaxie 500)", "wareham", "galaxie 500"], ["Robert Levin", "levin"],
        ["Daniel Pinkham", "pinkham"], ["Irving Fine", "fine"], ["Arthur Foote", "foote"],
        ["Fred Ho", "ho"], ["Aaron Goldberg", "goldberg"], ["William Christie", "christie"],
        ["Ursula Oppens", "oppens"], ["Cole Porter", "porter"],
        ["Chester French", "wallach", "dd wallach", "d.a. wallach", "drummey", "max drummey"],
        ["Stefan Jackiw", "jackiw"], ["Randall Thompson", "thompson"],
        ["Roger Sessions", "sessions"], ["Frederick Converse", "converse"],
        ["Daniel Gregory Mason", "mason"], ["Thomas Lauderdale", "lauderdale", "pink martini"],
        ["China Forbes", "forbes"], ["Charlie Albright", "albright"]
      ],
      concentrator: [
        ["Tom Lehrer", "lehrer"], ["Joshua Redman", "redman"], ["John Adams (composer)", "adams"],
        ["Justin Hurwitz", "hurwitz"], ["Nicholas Britell", "britell"], ["Ryan Leslie", "leslie"],
        ["Dan Wilson (Semisonic)", "wilson", "semisonic"], ["Tom Rush", "rush"],
        ["Gram Parsons", "parsons"], ["Alan Jay Lerner", "lerner"]
      ],
      firstyear: [
        ["Leonard Bernstein", "bernstein"], ["Rivers Cuomo", "cuomo", "rivers", "weezer"],
        ["Pete Seeger", "seeger"], ["Bonnie Raitt", "raitt"], ["Maggie Rogers", "rogers"]
      ],
      tourist: [["Yo-Yo Ma", "ma", "yoyo"]],
      clever: [["Tom Morello", "morello", "rage against the machine"]]
    }
  },

  {
    id: "proathletes",
    prompt: "Name a Harvard athlete who went on to the NFL, NBA, NHL or MLB.",
    short: "Pro athlete",
    strip: ["jr"],
    veritasNote: "Pat McInally, a Harvard receiver who punted for the Bengals for a decade, has the only verified perfect score on the NFL's Wonderlic test.",
    answers: {
      veritas: [["Pat McInally (NFL)", "mcinally", "patrick mcinally", "pat mcinnally"]],
      deepcut: [
        ["Saul Mariaschin (NBA)", "mariaschin"], ["Ed Smith (NBA, 1953-54 Knicks)", "edward smith"],
        ["Wyndol Gray (NBA)", "wyndol", "wyndell gray"], ["Adam Redmond (NFL)", "redmond"],
        ["Ben Braunecker (NFL)", "braunecker", "benjamin braunecker"],
        ["Cole Toner (NFL)", "toner"], ["Aaron Shampklin (NFL)", "shampklin"],
        ["Chris Smith (NFL)", "christopher smith"], ["Chris Eitzmann (NFL)", "eitzmann"],
        ["Joe Azelby (NFL)", "azelby"], ["Roger Caron (NFL)", "caron"],
        ["Joe Pellegrini (NFL)", "pellegrini"], ["Rich Szaro (NFL)", "szaro", "richie szaro"],
        ["Bill Craven (NFL)", "craven"], ["John Dockery (NFL)", "dockery"],
        ["Eddie Casey (NFL)", "casey", "edward casey"],
        ["Arnold Horween (NFL)", "horween", "arnie horween"], "Ralph Horween (NFL)",
        ["Chris Bala (NHL)", "bala"], ["Danny Biega (NHL)", "dan biega"],
        ["Dan Bolduc (NHL)", "bolduc", "danny bolduc"], ["Greg Britz (NHL)", "britz"],
        ["Tom Cavanagh (NHL)", "cavanagh"], ["Peter Ciavaglia (NHL)", "ciavaglia"],
        ["Kyle Criscuolo (NHL)", "criscuolo"], "Ted Drury (NHL)", ["Mark Fusco (NHL)", "fusco"],
        "Jack Hughes (NHL, 1980-82 Rockies)", ["Dave Hynes (NHL)", "hynes"],
        ["Craig MacDonald (NHL)", "macdonald"], "Sean Malone (NHL)",
        ["Steve Martins (NHL)", "martins"], ["Bob McManama (NHL)", "mcmanama"],
        ["Kirk Nielsen (NHL)", "nielsen"], ["George Owen (NHL)", "owen"],
        ["Dylan Reese (NHL)", "reese"], ["Marshall Rifai (NHL)", "rifai"],
        ["Neil Sheehy (NHL)", "sheehy"], "C. J. Young (NHL)", ["Sean Poppen (MLB)", "poppen"],
        "Tanner Anderson (MLB)", ["Mike Stenhouse (MLB)", "stenhouse"],
        ["Jeff Musselman (MLB)", "musselman"], ["Pete Varney (MLB)", "varney"], "Ray Peters (MLB)",
        ["Tony Lupien (MLB)", "lupien", "ulysses lupien"],
        ["Charlie Devens (MLB)", "devens", "charles devens"],
        ["Eddie Grant (MLB)", "harvard eddie", "edward grant", "harvard eddie grant"],
        ["Walter Clarkson (MLB)", "clarkson"], ["Jim Tyng (MLB)", "tyng", "james tyng"]
      ],
      concentrator: [
        ["Tyler Ott (NFL)", "ott"], ["Anthony Firkser (NFL)", "firkser"],
        ["Nick Easton (NFL)", "easton"], ["Desmond Bryant (NFL)", "bryant"],
        ["Isaiah Kacyvenski (NFL)", "kacyvenski"],
        ["Dan Jiggetts (NFL)", "jiggetts", "danny jiggetts"], "Truman Jones (NFL)",
        ["Clifton Dawson (NFL)", "dawson"], "Jack Drury (NHL)",
        ["Colin Blackwell (NHL)", "blackwell"], ["Henry Thrun (NHL)", "thrun"],
        ["Sean Farrell (NHL)", "farrell"],
        ["Nick Abruzzese (NHL)", "abruzzese", "nicholas abruzzese"],
        ["John Farinacci (NHL)", "farinacci"], ["Jack Rathbone (NHL)", "rathbone"],
        ["Craig Adams (NHL)", "adams"], ["Steve Moore (NHL)", "steven moore"],
        ["Louis Leblanc (NHL)", "leblanc"], "Ian Moore (NHL)", ["Alex Biega (NHL)", "biega"],
        ["Noah Welch (NHL)", "welch"], "Reilly Walsh (NHL)", ["Frank Herrmann (MLB)", "herrmann"],
        ["Hunter Bigge (MLB)", "bigge"]
      ],
      firstyear: [
        ["Matt Birk (NFL)", "birk", "matthew birk"], ["Cameron Brate (NFL)", "brate", "cam brate"],
        ["Alex Killorn (NHL)", "killorn", "alexander killorn"],
        ["Jimmy Vesey (NHL)", "vesey", "jim vesey", "james vesey"], ["Ryan Donato (NHL)", "donato"],
        ["Ted Donato (NHL)", "coach donato"], ["Don Sweeney (NHL)", "sweeney", "donald sweeney"],
        ["John Marino (NHL)", "marino"], ["Alexander Kerfoot (NHL)", "kerfoot", "alex kerfoot"],
        ["Matthew Coronato (NHL)", "coronato", "matt coronato"],
        ["Alex Laferriere (NHL)", "laferriere", "alexander laferriere"],
        ["Dominic Moore (NHL)", "dom moore"], ["Brent Suter (MLB)", "suter"]
      ],
      tourist: [
        ["Jeremy Lin (NBA)", "lin", "linsanity"],
        ["Ryan Fitzpatrick (NFL)", "fitzpatrick", "fitz", "fitzmagic", "ryan fitz"],
        ["Kyle Juszczyk (NFL)", "juszczyk", "juice", "juszcyk", "jusczyk", "juszczyck", "juszyck", "yuszczyk", "kyle jusczyk", "kyle juszcyk"],
        ["Adam Fox (NHL)", "fox"]
      ],
      clever: []
    }
  },

  {
    id: "lampoon",
    prompt: "Name a famous alum of the Harvard Lampoon.",
    short: "Lampoon alum",
    strip: [],
    veritasNote: "George Santayana, who wrote that those who cannot remember the past are condemned to repeat it, drew cartoons for the Lampoon.",
    answers: {
      veritas: [["George Santayana", "santayana", "jorge santayana"]],
      deepcut: [
        ["Patricia Marx", "patty marx"], "Jeff Martin", ["Jeff Schaffer", "schaffer"],
        ["Dan Greaney", "greaney"], ["Jon Vitti", "vitti"], ["Ken Keeler", "keeler"], "Etan Cohen",
        ["Paul Simms", "simms"], "Steve O'Donnell", "Mark O'Donnell", ["Zach Kanin", "kanin"],
        ["Dan Mintz", "mintz"], "Sabrina Wu", ["Carter Burwell", "burwell"],
        ["Laurence O'Keefe", "okeefe", "larry okeefe"], ["Christopher Cerf", "cerf", "chris cerf"],
        ["George W.S. Trow", "george trow", "trow"], ["Ian Frazier", "frazier"],
        ["John Reed", "reed", "jack reed"], ["Robert Sherwood", "sherwood", "robert e sherwood"],
        ["Elliot Richardson", "richardson"], ["John P. Marquand", "john marquand", "marquand"],
        ["Gluyas Williams", "gluyas"], ["Ernest Thayer", "thayer", "ernest lawrence thayer"],
        ["William Gaddis", "gaddis"], ["John Berendt", "berendt"], "James Murdoch",
        ["Holden Karnofsky", "karnofsky", "holden"], ["Paolo Pasco", "pasco"]
      ],
      concentrator: [
        ["Mike Reiss", "reiss", "michael reiss"], ["David X. Cohen", "david cohen", "cohen"],
        ["George Meyer", "meyer"], ["Jim Downey", "downey", "james downey"],
        ["Andy Borowitz", "borowitz"], ["Lawrence O'Donnell", "odonnell", "larry odonnell"],
        ["David Mandel", "mandel", "dave mandel"], ["Alec Berg", "berg"],
        ["Robert Carlock", "carlock"], ["Bill Oakley", "oakley"],
        ["Nicholas Stoller", "stoller", "nick stoller"],
        ["Doug Kenney", "kenney", "douglas kenney"], ["Henry Beard", "beard"],
        ["Kurt Andersen", "andersen"], ["Fred Gwynne", "gwynne"], "Lisa Henson",
        ["Walter Isaacson", "isaacson"], ["Cass Sunstein", "sunstein"],
        ["Justin Hurwitz", "hurwitz"], ["Chase Sui Wonders", "chase wonders", "wonders"]
      ],
      firstyear: [
        ["Greg Daniels", "daniels"], ["Michael Schur", "schur", "mike schur"],
        ["Simon Rich", "rich"], ["Alan Yang", "yang"], ["Al Jean", "jean"],
        ["George Plimpton", "plimpton"], ["Robert Benchley", "benchley"],
        ["William Randolph Hearst", "hearst", "william hearst", "w r hearst"]
      ],
      tourist: [
        ["Conan O'Brien", "conan", "obrien"], ["Colin Jost", "jost"], ["B.J. Novak", "novak"]
      ],
      clever: [["John Updike", "updike"]]
    }
  },

  /* ---------- Harvard in stories ---------- */

  {
    id: "movies",
    prompt: "Name a movie with Harvard in its story.",
    short: "Movie",
    strip: ["a"],
    veritasNote: "The Paper Chase (1973): a first-year at Harvard Law against Professor Kingsfield.",
    answers: {
      veritas: ["The Paper Chase"],
      deepcut: ["Oliver's Story", "A Small Circle of Friends", "Reversal of Fortune", "Quiz Show"],
      concentrator: [
        "With Honors", "Stealing Harvard", "The Great Debaters", "Soul Man", "The Firm",
        "Harvard Man", "Prozac Nation", "On the Basis of Sex"
      ],
      firstyear: [
        "How High",
        ["Legally Blonde 2: Red, White & Blonde", "legally blonde 2", "legally blonde two", "red white and blonde"]
      ],
      tourist: ["Legally Blonde", "The Social Network", "Good Will Hunting"],
      clever: [["Love Story", "love story 1970"]]
    }
  },

  {
    id: "fictional",
    prompt: "Name a fictional character who went to Harvard.",
    short: "Fictional alum",
    strip: ["dr", "mr", "ms"],
    veritasNote: "A small plaque on the Anderson Memorial Bridge remembers Quentin Compson, Faulkner's doomed Harvard freshman.",
    answers: {
      veritas: [["Quentin Compson (The Sound and the Fury)", "quentin", "compson"]],
      deepcut: [
        ["Toofer (30 Rock)", "james spurlock", "toofer spurlock"],
        ["Charles Emerson Winchester III (M*A*S*H)", "winchester", "charles winchester"],
        ["Thurston Howell III (Gilligan's Island)", "howell", "thurston howell"],
        ["James Hart (The Paper Chase)", "hart"], ["Rafael Barba (Law & Order: SVU)", "barba"],
        ["Shreve McCannon (Absalom, Absalom!)", "shreve", "shreve mckenzie", "shreve mackenzie", "mccannon"],
        ["Billy Thomas (Ally McBeal)", "billy", "william thomas"]
      ],
      concentrator: [
        ["Frasier Crane (Cheers, Frasier)", "frasier", "crane"],
        ["Jenny Cavilleri (Love Story)", "jenny", "cavilleri", "jennifer cavilleri"],
        ["Miranda Hobbes (Sex and the City)", "miranda"], ["Paris Geller (Gilmore Girls)", "paris"],
        "Skylar (Good Will Hunting)", ["Ally McBeal", "ally", "mcbeal"],
        ["Jack Donaghy (30 Rock)", "donaghy", "jack"],
        ["Josh Lyman (The West Wing)", "josh", "lyman"],
        ["Frank Underwood (House of Cards)", "underwood", "francis underwood"],
        ["Philip Banks (The Fresh Prince of Bel-Air)", "uncle phil", "phil banks"],
        ["Emmett Richmond (Legally Blonde)", "emmett"]
      ],
      firstyear: [
        ["Warner Huntington III (Legally Blonde)", "warner", "warner huntington"],
        ["Vivian Kensington (Legally Blonde)", "vivian"], ["Louis Litt (Suits)", "louis", "litt"],
        ["Jessica Pearson (Suits)", "jessica", "pearson"],
        ["Patrick Bateman (American Psycho)", "bateman"],
        ["Oliver Barrett IV (Love Story)", "oliver barrett", "oliver", "barrett"]
      ],
      tourist: [
        ["Elle Woods (Legally Blonde)", "elle"], ["Harvey Specter (Suits)", "harvey", "specter"]
      ],
      clever: []
    }
  },

  {
    id: "inventions",
    prompt: "Name something invented, discovered or first done at Harvard.",
    short: "Harvard first",
    strip: ["first", "of"],
    veritasNote: "Operation Match, started by Harvard undergraduates in 1965, was one of the first computer dating services in the United States.",
    answers: {
      veritas: [
        ["Operation Match (computer dating, 1965)", "computer dating", "computer dating service", "computerized dating", "computer matchmaking", "computer date matching", "dating service", "dating by computer"]
      ],
      deepcut: [
        ["Catcher's mask (Fred Thayer, 1877)", "catcher mask", "baseball catcher's mask", "baseball mask", "catcher's mask in baseball"],
        ["21-cm hydrogen line (first detected 1951)", "21 cm line", "21-centimeter line", "21 centimeter hydrogen line", "21 cm", "21 cm radiation", "hydrogen line", "hi line"],
        ["First photograph of a star (Vega, 1850)", "photo of a star", "star photograph", "star photo", "photographing a star", "daguerreotype of a star", "daguerreotype of vega", "photograph of vega", "stellar photography", "astrophotography"],
        ["Woodward's total syntheses (quinine, chlorophyll, vitamin B12)", "woodward", "total synthesis", "quinine", "quinine synthesis", "synthesis of quinine", "synthetic quinine", "total synthesis of quinine", "vitamin b12", "b12", "vitamin b12 synthesis", "synthesis of vitamin b12", "chlorophyll synthesis", "synthesis of chlorophyll", "cholesterol synthesis", "cortisone synthesis", "strychnine synthesis", "reserpine synthesis"],
        ["Harvard architecture (computer design)", "harvard computer architecture"],
        ["First computer-graphics head-mounted display (Ivan Sutherland, 1968)", "vr headset", "virtual reality headset", "virtual reality", "vr", "head-mounted display", "sword of damocles", "augmented reality headset", "ar headset"],
        ["Pound-Rebka experiment (gravitational redshift, 1959)", "pound rebka", "gravitational redshift", "measuring gravitational redshift"],
        ["The flying wedge (football, 1892)", "flying wedge formation", "the wedge"],
        ["Harvard referencing (author-date citations)", "harvard citation", "harvard citations", "harvard citation style", "harvard style", "harvard reference style", "author-date citation", "author-date citations", "author-date referencing", "parenthetical citation", "parenthetical referencing"],
        ["Measles vaccine (John Enders)", "measles vaccination", "measles"],
        ["Reattaching a severed limb (Mass General, 1962)", "limb reattachment", "limb replantation", "replantation", "arm reattachment", "reattaching a severed arm", "reattaching an arm", "reattaching a limb", "reattached arm", "severed limb reattachment"],
        ["Rugby-style football in the U.S. (Harvard v. McGill, 1874)", "rugby football", "rugby-style football", "harvard mcgill game", "harvard-mcgill", "harvard vs mcgill", "rugby in america"],
        ["Growing poliovirus in culture (Enders, Weller and Robbins)", "poliovirus culture", "polio culture", "culturing polio", "culturing poliovirus", "growing polio in culture", "growing poliovirus", "polio tissue culture"],
        ["Small-world experiment (six degrees of separation)", "six degrees of separation", "six degrees", "6 degrees of separation", "6 degrees", "small world problem", "small world", "milgram small world experiment"],
        ["Chemotherapy for childhood leukemia (Sidney Farber)", "leukemia chemotherapy", "chemotherapy for leukemia", "childhood leukemia treatment"],
        ["Smallpox vaccination in America (Benjamin Waterhouse, 1800)", "smallpox vaccination", "smallpox vaccine", "smallpox", "vaccination in america", "vaccine in america", "smallpox vaccine in america"],
        ["Leavitt's law (the Cepheid period-luminosity relation)", "leavitt law", "period-luminosity relation", "period-luminosity relationship", "period luminosity law", "cepheid period-luminosity relation", "cepheid variables", "cepheids", "henrietta leavitt", "henrietta swan leavitt", "leavitt"],
        ["First full face transplant in the U.S. (Brigham and Women's, 2011)", "face transplant", "full face transplant", "facial transplant"]
      ],
      concentrator: [
        ["VisiCalc (the first spreadsheet for personal computers)", "spreadsheet", "spreadsheets", "electronic spreadsheet"],
        "Napalm",
        ["Maxam-Gilbert DNA sequencing", "maxam-gilbert sequencing", "maxam gilbert", "maxam-gilbert method", "dna sequencing", "gene sequencing", "sequencing dna"],
        ["Nuclear magnetic resonance (NMR)", "nmr", "magnetic resonance", "nmr spectroscopy", "purcell", "edward purcell"],
        ["Stellar classification (O B A F G K M)", "spectral classification", "stellar spectral classification", "star classification", "classification of stars", "classifying stars", "spectral classes", "obafgkm", "harvard classification", "harvard spectral classification", "oh be a fine girl kiss me", "annie jump cannon", "annie cannon", "cannon"],
        ["What stars are made of (Cecilia Payne, 1925)", "composition of stars", "stellar composition", "composition of the sun", "what the sun is made of", "stars are made of hydrogen", "stars are hydrogen and helium", "hydrogen in stars", "cecilia payne", "sun is hydrogen", "sun is made of hydrogen"],
        ["OncoMouse (the first patented animal)", "harvard mouse", "patented animal", "patented mouse", "transgenic mouse", "cancer mouse"],
        ["RoboBee", "robobees", "robot bee", "robot bees", "robotic bee", "robotic bees"],
        ["Organs-on-chips", "organ on a chip", "organs on a chip", "organ chips", "organ chip", "lung on a chip"],
        ["Base editing (David Liu)", "base editor", "base editors", "base editing crispr"],
        ["Slowing and stopping light (Lene Hau)", "slowing light", "stopping light", "slow light", "slowed light", "stopped light", "slowing down light", "freezing light"],
        ["First intercollegiate sporting event (Harvard-Yale race, 1852)", "intercollegiate athletics", "intercollegiate sports", "intercollegiate athletic event", "intercollegiate athletic competition", "college sporting event", "college sports", "harvard-yale regatta", "harvard-yale race", "harvard-yale boat race", "regatta"],
        ["External cardiac pacemaker (Paul Zoll, 1952)", "pacemaker", "cardiac pacemaker", "external pacemaker", "heart pacemaker"],
        ["DC cardiac defibrillator (Bernard Lown)", "defibrillator", "cardiac defibrillator", "dc defibrillator", "direct current defibrillator", "defibrillation", "cardioverter", "cardioversion"],
        ["The iron lung", "iron lungs", "drinker respirator", "tank respirator"],
        ["First printing press in British North America (1638)", "printing press", "printing press in america", "printing press in the colonies", "printing press in the american colonies", "printing", "book printed in america", "bay psalm book", "cambridge press"]
      ],
      firstyear: [
        ["The first computer bug (a moth in the Mark II, 1947)", "bug", "computer bugs", "debugging", "debug", "moth", "moth in the computer", "mark ii moth", "grace hopper's bug", "grace hopper bug", "actual computer bug"],
        ["First successful organ transplant (kidney, 1954)", "organ transplant", "organ transplantation", "kidney transplant", "successful kidney transplant", "kidney transplantation", "human organ transplant", "transplant"],
        ["First public demonstration of ether anesthesia (1846)", "anesthesia", "anaesthesia", "ether", "ether anesthesia", "surgical anesthesia", "general anesthesia", "anesthetic", "ether dome", "surgery under ether", "use of ether", "use of anesthesia", "public demonstration of ether", "public demonstration of anesthesia"],
        ["The case method", "case study method", "case studies", "case study", "casebook method", "hbs case method", "case method of teaching"],
        "Facemash", "Datamatch",
        ["Harvard Stadium (first large reinforced-concrete stadium, 1903)", "stadium", "concrete stadium", "reinforced concrete stadium", "college stadium", "football stadium", "college football stadium", "reinforced concrete"],
        ["The Skinner box", "skinner boxes", "skinner's box", "operant conditioning chamber", "operant conditioning", "skinner", "bf skinner"],
        ["The MBA degree", "mba", "mba program", "master of business administration", "masters of business administration"]
      ],
      tourist: [
        ["Facebook", "thefacebook", "facebook.com", "thefacebook.com", "fb"],
        ["Harvard Mark I computer", "mark i", "mark 1", "mark one", "harvard mark i", "harvard mark 1", "harvard mark one", "mark i computer", "mark 1 computer", "ascc", "ibm ascc", "automatic sequence controlled calculator", "computer", "programmable computer", "digital computer", "grace hopper"],
        ["Altair BASIC (Microsoft's first product)", "microsoft basic", "ms basic", "basic for the altair", "altair", "microsoft's first product", "microsoft's first software", "microsoft"],
        ["Higher education in the American colonies (Harvard, 1636)", "higher education", "higher education in america", "american higher education", "college", "college in america", "college in the colonies", "college in the american colonies", "american college", "university", "university in america", "american university", "oldest college", "oldest university", "oldest college in america", "oldest university in america"]
      ],
      clever: []
    }
  }
];

if (typeof module !== "undefined") { module.exports = DS_PROMPTS; }
