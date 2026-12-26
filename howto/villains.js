/* howto/villains.js: picture explanation. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    Howto.init({ slug: "villains", steps: [
      // picture: plan steps checked; hand retains high values
      { pics: Howto.sign("1 2 3")+Howto.arrow()+Howto.tile("","mark",30), t: {
        en: "Finish your plan, then keep the most card value in your hand.",
        de: "Erfüll deinen Plan und behalte danach den höchsten Kartenwert auf der Hand.",
        fr: "Achève ton plan et garde le plus de valeur en cartes en main.",
        es: "Completa tu plan y conserva el mayor valor de cartas en la mano.",
        it: "Completa il piano e conserva in mano il maggior valore di carte.",
        nl: "Voltooi je plan en houd daarna de meeste kaartwaarde in je hand.",
        pl: "Wykonaj plan i zachowaj na koniec największą wartość kart na ręce.",
        uk: "Виконай план і залиш собі найбільшу вартість карт на руці.",
        ru: "Выполни план и оставь на руке наибольшую стоимость карт.",
        ja: "計画を完了し、手札に最も高いカード価値を残そう。",
        zh: "完成计划，并让手牌剩余点数最多。",
        ar: "أكمل خطتك واحتفظ بأعلى قيمة من الأوراق في يدك."
      } },
      // picture: tap Collect, then two market cards
      { pics: Howto.tile("✋","",32)+Howto.arrow()+Howto.card("")+Howto.card(""), t: {
        en: "Choose Collect to take two cards or a plan step to pay its cost.",
        de: "Wähle Sammeln für zwei Karten oder einen Planschritt und bezahle den Preis.",
        fr: "Choisis Collecter pour prendre deux cartes ou une étape et paie son coût.",
        es: "Elige Reunir para tomar dos cartas o un paso y paga su coste.",
        it: "Scegli Raccogli per prendere due carte oppure un passo e pagane il costo.",
        nl: "Kies Verzamelen voor twee kaarten of een planstap en betaal de prijs.",
        pl: "Wybierz Zbieraj, by wziąć dwie karty, albo krok planu i opłać jego koszt.",
        uk: "Обери Зібрати, щоб узяти дві карти, або крок плану й сплати його ціну.",
        ru: "Выбери Сбор, чтобы взять две карты, или шаг плана и оплати его цену.",
        ja: "「集める」で2枚引くか、計画の一手を選んでコストを払おう。",
        zh: "选择“收集”拿两张牌，或选择计划步骤并支付费用。",
        ar: "اختر الجمع لأخذ ورقتين أو خطوة من الخطة وادفع كلفتها."
      } },
      // picture: hero on place adds its strength to step cost
      { pics: Howto.tile("3","",32)+Howto.sign("+")+Howto.tile("2","",32)+Howto.sign("= 5"), t: {
        en: "A hero raises the price at its place, then leaves when you complete a step there.",
        de: "Ein Held verteuert Schritte an seinem Ort und verschwindet nach einem dortigen Schritt.",
        fr: "Un héros augmente le coût sur place, puis part quand tu y accomplis une étape.",
        es: "Un héroe encarece los pasos allí y se va al completar uno en ese lugar.",
        it: "Un eroe aumenta il costo sul posto e se ne va dopo un passo lì.",
        nl: "Een held verhoogt daar de prijs en vertrekt zodra je er een stap voltooit.",
        pl: "Bohater podnosi tam koszt i odchodzi, gdy wykonasz krok w tym miejscu.",
        uk: "Герой підвищує там ціну й іде, коли ти виконуєш крок у цьому місці.",
        ru: "Герой повышает там цену и уходит, когда ты выполняешь шаг в этом месте.",
        ja: "英雄はその場所のコストを上げ、そこで一手進めると去るよ。",
        zh: "英雄会提高所在地点的费用；你在那里完成一步后他就离开。",
        ar: "يرفع البطل الكلفة في مكانه، ثم يغادر عند إتمام خطوة هناك."
      } }
    ] });
  });
})();
