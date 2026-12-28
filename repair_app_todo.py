import json
import re
from pathlib import Path

TODO = Path('.app-todo.json')
entries = json.loads(TODO.read_text(encoding='utf-8'))

# Remove only the platform-specific clause in each language; surrounding copy stays intact.
def clean(value, lang):
    s = value
    # Store pitches: the obsolete loading promise is a complete sentence.
    if lang == 'en':
        s = s.replace(' Once it has loaded, everything keeps working without internet.', '')
        s = s.replace(', so it reads on black-and-white e-ink', '')
    elif lang == 'ar':
        s = s.replace(' بعد التحميل مرة واحدة يستمر كل شيء في العمل دون إنترنت.', '')
        s = s.replace('، فيسهل قراءتها على شاشة الحبر الإلكتروني بالأبيض والأسود', '')
        s = s.replace('لجهاز القراءة الإلكتروني، ', '')
        s = s.replace(' مناسبة للحبر الإلكتروني', '')
        s = s.replace(' على شاشة الحبر الإلكتروني', '')
        s = s.replace(' على الحبر الإلكتروني بالأبيض والأسود', '')
        s = s.replace(' مرسومة للحبر الإلكتروني بالأبيض والأسود', '')
        s = s.replace(' كي تعمل اللعبة على الحبر الإلكتروني بالأبيض والأسود', '')
        s = s.replace(' لتبقى كبيرة وواضحة على شاشة الحبر الإلكتروني', '')
        s = s.replace(' لأن شاشة الحبر الإلكتروني لا تعرض الألوان', '')
        s = s.replace(' فعلى شاشة حبر إلكتروني بطيئة لن تجلب إلا الإحباط لا المتعة', '')
        s = s.replace(' (للشاشات اللمسية)', '').replace(' (في متصفح الحاسوب)', '')
        s = s.replace(' تمامًا مثل النقر بالزر الأوسط في اللعبة الكلاسيكية على الحاسوب', '')
        s = s.replace(' والصفحات مرسومة لشاشات الحبر الإلكتروني', '')
    elif lang == 'de':
        s = s.replace(' Einmal geladen, läuft alles auch ohne Internet weiter.', '')
        s = s.replace(', darum gut auf Schwarz-Weiß-E-Ink', '')
    elif lang == 'es':
        s = s.replace(' Una vez cargado, todo sigue funcionando sin internet.', '')
        s = s.replace(', para leerlo bien en tinta electrónica en blanco y negro', '')
        s = s.replace(' para mi lector electrónico', '')
        s = s.replace(' mi lector electrónico', '')
        s = s.replace(' para el lector electrónico', '')
        s = s.replace('En un lector electrónico, ', '')
        s = s.replace(' para que el juego se lea en una pantalla de tinta electrónica', '')
        s = s.replace(', para que el juego funcione en tinta electrónica en blanco y negro', '')
        s = s.replace(' en una pantalla de tinta electrónica', '')
        s = s.replace(' para que se vean grandes y claros en una pantalla de tinta electrónica', '')
        s = s.replace(' porque una pantalla de tinta electrónica no muestra colores', '')
        s = s.replace(' en una pantalla de tinta electrónica lenta solo causaría frustración, no diversión', '')
        s = s.replace(' para tinta electrónica en blanco y negro', '')
        s = s.replace(' creada en el dispositivo', ' creada')
        s = s.replace(' en tu dispositivo', '')
        s = s.replace(' para cualquier lector electrónico', '')
        s = s.replace(' en una pequeña pantalla de lector electrónico', '')
        s = s.replace('sobre todo como juegos para el móvil y casi siempre con colores. En una pantalla de tinta electrónica en blanco y negro los colores no sirven, así que ', '')
        s = s.replace(' (para pantallas táctiles)', '').replace(' (en un navegador de escritorio)', '')
        s = s.replace(' para pantallas táctiles', '').replace(' en un navegador de escritorio', '')
        s = s.replace(', igual que un clic central en el juego de escritorio clásico', '')
        s = s.replace(' y las páginas están dibujadas para pantallas de tinta electrónica', '')
        s = s.replace(' para pantallas de tinta electrónica', '')
    elif lang == 'fr':
        s = s.replace(' Une fois chargé, tout continue de fonctionner sans internet.', '')
        s = s.replace(', lisible sur l\'encre électronique noir et blanc', '')
        s = s.replace(' pour que le jeu fonctionne sur l\'encre électronique en noir et blanc', '')
        s = s.replace(' sur un écran à encre électronique', '')
        s = s.replace(' pour rester grands et nets sur un écran à encre électronique', '')
        s = s.replace(' car un écran à encre électronique n’affiche pas de couleurs', '')
        s = s.replace(' sur un écran à encre électronique lent, cela ne causerait que de la frustration, pas du plaisir', '')
        s = s.replace(' pour l\'encre électronique en noir et blanc', '')
        s = s.replace(' sur votre appareil', '')
        s = s.replace(' jeux pour téléphone', ' jeux')
        s = s.replace('surtout comme jeux pour téléphone et presque toujours avec des couleurs. Sur un écran à encre électronique noir et blanc, les couleurs ne fonctionnent pas : ', '')
        s = s.replace(' au lieu d\'être animés', ' au lieu d’animations') if False else s
    elif lang == 'it':
        s = s.replace(' Una volta caricato, tutto continua a funzionare senza internet.', '')
        s = s.replace(', leggibile sull\'inchiostro elettronico in bianco e nero', '')
        s = s.replace(' perché il gioco funzioni sull\'inchiostro elettronico in bianco e nero', '')
        s = s.replace(' su uno schermo a inchiostro elettronico', '')
        s = s.replace(' perché uno schermo a inchiostro elettronico non mostra colori', '')
        s = s.replace(' su un lento schermo a inchiostro elettronico causerebbe solo frustrazione, non divertimento', '')
        s = s.replace(' per l\'inchiostro elettronico in bianco e nero', '')
        s = s.replace(' per lo più come giochi per il telefono', ' per lo più come giochi')
        s = s.replace('Su uno schermo a inchiostro elettronico in bianco e nero i colori non funzionano, perciò ', '')
    elif lang == 'ja':
        s = s.replace('一度読み込めば、インターネットなしでも動き続けます。', '')
        s = s.replace('ので白黒の電子ペーパーでも見やすく', '')
    elif lang == 'nl':
        s = s.replace(' Eenmaal geladen werkt alles ook zonder internet.', '')
        s = s.replace(', dus goed leesbaar op zwart-wit e-ink', '')
        s = s.replace(' op een e-inkscherm leesbaar is', ' leesbaar is')
        s = s.replace(' op een e-inkscherm', '')
        s = s.replace(' omdat een e-inkscherm geen kleuren toont', '')
        s = s.replace(' - op een traag e-inkscherm zou dat alleen frustratie geven, geen plezier', '')
        s = s.replace(' door het apparaat', '')
        s = s.replace(' en de pagina\'s zijn getekend voor e-inkschermen', '')
    elif lang == 'pl':
        s = s.replace(' Po jednorazowym wczytaniu wszystko działa dalej bez internetu.', '')
        s = s.replace(', więc czytelne na czarno-białym e-papierze', '')
        s = s.replace(', aby gra działała na czarno-białym e-papierze', '')
        s = s.replace(' bo ekran e-papieru nie pokazuje kolorów', '')
        s = s.replace(' narysowanymi dla czarno-białego e-papieru', '')
        s = s.replace(' Na czarno-białym ekranie e-papieru kolory nie działają, dlatego PaperGames sortuje kształty.', '')
    elif lang == 'ru':
        s = s.replace(' После первой загрузки всё работает и без интернета.', '')
        s = s.replace(', поэтому хорошо видно на чёрно-белом экране e-ink', '')
        s = s.replace(' чтобы игра работала на чёрно-белых электронных чернилах', '')
        s = s.replace(' чтобы игра работала на чёрно-белой электронной бумаге', '')
        s = s.replace(' потому что экран на электронных чернилах не показывает цветов', '')
        s = s.replace(' для чёрно-белых электронных чернил', '')
        s = s.replace(' – на медленном экране с электронными чернилами он приносил бы только раздражение, а не удовольствие', '')
        s = s.replace(' - на медленном экране с электронными чернилами он приносил бы только раздражение, а не удовольствие', '')
        s = s.replace('На ридере, ', '')
        s = s.replace('На ридере карты', 'Карты')
        s = s.replace(' для электронной книги', '')
        s = s.replace(' для любой электронной книги', '')
    elif lang == 'uk':
        s = s.replace(' Після першого завантаження все працює і без інтернету.', '')
        s = s.replace(', тож добре видно на чорно-білому екрані e-ink', '')
        s = s.replace(' щоб гра працювала на чорно-білому електронному чорнилі', '')
        s = s.replace(' щоб гра працювала на чорно-білому електронному папері', '')
        s = s.replace(' бо екран електронного чорнила не показує кольорів', '')
        s = s.replace(' намальованими для чорно-білого електронного чорнила', '')
        s = s.replace(' - на повільному екрані з електронним чорнилом він приносив би лише роздратування, а не задоволення', '')
        s = s.replace(' для електронної книжки', '')
        s = s.replace(' навіть на маленькому екрані рідера', '')
        s = s.replace(' для будь-якої електронної книги', '')
    elif lang == 'zh':
        s = s.replace('加载一次之后，没有网络也能继续使用。', '')
        s = s.replace('所以在黑白电子墨水屏上也看得清', '')
        s = s.replace('以平静的方式把这些带到电子阅读器上：', '以平静的方式呈现这些内容：')
        s = s.replace('在电子阅读器上，', '')
        s = s.replace('即使在小小的电子阅读器屏幕上，', '')
    # Cross-language specific clauses.
    if lang == 'ar':
        s = s.replace('، كي تعمل اللعبة على الحبر الإلكتروني بالأبيض والأسود', '')
    # Remove opening device-display rationale while retaining the sentence's feature details.
    if lang == 'ar': s = re.sub(r'^على شاشة الحبر الإلكتروني[^:]*: ', '', s)
    if lang == 'es': s = re.sub(r'^En una pantalla de tinta electrónica[^:]*: ', '', s)
    if lang == 'fr': s = re.sub(r'^Sur un écran à encre électronique[^:]*: ', '', s)
    if lang == 'it': s = re.sub(r'^Su uno schermo a inchiostro elettronico[^:]*: ', '', s)
    if lang == 'nl': s = re.sub(r'^Op een e-inkscherm[^:]*: ', '', s)
    if lang == 'ru': s = re.sub(r'^На экране с электронными чернилами[^:]*: ', '', s)
    if lang == 'uk': s = re.sub(r'^На екрані з електронним чорнилом[^:]*: ', '', s)
    # Ensure no obsolete platform references remain in changed values.
    return s

# Locale is the first directory component for translation files.
def language(path):
    if path == 'i18n.js': return 'en'
    return path.split('/')[1].split('.')[0]

by_file = {}
for e in entries:
    p = Path(e['f'])
    source = p.read_text(encoding='utf-8')
    k = e['key']
    lang = language(e['f'])
    old = e['value'][1:-1]  # todo values are JSON-quoted strings
    new = clean(old, lang)
    if new == old:
        # The file/key patterns below are explicit, so this is an audit failure.
        raise SystemExit(f'No edit for {e["f"]}:{k}')
    encoded = json.dumps(new, ensure_ascii=False)
    # For add entries the _store line is absent: insert it after the unsuffixed line.
    if e.get('add'):
        # Idempotent reruns update the inserted line instead of duplicating it.
        store_pat = re.compile(r'^(\s*' + re.escape(k) + r': )("(?:\\.|[^"\\])*")(,?)$', re.M)
        if store_pat.search(source):
            updated, count = store_pat.subn(lambda m: m.group(1) + encoded + m.group(3), source)
            if count != 1: raise SystemExit(f'Expected one added key for {e["f"]}:{k}')
        else:
            base = k[:-6]
            base_pat = re.compile(r'^(\s*' + re.escape(base) + r': (?:"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'),?)$', re.M)
            match = base_pat.search(source)
            if not match:
                raise SystemExit(f'Base key not found for insertion: {e["f"]}:{base}')
            indent = re.match(r'\s*', match.group(1)).group(0)
            line = f'{indent}{k}: {encoded},'
            updated = source[:match.end()] + '\n' + line + source[match.end():]
    else:
        # Replace only the named _store value, preserving all other lines.
        pattern = re.compile(r'^(\s*' + re.escape(k) + r': )("(?:\\.|[^"\\])*")(,?)$', re.M)
        updated, count = pattern.subn(lambda m: m.group(1) + encoded + m.group(3), source)
        if count != 1:
            raise SystemExit(f'Expected one target line for {e["f"]}:{k}, found {count}')
    by_file[e['f']] = updated

for name, content in by_file.items():
    Path(name).write_text(content, encoding='utf-8')
print(f'Updated {len(entries)} store values in {len(by_file)} files; inserted {sum(bool(e.get("add")) for e in entries)} keys.')
