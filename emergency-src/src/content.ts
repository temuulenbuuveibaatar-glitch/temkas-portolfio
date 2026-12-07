// All content in one place. Bystander first aid only, written against:
// AHA 2025 Guidelines for CPR & ECC, ERC Guidelines 2025 (BLS + First Aid),
// IFRC International First Aid, Resuscitation and Education Guidelines.
// Nothing here is a diagnosis or replaces a trained dispatcher.

export type Lang = "en" | "mn" | "zh";
export type T = Record<Lang, string>;
export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "mn", label: "МН" },
  { id: "zh", label: "中文" },
];

export const ui = {
  title: { en: "Emergency Guide", mn: "Яаралтай тусламжийн гарын авлага", zh: "急救指南" },
  callFirst: { en: "Call first", mn: "Эхлээд залга", zh: "先拨打" },
  tapToCall: { en: "Tap to call", mn: "Дарж залгах", zh: "点击拨打" },
  country: { en: "Country", mn: "Улс", zh: "国家/地区" },
  whatsHappening: { en: "What is happening?", mn: "Юу болж байна?", zh: "发生了什么？" },
  otherNumbers: { en: "Other numbers", mn: "Бусад дугаар", zh: "其他号码" },
  hospitals: { en: "Hospitals near me", mn: "Ойролцоох эмнэлэг", zh: "附近的医院" },
  hospitalsBody: {
    en: "Opens your map app and searches for hospitals around you. This page never sees your location.",
    mn: "Газрын зургийн апп-аа нээж ойролцоох эмнэлгийг хайна. Энэ хуудас таны байршлыг авахгүй.",
    zh: "打开地图应用搜索你附近的医院。本页面不会获取你的位置。",
  },
  steps: { en: "Steps", mn: "Алхамууд", zh: "步骤" },
  dont: { en: "Do not", mn: "Бүү хий", zh: "不要" },
  back: { en: "All emergencies", mn: "Бүх тохиолдол", zh: "全部情况" },
  offlineReady: { en: "Saved for offline use", mn: "Офлайн ашиглахад бэлэн", zh: "已可离线使用" },
  offlineNow: { en: "You are offline. Everything here still works.", mn: "Та офлайн байна. Энд байгаа бүх зүйл ажиллана.", zh: "你已离线，本页内容仍可使用。" },
  mapsGoogle: { en: "Google Maps", mn: "Google Maps", zh: "Google 地图" },
  mapsAmap: { en: "Amap (Gaode)", mn: "Amap (Гаодэ)", zh: "高德地图" },
  cycle: { en: "in this cycle", mn: "энэ мөчлөгт", zh: "本轮" },
  sources: { en: "Sources", mn: "Эх сурвалж", zh: "资料来源" },
  disclaimer: {
    en: "This guide supports, and never replaces, first-aid training or the instructions of the emergency dispatcher. Always call first.",
    mn: "Энэ гарын авлага анхны тусламжийн сургалт болон диспетчерийн зааврыг орлохгүй. Үргэлж эхлээд залга.",
    zh: "本指南不能替代急救培训或调度员的指示。请务必先拨打急救电话。",
  },
  coach: { en: "Compression coach", mn: "Цээж дарах хэмнэл", zh: "按压节拍器" },
  coachBody: {
    en: "Push on every pulse: 110 per minute. Count shows compressions in this cycle.",
    mn: "Импульс бүрт дар: минутад 110. Тоо нь энэ мөчлөгийн даралтыг харуулна.",
    zh: "跟随每次脉冲按压：每分钟 110 次。数字为本轮按压次数。",
  },
  start: { en: "Start", mn: "Эхлэх", zh: "开始" },
  stop: { en: "Stop", mn: "Зогсоох", zh: "停止" },
  sound: { en: "Sound", mn: "Дуу", zh: "声音" },
  breaths: { en: "At 30: 2 breaths if you are trained", mn: "30 дээр: сурсан бол 2 амьсгал өг", zh: "数到 30：受过培训则给予 2 次人工呼吸" },
  builtBy: { en: "Built by Temuulen Buuveibaatar", mn: "Бүтээсэн: Т. Бүүвэйбаатар", zh: "作者：特穆伦" },
};

export type NumType = "general" | "ambulance" | "fireamb" | "fire" | "police" | "coast" | "disaster" | "traffic" | "advice";
export const numLabel: Record<NumType, T> = {
  general: { en: "All emergencies", mn: "Бүх яаралтай", zh: "所有紧急情况" },
  ambulance: { en: "Ambulance", mn: "Түргэн тусламж", zh: "急救" },
  fireamb: { en: "Fire & ambulance", mn: "Гал, түргэн тусламж", zh: "消防与急救" },
  fire: { en: "Fire", mn: "Гал унтраах", zh: "消防" },
  police: { en: "Police", mn: "Цагдаа", zh: "警察" },
  coast: { en: "Coast guard", mn: "Эргийн хамгаалалт", zh: "海上救援" },
  disaster: { en: "Emergency management", mn: "Онцгой байдал", zh: "应急管理" },
  traffic: { en: "Traffic accident", mn: "Зам тээврийн осол", zh: "交通事故" },
  advice: { en: "Medical advice (non-urgent)", mn: "Эмчийн зөвлөгөө (яаралтай бус)", zh: "医疗咨询（非紧急）" },
};

export type Country = { id: string; name: T; nums: [string, NumType][] };
// First entry is the one shown on the big call button.
export const countries: Country[] = [
  { id: "MN", name: { en: "Mongolia", mn: "Монгол", zh: "蒙古" }, nums: [["103", "ambulance"], ["101", "fire"], ["102", "police"], ["105", "disaster"]] },
  { id: "CN", name: { en: "China (mainland)", mn: "Хятад", zh: "中国大陆" }, nums: [["120", "ambulance"], ["119", "fire"], ["110", "police"], ["122", "traffic"]] },
  { id: "HK", name: { en: "Hong Kong", mn: "Хонконг", zh: "中国香港" }, nums: [["999", "general"]] },
  { id: "TW", name: { en: "Taiwan", mn: "Тайвань", zh: "中国台湾" }, nums: [["119", "fireamb"], ["110", "police"]] },
  { id: "JP", name: { en: "Japan", mn: "Япон", zh: "日本" }, nums: [["119", "fireamb"], ["110", "police"], ["118", "coast"]] },
  { id: "KR", name: { en: "South Korea", mn: "Өмнөд Солонгос", zh: "韩国" }, nums: [["119", "fireamb"], ["112", "police"], ["122", "coast"]] },
  { id: "RU", name: { en: "Russia", mn: "Орос", zh: "俄罗斯" }, nums: [["112", "general"], ["103", "ambulance"], ["101", "fire"], ["102", "police"]] },
  { id: "KZ", name: { en: "Kazakhstan", mn: "Казахстан", zh: "哈萨克斯坦" }, nums: [["112", "general"], ["103", "ambulance"], ["101", "fire"], ["102", "police"]] },
  { id: "SG", name: { en: "Singapore", mn: "Сингапур", zh: "新加坡" }, nums: [["995", "fireamb"], ["999", "police"]] },
  { id: "IN", name: { en: "India", mn: "Энэтхэг", zh: "印度" }, nums: [["112", "general"], ["108", "ambulance"]] },
  { id: "AE", name: { en: "United Arab Emirates", mn: "АНЭУ", zh: "阿联酋" }, nums: [["998", "ambulance"], ["997", "fire"], ["999", "police"]] },
  { id: "TR", name: { en: "Türkiye", mn: "Турк", zh: "土耳其" }, nums: [["112", "general"]] },
  { id: "DE", name: { en: "Germany", mn: "Герман", zh: "德国" }, nums: [["112", "fireamb"], ["110", "police"], ["116117", "advice"]] },
  { id: "FR", name: { en: "France", mn: "Франц", zh: "法国" }, nums: [["112", "general"], ["15", "ambulance"], ["18", "fire"], ["17", "police"]] },
  { id: "GB", name: { en: "United Kingdom", mn: "Их Британи", zh: "英国" }, nums: [["999", "general"], ["112", "general"], ["111", "advice"]] },
  { id: "EU", name: { en: "Other EU country", mn: "ЕХ-ны бусад улс", zh: "其他欧盟国家" }, nums: [["112", "general"]] },
  { id: "US", name: { en: "United States", mn: "АНУ", zh: "美国" }, nums: [["911", "general"]] },
  { id: "CA", name: { en: "Canada", mn: "Канад", zh: "加拿大" }, nums: [["911", "general"]] },
  { id: "MX", name: { en: "Mexico", mn: "Мексик", zh: "墨西哥" }, nums: [["911", "general"]] },
  { id: "BR", name: { en: "Brazil", mn: "Бразил", zh: "巴西" }, nums: [["192", "ambulance"], ["193", "fire"], ["190", "police"]] },
  { id: "AU", name: { en: "Australia", mn: "Австрали", zh: "澳大利亚" }, nums: [["000", "general"], ["112", "general"]] },
  { id: "NZ", name: { en: "New Zealand", mn: "Шинэ Зеланд", zh: "新西兰" }, nums: [["111", "general"]] },
];

// Phones set their time zone from the network, so it tracks where you ARE;
// language only tracks where you are FROM (a Mongolian in Beijing). Zone first.
const ZONES: Record<string, string> = {
  "Asia/Ulaanbaatar": "MN", "Asia/Hovd": "MN", "Asia/Choibalsan": "MN",
  "Asia/Shanghai": "CN", "Asia/Urumqi": "CN", "Asia/Hong_Kong": "HK", "Asia/Taipei": "TW",
  "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Singapore": "SG", "Asia/Kolkata": "IN", "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE", "Europe/Istanbul": "TR", "Europe/Moscow": "RU", "Asia/Almaty": "KZ", "Asia/Qostanay": "KZ",
  "Europe/Berlin": "DE", "Europe/Paris": "FR", "Europe/London": "GB", "America/Mexico_City": "MX",
  "America/Sao_Paulo": "BR", "Pacific/Auckland": "NZ", "America/Toronto": "CA", "America/Vancouver": "CA",
};
export function guessCountry(): string {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (ZONES[tz]) return ZONES[tz];
  if (tz.startsWith("Australia/")) return "AU";
  if (tz.startsWith("Europe/")) return "EU";
  if (tz.startsWith("America/")) return "US";
  const ids = new Set(countries.map((c) => c.id));
  for (const l of navigator.languages ?? [navigator.language]) {
    const region = l.split("-")[1]?.toUpperCase();
    if (region && ids.has(region)) return region;
  }
  return "MN";
}

export type IconName = "HeartPulse" | "Wind" | "Droplet" | "Brain" | "HeartCrack" | "Syringe" | "Flame" | "Zap" | "BedSingle" | "ThermometerSun";
export type Protocol = {
  id: string;
  icon: IconName;
  urgent: boolean; // red "call now" treatment
  title: T;
  when: T;
  steps: T[];
  dont: T[];
  coach?: boolean;
};

export const protocols: Protocol[] = [
  {
    id: "cpr",
    icon: "HeartPulse",
    urgent: true,
    coach: true,
    title: { en: "Not breathing: CPR", mn: "Амьсгалахгүй байна: зүрх сэргээх (CPR)", zh: "没有呼吸：心肺复苏（CPR）" },
    when: { en: "Unresponsive and not breathing normally (gasping is not normal breathing).", mn: "Хариу өгөхгүй, хэвийн амьсгалахгүй (хэрэлдэх мэт амьсгал хэвийн биш).", zh: "无反应且没有正常呼吸（叹息样呼吸不算正常呼吸）。" },
    steps: [
      { en: "Check the area is safe. Tap their shoulders and shout.", mn: "Орчин аюулгүй эсэхийг шалга. Мөрөн дээр нь тогшиж, чанга дууд.", zh: "确认现场安全。拍打患者双肩并大声呼叫。" },
      { en: "Call the emergency number and put the phone on speaker. Send someone for an AED.", mn: "Яаралтай дугаар руу залгаж, утсаа чанга яригч дээр тавь. Хэн нэгнийг AED (автомат дефибриллятор) авчруул.", zh: "拨打急救电话并打开免提。让他人去取 AED（自动体外除颤器）。" },
      { en: "Hands on the centre of the chest. Push hard and fast: 5 to 6 cm deep, 100 to 120 times a minute. Let the chest rise fully each time.", mn: "Цээжний голд хоёр алгаа давхарла. 5–6 см гүн, минутад 100–120 удаа хүчтэй, хурдан дар. Дарах бүрийн дараа цээжийг бүрэн сэргээ.", zh: "双手叠放在胸部正中。用力快速按压：深度 5–6 厘米，每分钟 100–120 次。每次按压后让胸廓完全回弹。" },
      { en: "If you are trained, give 2 rescue breaths after every 30 compressions. If not, keep pushing without stopping.", mn: "Сурсан бол 30 дарсны дараа 2 удаа амьсгал өг. Сураагүй бол зогсолтгүй дарсаар бай.", zh: "如受过培训，每按压 30 次给予 2 次人工呼吸；否则持续按压不要停。" },
      { en: "Switch the AED on as soon as it arrives and follow its voice.", mn: "AED ирмэгц асааж, дуут зааврыг нь дага.", zh: "AED 一到立即开启，按语音提示操作。" },
      { en: "Keep going until help takes over or they breathe normally. Swap rescuers every 2 minutes if you can.", mn: "Тусламж ирэх эсвэл хэвийн амьсгалж эхлэх хүртэл үргэлжлүүл. Боломжтой бол 2 минут тутам солилц.", zh: "持续进行，直到专业人员接手或患者恢复正常呼吸。如有可能每 2 分钟换人按压。" },
    ],
    dont: [
      { en: "Do not stop compressions to check for a pulse.", mn: "Судасны цохилт шалгах гэж дарахаа бүү зогсоо.", zh: "不要为了摸脉搏而中断按压。" },
      { en: "Do not wait for an AED before starting.", mn: "AED хүлээж эхлэхээ бүү хойшлуул.", zh: "不要等 AED 到了才开始按压。" },
    ],
  },
  {
    id: "choking",
    icon: "Wind",
    urgent: true,
    title: { en: "Choking", mn: "Хахах", zh: "气道异物梗阻（噎住）" },
    when: { en: "Cannot speak, cough or breathe, often holding the throat.", mn: "Ярьж, ханиаж, амьсгалж чадахгүй, ихэвчлэн хоолойгоо барьсан.", zh: "无法说话、咳嗽或呼吸，常用手抓住喉咙。" },
    steps: [
      { en: "If they can cough, tell them to keep coughing.", mn: "Ханиаж чадаж байвал үргэлжлүүлэн ханиахыг хэл.", zh: "如果还能咳嗽，鼓励其用力咳嗽。" },
      { en: "If they cannot: lean them forward and give up to 5 firm back blows between the shoulder blades with the heel of your hand.", mn: "Чадахгүй бол: урагш бөхийлгөж, алганы ёроолоор мөрний ир хооронд 5 хүртэл удаа хүчтэй цохь.", zh: "如果不能：让其身体前倾，用掌根在两肩胛骨之间用力拍击最多 5 次。" },
      { en: "Then give up to 5 abdominal thrusts: fist above the navel, pull sharply in and up.", mn: "Дараа нь 5 хүртэл удаа хэвлийгээр түлх: хүйснээс дээш нударгаа тавиад огцом дотогш, дээш тат.", zh: "然后进行最多 5 次腹部冲击：拳头放在肚脐上方，快速向内向上冲击。" },
      { en: "Keep alternating 5 back blows and 5 thrusts. Call the emergency number.", mn: "5 цохилт, 5 түлхэлтийг ээлжлэн үргэлжлүүл. Яаралтай дугаар руу залга.", zh: "交替进行 5 次背部拍击和 5 次腹部冲击，并拨打急救电话。" },
      { en: "If they become unresponsive, lower them to the ground and start CPR.", mn: "Ухаан алдвал газарт зөөлөн хэвтүүлж, CPR эхлүүл.", zh: "如果患者失去反应，将其放平在地上并开始心肺复苏。" },
      { en: "Babies under 1 year: 5 back blows face-down along your forearm, then 5 chest thrusts with two fingers. No abdominal thrusts.", mn: "1 хүртэлх насны хүүхэд: шуун дээрээ доош харуулан 5 удаа нуруунд цохиж, дараа нь хоёр хуруугаар 5 удаа цээжинд түлх. Хэвлийгээр бүү түлх.", zh: "1 岁以下婴儿：让其俯卧在你的前臂上拍背 5 次，再用两根手指做 5 次胸部冲击。不要做腹部冲击。" },
    ],
    dont: [
      { en: "Do not do blind finger sweeps in the mouth.", mn: "Амны дотор харалгүй хуруугаар бүү ухаж хай.", zh: "不要在看不见异物时用手指在口中盲目掏挖。" },
    ],
  },
  {
    id: "bleeding",
    icon: "Droplet",
    urgent: true,
    title: { en: "Severe bleeding", mn: "Их цус алдалт", zh: "严重出血" },
    when: { en: "Blood spurting, pooling, or soaking through cloth quickly.", mn: "Цус оргилж, цөөрөмдөж, эсвэл даавуугаар хурдан нэвчиж байна.", zh: "血液喷出、积聚，或迅速浸透布料。" },
    steps: [
      { en: "Call the emergency number. Wear gloves or use a plastic bag if you have one.", mn: "Яаралтай дугаар руу залга. Боломжтой бол бээлий эсвэл гялгар уут ашигла.", zh: "拨打急救电话。如有条件，戴手套或用塑料袋隔开。" },
      { en: "Press firmly and directly on the wound with a clean cloth or your hands. Do not let go.", mn: "Цэвэр даавуу эсвэл гараараа шархан дээр шууд, хүчтэй дар. Бүү суллаарай.", zh: "用干净的布或双手直接用力按压伤口，不要松开。" },
      { en: "If blood soaks through, add more cloth on top and keep pressing.", mn: "Цус нэвчвэл дээр нь нэмж даавуу тавиад дарсаар бай.", zh: "如果血液渗透，在上面再加布料并继续按压。" },
      { en: "Arm or leg bleeding that pressure cannot control: if you have a tourniquet, put it 5 to 7 cm above the wound, not on a joint, tighten until the bleeding stops, and note the time.", mn: "Гар, хөлийн цус дарахад зогсохгүй бол: турникет байвал шархнаас 5–7 см дээш, үенд биш тавьж, цус зогстол чангалаад цагийг тэмдэглэ.", zh: "四肢出血按压无法控制时：如有止血带，绑在伤口上方 5–7 厘米处（不要绑在关节上），收紧直到出血停止，并记下时间。" },
      { en: "Keep them lying down and warm until help arrives.", mn: "Тусламж иртэл хэвтүүлж, дулаан байлга.", zh: "让其躺下并保暖，直到救援到达。" },
    ],
    dont: [
      { en: "Do not remove soaked dressings; add more on top.", mn: "Нэвчсэн боолтыг бүү ав; дээр нь нэм.", zh: "不要揭掉已浸透的敷料，应在上面加盖。" },
      { en: "Do not loosen a tourniquet once it is on.", mn: "Турникетийг тавьсны дараа бүү сулла.", zh: "止血带一旦绑好不要松开。" },
    ],
  },
  {
    id: "stroke",
    icon: "Brain",
    urgent: true,
    title: { en: "Stroke signs", mn: "Цус харвалтын шинж", zh: "中风（脑卒中）征兆" },
    when: { en: "Sudden face droop, arm weakness, slurred speech, loss of balance or vision.", mn: "Гэнэт нүүр унжих, гар сулрах, яриа ойлгомжгүй болох, тэнцвэр эсвэл хараа алдах.", zh: "突然面部下垂、手臂无力、言语不清、失去平衡或视力。" },
    steps: [
      { en: "Use BE FAST: Balance, Eyes, Face, Arms, Speech. If any is sudden, it is Time to call.", mn: "BE FAST: Тэнцвэр, Нүд, Нүүр, Гар, Яриа. Аль нэг нь гэнэт гарвал шууд залга.", zh: "按 BE FAST 判断：平衡、眼睛、面部、手臂、言语。任何一项突然出现，立即拨打急救电话。" },
      { en: "Call the emergency number now and say you suspect a stroke.", mn: "Одоо яаралтай дугаар руу залгаж, цус харвалт сэжиглэж байгаагаа хэл.", zh: "立即拨打急救电话，并说明怀疑中风。" },
      { en: "Note the exact time the symptoms started. Doctors need it.", mn: "Шинж тэмдэг эхэлсэн яг цагийг тэмдэглэ. Эмч нарт хэрэгтэй.", zh: "记下症状开始的准确时间，医生需要这个信息。" },
      { en: "Keep them comfortable and stay with them. If they become unresponsive and stop breathing normally, start CPR.", mn: "Тав тухтай байлгаж, хажууд нь бай. Ухаан алдаж хэвийн амьсгалахаа больвол CPR эхлүүл.", zh: "让其保持舒适并陪在身边。如失去反应且呼吸不正常，开始心肺复苏。" },
    ],
    dont: [
      { en: "Do not give food, drink or medicine.", mn: "Хоол, ундаа, эм бүү өг.", zh: "不要给予食物、饮料或药物。" },
      { en: "Do not wait to see if it gets better.", mn: "Сайжрах эсэхийг хүлээж бүү суу.", zh: "不要等待观察是否好转。" },
    ],
  },
  {
    id: "heart",
    icon: "HeartCrack",
    urgent: true,
    title: { en: "Chest pain / heart attack", mn: "Цээжний өвдөлт / зүрхний шигдээс", zh: "胸痛 / 心脏病发作" },
    when: { en: "Pressure or pain in the chest that may spread to the arm, jaw or back, with sweating or breathlessness.", mn: "Цээж дарах, өвдөх нь гар, эрүү, нуруу руу дамжиж, хөлрөх эсвэл амьсгаадах.", zh: "胸部压迫感或疼痛，可放射至手臂、下颌或背部，伴出汗或气短。" },
    steps: [
      { en: "Call the emergency number now.", mn: "Одоо яаралтай дугаар руу залга.", zh: "立即拨打急救电话。" },
      { en: "Help them sit down and rest in the position they find easiest.", mn: "Хамгийн тухтай байрлалд суулгаж амраа.", zh: "帮助其坐下，以最舒适的姿势休息。" },
      { en: "If they are not allergic and the dispatcher agrees, have them chew one adult aspirin (150 to 300 mg).", mn: "Харшилгүй, диспетчер зөвшөөрвөл насанд хүрэгчийн аспирин (150–300 мг) нэгийг зажлуул.", zh: "如无过敏且调度员同意，让其嚼服一片成人阿司匹林（150–300 毫克）。" },
      { en: "Loosen tight clothing and stay with them. Be ready to start CPR.", mn: "Бариу хувцсыг сулруулж, хажууд нь бай. CPR хийхэд бэлэн бай.", zh: "松开过紧的衣物并陪在身边，随时准备心肺复苏。" },
    ],
    dont: [
      { en: "Do not let them walk or drive to hospital.", mn: "Эмнэлэг рүү алхуулж, машин жолоодуулж бүү явуул.", zh: "不要让其步行或自己开车去医院。" },
    ],
  },
  {
    id: "anaphylaxis",
    icon: "Syringe",
    urgent: true,
    title: { en: "Severe allergic reaction", mn: "Хүнд харшлын урвал (анафилакси)", zh: "严重过敏反应" },
    when: { en: "Swelling of lips or throat, trouble breathing, widespread rash, faintness after a trigger.", mn: "Уруул, хоолой хавдах, амьсгал давчдах, бүх биеэр тууралт гарах, ухаан балартах.", zh: "接触过敏原后出现嘴唇或喉咙肿胀、呼吸困难、大面积皮疹、头晕。" },
    steps: [
      { en: "Use their adrenaline auto-injector into the outer thigh, through clothing if needed.", mn: "Адреналины авто-тарилгыг гуяны гадна талд, шаардлагатай бол хувцасны дээгүүр хий.", zh: "将其肾上腺素自动注射笔注射在大腿外侧，必要时可隔着衣物。" },
      { en: "Call the emergency number and say anaphylaxis.", mn: "Яаралтай дугаар руу залгаж, анафилакси гэж хэл.", zh: "拨打急救电话，说明是严重过敏反应。" },
      { en: "Lie them down with legs raised. If breathing is hard, let them sit up instead.", mn: "Хөлийг нь өргөж хэвтүүл. Амьсгал хүндрэвэл суулга.", zh: "让其平躺并抬高双腿；如呼吸困难，可让其坐起。" },
      { en: "No improvement after 5 minutes and a second injector is available: give it.", mn: "5 минутын дараа сайжрахгүй, хоёр дахь тарилга байвал хий.", zh: "5 分钟后无好转且有第二支注射笔时，再注射一次。" },
    ],
    dont: [
      { en: "Do not make them stand or walk, even if they feel better.", mn: "Сайжирсан ч босгож, алхуулж бүү болго.", zh: "即使感觉好转，也不要让其站立或行走。" },
    ],
  },
  {
    id: "burns",
    icon: "Flame",
    urgent: false,
    title: { en: "Burns", mn: "Түлэгдэлт", zh: "烧烫伤" },
    when: { en: "Skin burned by heat, hot liquid, chemicals or electricity.", mn: "Халуун, буцалсан шингэн, химийн бодис эсвэл цахилгаанд түлэгдсэн.", zh: "被高温、热液、化学品或电流烧伤。" },
    steps: [
      { en: "Cool the burn under cool running water for 20 minutes.", mn: "Түлэгдсэн хэсгийг 20 минут сэрүүн урсгал усаар хөргө.", zh: "用凉的流动水冲洗烧伤处 20 分钟。" },
      { en: "Remove rings, watches and clothing near the burn unless stuck to the skin.", mn: "Арьсанд наалдаагүй бол бөгж, цаг, хувцсыг авч хая.", zh: "取下烧伤处附近的戒指、手表和衣物（粘在皮肤上的除外）。" },
      { en: "Cover loosely with cling film or a clean non-fluffy cloth.", mn: "Хүнсний хальс эсвэл цэвэр, хөвсгөр биш даавуугаар сул хучих.", zh: "用保鲜膜或干净、不掉毛的布轻轻覆盖。" },
      { en: "Call the emergency number for burns to the face, hands, feet or genitals, large burns, chemical or electrical burns, and any burn in a child.", mn: "Нүүр, гар, хөл, бэлэг эрхтэн, том талбай, химийн болон цахилгааны түлэгдэлт, хүүхдийн аливаа түлэгдэлтэд яаралтай залга.", zh: "面部、手、脚或生殖器烧伤，大面积烧伤，化学或电烧伤，以及儿童烧伤，都应拨打急救电话。" },
    ],
    dont: [
      { en: "Do not use ice, butter, toothpaste or creams.", mn: "Мөс, цөцгийн тос, шүдний оо, тос түрхэж бүү хэрэглэ.", zh: "不要用冰、黄油、牙膏或药膏。" },
      { en: "Do not burst blisters.", mn: "Цэврүүг бүү хагал.", zh: "不要挑破水泡。" },
    ],
  },
  {
    id: "seizure",
    icon: "Zap",
    urgent: false,
    title: { en: "Seizure", mn: "Таталт", zh: "癫痫发作 / 抽搐" },
    when: { en: "Sudden stiffening and jerking, often with loss of awareness.", mn: "Гэнэт хөших, татвалзах, ихэвчлэн ухаан алдах.", zh: "突然身体僵直、抽动，常伴意识丧失。" },
    steps: [
      { en: "Move hard or sharp objects away and cushion their head.", mn: "Хатуу, хурц зүйлсийг холдуулж, толгойг нь зөөлөн зүйлээр дэ.", zh: "移开坚硬或尖锐物品，在头部下方垫软物。" },
      { en: "Time the seizure.", mn: "Таталтын хугацааг хэмж.", zh: "记录发作持续的时间。" },
      { en: "Call the emergency number if it lasts more than 5 minutes, repeats, happens in water, causes injury, or is their first one.", mn: "5 минутаас удаан үргэлжилбэл, давтагдвал, усанд болсон, гэмтэл авсан, эсвэл анх удаа бол залга.", zh: "如持续超过 5 分钟、反复发作、在水中发生、造成受伤或是首次发作，拨打急救电话。" },
      { en: "When the jerking stops, roll them into the recovery position and stay until they are fully awake.", mn: "Татвалзах зогсмогц сэргээх байрлалд хэвтүүлж, бүрэн сэртэл хажууд нь бай.", zh: "抽动停止后，将其翻成复原体位，陪伴直到完全清醒。" },
    ],
    dont: [
      { en: "Do not hold them down.", mn: "Хүчээр бүү барь.", zh: "不要按住患者。" },
      { en: "Do not put anything in their mouth.", mn: "Аманд нь юу ч бүү хий.", zh: "不要往其嘴里放任何东西。" },
    ],
  },
  {
    id: "recovery",
    icon: "BedSingle",
    urgent: false,
    title: { en: "Unresponsive but breathing", mn: "Ухаангүй ч амьсгалж байна", zh: "无反应但有呼吸" },
    when: { en: "Does not respond but is breathing normally.", mn: "Хариу өгөхгүй ч хэвийн амьсгалж байна.", zh: "没有反应，但呼吸正常。" },
    steps: [
      { en: "Call the emergency number.", mn: "Яаралтай дугаар руу залга.", zh: "拨打急救电话。" },
      { en: "Kneel beside them. Place the near arm at a right angle, the far hand against their near cheek.", mn: "Хажууд нь өвдөглө. Ойрын гарыг тэгш өнцгөөр тавьж, холын гарыг ойрын хацарт нь наа.", zh: "跪在其身旁。将近侧手臂摆成直角，远侧手背贴在其近侧脸颊。" },
      { en: "Bend the far knee up and roll them toward you onto their side.", mn: "Холын өвдгийг нугалж, өөр рүүгээ хажуулдуулан эргүүл.", zh: "将远侧膝盖弯起，把患者朝你的方向翻成侧卧。" },
      { en: "Tilt the head back slightly to keep the airway open. Check breathing until help arrives.", mn: "Амьсгалын замыг нээлттэй байлгахын тулд толгойг бага зэрэг гэдийлгэ. Тусламж иртэл амьсгалыг шалгаж бай.", zh: "头部略向后仰以保持气道通畅，持续观察呼吸直到救援到达。" },
      { en: "If breathing stops or becomes abnormal, roll them onto their back and start CPR.", mn: "Амьсгал зогсох эсвэл хэвийн бус болбол нуруугаар нь хэвтүүлж CPR эхлүүл.", zh: "如呼吸停止或变得不正常，将其翻回仰卧并开始心肺复苏。" },
    ],
    dont: [
      { en: "Do not leave them alone on their back.", mn: "Нуруугаар нь хэвтүүлээд ганцааранг нь бүү орхи.", zh: "不要让其仰卧并独自留下。" },
    ],
  },
  {
    id: "heatstroke",
    icon: "ThermometerSun",
    urgent: true,
    title: { en: "Heatstroke", mn: "Наранд цохиулах / халуунд цохиулах", zh: "中暑（热射病）" },
    when: { en: "Very hot skin, confusion, collapse or seizures after heat or exercise.", mn: "Халуун эсвэл дасгалын дараа арьс маш халуун, будилах, унах, таталт өгөх.", zh: "在高温或运动后出现皮肤极热、意识混乱、晕倒或抽搐。" },
    steps: [
      { en: "Call the emergency number.", mn: "Яаралтай дугаар руу залга.", zh: "拨打急救电话。" },
      { en: "Move them to shade or a cool place and remove extra clothing.", mn: "Сүүдэр эсвэл сэрүүн газар шилжүүлж, илүү хувцсыг тайл.", zh: "将其移到阴凉处，脱去多余衣物。" },
      { en: "Cool fast: immerse the body up to the neck in cold water if you can. Otherwise soak the skin and fan hard, with cold packs on neck, armpits and groin.", mn: "Хурдан хөргө: боломжтой бол хүзүү хүртэл хүйтэн усанд дүрэ. Үгүй бол арьсыг норгож хүчтэй сэвж, хүзүү, суга, цавинд хүйтэн жин тавь.", zh: "尽快降温：如有条件，把身体浸入冷水至颈部；否则把皮肤浸湿并用力扇风，在颈部、腋下和腹股沟放冷敷袋。" },
      { en: "If they are fully awake and can swallow, give small sips of cool water.", mn: "Бүрэн ухаантай, залгиж чадаж байвал сэрүүн уснаас бага багаар өг.", zh: "如果完全清醒且能吞咽，可小口喂凉水。" },
    ],
    dont: [
      { en: "Do not give drinks to someone who is confused or drowsy.", mn: "Будилсан, нойрмог хүнд ундаа бүү өг.", zh: "不要给意识混乱或嗜睡的人喝水。" },
    ],
  },
];

export const sources = [
  { label: "AHA Guidelines for CPR and ECC (2025)", url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines" },
  { label: "European Resuscitation Council Guidelines (2025)", url: "https://www.cprguidelines.eu/" },
  { label: "IFRC International First Aid, Resuscitation and Education Guidelines", url: "https://www.ifrc.org/document/international-first-aid-resuscitation-and-education-guidelines" },
];
