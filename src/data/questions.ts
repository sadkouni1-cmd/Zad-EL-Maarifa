export type CategoryId = "prophets" | "quran" | "seerah" | "fiqh";

export type QuizQuestion = {
  id: string;
  categoryId: CategoryId;
  level: number;
  prompt: string;
  answers: [string, string, string, string];
  correctAnswer: number;
  explanation: string;
};

export type QuizCategory = {
  id: CategoryId;
  name: string;
  subtitle: string;
  levelLabel: string;
};

export const categories: QuizCategory[] = [
  { id: "prophets", name: "الأنبياء والرسل", subtitle: "قصص الأنبياء ومعجزاتهم", levelLabel: "قصص وهدايات" },
  { id: "quran", name: "القرآن الكريم", subtitle: "آيات وسور ومعانٍ", levelLabel: "نور الآيات" },
  { id: "seerah", name: "السيرة النبوية والصحابة", subtitle: "مواقف ومراحل من السيرة", levelLabel: "من السيرة العطرة" },
  { id: "fiqh", name: "أركان الإسلام والفقه", subtitle: "أركان وعبادات وأحكام", levelLabel: "عبادات وأحكام" },
];

export const questions: QuizQuestion[] = [
  { id: "p1-1", categoryId: "prophets", level: 1, prompt: "من هو أول الأنبياء؟", answers: ["آدم عليه السلام", "إدريس عليه السلام", "نوح عليه السلام", "إبراهيم عليه السلام"], correctAnswer: 0, explanation: "آدم عليه السلام هو أول البشر وأول الأنبياء." },
  { id: "p1-2", categoryId: "prophets", level: 1, prompt: "من النبي الذي كلّمه الله تكليمًا؟", answers: ["يوسف عليه السلام", "موسى عليه السلام", "يونس عليه السلام", "داود عليه السلام"], correctAnswer: 1, explanation: "كلّم الله موسى عليه السلام، ولذلك لُقّب بكليم الله." },
  { id: "p1-3", categoryId: "prophets", level: 1, prompt: "إلى أي قوم أُرسل النبي صالح عليه السلام؟", answers: ["عاد", "مدين", "ثمود", "سبأ"], correctAnswer: 2, explanation: "أُرسل صالح عليه السلام إلى قوم ثمود، وكانت الناقة آية لهم." },
  { id: "p1-4", categoryId: "prophets", level: 1, prompt: "من النبي الذي ابتلعه الحوت ثم نجّاه الله؟", answers: ["هارون عليه السلام", "إلياس عليه السلام", "أيوب عليه السلام", "يونس عليه السلام"], correctAnswer: 3, explanation: "دعا يونس عليه السلام ربّه وهو في بطن الحوت فاستجاب له." },
  { id: "p1-5", categoryId: "prophets", level: 1, prompt: "ما الكتاب الذي أُنزل على النبي داود عليه السلام؟", answers: ["الزبور", "التوراة", "الإنجيل", "القرآن الكريم"], correctAnswer: 0, explanation: "أنزل الله الزبور على داود عليه السلام." },
  { id: "p2-1", categoryId: "prophets", level: 2, prompt: "أي نبي أُلقي في النار فجعلها الله بردًا وسلامًا؟", answers: ["موسى عليه السلام", "إبراهيم عليه السلام", "لوط عليه السلام", "يعقوب عليه السلام"], correctAnswer: 1, explanation: "أمر الله النار أن تكون بردًا وسلامًا على إبراهيم عليه السلام." },
  { id: "p2-2", categoryId: "prophets", level: 2, prompt: "من النبي الذي بنى السفينة بأمر الله؟", answers: ["هود عليه السلام", "شعيب عليه السلام", "نوح عليه السلام", "زكريا عليه السلام"], correctAnswer: 2, explanation: "صنع نوح عليه السلام السفينة بوحي الله قبل الطوفان." },
  { id: "p2-3", categoryId: "prophets", level: 2, prompt: "من النبي الذي سخّر الله له الريح؟", answers: ["يحيى عليه السلام", "إسماعيل عليه السلام", "عيسى عليه السلام", "سليمان عليه السلام"], correctAnswer: 3, explanation: "سخّر الله الريح لسليمان عليه السلام تجري بأمره." },
  { id: "p2-4", categoryId: "prophets", level: 2, prompt: "بأي معجزة أيّد الله عيسى عليه السلام؟", answers: ["إبراء الأكمه والأبرص بإذن الله", "شقّ البحر", "الناقة", "العصا التي صارت حيّة"], correctAnswer: 0, explanation: "من آيات عيسى عليه السلام إبراء الأكمه والأبرص بإذن الله." },
  { id: "p2-5", categoryId: "prophets", level: 2, prompt: "من النبي الذي ألان الله له الحديد؟", answers: ["إدريس عليه السلام", "داود عليه السلام", "إسحاق عليه السلام", "هارون عليه السلام"], correctAnswer: 1, explanation: "ألان الله الحديد لداود عليه السلام، كما ورد في سورة سبأ." },
  { id: "p3-1", categoryId: "prophets", level: 3, prompt: "من النبي الذي طلب من الله أن يريه كيف يحيي الموتى؟", answers: ["يعقوب عليه السلام", "يوسف عليه السلام", "إبراهيم عليه السلام", "زكريا عليه السلام"], correctAnswer: 2, explanation: "سأل إبراهيم عليه السلام ربّه ذلك ليطمئن قلبه، كما في سورة البقرة." },
  { id: "p3-2", categoryId: "prophets", level: 3, prompt: "من النبي الذي أُرسل إلى أهل مدين؟", answers: ["هود عليه السلام", "صالح عليه السلام", "نوح عليه السلام", "شعيب عليه السلام"], correctAnswer: 3, explanation: "أرسل الله شعيبًا عليه السلام إلى أهل مدين." },
  { id: "p3-3", categoryId: "prophets", level: 3, prompt: "من النبي الذي رأى أحد عشر كوكبًا والشمس والقمر في رؤياه؟", answers: ["يوسف عليه السلام", "يونس عليه السلام", "أيوب عليه السلام", "إسماعيل عليه السلام"], correctAnswer: 0, explanation: "رأى يوسف عليه السلام في المنام أحد عشر كوكبًا والشمس والقمر." },
  { id: "p3-4", categoryId: "prophets", level: 3, prompt: "من النبي الذي التقمه الحوت بعدما غادر قومه؟", answers: ["إلياس عليه السلام", "يونس عليه السلام", "موسى عليه السلام", "إدريس عليه السلام"], correctAnswer: 1, explanation: "ذكر القرآن قصة يونس عليه السلام في أكثر من موضع." },
  { id: "p3-5", categoryId: "prophets", level: 3, prompt: "كم نبيًا ذُكر اسمه في القرآن الكريم؟", answers: ["18 نبيًا", "20 نبيًا", "25 نبيًا", "30 نبيًا"], correctAnswer: 2, explanation: "وردت أسماء خمسة وعشرين نبيًا في القرآن الكريم." },

  { id: "q1-1", categoryId: "quran", level: 1, prompt: "كم عدد سور القرآن الكريم؟", answers: ["110 سور", "112 سورة", "113 سورة", "114 سورة"], correctAnswer: 3, explanation: "يشتمل القرآن الكريم على 114 سورة." },
  { id: "q1-2", categoryId: "quran", level: 1, prompt: "ما أطول سورة في القرآن الكريم؟", answers: ["سورة البقرة", "سورة آل عمران", "سورة النساء", "سورة المائدة"], correctAnswer: 0, explanation: "سورة البقرة أطول سور القرآن الكريم." },
  { id: "q1-3", categoryId: "quran", level: 1, prompt: "ما السورة التي تُفتتح بها المصاحف؟", answers: ["سورة الإخلاص", "سورة الفاتحة", "سورة الكهف", "سورة الناس"], correctAnswer: 1, explanation: "تبدأ المصاحف بسورة الفاتحة، وهي أمّ الكتاب." },
  { id: "q1-4", categoryId: "quran", level: 1, prompt: "ما السورة التي تعدل ثلث القرآن؟", answers: ["سورة الفلق", "سورة الكوثر", "سورة الإخلاص", "سورة العصر"], correctAnswer: 2, explanation: "ثبت في الحديث الصحيح أن سورة الإخلاص تعدل ثلث القرآن." },
  { id: "q1-5", categoryId: "quran", level: 1, prompt: "في أي شهر بدأ نزول القرآن الكريم؟", answers: ["شعبان", "ذو الحجة", "محرّم", "رمضان"], correctAnswer: 3, explanation: "بدأ نزول القرآن في شهر رمضان، كما جاء في سورة البقرة." },
  { id: "q2-1", categoryId: "quran", level: 2, prompt: "ما السورة التي لا تبدأ بالبسملة؟", answers: ["سورة التوبة", "سورة يونس", "سورة هود", "سورة مريم"], correctAnswer: 0, explanation: "لا تبدأ سورة التوبة بالبسملة في المصحف." },
  { id: "q2-2", categoryId: "quran", level: 2, prompt: "ما أطول آية في القرآن الكريم؟", answers: ["آية الكرسي", "آية الدَّين في سورة البقرة", "آية النور", "آخر آية من سورة الكهف"], correctAnswer: 1, explanation: "آية الدَّين هي الآية 282 من سورة البقرة، وهي أطول آيات القرآن." },
  { id: "q2-3", categoryId: "quran", level: 2, prompt: "أي امرأة سُمّيت باسمها سورة في القرآن؟", answers: ["آسية", "حواء", "مريم", "هاجر"], correctAnswer: 2, explanation: "سورة مريم هي السورة التاسعة عشرة في القرآن الكريم." },
  { id: "q2-4", categoryId: "quran", level: 2, prompt: "كم جزءًا في القرآن الكريم؟", answers: ["20 جزءًا", "25 جزءًا", "28 جزءًا", "30 جزءًا"], correctAnswer: 3, explanation: "قُسّم القرآن الكريم إلى ثلاثين جزءًا." },
  { id: "q2-5", categoryId: "quran", level: 2, prompt: "ما أول ما نزل من القرآن على النبي ﷺ؟", answers: ["آيات من سورة العلق", "سورة الفاتحة كاملة", "آية الكرسي", "سورة المدثر كاملة"], correctAnswer: 0, explanation: "أول ما نزل من الوحي صدر سورة العلق: اقرأ باسم ربك الذي خلق." },
  { id: "q3-1", categoryId: "quran", level: 3, prompt: "ما السورة التي وردت فيها البسملة مرتين؟", answers: ["سورة البقرة", "سورة النمل", "سورة الرحمن", "سورة يوسف"], correctAnswer: 1, explanation: "وردت البسملة في أول سورة النمل وفي الآية 30 منها." },
  { id: "q3-2", categoryId: "quran", level: 3, prompt: "في أي سورة تقع آية الكرسي؟", answers: ["آل عمران", "النساء", "البقرة", "المائدة"], correctAnswer: 2, explanation: "آية الكرسي هي الآية 255 من سورة البقرة." },
  { id: "q3-3", categoryId: "quran", level: 3, prompt: "ما السورة التي تُعرف باسم أمّ الكتاب؟", answers: ["سورة يس", "سورة الملك", "سورة الإخلاص", "سورة الفاتحة"], correctAnswer: 3, explanation: "من أسماء سورة الفاتحة أمّ الكتاب والسبع المثاني." },
  { id: "q3-4", categoryId: "quran", level: 3, prompt: "في أي سورة ورد ذكر ليلة القدر؟", answers: ["سورة القدر", "سورة الفجر", "سورة الضحى", "سورة العلق"], correctAnswer: 0, explanation: "تحدّثت سورة القدر عن فضل ليلة القدر ونزول الملائكة فيها." },
  { id: "q3-5", categoryId: "quran", level: 3, prompt: "ما السورة التي اختُتمت بذكر الاستعاذة برب الناس؟", answers: ["سورة الفلق", "سورة الناس", "سورة الإخلاص", "سورة المسد"], correctAnswer: 1, explanation: "تبدأ سورة الناس بالأمر بالاستعاذة برب الناس وملك الناس." },

  { id: "s1-1", categoryId: "seerah", level: 1, prompt: "في أي غار نزل الوحي أول مرة على النبي ﷺ؟", answers: ["غار ثور", "غار أحد", "غار حراء", "غار بدر"], correctAnswer: 2, explanation: "نزل جبريل عليه السلام على النبي ﷺ في غار حراء." },
  { id: "s1-2", categoryId: "seerah", level: 1, prompt: "من أول زوجات النبي ﷺ؟", answers: ["عائشة رضي الله عنها", "حفصة رضي الله عنها", "سودة رضي الله عنها", "خديجة رضي الله عنها"], correctAnswer: 3, explanation: "خديجة بنت خويلد رضي الله عنها أول زوجات النبي ﷺ." },
  { id: "s1-3", categoryId: "seerah", level: 1, prompt: "إلى أي مدينة هاجر النبي ﷺ؟", answers: ["المدينة المنورة", "الطائف", "بيت المقدس", "خيبر"], correctAnswer: 0, explanation: "هاجر النبي ﷺ من مكة إلى المدينة المنورة." },
  { id: "s1-4", categoryId: "seerah", level: 1, prompt: "من صاحب النبي ﷺ في رحلة الهجرة؟", answers: ["عمر بن الخطاب رضي الله عنه", "أبو بكر الصديق رضي الله عنه", "عثمان بن عفان رضي الله عنه", "علي بن أبي طالب رضي الله عنه"], correctAnswer: 1, explanation: "رافق أبا بكر الصديق رضي الله عنه النبي ﷺ في طريق الهجرة." },
  { id: "s1-5", categoryId: "seerah", level: 1, prompt: "ما أول معركة كبرى بين المسلمين وقريش؟", answers: ["أحد", "الخندق", "بدر", "حنين"], correctAnswer: 2, explanation: "وقعت غزوة بدر الكبرى في السنة الثانية للهجرة." },
  { id: "s2-1", categoryId: "seerah", level: 2, prompt: "من أول الخلفاء الراشدين؟", answers: ["عمر بن الخطاب رضي الله عنه", "عثمان بن عفان رضي الله عنه", "علي بن أبي طالب رضي الله عنه", "أبو بكر الصديق رضي الله عنه"], correctAnswer: 3, explanation: "تولّى أبو بكر الصديق رضي الله عنه الخلافة بعد وفاة النبي ﷺ." },
  { id: "s2-2", categoryId: "seerah", level: 2, prompt: "من الصحابي المعروف بلقب الفاروق؟", answers: ["عمر بن الخطاب رضي الله عنه", "أبو عبيدة بن الجراح رضي الله عنه", "بلال بن رباح رضي الله عنه", "سعد بن أبي وقاص رضي الله عنه"], correctAnswer: 0, explanation: "عمر بن الخطاب رضي الله عنه هو الفاروق." },
  { id: "s2-3", categoryId: "seerah", level: 2, prompt: "من الصحابي الذي لُقّب بذي النورين؟", answers: ["علي بن أبي طالب رضي الله عنه", "عثمان بن عفان رضي الله عنه", "طلحة بن عبيد الله رضي الله عنه", "عبد الرحمن بن عوف رضي الله عنه"], correctAnswer: 1, explanation: "عُرف عثمان بن عفان رضي الله عنه بلقب ذي النورين." },
  { id: "s2-4", categoryId: "seerah", level: 2, prompt: "في أي عام من الهجرة كان صلح الحديبية؟", answers: ["في العام الرابع", "في العام الخامس", "في العام السادس", "في العام الثامن"], correctAnswer: 2, explanation: "عُقد صلح الحديبية في السنة السادسة للهجرة." },
  { id: "s2-5", categoryId: "seerah", level: 2, prompt: "من الصحابي الذي كان مؤذّنًا للنبي ﷺ؟", answers: ["سلمان الفارسي رضي الله عنه", "أبو هريرة رضي الله عنه", "مصعب بن عمير رضي الله عنه", "بلال بن رباح رضي الله عنه"], correctAnswer: 3, explanation: "كان بلال بن رباح رضي الله عنه من أشهر مؤذّني النبي ﷺ." },
  { id: "s3-1", categoryId: "seerah", level: 3, prompt: "كم سنة مكث النبي ﷺ في مكة بعد البعثة؟", answers: ["ثلاث عشرة سنة", "عشر سنوات", "عشرون سنة", "خمس عشرة سنة"], correctAnswer: 0, explanation: "مكث النبي ﷺ في مكة ثلاث عشرة سنة بعد بدء الوحي." },
  { id: "s3-2", categoryId: "seerah", level: 3, prompt: "من رابع الخلفاء الراشدين؟", answers: ["عثمان بن عفان رضي الله عنه", "علي بن أبي طالب رضي الله عنه", "عمر بن الخطاب رضي الله عنه", "أبو بكر الصديق رضي الله عنه"], correctAnswer: 1, explanation: "كان علي بن أبي طالب رضي الله عنه رابع الخلفاء الراشدين." },
  { id: "s3-3", categoryId: "seerah", level: 3, prompt: "في أي سنة هجرية كان فتح مكة؟", answers: ["في السنة الخامسة", "في السنة السادسة", "في السنة الثامنة", "في السنة العاشرة"], correctAnswer: 2, explanation: "وقع فتح مكة في السنة الثامنة للهجرة." },
  { id: "s3-4", categoryId: "seerah", level: 3, prompt: "من الصحابي الذي أشار بحفر الخندق؟", answers: ["أبو بكر الصديق رضي الله عنه", "علي بن أبي طالب رضي الله عنه", "عمّار بن ياسر رضي الله عنه", "سلمان الفارسي رضي الله عنه"], correctAnswer: 3, explanation: "أشار سلمان الفارسي رضي الله عنه بحفر الخندق حول المدينة." },
  { id: "s3-5", categoryId: "seerah", level: 3, prompt: "ما اسم ناقة النبي ﷺ التي دخل عليها المدينة؟", answers: ["القصواء", "العضباء", "الجدعاء", "البراق"], correctAnswer: 0, explanation: "تُعرف ناقة النبي ﷺ باسم القصواء، وكانت وسيلة رحلته إلى المدينة." },

  { id: "f1-1", categoryId: "fiqh", level: 1, prompt: "كم عدد أركان الإسلام؟", answers: ["أربعة", "خمسة", "ستة", "سبعة"], correctAnswer: 1, explanation: "أركان الإسلام خمسة، كما ورد في حديث ابن عمر رضي الله عنهما." },
  { id: "f1-2", categoryId: "fiqh", level: 1, prompt: "كم صلاة مفروضة في اليوم والليلة؟", answers: ["ثلاث صلوات", "أربع صلوات", "خمس صلوات", "ست صلوات"], correctAnswer: 2, explanation: "فرض الله خمس صلوات في اليوم والليلة." },
  { id: "f1-3", categoryId: "fiqh", level: 1, prompt: "في أي شهر يصوم المسلمون شهر رمضان؟", answers: ["في رجب", "في شعبان", "في شوّال", "في رمضان"], correctAnswer: 3, explanation: "صيام شهر رمضان ركن من أركان الإسلام." },
  { id: "f1-4", categoryId: "fiqh", level: 1, prompt: "إلى أين يتجه المسلمون في صلاتهم؟", answers: ["إلى الكعبة المشرفة", "إلى المسجد النبوي", "إلى المسجد الأقصى دائمًا", "إلى جبل عرفات"], correctAnswer: 0, explanation: "الكعبة المشرفة هي قبلة المسلمين في الصلاة." },
  { id: "f1-5", categoryId: "fiqh", level: 1, prompt: "كم ركعة في صلاة الفجر المفروضة؟", answers: ["ثلاث ركعات", "ركعتان", "أربع ركعات", "ركعة واحدة"], correctAnswer: 1, explanation: "صلاة الفجر المفروضة ركعتان." },
  { id: "f2-1", categoryId: "fiqh", level: 2, prompt: "ما الركن الذي يؤدّى في مكة في شهر ذي الحجة؟", answers: ["الزكاة", "الصيام", "الحج", "الاعتكاف"], correctAnswer: 2, explanation: "يؤدّى الحج في أشهر الحج، وذو الحجة شهر مناسكه الكبرى." },
  { id: "f2-2", categoryId: "fiqh", level: 2, prompt: "كم ركعة في صلاة المغرب المفروضة؟", answers: ["ركعتان", "أربع ركعات", "خمس ركعات", "ثلاث ركعات"], correctAnswer: 3, explanation: "صلاة المغرب المفروضة ثلاث ركعات." },
  { id: "f2-3", categoryId: "fiqh", level: 2, prompt: "ما العبادة التي تكون بالطهارة ومسح الوجه واليدين عند تعذّر الماء؟", answers: ["التيمم", "الاستنجاء", "الوضوء", "الغسل"], correctAnswer: 0, explanation: "يُشرع التيمم عند فقد الماء أو تعذّر استعماله وفق أحكامه." },
  { id: "f2-4", categoryId: "fiqh", level: 2, prompt: "متى يبدأ وقت الإفطار في يوم الصيام؟", answers: ["عند أذان الظهر", "عند غروب الشمس", "بعد صلاة العشاء", "في منتصف الليل"], correctAnswer: 1, explanation: "ينتهي وقت الصيام بغروب الشمس وبدء الليل." },
  { id: "f2-5", categoryId: "fiqh", level: 2, prompt: "ما أول عمل يُسأل عنه العبد من أعماله يوم القيامة؟", answers: ["الحج", "الصيام", "الصلاة", "الصدقة"], correctAnswer: 2, explanation: "جاء في الحديث أن أول ما يُحاسب عليه العبد من عمله صلاته." },
  { id: "f3-1", categoryId: "fiqh", level: 3, prompt: "ما الركن الذي يتضمّن الوقوف بعرفة؟", answers: ["الصلاة", "الصيام", "الزكاة", "الحج"], correctAnswer: 3, explanation: "الوقوف بعرفة ركن من أركان الحج، قال النبي ﷺ: الحج عرفة." },
  { id: "f3-2", categoryId: "fiqh", level: 3, prompt: "في أي وقت يبدأ المسلم الإمساك عن المفطرات؟", answers: ["من طلوع الفجر الصادق", "من طلوع الشمس", "من منتصف الليل", "من غروب الشمس"], correctAnswer: 0, explanation: "يبدأ الصيام من طلوع الفجر الصادق حتى غروب الشمس." },
  { id: "f3-3", categoryId: "fiqh", level: 3, prompt: "ما العبادة المالية الواجبة على المسلم بشروطها؟", answers: ["الهدي", "الزكاة", "الصدقة التطوعية", "الأضحية"], correctAnswer: 1, explanation: "الزكاة ركن من أركان الإسلام، وتجب عند تحقق شروطها." },
  { id: "f3-4", categoryId: "fiqh", level: 3, prompt: "ما اسم الطواف الذي يبدأ به الحاج أو المعتمر عند وصوله إلى مكة؟", answers: ["طواف الوداع", "طواف الإفاضة", "طواف القدوم", "طواف التطوع"], correctAnswer: 2, explanation: "يُسمّى الطواف الذي يشرع عند القدوم إلى مكة طواف القدوم." },
  { id: "f3-5", categoryId: "fiqh", level: 3, prompt: "ما الصلاة التي تُصلّى يوم الجمعة بدل صلاة الظهر لمن وجبت عليه؟", answers: ["صلاة الاستسقاء", "صلاة العيد", "صلاة التراويح", "صلاة الجمعة"], correctAnswer: 3, explanation: "صلاة الجمعة هي الصلاة المفروضة يوم الجمعة لمن وجبت عليه." },
];

export const questionsPerLevel = 5;
export const totalLevels = 3;

export function getLevelQuestions(categoryId: CategoryId, level: number): QuizQuestion[] {
  return questions.filter((question) => question.categoryId === categoryId && question.level === level);
}