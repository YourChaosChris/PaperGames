// text/nl/maeusekreis.js
// Rules and history texts of maeusekreis (nl). Loaded by maeusekreis-rules.html and maeusekreis-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.nl, {
    maeusekreis_rules_title: "Regels van Muizencirkel",
    maeusekreis_rules_intro: "Een kat en een muis op een cirkel van punten. De muis rent alleen over de cirkel; de kat mag ook over rechte lijnen dwars door de cirkel. Kan de kat de muis vangen voordat zijn stappen op zijn?",
    maeusekreis_rules_basics_title: "De regels",
    maeusekreis_term_board: "Het bord",
    maeusekreis_rules_board: "De punten liggen op een cirkel en elk punt is verbonden met de twee buren. Een paar stippellijnen lopen dwars door de cirkel. Makkelijk heeft 8 punten, Gemiddeld 10 en Moeilijk 12. Kat en muis beginnen op willekeurige punten, minstens drie punten uit elkaar.",
    maeusekreis_term_moves: "Bewegen",
    maeusekreis_rules_moves: "De muis beweegt eerst, daarna de kat, enzovoort. Elke beurt gaat het stuk één stap naar een buurpunt; blijven staan mag niet. De muis gebruikt alleen de cirkel. De kat gebruikt ook de stippellijnen. De muis mag niet op de kat stappen. Tik op een gemarkeerd punt om erheen te gaan.",
    maeusekreis_term_end: "Gevangen of ontsnapt",
    maeusekreis_rules_end: "Als de kat op het punt van de muis stapt, vangt hij de muis en wint hij. Niemand raakt gewond: het spel is gewoon afgelopen. De kat heeft een vast aantal stappen, dat boven het bord staat. Zijn die op terwijl de muis nog vrij is, dan ontsnapt de muis en wint.",
    maeusekreis_term_steps: "Hoeveel stappen",
    maeusekreis_rules_steps: "Het aantal stappen wordt voor elke start berekend. Bij twee spelers en als jij de kat bent, heeft de kat precies genoeg stappen om de muis te vangen, maar alleen als hij er geen verspilt. Als jij tegen de computer de muis bent, heeft de kat één stap minder en kan een oplettende muis ontsnappen.",
    maeusekreis_term_computer: "De computer",
    maeusekreis_rules_computer: "Tegen de computer kies je kat of muis. Makkelijk maakt veel fouten, Gemiddeld een paar en Moeilijk geen. De knop Tip toont de beste stap; Ongedaan maken haalt je laatste zet terug.",
    maeusekreis_history_title: "De geschiedenis van Muizencirkel",
    maeusekreis_history_origins_title: "Oude achtervolgingsspellen",
    maeusekreis_history_origins_p1: "Spellen waarin de ene kant jaagt en de andere probeert te ontsnappen, zijn in veel landen bekend. In Europa wordt al eeuwenlang vos en ganzen gespeeld op een bord met lijnen en punten; vergelijkbare jachtspellen komen uit Azië. De ene kant is sterk, de andere heeft meer stukken of ruimte.",
    maeusekreis_history_maths_title: "Een achtervolging op punten en lijnen",
    maeusekreis_history_maths_p1: "Vanaf eind jaren zeventig onderzochten wiskundigen achtervolgingen op netwerken van punten en lijnen: op welke netwerken kan een jager een vluchter altijd vangen? Het spel heet vaak politie en boef. Op een gewone cirkel ontsnapt de renner altijd; sluiproutes dwars door de cirkel veranderen dat.",
    maeusekreis_history_here_title: "Muizencirkel hier",
    maeusekreis_history_here_p1: "Het idee van een kat en muis op een cirkel kwam van een speler. De PaperGames-regels zijn eigen: de muis blijft op de cirkel, de kat mag afsnijden en een zoekactie langs alle posities bepaalt hoeveel stappen de kat krijgt.",
  maeusekreis_sum_goal: "De kat vangt de muis. De muis blijft vrij tot de kat al zijn stappen heeft gebruikt.",
  maeusekreis_sum_step1: "Muis en kat om de beurt, de muis eerst. Eén stap per beurt; niemand blijft staan.",
  maeusekreis_sum_step2: "De muis loopt alleen langs de cirkel.",
  maeusekreis_sum_step3: "De kat mag ook de gestippelde lijnen gebruiken.",
  maeusekreis_pic_moves: "De grote stippen laten zien waar deze kat heen kan.",
  maeusekreis_sum_end: "De kat stapt op de muis: gevangen. Als alle stappen van de kat op zijn, wint de muis.",
  maeusekreis_pic_caught: "De kat neemt de stippellijn: gevangen."
});
I18n.markTextLoaded("nl");
