const PHOTO_BASE='assets/photos/';
const initialPhotos={
  kasperBaby:{title:'Каспер — первые дни дома',file:'Smoll_kasper_20261224.jpg',caption:'Каспер совсем маленький'},
  catsTogether:{title:'Каспер и Жасмина вместе',file:'IMG_20231205_205639.jpg',caption:'Наша пушистая команда'},
  jasmineKitten:{title:'Жасмина — маленькая',file:'IMG_20240216_171105.jpg',caption:'Жасмина'},
  jasminaHat:{title:'Жасмина в шапочке',file:'IMG_20261224_003753_960.jpg',caption:'Высокая кошачья мода'},
  kasperBow:{title:'Каспер с бабочкой',file:'IMG_20261224_003757_338.jpg',caption:'Главный специалист операции'},
  catsRitual:{title:'Котики на когтеточке и следы ремонта',file:'Remont.jpg',caption:'Милое фото с маленьким секретом на стене'},
  glove:{title:'Каспер и перчатка',file:'IMG_20230309_220908.jpg',caption:'Знаменитая битва Каспера с перчаткой'},
  coupleStart:{title:'Начало отношений',file:'Nachalo_otnosh_20261224.jpg',caption:'Начало вашей общей истории'},
  coupleWalk:{title:'Совместная прогулка',file:'IMG_20240907_193009.jpg',caption:'Вечерняя прогулка'},
  parkLoga:{title:'Парк «Лога»',file:'IMG_20260725_164026.jpg',caption:'Лето 2026'},
  parkLoga2:{title:'Парк «Лога» — прогулка',file:'IMG_20260725_164719.jpg',caption:'Ещё одно воспоминание из поездки'},
  horses:{title:'Прогулка верхом',file:'IMG_20260808_153524.jpg',caption:'8 августа 2026'},
  aquarium:{title:'Океанариум',file:'IMG_9483.jpg',caption:'Вместе у большого аквариума'},
  newYear:{title:'Новогодняя ёлка на катке',file:'IMG_20251231_172101.jpg',caption:'Праздничные огни на зимнем катке'},
  homeGathering:{title:'Домашние посиделки — фото 1',file:'IMG_20240630_173343.jpg',caption:'Тёплый домашний вечер'},
  homeGathering2:{title:'Домашние посиделки — фото 2',file:'IMG_20240630_170721.jpg',caption:'Ещё один уютный домашний кадр'},
  skatingRink:{title:'Прогулка на катке',file:'IMG_20251231_173233_TIMEBURST2.jpg',caption:'Зимняя прогулка на катке среди праздничных огней'},
  repairNewWallpaper:{title:'Новые обои после ремонта',file:'IMG_20261224_160013.jpg',caption:'Обновлённые стены после поклейки обоев'},
  beach:{title:'Отдых на пляже',file:'Plyshj.jpg',caption:'чилим на солнце в панамках 🫠'},
  balloons:{title:'День рождения Андрея',file:'Moy_dr.jpg',caption:'Праздничное воспоминание о дне рождения Андрея'},
  firstRing:{title:'Первое кольцо — финальный архив',file:'IMG_20261224_001137_019.jpg',caption:'операция - котик в бабочке'},
  coupleFinal:{title:'Финальная совместная фотография',file:'IMG_20240624_151229.jpg',caption:'Последний кадр перед финалом'},
  repair:{title:'Ремонт: старые обои и проделки Каспера',file:'',caption:'Каспер проводит свою экспертизу интерьера'},
  cityWalk:{title:'Прогулка в ЦПКиО после ремонта',file:'IMG_20240907_192809.jpg',caption:'Прогулка после поклейки новых обоев'},
  birthdayJasmine:{title:'День рождения Жасмины',file:'Jasmine_1god.jpg',caption:'Первый день рождения Жасмины — одна свечка на тортике'},
  birthdayKasper:{title:'День рождения Каспера',file:'Kasper_2goda.jpg',caption:'День рождения Каспера — две свечки на тортике'}
};
let photos=loadPhotos();
const defaultGallery=['coupleStart','coupleWalk','beach','balloons','newYear','parkLoga','horses','catsTogether','coupleFinal'];
let galleryOrder=loadGalleryOrder();
function loadGalleryOrder(){try{return JSON.parse(localStorage.getItem('catpink_gallery')||'null')||[...defaultGallery]}catch{return [...defaultGallery]}}
function saveGalleryOrder(){localStorage.setItem('catpink_gallery',JSON.stringify(galleryOrder))}
function loadPhotos(){try{const saved=JSON.parse(localStorage.getItem('catpink_photos')||'{}');const merged={...initialPhotos,...saved};for(const [id,base] of Object.entries(initialPhotos)){if(merged[id]&&!merged[id].data&&!merged[id].file&&base.file)merged[id].file=base.file;}return merged}catch{return {...initialPhotos}}}
function savePhotos(){localStorage.setItem('catpink_photos',JSON.stringify(photos))}
const app=document.getElementById('app'), label=document.getElementById('chapterLabel'), progressText=document.getElementById('progressText');
const STATE_KEY='catpink_progress_v2';
function readProgress(){try{return JSON.parse(localStorage.getItem(STATE_KEY)||'{}')}catch{return {}}}
const savedProgress=readProgress();
let step=Number.isInteger(savedProgress.step)?Math.max(0,savedProgress.step):0;
let answers={}; // Quiz choices are session-local: never pre-reveal a correct answer from an old test run.
let foundBoxes=Array.isArray(savedProgress.foundBoxes)?savedProgress.foundBoxes.slice(0,2):[false,false];
let eggFinds=Array.isArray(savedProgress.eggFinds)?savedProgress.eggFinds:[];
let pageIndex=Number.isInteger(savedProgress.pageIndex)?Math.max(0,savedProgress.pageIndex):0;
function saveProgress(){try{localStorage.setItem(STATE_KEY,JSON.stringify({step,pageIndex,answers,foundBoxes,eggFinds}))}catch(e){console.warn('Progress could not be saved',e)}}
function resetProgress(){step=0;pageIndex=0;answers={};foundBoxes=[false,false];saveProgress();render()}
const D=(speaker,text)=>({speaker,text});
const P=(id)=>({photo:id});
const Q=(question,options,after)=>({question,options,after});
const screens=[
 {chapter:'Операция «Миледи»',type:'hero',title:'CAT PINK',subtitle:'Два пушистых агента. Одно необычное поручение. И одна Миледи, без которой миссия не состоится.',tag:'СЕКРЕТНАЯ ОПЕРАЦИЯ',button:'ПРИНЯТЬ МИССИЮ'},
 {chapter:'Глава 1 · Необычное поручение',type:'dialogue',title:'Проверка связи',lines:[D('Каспер','Так, проверка связи! Раз-раз! Секретный штаб, вы меня слышите?'),D('Жасмина','Каспер, потише. Ты опять начинаешь без разрешения.'),D('Каспер','Я здесь главный специалист по секретным операциям!'),D('Жасмина','Ты вчера пять минут не мог найти собственную миску.'),D('Каспер','Это была проверка системы навигации!'),D('Жасмина','Конечно. А теперь давай по делу.'),D('Каспер','Миледи, у нас для вас есть особое поручение. Очень важное. Очень секретное. И, возможно, немного пушистое.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 1 · Необычное поручение',type:'dialogue',title:'Архив лапок',lines:[D('Жасмина','Прежде чем мы начнём, нужно проверить, насколько хорошо вы знаете нашу маленькую команду.'),D('Каспер','И не пытайтесь списывать! Мы всё видим.')],button:'ОТКРЫТЬ АРХИВ'},
 {chapter:'Глава 2 · Как всё начиналось',type:'photoDialogue',title:'Появление Каспера',photo:'kasperBaby',lines:[D('Жасмина','А ведь когда-то нас было совсем мало. Сначала в этой семье появился один очень шумный, наглый и самоуверенный котёнок.'),D('Каспер','Прошу заметить: обаятельный, талантливый и перспективный котёнок!'),D('Жасмина','Каспер появился 31 октября 2022 года. Его взяли по объявлению. И знаешь, сколько он стоил?'),D('Каспер','Не начинай.'),D('Жасмина','Одну шоколадку!'),D('Каспер','Это была специальная стартовая цена! Редкий экземпляр! Сейчас я бесценен!'),D('Жасмина','Шоколадка ушла, а кот остался навсегда.'),D('Каспер','И это была лучшая сделка в истории человечества. Между прочим, я до сих пор считаю, что мне полагается пожизненная премия в паштете.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 2 · Как всё начиналось',type:'quiz',question:'Когда в семье появился Каспер?',options:['31 октября 2022 года','8 июля 2022 года','Летом 2023 года'],correct:0,success:'Каспер: Верно! День моего появления! А вообще, считаю, этот день должен быть государственным праздником.',wrong:'Каспер: Неправильно! Прошу пересмотреть материалы дела. Я появился в Хеллоуин!'},
 {chapter:'Глава 2 · Как всё начиналось',type:'photoDialogue',title:'Появление Жасмины',photo:'jasmineKitten',lines:[D('Жасмина','А потом, летом 2023 года, появилась я. Совсем маленькая, пушистая и хорошенькая.'),D('Каспер','И с этого дня моя жизнь стала намного интереснее.'),D('Жасмина','Ты хотел сказать: намного спокойнее и счастливее?'),D('Каспер','Я хотел сказать, что в доме появился достойный зритель моих талантов.'),D('Жасмина','А я до сих пор не понимаю, как с тобой справляюсь.'),D('Каспер','Зато без меня ты бы скучала.'),D('Жасмина','Иногда я скучаю по тишине. Но совсем чуть-чуть.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 2 · Как всё начиналось',type:'quiz',question:'Кто появился в семье первым?',options:['Каспер','Жасмина','Они пришли одновременно'],correct:0,success:'Каспер: Конечно, я! Я прокладывал путь для будущего поколения!',wrong:'Жасмина: Кажется, кое-кто забыл семейную хронологию.'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'Двое против одного',photo:'catsTogether',lines:[D('Каспер','А теперь поговорим о главном. О наших отношениях.'),D('Жасмина','Каспер, только не преувеличивай.'),D('Каспер','Я не преувеличиваю. Я рассказываю историю великой любви, дружбы, погонь и выдающихся спортивных достижений.'),D('Жасмина','Особенно погонь. Ты за мной носишься каждый день.'),D('Каспер','Это называется поддержание физической формы!'),D('Жасмина','А потом ещё вылизываешь меня, будто ничего не произошло.'),D('Каспер','Это называется забота о партнёре!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'День рождения Жасмины',photo:'birthdayJasmine',lines:[D('Жасмина','О, я помню этот день! Это мой первый день рождения. Мне купили вкусненький паштет… и даже тортик!'),D('Каспер','Всего одна свечка? Скромный праздник для такой важной особы!'),D('Жасмина','Зато торт был очень вкусный. А теперь очередь кое-кого ещё!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'День рождения Каспера',photo:'birthdayKasper',lines:[D('Каспер','Вот теперь другое дело! Посмотрите на меня — уже две свечки! Я стал старше, красивее и опытнее.'),D('Жасмина','Особенно скромнее.'),D('Каспер','Скромность — не обязательное качество секретного агента!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 3 · Двое против одного',type:'quiz',question:'Кто чаще всего устраивает погони по дому?',options:['Каспер','Жасмина','Оба хороши'],correct:2,success:'Жасмина: Тут даже спорить нечего. Каспер: Не забывайте, что я всегда контролирую ситуацию.',wrong:'Каспер: Я всё равно считаю, что это тренировки по расписанию.'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'Милое фото… и маленький секрет',photo:'catsRitual',lines:[D('Каспер','Посмотрите, какая идиллия! Мы с Жасминой уютно устроились у когтеточки. Настоящее семейное фото!'),D('Жасмина','Очень мило… Погоди-ка, Каспер. А что это за нами со стеной? Обои же кто-то основательно ободрал!'),D('Каспер','А-а, ты заметила мой дизайнерский проект!'),D('Жасмина','Твой?! Так это ты оторвал обои?'),D('Каспер','Всё строго по плану! Я просто смотрел в будущее. Старые обои всё равно не подходили по фэн-шую — я заранее обозначил зону обновления!'),D('Жасмина','То есть ты называешь испорченную стену предварительным ремонтом?'),D('Каспер','Именно! Стратегическое предвидение. Без меня вы бы даже не догадались, что интерьеру пора обновиться!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'Битва с перчаткой',photo:'glove',lines:[D('Каспер','О-о-о! Вот это был опасный противник! Помню эту битву. Благодаря ей я многому научился и преуспел в боевых искусствах.'),D('Жасмина','Это была обычная перчатка, которая лежала на полу.'),D('Каспер','Необычная! Она была очень коварной!'),D('Жасмина','Ты утащил её под диван и уснул рядом.'),D('Каспер','Это называется закрепление победы. Военная стратегия!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'Каспер задаёт стиль',photo:'kasperBow',lines:[D('Жасмина','А ещё наш герой очень любит наряжаться.'),D('Каспер','Я не просто люблю наряжаться. Я задаю стандарты кошачьей моды!'),D('Жасмина','Бабочка тебе действительно идёт.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 3 · Двое против одного',type:'photoDialogue',title:'Жасмина на модном показе',photo:'jasminaHat',lines:[D('Каспер','Но и у Жасмины есть свой особенный образ!'),D('Жасмина','Это не эксперимент, а высокая кошачья мода. Мне очень идёт эта шляпка!'),D('Каспер','Ладно, признаю: сегодня ты затмила даже мою бабочку.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 4 · Карта воспоминаний',type:'photoDialogue',title:'Начало вашей истории',photo:'coupleStart',lines:[D('Каспер','А теперь самое интересное. История началась ещё до того, как в доме появились мы.'),D('Жасмина','Всё началось 8 июля 2022 года.'),D('Каспер','Сначала ваши лучшие друзья начали встречаться. А потом вы с Анной отправились гулять в центр, заходили в разные кафе…'),D('Жасмина','И постепенно стали проводить всё больше времени вместе.'),D('Каспер','Вот так и появилась команда, в которую потом приняли нас.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 4 · Карта воспоминаний',type:'quiz',question:'Как всё начиналось?',options:['С прогулки по центру и нескольких кафе','С путешествия на море','Со случайной встречи в магазине'],correct:0,success:'Жасмина: Самое важное, что вы тогда начали свою общую историю.',wrong:'Каспер: Кажется, архивариус перепутал материалы. Вспоминаем прогулку по центру!'},

 {chapter:'Глава 4 · Карта воспоминаний',type:'photoDialogue',title:'Парк «Лога»',photo:'parkLoga',extraPhoto:'parkLoga2',lines:[D('Жасмина','Например, поездка в парк «Лога» летом 2026 года.'),D('Каспер','Огромный парк, красивые места, замок… И целая куча всего, что вы ещё хотели посмотреть!'),D('Жасмина','Но за несколько часов до отъезда начался сильнейший ливень.'),D('Каспер','Небо решило, что прогулка окончена. Хотя мы с Жасминкой считаем, что это повод вернуться!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 4 · Карта воспоминаний',type:'photoDialogue',title:'Другие приключения',photo:'horses',extraPhoto:'aquarium',lines:[D('Каспер','А вот это уже серьёзно! Настоящие всадники!'),D('Жасмина','И ещё океанариум…'),D('Каспер','Там хотя бы никто не пытался догнать меня по коридору.'),D('Жасмина','Ты там даже не был.'),D('Каспер','Я мысленно сопровождал операцию.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 4 · Карта воспоминаний',type:'photoDialogue',title:'Домашние посиделки',photo:'homeGathering',extraPhoto:'homeGathering2',lines:[D('Жасмина','Мне кажется, самые уютные вечера — те, когда можно просто быть рядом.'),D('Каспер','Согласен! Диван, плед, кино… И чтобы никто не занимал моё любимое место.'),D('Жасмина','Каспер, ты называешь своим любимым местом весь диван.'),D('Каспер','Я не занимаю диван. Я равномерно распределяю по нему уют.'),D('Жасмина','А фильм ты выбираешь по количеству сцен с едой.'),D('Каспер','У меня отличный вкус. И очень чуткий нюх!')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 4 · Карта воспоминаний',type:'photoDialogue',title:'Зимняя прогулка на катке',photo:'skatingRink',extraPhoto:'newYear',lines:[D('Каспер','Вот это наш лёд! И праздничная ёлка тоже отсюда — не домашняя декорация, а часть зимней прогулки.'),D('Жасмина','Красиво, правда? Только не пытайся показать свои фирменные пируэты.'),D('Каспер','Это не пируэты, а сложные манёвры уклонения от падения.'),D('Жасмина','Главное, что вечер получился тёплым, несмотря на мороз.')],button:'ДАЛЬШЕ'},
 
 {chapter:'Глава 5 · Большая стройка',type:'photoDialogue',title:'Новые обои — результат ремонта',photo:'repairNewWallpaper',lines:[D('Жасмина','Вот так стали выглядеть стены после обновления.'),D('Каспер','Признаю: получилось достойно. Но я всё равно считаю, что мой вклад в дизайн недооценён.'),D('Жасмина','Твой вклад — это причина, по которой пришлось начинать ремонт.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 5 · Большая стройка',type:'photoDialogue',title:'Прогулка в ЦПКиО после ремонта',photo:'cityWalk',extraPhoto:'coupleWalk',lines:[D('Жасмина','А после поклейки обоев вы отправились гулять в ЦПКиО.'),D('Каспер','Правильно! После большого ремонта нужно проветрить голову и оценить результат на свежем воздухе.'),D('Жасмина','И вот эта прогулка — продолжение нашей истории о ремонте, а не отдельная случайная поездка.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 5 · Большая стройка',type:'quiz',question:'Кто был самым ответственным сотрудником во время ремонта?',options:['Андрей — руководитель проекта','Анна — главный дизайнер','Каспер — технический надзор','Жасмина — контроль качества','Все работали, но кое-кто больше отдыхал'],correct:4,success:'Каспер: Последний вариант звучит как клевета! Жасмина: Зато правдоподобно.',wrong:'Жасмина: Официальное заключение комиссии — все внесли свой вклад. Некоторые особенно качественно отдыхали.'},
 {chapter:'Глава 6 · Первая находка',type:'clue',title:'Первый секрет',lines:[D('Каспер','Так, Миледи. Первая часть операции завершена. Теперь переходим к практическому заданию.'),D('Жасмина','В гостиной спрятаны два секрета. Их нужно найти.'),D('Каспер','Первый находится в очень знакомом месте. Там один человек постоянно ищет свои носки и… другие необходимые вещи.'),D('Жасмина','Каспер!'),D('Каспер','Что? Я просто даю точную навигацию!')],clue:'Есть в доме шкаф, знакомый всем. Но есть в нём полка, где порой теряется нужное совсем. Там ищут носки и прочее добро — первый секрет ждёт именно там.',hint:'Загляни на полку в шкафу Андрея.',button:'МЫ НАШЛИ ПЕРВУЮ КОРОБОЧКУ'},
 {chapter:'Глава 6 · Первая находка',type:'found',title:'Первый секрет найден!',count:'1 из 2',lines:[D('Каспер','Есть! Первый секрет найден!'),D('Жасмина','Подожди… Ты ведь заранее знал, где она находится?'),D('Каспер','Я немного оптимизировал операцию.'),D('Жасмина','Ты просто хотел первым показать себя героем!'),D('Каспер','А разве получилось плохо?'),D('Жасмина','Всё. Дальше командую я.')],button:'ПЕРЕДАТЬ КОМАНДОВАНИЕ'},
 {chapter:'Глава 7 · Жасмина берёт командование',type:'clue',title:'Второй секрет',lines:[D('Жасмина','Теперь слушайте внимательно. Второй секрет находится там, где в этом доме хранятся знания.'),D('Каспер','О, я знаю! Под подушкой!'),D('Жасмина','Нет. В книжном шкафу.'),D('Каспер','А-а-а… Я просто проверял внимательность команды.')],clue:'В этом доме есть место, где живут истории, мысли и знания. Там стоят они рядком, хранят страницы за стеклом. Найди второй секрет среди книг.',hint:'Ищи в книжном шкафу.',button:'МЫ НАШЛИ ВТОРУЮ КОРОБОЧКУ'},
 {chapter:'Глава 7 · Жасмина берёт командование',type:'found',title:'Оба секрета найдены!',count:'2 из 2',lines:[D('Жасмина','Второй секрет найден. Теперь всё собрано.'),D('Каспер','Вот это команда! Два секрета, две находки, ни одной потерянной лапки!'),D('Жасмина','И теперь самое главное: коробочки нельзя открывать по отдельности.'),D('Каспер','Только вместе!'),D('Жасмина','Никаких подсматриваний, никаких самостоятельных экспериментов.'),D('Каспер','Я вообще никогда не подсматриваю.'),D('Жасмина','Каспер, ты вчера заглядывал в пакет с кормом.'),D('Каспер','Это другое.')],button:'ПРОДОЛЖИТЬ'},
 {chapter:'Глава 8 · Архив воспоминаний',type:'gallery',title:'Архив воспоминаний',subtitle:'Небольшая история в фотографиях. Для настроения можно включить любимую музыку на колонке.',gallery:defaultGallery,button:'ДАЛЬШЕ'},
 {chapter:'Глава 8 · Архив воспоминаний',type:'photoDialogue',title:'Воспоминание о 25 июля',photo:'kasperBow',lines:[D('Каспер','Андрей, помнишь 25 июля 2024 года?'),D('Жасмина','Ой, опять начинается…'),D('Каспер','Кто подсказал тебе идею с бабочкой?'),D('Жасмина','Опять присваиваешь чужие заслуги?'),D('Каспер','Я специалист с опытом! Операция прошла успешно!')],extraPhoto:'firstRing',extraLines:[D('Жасмина','Тогда всё было понятно. Бабочка, бирка и один очень важный сюрприз.'),D('Каспер','А сейчас всё гораздо загадочнее!'),D('Жасмина','Мы даже не знаем, что находится в тех двух коробочках.'),D('Каспер','И не будем гадать! Пусть всё станет известно в нужный момент.')],button:'ДАЛЬШЕ'},
 {chapter:'Глава 8 · Архив воспоминаний',type:'photoDialogue',title:'Наша общая история',photo:'coupleFinal',lines:[D('Жасмина','Знаешь, за это время произошло столько всего. Были поездки, прогулки, весёлые истории, домашние вечера и мы — два пушистых участника вашей семьи.'),D('Каспер','И всё это стало нашей общей историей.'),D('Жасмина','Но сейчас у нас осталось последнее задание.'),D('Каспер','Коробочки найдены. И открывать их нужно только вместе.'),D('Жасмина','Миледи, пожалуйста, пригласите Андрея.')],button:'ЗАВЕРШИТЬ МИССИЮ'},
 {chapter:'Глава 8 · Последний шаг',type:'dialogue',title:'Только вместе',lines:[D('Жасмина','Теперь, когда оба секрета найдены, осталось самое важное.'),D('Каспер','В прошлый раз всё было известно — бабочка, бирка и кольцо. А сейчас даже мы не знаем, что скрывается внутри!'),D('Жасмина','Не будем гадать и ничего не будем открывать по отдельности.'),D('Каспер','Обе коробочки — только вместе. Это финальная часть операции!')],button:'МЫ ОТКРЫЛИ ОБЕ КОРОБОЧКИ ВМЕСТЕ'},
 {chapter:'Финал',type:'final',title:'МИЛЕДИ, ПОВЕРНИТЕСЬ К АНДРЕЮ.',subtitle:'АНДРЕЙ, ТВОЙ ВЫХОД.'}
];
step=Math.min(step,screens.length-1);
function boxIndexAtStep(n){const t=screens[n];if(!t||t.type!=='clue')return -1;return screens.slice(0,n).filter(x=>x.type==='clue').length}

const EASTER_EGGS={
 'Появление Каспера|Каспер':'И да, за ту шоколадку я всё ещё жду пожизненную премию в паштете.',
 'Появление Жасмины|Жасмина':'Сначала я думала, что он просто громко мурчит. Оказалось, он репетирует важные речи.',
 'День рождения Жасмины|Каспер':'Я проверил: одна свечка — не повод делиться тортом. Хотя я готов помочь с дегустацией.',
 'Битва с перчаткой|Жасмина':'После той битвы перчатка ещё долго лежала без движения. Очень подозрительно.',
 'Каспер задаёт стиль|Каспер':'Бабочка сидит идеально. А вот терпение заканчивается, когда меня просят позировать в третий раз.',
 'Жасмина на модном показе|Жасмина':'Между нами, я разрешила ему думать, что он главный стилист.',
 'Домашние посиделки|Каспер':'Я тоже люблю кино. Особенно когда на экране что-нибудь шуршит, как пакетик с лакомствами.',
 'Новые обои — результат ремонта|Жасмина':'Каспер всё ещё называет это своим проектом. Мы — сметой на ремонт.',
 'Воспоминание о 25 июля|Каспер':'Я не вмешивался в важный момент. Я просто очень вовремя подал лапу.'
};
function findEasterEgg(speaker){
 const scene=screens[step],key=`${scene?.title||''}|${speaker}`,message=EASTER_EGGS[key];
 if(!message)return;
 const id=String(step)+':'+speaker,already=eggFinds.includes(id);
 if(!already){eggFinds.push(id);saveProgress();}
 const old=document.querySelector('.egg-toast');if(old)old.remove();
 const toast=document.createElement('div');toast.className='egg-toast';
 toast.innerHTML=`<span class="egg-toast-mark">🐾 СЕКРЕТ ${eggFinds.length}/${Object.keys(EASTER_EGGS).length}</span><strong>${esc(speaker)}</strong><span>${esc(already?'Ты уже находил эту маленькую тайну. ':'' )}${esc(message)}</span>`;
 document.querySelector('.tv-screen')?.appendChild(toast);
 setTimeout(()=>toast.remove(),4600);
}
function photoHTML(id,extraClass=''){const p=photos[id]||{};if(!p.file&&!p.data)return `<div class="photo-placeholder ${extraClass}"><div><div style="font-size:34px">♡ 🐾 ♡</div><strong>${esc(p.title||id)}</strong><span>Фотографию можно добавить в админ-панели</span></div></div>`;const src=p.data||PHOTO_BASE+p.file;return `<div class="photo-wrap ${extraClass}"><img src="${src}" alt="${esc(p.title||'Фото')}"><div class="photo-caption">${esc(p.caption||p.title||'')}</div></div>`}
function linesHTML(lines=[]){return `<div class="comic-dialogue">${lines.map((x,i)=>{const isCasper=x.speaker==='Каспер';const portrait=isCasper?'alice_image_2f0d8ba55a70a1b2.jpg':'alice_image_fbed2718991226de.jpg';return `<div class="comic-line ${isCasper?'casper':'jasmine'}" style="--line-i:${i}"><button class="cat-avatar secret-trigger" type="button" onclick="findEasterEgg('${esc(x.speaker)}')" title="Нажми на котика — вдруг он что-то расскажет" aria-label="Секрет от ${esc(x.speaker)}"><img src="${PHOTO_BASE+portrait}" alt=""></button><div class="bubble"><span class="speaker">${esc(x.speaker)}<button class="egg-tap" type="button" onclick="findEasterEgg('${esc(x.speaker)}')" aria-label="Проверить секрет от ${esc(x.speaker)}">🐾</button></span>${esc(x.text)}</div></div>`}).join('')}</div>`}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

function scenePages(s){
 if(s.type==='photoDialogue'){
  const lines=[...(s.lines||[]),...(s.extraLines||[])];
  return [{photo:s.extraPhoto||s.photo,lines,primaryPhoto:s.photo,secondaryPhoto:s.extraPhoto||null}];
 }
 if(['dialogue','clue','found'].includes(s.type))return [{lines:s.lines||[]}];
 return [{}];
}
function currentPageCount(s){return s.type==='photoDialogue'||s.type==='dialogue'?scenePages(s).length:1}
function next(){
 const current=screens[step];
 if(current?.type==='quiz'&&answers[step]===undefined)return;
 if(pageIndex+1<currentPageCount(current)){pageIndex++;saveProgress();render();return;}
 if(current?.type==='clue'){const index=boxIndexAtStep(step);if(index>=0&&index<2)foundBoxes[index]=true;}
 if(step<screens.length-1){step++;pageIndex=0;saveProgress();render()}
}
function back(){
 if(pageIndex>0){pageIndex--;saveProgress();render();return;}
 if(step>0){step--;pageIndex=Math.max(0,currentPageCount(screens[step])-1);saveProgress();render()}
}
function goHome(){step=0;pageIndex=0;answers={};saveProgress();render()}
function answer(i){const s=screens[step];if(!s||s.type!=='quiz'||answers[step]!==undefined)return;answers[step]=i;saveProgress();render()}
function navHTML(s){
 const canBack=step>0||pageIndex>0;
 const canNext=!(s.type==='quiz'&&answers[step]===undefined)&&!(s.type==='final');
 return `<nav class="tv-nav" aria-label="Навигация"><button class="nav-key" onclick="back()" ${canBack?'':'disabled'} aria-label="Назад">← <span>НАЗАД</span></button><button class="nav-home" onclick="goHome()" aria-label="На главную">⌂ <span>ГЛАВНАЯ</span></button><button class="nav-key primary" onclick="next()" ${canNext?'':'disabled'} aria-label="Вперёд"><span>${s.type==='quiz'?'ПРОДОЛЖИТЬ':'ДАЛЬШЕ'}</span> →</button></nav>`;
}
function render(){
 const s=screens[step];pageIndex=Math.min(pageIndex,currentPageCount(s)-1);
 label.textContent=s.chapter;progressText.textContent=`Этап ${step+1} / ${screens.length}`;
 const pct=Math.round(step/(screens.length-1)*100);
 let html=`<div class="screen tv-screen ${s.type==='hero'||s.type==='final'?'center':''} ${s.type==='final'?'final-screen':''}"><div class="tv-heading"><div class="eyebrow">${esc(s.chapter||'CAT PINK')}</div><div class="screen-index"><span>ДЕЛО № 0807</span><span>${String(step+1).padStart(2,'0')} / ${String(screens.length).padStart(2,'0')}${currentPageCount(s)>1?' · '+(pageIndex+1)+'/'+currentPageCount(s):''}</span></div>${s.title&&s.type!=='hero'&&s.type!=='final'?'<h1 class="scene-title">'+esc(s.title)+'</h1>':''}</div>`;
 if(s.type==='hero')html+=`<div class="hero-content"><div class="hero-paws">🐾 🩷 🐾</div><h1 class="hero-title">${esc(s.title)}</h1><div class="eyebrow">${esc(s.tag)}</div><p class="subtitle">${esc(s.subtitle)}</p><div class="mission-tag">ДВА АГЕНТА · ОДНА МИЛЕДИ · СЕКРЕТНАЯ МИССИЯ</div></div>`;
 else if(s.type==='final')html+=`<div class="hero-content final-hero"><div class="final-agents"><div class="final-agent"><img src="${PHOTO_BASE}alice_image_2f0d8ba55a70a1b2.jpg" alt="Каспер"><span>КАСПЕР</span></div><div class="final-seal">🐾<small>ОПЕРАЦИЯ</small><b>МИЛЕДИ</b><small>ДОКЛАД ПРИНЯТ</small></div><div class="final-agent"><img src="${PHOTO_BASE}alice_image_fbed2718991226de.jpg" alt="Жасмина"><span>ЖАСМИНА</span></div></div><div class="final-text">${esc(s.title)}</div><p class="subtitle">${esc(s.subtitle)}</p><div class="mission-tag">ДЕЛО ЗАКРЫТО · СЕКРЕТОВ НАЙДЕНО ${eggFinds.length} ИЗ ${Object.keys(EASTER_EGGS).length}</div><p class="final-thanks">Спасибо, что прошли эту историю вместе с нами.</p></div>`;
 else if(s.type==='quiz'){
  const chosen=answers[step],good=chosen===s.correct;
  html+=`<div class="quiz-layout"><div class="quiz-copy"><span class="eyebrow">ПРОВЕРКА ДОПУСКА</span><h2 class="question">${esc(s.question)}</h2><div class="answers">${s.options.map((o,i)=>`<button class="answer ${chosen===i?(good?'selected-good':'selected-wrong'):''}" onclick="answer(${i})" ${chosen!==undefined?'disabled':''}>${esc(o)}</button>`).join('')}</div></div><div class="quiz-reaction ${chosen===undefined?'waiting':''}">${chosen===undefined?'<div class="reaction-placeholder">🐾<br>Выберите ответ — котики ждут!</div>':`<div class="feedback"><div class="quiz-reaction-cats"><img src="${PHOTO_BASE}IMG_20261224_003757_338.jpg" alt="Каспер"><img src="${PHOTO_BASE}IMG_20240216_171105.jpg" alt="Жасмина"></div><div class="result-label">${good?'ВЕРНО!':'ПОПРОБУЙ ЕЩЁ РАЗ!'}</div>${esc(good?s.success:s.wrong)}</div>`}</div></div>`;
 }else{
  const pg=scenePages(s)[pageIndex]||{};
  if(pg.photo){html+=`<div class="scene-pair tv-scene-pair"><div class="tv-photo-stack">${photoHTML(pg.primaryPhoto||pg.photo)}${pg.secondaryPhoto?photoHTML(pg.secondaryPhoto):''}</div><div class="tv-copy">${linesHTML(pg.lines||[])}</div></div>`;}
  else if(pg.lines){html+=`<div class="tv-dialogue-only">${linesHTML(pg.lines)}</div>`;}
  if(s.type==='clue'){const n=boxIndexAtStep(step);html+=`<div class="clue-card"><span class="eyebrow">КООРДИНАТЫ ОБЪЕКТА ${n+1}</span><div class="clue">${esc(s.clue)}</div><p class="subtitle">Подсказка: ${esc(s.hint)}</p><div class="clue-progress">${foundBoxes.map((v,i)=>`<span class="${v?'done':''}">${v?'✓':'○'} СЕКРЕТ ${i+1}</span>`).join('')}</div></div>`;}
  if(s.type==='found'){const count=foundBoxes.filter(Boolean).length;html+=`<div class="count">${count} из 2</div>`;}
  if(s.type==='gallery'){html+=`<div class="gallery tv-gallery">${galleryOrder.map(id=>photoHTML(id)).join('')}</div>`;}
 }
 html+=navHTML(s);
 html+=`</div>`;app.innerHTML=html;saveProgress();
}
document.getElementById('fullscreenBtn').addEventListener('click',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()});
// Hidden editor: open with ?admin=1, #admin, or tap the brand five times.
let logoTaps=0;document.querySelector('.brand').addEventListener('click',()=>{logoTaps++;if(logoTaps>=5){openAdmin();logoTaps=0}setTimeout(()=>logoTaps=0,1800)});
function openAdmin(){document.getElementById('adminRoot').classList.remove('hidden');renderAdmin()}
function closeAdmin(){document.getElementById('adminRoot').classList.add('hidden')}
function renderAdmin(){const root=document.getElementById('adminRoot');root.innerHTML=`<div class="admin-panel"><div class="admin-head"><h1>CAT PINK · Редактор</h1><button class="btn secondary" onclick="closeAdmin()">ЗАКРЫТЬ</button></div><p class="admin-note">Здесь можно менять фотографии для любой сцены. Изменения сохраняются в этом браузере. Чтобы перенести их на другое устройство, экспортируй резервную копию и импортируй её там. Загруженные изображения не отправляются на сервер.</p><div class="admin-toolbar"><button class="btn" onclick="exportBackup()">ЭКСПОРТ РЕЗЕРВНОЙ КОПИИ</button><button class="btn secondary" onclick="document.getElementById('backupInput').click()">ИМПОРТ КОПИИ</button><input id="backupInput" type="file" accept="application/json" hidden onchange="importBackup(event)"><button class="btn ghost" onclick="resetPhotos()">СБРОСИТЬ ФОТО</button></div><h2 style="font:700 22px 'Playfair Display';color:var(--deep)">Порядок фотоленты</h2><p class="admin-note">Порядок кадров в главе «Архив воспоминаний». Стрелками можно переставить снимки.</p><div class="admin-list">${galleryOrder.map((id,i)=>`<div class="admin-card"><div>${photos[id].data||photos[id].file?`<img src="${photos[id].data||PHOTO_BASE+photos[id].file}" alt="">`:`<div class="empty-thumb">📷</div>`}</div><div><b>${i+1}. ${esc(photos[id].title)}</b><div class="mini-actions"><button class="mini" onclick="moveGallery(${i},-1)">↑ Выше</button><button class="mini" onclick="moveGallery(${i},1)">↓ Ниже</button></div></div></div>`).join('')}</div><h2 style="font:700 22px 'Playfair Display';color:var(--deep);margin-top:28px">Фотографии по сценам</h2><div class="admin-list">${Object.entries(photos).map(([id,p])=>`<div class="admin-card"><div>${p.data||p.file?`<img src="${p.data||PHOTO_BASE+p.file}" alt="">`:`<div class="empty-thumb">📷</div>`}</div><div><b>${esc(p.title||id)}</b><label>Подпись</label><input type="text" value="${esc(p.caption||'')}" onchange="editCaption('${id}',this.value)"><div class="mini-actions"><button class="mini" onclick="document.getElementById('upload-${id}').click()">Заменить фото</button><button class="mini" onclick="clearPhoto('${id}')">Убрать</button></div><input id="upload-${id}" type="file" accept="image/*" hidden onchange="uploadPhoto(event,'${id}')"></div></div>`).join('')}</div><div class="admin-footer"><b>Как открыть редактор:</b> добавь к адресу сайта <code>?admin=1</code> или нажми на логотип CAT PINK пять раз. Для большого экрана используй кнопку ⛶. Рекомендуется загружать фотографии в JPG/PNG, желательно до 5 МБ каждая.</div></div>`}
function moveGallery(i,delta){const j=i+delta;if(j<0||j>=galleryOrder.length)return;[galleryOrder[i],galleryOrder[j]]=[galleryOrder[j],galleryOrder[i]];saveGalleryOrder();renderAdmin()}
function editCaption(id,v){photos[id].caption=v;savePhotos()}
function clearPhoto(id){photos[id].file='';photos[id].data='';savePhotos();renderAdmin()}
function uploadPhoto(e,id){const f=e.target.files?.[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const scale=Math.min(1,1400/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);try{photos[id].data=c.toDataURL('image/jpeg',.75);photos[id].file='';savePhotos();renderAdmin()}catch(err){alert('Не удалось сохранить фото. Попробуй изображение меньшего размера.')}};img.onerror=()=>alert('Не удалось открыть это изображение.');img.src=reader.result};reader.readAsDataURL(f)}
function exportBackup(){const blob=new Blob([JSON.stringify({app:'CAT PINK',version:1,photos,galleryOrder},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cat-pink-backup.json';a.click();URL.revokeObjectURL(a.href)}
function importBackup(e){const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const data=JSON.parse(r.result);if(!data.photos)throw Error();photos={...initialPhotos,...data.photos};if(Array.isArray(data.galleryOrder))galleryOrder=data.galleryOrder;saveGalleryOrder();savePhotos();renderAdmin();alert('Резервная копия загружена.')}catch{alert('Не удалось прочитать файл резервной копии.')}};r.readAsText(f)}
function resetPhotos(){if(confirm('Вернуть исходное распределение фотографий?')){photos={...initialPhotos};galleryOrder=[...defaultGallery];saveGalleryOrder();savePhotos();renderAdmin()}}
function safelyNotQuiz(){return screens[step]?.type!=='quiz'}
document.addEventListener('keydown',e=>{if(!document.getElementById('adminRoot').classList.contains('hidden')){if(e.key==='Escape')closeAdmin();return;}if(e.key==='Escape'||e.key==='Backspace'||e.key==='BrowserBack'){e.preventDefault();back();return;}if(e.key==='ArrowLeft'){e.preventDefault();back();return;}if(e.key==='ArrowRight'){e.preventDefault();next();return;}if(e.key==='Home'){e.preventDefault();goHome();return;}if(e.key==='ArrowDown'||e.key==='ArrowUp'){const chat=document.querySelector('#app .tv-copy, #app .tv-dialogue-only');if(chat&&chat.scrollHeight>chat.clientHeight+4&&safelyNotQuiz()){e.preventDefault();chat.scrollBy({top:(e.key==='ArrowDown'?1:-1)*Math.max(100,chat.clientHeight*.72),behavior:'smooth'});return;}const els=[...document.querySelectorAll('#app .answer:not(:disabled),#app .nav-key:not(:disabled),#app .nav-home')];if(els.length){e.preventDefault();const i=els.indexOf(document.activeElement);els[(i+(e.key==='ArrowDown'?1:-1)+els.length)%els.length].focus();}}});
if(new URLSearchParams(location.search).has('admin')||location.hash==='#admin')openAdmin();render();
