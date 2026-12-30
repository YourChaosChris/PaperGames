// text/nl/wallmaze.js
// Rules and history texts of wallmaze (nl). Loaded by wallmaze-rules.html and wallmaze-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.nl, {
    wallmaze_rules_title: "Muurlabyrint-regels",
    wallmaze_rules_intro: "Een snel overzicht van hoe PaperGames het Muurlabyrint speelt - handig als je het even kwijt bent, of het net leert.",
    wallmaze_rules_basics_title: "Het basisidee",
    wallmaze_term_setup: "De opstelling",
    wallmaze_rules_setup: "Elke speler heeft één pion, die start in het midden van zijn eigen rand van een 9x9-bord, en tien muren in reserve. Speler 1 mikt op de verste rij onderaan, speler 2 op de verste rij bovenaan - wie zijn pion daar het eerst krijgt, wint.",
    wallmaze_term_moving: "Je pion bewegen",
    wallmaze_rules_moving: "Op je beurt beweeg je je pion één veld omhoog, omlaag, links of rechts, of je plaatst een muur. Staan de twee pionnen naast elkaar, dan mag je recht over de andere pion springen; blokkeert een muur of de rand van het bord die sprong, dan mag je in plaats daarvan diagonaal eromheen stappen.",
    wallmaze_term_walls: "Muren plaatsen",
    wallmaze_rules_walls: "Een muur is twee velden lang en blokkeert beweging er recht overheen, voor beide spelers. Muren mogen elkaar nooit overlappen of kruisen, en een muur mag nooit geplaatst worden als die de laatst overgebleven weg van een speler naar zijn doelrij zou afsluiten - er is altijd minstens één doorgang.",
    wallmaze_rules_end_title: "Het spel winnen",
    wallmaze_term_win: "Hoe het spel eindigt",
    wallmaze_rules_win: "Zodra de pion van een speler een willekeurig veld van zijn doelrij bereikt, wint hij - de kolom maakt niet uit.",
    wallmaze_history_title: "De Geschiedenis van het Muurlabyrint",
    wallmaze_history_origins_title: "Spellen met muren en paden",
    wallmaze_history_origins_p1: "Racespellen waarin de spelers het bord tijdens het spel veranderen, zijn een oud idee binnen de abstracte strategiespellen: in plaats van alleen vooruit te gaan, kun je een beurt gebruiken om de ander een obstakel in de weg te zetten.",
    wallmaze_history_origins_p2: "Het behoort tot een bredere familie van \"blokkerende doolhof\"-spellen, waarbij het bord zelf van vorm verandert in de loop van het spel, in plaats van vast te blijven zoals een schaakbord - elke muur die een speler plaatst, hervormt permanent de paden die beide pionnen voor de rest van het spel kunnen nemen.",
    wallmaze_history_design_title: "Eenvoudige Regels, Echte Diepgang",
    wallmaze_history_design_p1: "Het hele regelwerk past op één kaartje - beweeg je pion of plaats een muur, bereik de overkant om te winnen - toch geeft de spanning tussen vooruitrennen en een beurt opofferen om juist je tegenstander te blokkeren het echte strategische diepgang.",
    wallmaze_history_design_p2: "Zulke spellen zijn ook een goede oefening voor computerprogramma's: er zijn heel veel stellingen, maar elke stelling is makkelijk te beschrijven (twee pionnen, de muren op het bord en de regel dat er altijd een pad open moet blijven). De computertegenstander in PaperGames beoordeelt een stelling vooral door te vergelijken hoeveel stappen elke pion nog nodig heeft om zijn doel te bereiken.",
    wallmaze_history_names_title: "Waarom een andere naam",
    wallmaze_history_names_p1: "Hetzelfde spelprincipe wordt ook verkocht onder de naam Quoridor, een geregistreerd merk van Gigamic. PaperGames heeft geen band met Gigamic of dat spel en gebruikt daarom de eigen naam Muurlabyrint.",
    wallmaze_history_version_title: "Deze Versie",
    wallmaze_history_version_p1: "PaperGames speelt op een 9x9-bord met tien muren per speler. Een muur plaatsen is een eigen kleine modus: tik op \"Muur plaatsen\", tik ergens op het bord om de dichtstbijzijnde toegestane muur daar in voorbeeld te zien, en bevestig - een op een touchscreen bewust ruim doelvlak, in plaats van een precieze plek te moeten raken.",
  wallmaze_sum_goal: "Bereik als eerste de andere kant van het bord.",
  wallmaze_sum_step1: "Beweeg je pion één vak: omhoog, omlaag, links of rechts.",
  wallmaze_sum_step2: "Of plaats een van je 10 muren.",
  wallmaze_sum_step3: "Een muur mag de weg nooit helemaal afsluiten.",
  wallmaze_pic_start: "Beide pionen starten in het midden van hun rand.",
  wallmaze_pic_wall: "Een muur is twee vakken lang.",
  wallmaze_pic_jump: "Pionnen naast elkaar: je mag erover springen.",
  wallmaze_sum_end: "De eerste pion aan de overkant wint."
});
I18n.markTextLoaded("nl");
