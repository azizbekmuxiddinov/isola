// Every project comes from the posts listed in `posts` (t.me/isola_uz/<id>).
var TYPES = [
  { id: 'entry', ru: 'Входные группы', uz: 'Kirish zonalari' },
  { id: 'office', ru: 'Офисы и банки', uz: 'Ofis va banklar' },
  { id: 'horeca', ru: 'Отели и рестораны', uz: 'Mehmonxona va restoranlar' },
  { id: 'show', ru: 'Шоурумы и выставки', uz: 'Shourum va ko‘rgazmalar' },
  { id: 'edu', ru: 'Учебные центры', uz: 'O‘quv markazlari' },
  { id: 'home', ru: 'Дома', uz: 'Uylar' }
];
var PROJECTS = [
  { id: 'walnut', t: 'entry', post: 743, s: [[800,599],[650,472]],
    ru: ['Гнутая стойка', 'Стойка рецепции с радиусным углом. ЛМДФ и шпонированный МДФ.', 'апрель 2022'],
    uz: ['Egma resepshn', 'Burchagi radiusli resepshn stoykasi. LMDF va shponlangan MDF.', '2022-yil aprel'] },
  { id: 'entry', t: 'entry', post: 841, s: [[800,600],[800,599],[599,800],[800,599],[800,600],[641,800],[583,777]],
    ru: ['Семь входных групп', 'Стойки рецепции, стеновые панели и подсветка на семи объектах. Всё снято вживую, без рендеров.', 'октябрь 2024'],
    uz: ['Yettita kirish zonasi', 'Yettita obyektda resepshn stoykalari, devor panellari va yoritish. Hammasi jonli suratlar, render emas.', '2024-yil oktabr'] },
  { id: 'gross', t: 'entry', post: 593, s: [[800,698],[800,698]],
    ru: ['Gross Insurance', 'Стойка рецепции для страховой компании.', 'март 2021'],
    uz: ['Gross Insurance', 'Sug‘urta kompaniyasi uchun resepshn stoykasi.', '2021-yil mart'] },
  { id: 'aloqatech', t: 'entry', post: 782, s: [[650,472],[650,472],[650,472]],
    ru: ['Aloqa Tech Lab', 'Мебель и стеллаж для входной зоны.', 'октябрь 2022'],
    uz: ['Aloqa Tech Lab', 'Kirish zonasi uchun mebel va stellaj.', '2022-yil oktabr'] },

  { id: 'aloqabank', t: 'office', post: 645, s: [[800,596],[800,596],[800,596],[800,596],[800,596],[800,596]],
    ru: ['Филиал Aloqabank', 'Белые рабочие столы, колонны в натуральном шпоне и шкафы для одежды.', 'июль 2021'],
    uz: ['Aloqabank filiali', 'Oq ish stollari, tabiiy shpon bilan qoplangan ustunlar va kiyim shkaflari.', '2021-yil iyul'] },
  { id: 'conf', t: 'office', post: 875, s: [[600,800],[600,710],[600,800],[600,800],[600,800]],
    ru: ['Конференц-зал', 'Овальный стол в центре и дуговые ряды вокруг него.', 'февраль 2025'],
    uz: ['Konferens-zal', 'Markazda oval stol, atrofida yoysimon qatorlar.', '2025-yil fevral'] },
  { id: 'office', t: 'office', post: 862, s: [[650,472],[650,472]],
    ru: ['Кабинет руководителя', 'Рабочий стол с тумбой и стена из шкафов.', 'февраль 2025'],
    uz: ['Rahbar kabineti', 'Tumbali ish stoli va devor bo‘ylab shkaflar.', '2025-yil fevral'] },
  { id: 'table', t: 'office', post: 800, s: [[800,596],[800,596]],
    ru: ['Переговорный стол', 'Большой стол для проведения переговоров.', 'ноябрь 2022'],
    uz: ['Muzokara stoli', 'Muzokaralar uchun katta stol.', '2022-yil noyabr'] },
  { id: 'veneer', t: 'office', post: 802, s: [[650,472]],
    ru: ['Зал в шпоне', 'Декор из шпона со встроенной подсветкой на стене и потолке.', 'ноябрь 2022'],
    uz: ['Shponli zal', 'Devor va shiftda shpon dekor, ichiga yoritish o‘rnatilgan.', '2022-yil noyabr'] },

  { id: 'farovon', t: 'horeca', post: 701, s: [[800,601],[800,540],[650,472],[650,472],[800,540],[650,472],[650,472],[800,540],[650,472]],
    ru: ['Farovon Khiva Hotel', 'Рецепция, стеновые панели, барные стойки, мебель и декор для гостиницы.', 'март 2022'],
    uz: ['Farovon Khiva Hotel', 'Mehmonxona uchun resepshn, devor panellari, bar stoykalari, mebel va dekor.', '2022-yil mart'] },
  { id: 'navvat', t: 'horeca', post: 643, s: [[316,450],[312,450],[800,338]],
    ru: ['Ресторан NAVVAT', 'Двери для ресторана азиатской кухни.', 'июнь 2021'],
    uz: ['NAVVAT restorani', 'Osiyo taomlari restorani uchun eshiklar.', '2021-yil iyun'] },
  { id: 'cafe', t: 'horeca', post: 723, s: [[650,472],[800,596],[800,404],[582,800],[800,596],[800,596]],
    ru: ['Обеденная зона', 'Круглые столы, стойки у окна и стеллажи в стиле лофт.', 'март 2022'],
    uz: ['Ovqatlanish zonasi', 'Dumaloq stollar, deraza yonidagi stoykalar va loft uslubidagi stellajlar.', '2022-yil mart'] },

  { id: 'byd', t: 'show', post: 893, s: [[800,600]],
    ru: ['BYD Autozone', 'Изогнутая барная стойка в шоуруме дилера. Столешница в тёмном дереве, белый глянцевый фасад.', 'ноябрь 2026'],
    uz: ['BYD Autozone', 'Diler shourumidagi egma bar stoykasi. Ustki qismi to‘q yog‘och, fasadi oq va yaltiroq.', '2026-yil noyabr'] },
  { id: 'service', t: 'show', post: 892, s: [[800,600]],
    ru: ['Зона клиентского сервиса', 'Три одинаковых места для приёма: матовые белые столы и мягкие кресла.', 'ноябрь 2026'],
    uz: ['Mijozlarga xizmat zonasi', 'Uchta bir xil qabul joyi: oq mat stollar va yumshoq kreslolar.', '2026-yil noyabr'] },
  { id: 'huawei', t: 'show', post: 816, s: [[800,404],[650,472],[650,472],[800,404]],
    ru: ['Huawei, ICT Week 2022', 'Стойки, мебель, рекламные стенды и декор для выставки в Самарканде.', 'март 2023'],
    uz: ['Huawei, ICT Week 2022', 'Samarqanddagi ko‘rgazma uchun stoykalar, mebel, reklama stendlari va dekor.', '2023-yil mart'] },

  { id: 'amph', t: 'edu', post: 666, s: [[800,596],[800,596],[800,596],[800,596],[800,596],[800,596]],
    ru: ['Inter Nation, амфитеатр', 'Амфитеатр для филиала школы английского: ступени, места для сидения, стеллажи.', 'октябрь 2021'],
    uz: ['Inter Nation, amfiteatr', 'Ingliz tili maktabi filiali uchun amfiteatr: zinalar, o‘rindiqlar, stellajlar.', '2021-yil oktabr'] },
  { id: 'bench', t: 'edu', post: 682, s: [[800,596],[800,596],[800,596],[800,698],[800,596]],
    ru: ['Inter Nation, скамьи', 'Криволинейные скамьи и декор вокруг дерева, набранные из ламелей.', 'ноябрь и декабрь 2021'],
    uz: ['Inter Nation, o‘rindiqlar', 'Lamellardan yig‘ilgan egri shaklli o‘rindiqlar va daraxt atrofidagi dekor.', '2021-yil noyabr va dekabr'] },
  { id: 'classes', t: 'edu', post: 755, s: [[800,596],[800,596],[650,472],[650,472],[800,596],[800,698],[655,442]],
    ru: ['Inter Nation, классы', 'Обшивка стен, столы для классов и учебные кабинки в разных филиалах.', '2021 и 2022'],
    uz: ['Inter Nation, sinflar', 'Turli filiallarda devor qoplamalari, sinf stollari va o‘quv kabinalari.', '2021 va 2022-yillar'] },
  { id: 'orion', t: 'edu', post: 625, s: [[800,698]],
    ru: ['Orion Academy', 'Кабинки для учебного центра.', 'июнь 2021'],
    uz: ['Orion Academy', 'O‘quv markazi uchun kabinalar.', '2021-yil iyun'] },

  { id: 'house', t: 'home', post: 690, s: [[800,596],[800,596],[800,596],[800,596],[800,362]],
    ru: ['Частный дом', 'Стеновой декор, шкафы, гардеробная и мебель для гостиной.', 'февраль 2022'],
    uz: ['Xususiy uy', 'Devor dekori, shkaflar, garderob va yashash xonasi mebeli.', '2022-yil fevral'] },
  { id: 'kitchen', t: 'home', post: 777, s: [[650,472],[650,472],[650,472],[650,472]],
    ru: ['Кухня «мокрый асфальт»', 'Матовые фасады из МДФ, корпус из ЛМДФ, столешница из гранита.', 'октябрь 2022'],
    uz: ['«Ho‘l asfalt» oshxonasi', 'Mat MDF fasadlar, LMDF korpus, granit stoleshnitsa.', '2022-yil oktabr'] }
];
var CLIENTS = [
  { n: 'BYD', p: 'byd', ru: 'шоурумы: столы, стулья, диваны, кресла, шкафы, тумбы', uz: 'shourumlar: stol, stul, divan, kreslo, shkaf va tumbalar' },
  { n: 'Denza', post: 899, ru: 'шоурумы, полная меблировка', uz: 'shourumlar, to‘liq mebel bilan jihozlash' },
  { n: 'Uztelecom', post: 900, ru: 'офисы продаж в регионах', uz: 'hududlardagi savdo ofislari' },
  { n: 'Aloqabank', p: 'aloqabank', ru: 'офисная мебель, филиал', uz: 'ofis mebeli, filial' },
  { n: 'Anorbank', post: 900, ru: 'офисная мебель', uz: 'ofis mebeli' },
  { n: 'Farovon Khiva Hotel', p: 'farovon', ru: 'рецепция, панели, бары, мебель', uz: 'resepshn, panellar, barlar, mebel' },
  { n: 'Huawei', p: 'huawei', ru: 'стенд на ICT Week 2022', uz: 'ICT Week 2022 ko‘rgazmasidagi stend' },
  { n: 'Inter Nation', p: 'amph', ru: 'амфитеатр, классы, кабинки, скамьи', uz: 'amfiteatr, sinflar, kabinalar, o‘rindiqlar' },
  { n: 'Gross Insurance', p: 'gross', ru: 'стойка рецепции', uz: 'resepshn stoykasi' },
  { n: 'Aloqa Tech Lab', p: 'aloqatech', ru: 'входная зона', uz: 'kirish zonasi' },
  { n: 'Akkermann', post: 825, ru: 'стойка рецепции', uz: 'resepshn stoykasi' },
  { n: 'Orion Academy', p: 'orion', ru: 'учебные кабинки', uz: 'o‘quv kabinalari' },
  { n: 'NAVVAT', p: 'navvat', ru: 'двери ресторана', uz: 'restoran eshiklari' }
];
var BOARDS = [
  { f: 'm-veneer', w: 450, h: 580, g: 1.05, post: 645, ru: ['Натуральный шпон', 'Обшивка колонны, филиал Aloqabank'], uz: ['Tabiiy shpon', 'Ustun qoplamasi, Aloqabank filiali'] },
  { f: 'm-chevron', w: 420, h: 585, g: 1, post: 795, ru: ['Шпон, рейка под углом', 'Декор стены'], uz: ['Shpon, burchak ostidagi reyka', 'Devor dekori'] },
  { f: 'm-counter', w: 800, h: 596, g: 1.7, post: 653, ru: ['Рейка на стойке', 'Рецепция из ЛМДФ и шпонированного МДФ'], uz: ['Stoykadagi reyka', 'LMDF va shponlangan MDF resepshn'] },
  { f: 'm-lamella', w: 440, h: 510, g: 1.3, post: 682, ru: ['Набор из ламелей', 'Скамья для Inter Nation'], uz: ['Lamellardan yig‘ma', 'Inter Nation uchun o‘rindiq'] },
  { f: 'm-door', w: 375, h: 570, g: .95, post: 796, ru: ['Крашеный МДФ', 'Межкомнатная дверь, несколько слоёв краски'], uz: ['Bo‘yalgan MDF', 'Xona eshigi, bir necha qatlam bo‘yoq'] }
];
var STEPS = {
  ru: [['Чертежи', 'Берём за основу чертежи вашего архитектора или дизайнера. Если их нет, начинаем с идеи.'], ['Замер', 'Снимаем размеры на объекте.'], ['Согласование', 'Детали, материалы и дату обсуждаем напрямую с вами.'], ['Цех', 'Всё изготавливаем на своём производстве в Ташкенте.'], ['Монтаж', 'Выходим на объект в согласованный день. Срок зависит от сложности проекта.']],
  uz: [['Chizmalar', 'Arxitektor yoki dizayneringiz chizmalarini asos qilamiz. Chizma bo‘lmasa, g‘oyadan boshlaymiz.'], ['O‘lchov', 'O‘lchamlarni obyektning o‘zida olamiz.'], ['Kelishuv', 'Detallar, materiallar va sanani bevosita siz bilan kelishamiz.'], ['Sex', 'Hammasini Toshkentdagi o‘z ishlab chiqarishimizda tayyorlaymiz.'], ['Montaj', 'Obyektga kelishilgan kuni chiqamiz. Muddat loyihaning murakkabligiga bog‘liq.']]
};
var OPTS = {
  type: [['office', 'Офис', 'Ofis'], ['bank', 'Банк', 'Bank'], ['show', 'Шоурум', 'Shourum'], ['hotel', 'Отель', 'Mehmonxona'], ['food', 'Ресторан или кафе', 'Restoran yoki kafe'], ['edu', 'Учебный центр', 'O‘quv markazi'], ['expo', 'Выставочный стенд', 'Ko‘rgazma stendi'], ['home', 'Дом или квартира', 'Uy yoki kvartira'], ['other', 'Другое', 'Boshqa']],
  need: [['desk', 'Стойка рецепции', 'Resepshn stoykasi'], ['panels', 'Стеновые панели', 'Devor panellari'], ['doors', 'Двери', 'Eshiklar'], ['tables', 'Рабочие столы', 'Ish stollari'], ['meet', 'Переговорная', 'Muzokara xonasi'], ['store', 'Шкафы и стеллажи', 'Shkaf va stellajlar'], ['bar', 'Барная стойка', 'Bar stoykasi'], ['soft', 'Мягкая мебель', 'Yumshoq mebel'], ['kitchen', 'Кухня', 'Oshxona'], ['all', 'Всё под ключ', 'To‘liq, kalit taslim']],
  stage: [['draw', 'Есть чертежи', 'Chizmalar bor'], ['design', 'Есть дизайн-проект', 'Dizayn-loyiha bor'], ['need', 'Нужен дизайн', 'Dizayn kerak'], ['idea', 'Пока только идея', 'Hozircha faqat g‘oya']],
  time: [['1', 'В течение месяца', 'Bir oy ichida'], ['3', 'Через 1–3 месяца', '1–3 oydan keyin'], ['6', 'Позже', 'Keyinroq'], ['x', 'Дата не определена', 'Sana aniq emas']]
};
var T = {
  uz: {
    title: 'ISOLA: obyektingiz uchun mebel, panel va eshiklar, Toshkent',
    skip: 'Brifga o‘tish', logo: 'ISOLA, sahifa boshiga', lang: 'Til', ctaShort: 'Loyihani tasvirlash', ctaMin: 'Brif',
    h1: 'Obyektingiz uchun mebel, panel va eshiklar', lead: 'Toshkentdagi o‘z seximizda loyihalaymiz va ishlab chiqaramiz. Quyidagi har bir fasad bitta obyektni ochadi.',
    workLabel: 'Obyektlar', filterLabel: 'Bino turi', all: 'Barcha obyektlar',
    clH: 'Kimlar uchun qilingan', clP: 'Postlarimizda nomi aytilgan kompaniyalar. Obyekt surati bo‘lsa, qator uni ochadi.',
    matH: 'Material yaqindan', plates: 'Plitalar', fit: 'Furnitura', brandSrc: 'Markalar 2026-yil dekabrdagi postdan olingan. Obyektingizga nima mosligi hisob-kitob bosqichida aniqlanadi.',
    howH: 'Chizmadan montajgacha', howSrc: 'Shartnoma asosida ishlaymiz. O‘lchov, dizayn-loyiha va o‘rnatish bepul, 2025-yil fevraldagi postga ko‘ra. Obyektingiz bo‘yicha shartlarni yozishmada aniqlang.',
    brH: 'Loyiha brifi', brP: 'Bilganlaringizni belgilang. Javoblar @isolauz uchun tayyor xabarga yig‘iladi.',
    qType: 'Obyekt turi', qNeed: 'Nima tayyorlash kerak', qStage: 'Loyiha qaysi bosqichda', qTime: 'Montaj qachon kerak', qArea: 'Maydon, m²', qPlace: 'Shahar yoki tuman', qName: 'Ism va kompaniya', qNote: 'Izoh',
    phArea: 'Masalan, 240', phPlace: 'Toshkent, Yunusobod', phName: 'Sizga qanday murojaat qilaylik', phNote: 'O‘lchamlar, materiallar, alohida shartlar',
    sheetLabel: 'Tayyor xabar', sheetT: 'ISOLA uchun brif', send: 'Xabarni Telegramda ochish', copy: 'Matnni nusxalash', copied: 'Nusxalandi', call: 'Qo‘ng‘iroq qilish', privacy: 'Sayt hech narsani saqlamaydi. Ma’lumotlar faqat siz yuboradigan xabarga tushadi.',
    fOrd: 'buyurtma va maslahat', fMan: 'menejer', fCh: 'ishlar kanali', fAddr: 'Sex Toshkentda joylashgan. Manzil va tashrif vaqtini oldindan aniqlang.',
    demo: 'Bu ISOLA uchun tayyorlangan sayt demo-konsepsiyasi. U kompaniyaning rasmiy sayti emas. Matn va suratlar ochiq t.me/isola_uz kanalidan olingan.',
    like: 'Shunga o‘xshash kerak', post: 'Kanaldagi post', prev: 'Oldingi surat', next: 'Keyingi surat', of: 'dan', photo: 'surat', empty: 'ko‘rsatilmagan', close: 'Yopish',
    rType: 'Obyekt', rArea: 'Maydon', rNeed: 'Kerak', rStage: 'Bosqich', rTime: 'Montaj', rPlace: 'Joy', rRef: 'O‘xshash loyiha', rName: 'Kimdan', rNote: 'Izoh', unit: ' m²',
    errType: 'Obyekt turini tanlang.', errNeed: 'Kamida bitta bandni belgilang.', hello: 'Assalomu alaykum! ISOLA uchun loyiha brifi.', files: 'Chizma va suratlarni shu chatga yuboraman.', drop: 'O‘xshash loyihani olib tashlash', found: 'Obyektlar soni: ', copyFail: 'Nusxalab bo‘lmadi. Varaqdagi matnni qo‘lda belgilang.'
  },
  ru: { title: document.title, all: 'Все объекты', copied: 'Скопировано', like: 'Нужно похожее', post: 'Пост в канале', prev: 'Предыдущее фото', next: 'Следующее фото', of: 'из', photo: 'фото', empty: 'не указано', close: 'Закрыть',
    rType: 'Объект', rArea: 'Площадь', rNeed: 'Нужно', rStage: 'Стадия', rTime: 'Монтаж', rPlace: 'Где', rRef: 'Похожий проект', rName: 'От кого', rNote: 'Комментарий', unit: ' м²',
    errType: 'Выберите тип объекта.', errNeed: 'Отметьте хотя бы один пункт.', hello: 'Здравствуйте! Бриф на проект для ISOLA.', files: 'Чертежи и фото пришлю в этот чат.', drop: 'Убрать похожий проект', found: 'Объектов: ', copyFail: 'Не удалось скопировать. Выделите текст на листе вручную.' }
};
