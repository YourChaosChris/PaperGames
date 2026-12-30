// text/ar/linienwaechter.js
// Rules and history texts of linienwaechter (ar). Loaded by linienwaechter-rules.html and linienwaechter-history.html only (see i18n.js, data-i18n-text).

Object.assign(STRINGS.ar, {
    sudoku_rules_basics_title: "الفكرة الأساسية",
    sudoku_term_goal: "الهدف",
    sudoku_term_input: "إدخال الأرقام",
    sudoku_rules_end_title: "إنهاء اللغز",
    sudoku_term_win: "الحل",
    sudoku_term_difficulty: "مستوى الصعوبة",
    linienwaechter_rules_title: "قواعد حراس الخطوط",
    linienwaechter_rules_intro: "مرجع سريع لكيفية لعب لعبة حراس الخطوط على PaperGames - مفيد إذا كنت قد نسيت القواعد أو كنت تتعلمها.",
    linienwaechter_term_board: "اللوحة",
    linienwaechter_rules_board: "تقسم الخطوط السميكة اللوحة المربعة إلى عدد من المناطق مساوٍ لعدد صفوف اللوحة.",
    linienwaechter_rules_goal: "ضع حارساً واحداً بالضبط في كل منطقة. كل لغز تنشئه PaperGames له حل واحد بالضبط.",
    linienwaechter_term_lines: "قاعدة الخطوط",
    linienwaechter_rules_lines: "يراقب الحارس صفه بالكامل وعموده بالكامل وكلا القطرين، مهما كانت المسافة بعيدة. لا يجوز لأي حارسين الوقوف على خط يراقبه أحدهما - لذا يوجد حارس واحد بالضبط في كل صف وكل عمود أيضاً.",
    linienwaechter_rules_input: "اضغط على الخلية لوضع حارس فيها واضغط عليها مرة أخرى لإزالته. الحارسان اللذان يراقبان بعضهما البعض، أو الحارسان في منطقة واحدة، يظهران باللون الأبيض على خلفية سوداء.",
    linienwaechter_rules_difficulty: "المستوى السهل يستخدم لوحة 6x6، والمتوسط 8x8، والصعب 10x10.",
    linienwaechter_rules_hint: "زر التلميح يميز أولاً الحارس الذي ليس جزءاً من الحل. إذا كان جميع حراسك في أماكنهم الصحيحة، فإنه يضع الحارس المفقود التالي. التلميحات غير محدودة؛ اللغز الذي يتم حله باستخدام التلميحات لا يزال يُحتسب فوزاً.",
    linienwaechter_rules_win: "يتم حل اللغز بمجرد أن تحتوي كل منطقة على حارس واحد وألا يراقب أي حارسين بعضهما البعض.",
    linienwaechter_history_title: "تاريخ حراس الخطوط",
    linienwaechter_history_origins_title: "من رقعة الشطرنج",
    linienwaechter_history_origins_p1: "الفكرة الكامنة وراء حراس الخطوط هي مسألة الملكات الثماني. طرحها مؤلف مسائل الشطرنج ماكس بيتسيل في عام 1848: ضع ثماني ملكات على رقعة الشطرنج بحيث لا تستطيع أي منهما أسر الأخرى. هناك 92 طريقة للقيام بذلك، وقد عمل علماء رياضيات مثل كارل فريدريش غاوس على هذا اللغز.",
    linienwaechter_history_origins_p2: "تتحرك الملكة على طول الصفوف والأعمدة والأقطار - وهي بالضبط الخطوط التي يراقبها الحارس هنا. حراس هذا اللغز لا يتحركون أبداً؛ بل يجب وضعهم فقط.",
    linienwaechter_history_names_title: "المناطق",
    linienwaechter_history_names_p1: "يضيف حراس الخطوط مناطق إلى اللغز القديم: من بين الطرق العديدة لوضع الحراس، توجد طريقة واحدة فقط تضع حارساً في كل منطقة. تخبرك المناطق من أين تبدأ.",
    linienwaechter_history_names_p2: "يتم إنشاء كل لغز هنا حديثاً على جهازك: يتم اختيار وضع صالح، وتنمو المناطق حوله، ولا يتم الاحتفاظ باللغز إلا إذا وجد المحلل المدمج حلاً واحداً بالضبط.",
  linienwaechter_sum_goal: "ضع حارسًا واحدًا بالضبط في كل منطقة.",
  linienwaechter_sum_step1: "اضغط على خلية لوضع حارس، اضغط مرة أخرى لإزالته.",
  linienwaechter_sum_step2: "الحارس يراقب صفه وعموده وقطريه.",
  linienwaechter_sum_step3: "لا يجوز لأي حارس الوقوف على خط مراقب من قبل حارس آخر.",
  linienwaechter_pic_watch: "العلامات × تُظهر كل الخلايا التي يراقبها هذا الحارس.",
  linienwaechter_sum_end: "يُحل عندما يكون في كل منطقة حارس ولا يرى أي حارسين بعضهما.",
  linienwaechter_pic_solved: "لوحة مُحلّولة: حارس واحد في كل منطقة."
});
I18n.markTextLoaded("ar");
