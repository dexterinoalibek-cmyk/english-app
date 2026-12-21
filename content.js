// Содержимое учебного меню. Тесты: type single / match / multi.
const CONTENT = {
 "terms": [
  {
   "id": "tm1",
   "title": "Noun (Существительное)",
   "icon": "🧩",
   "cards": [
    {
     "front": "Common / Proper noun",
     "back": "Нарицательное (city, book) / имя собственное (London, Anna)"
    },
    {
     "front": "Concrete / Abstract noun",
     "back": "Конкретное (table, dog) / абстрактное (freedom, happiness)"
    },
    {
     "front": "Countable / Uncountable noun",
     "back": "Исчисляемое (apple — apples) / неисчисляемое (water, advice, information)"
    },
    {
     "front": "Singular / Plural noun",
     "back": "Единственное / множественное число"
    },
    {
     "front": "Regular / Irregular plural",
     "back": "Правильное множественное число (-s/-es) / исключения (child — children, phenomenon — phenomena)"
    },
    {
     "front": "Collective noun",
     "back": "Собирательное существительное (team, family, police, government)"
    },
    {
     "front": "Compound noun",
     "back": "Сложное существительное (bedroom, mother-in-law, toothpaste)"
    },
    {
     "front": "Possessive case (Genitive)",
     "back": "Притяжательный падеж ('s / s' или конструкция с of)"
    },
    {
     "front": "Noun phrase",
     "back": "Именная группа (существительное вместе с зависимыми словами: the tall boy in a blue jacket)"
    }
   ]
  },
  {
   "id": "tm2",
   "title": "Verb (Глагол)",
   "icon": "⚙️",
   "cards": [
    {
     "front": "Main (Lexical) verb",
     "back": "Смысловой глагол (read, build, understand)"
    },
    {
     "front": "Auxiliary verb",
     "back": "Вспомогательный глагол (be, do, have, will — служит для образования времён, вопросов и отрицаний)"
    },
    {
     "front": "Modal verb",
     "back": "Модальный глагол (can, could, may, might, must, should, ought to, need)"
    },
    {
     "front": "Linking (Copular) verb",
     "back": "Глагол-связка (be, become, seem, look, feel, taste — соединяет подлежащее с именной частью сказуемого)"
    },
    {
     "front": "Regular / Irregular verb",
     "back": "Правильный (-ed) / неправильный глагол (таблица 3 форм: V1 — V2 — V3)"
    },
    {
     "front": "Transitive / Intransitive verb",
     "back": "Переходный (требует дополнения: buy a book) / непереходный глагол (не имеет дополнения: arrive, sleep, happen)"
    },
    {
     "front": "Dynamic (Action) / Stative (State) verb",
     "back": "Глагол действия (употребляется в Continuous) / глагол состояния (не употребляется в Continuous: know, belong, love, own)"
    },
    {
     "front": "Phrasal / Prepositional verb",
     "back": "Фразовый (turn off, give up) / предложный (look for, rely on) глагол"
    },
    {
     "front": "Tense",
     "back": "Грамматическое время (Present, Past, Future)"
    },
    {
     "front": "Aspect",
     "back": "Вид глагола (Simple / Indefinite, Continuous / Progressive, Perfect, Perfect Continuous)"
    },
    {
     "front": "Voice (Active / Passive)",
     "back": "Залог (действительный / страдательный)"
    },
    {
     "front": "Mood (Indicative / Imperative / Subjunctive)",
     "back": "Наклонение (изъявительное / повелительное / сослагательное, напр. If I were you...)"
    },
    {
     "front": "Verbals / Non-finite forms (Infinitive, Gerund, Participle)",
     "back": "Неличные формы глагола (инфинитив, герундий, причастие)"
    },
    {
     "front": "Base form (V1) / Past Simple (V2) / Past Participle (V3) / Present Participle (V-ing)",
     "back": "Начальная форма / форма прошедшего времени / причастие прошедшего времени / причастие настоящего времени"
    }
   ]
  },
  {
   "id": "tm3",
   "title": "Adjective (Прилагательное)",
   "icon": "🎨",
   "cards": [
    {
     "front": "Qualitative / Relative adjective",
     "back": "Качественное (cold, interesting) / относительное (wooden, golden)"
    },
    {
     "front": "Gradable / Ungradable (Extreme) adjective",
     "back": "Градуируемое (сочетается с very: tired, hot) / неградуируемое или предельное (сочетается с absolutely: exhausted, boiling)"
    },
    {
     "front": "Degrees of comparison (Positive / Comparative / Superlative)",
     "back": "Степени сравнения (положительная tall / сравнительная taller / превосходная the tallest)"
    },
    {
     "front": "Participle adjective (-ed / -ing)",
     "back": "Причастное прилагательное (bored — скучающий, boring — скучный)"
    },
    {
     "front": "Compound adjective",
     "back": "Сложное прилагательное (well-known, five-star, blue-eyed)"
    },
    {
     "front": "Order of adjectives",
     "back": "Порядок прилагательных перед существительным (Opinion – Size – Age – Shape – Colour – Origin – Material – Purpose)"
    }
   ]
  },
  {
   "id": "tm4",
   "title": "Adverb (Наречие)",
   "icon": "🏃",
   "cards": [
    {
     "front": "Adverb of manner",
     "back": "Наречие образа действия (quickly, carefully, well — отвечает на вопрос как?)"
    },
    {
     "front": "Adverb of time / frequency",
     "back": "Наречие времени (yesterday, soon) / частотности (always, often, rarely, never)"
    },
    {
     "front": "Adverb of place / direction",
     "back": "Наречие места (here, outside, upstairs)"
    },
    {
     "front": "Adverb of degree / intensifier",
     "back": "Наречие степени / усилитель (very, quite, extremely, too, enough)"
    },
    {
     "front": "Adverbial linking expression (Conjunctive adverb)",
     "back": "Вводное связующее наречие (however, therefore, moreover, nevertheless)"
    }
   ]
  },
  {
   "id": "tm5",
   "title": "Другие части речи (Other Parts of Speech)",
   "icon": "📚",
   "cards": [
    {
     "front": "Pronoun",
     "back": "Местоимение (Personal, Possessive, Reflexive, Demonstrative, Relative, Indefinite, Interrogative)"
    },
    {
     "front": "Article (Definite / Indefinite / Zero)",
     "back": "Артикль (определённый the / неопределённый a, an / нулевой)"
    },
    {
     "front": "Determiner & Quantifier",
     "back": "Определитель и слово количества (this, my, some, any, much, many, few, little, both, neither, each, every)"
    },
    {
     "front": "Preposition",
     "back": "Предлог (места, времени, направления, зависимый предлог)"
    },
    {
     "front": "Conjunction (Coordinating / Subordinating)",
     "back": "Союз (сочинительный and, but, or / подчинительный because, although, if, when)"
    },
    {
     "front": "Numeral (Cardinal / Ordinal)",
     "back": "Числительное (количественное / порядковое)"
    },
    {
     "front": "Interjection",
     "back": "Междометие (Oh!, Wow!, Alas!)"
    }
   ]
  },
  {
   "id": "tm6",
   "title": "Члены предложения и синтаксис (Sentence Parts & Syntax)",
   "icon": "🧱",
   "cards": [
    {
     "front": "Sentence",
     "back": "Предложение"
    },
    {
     "front": "Statement (Declarative sentence)",
     "back": "Утвердительное (повествовательное) предложение"
    },
    {
     "front": "Question (Interrogative sentence)",
     "back": "Вопросительное предложение (General / Yes-No, Special / Wh-, Alternative, Tag / Disjunctive question)"
    },
    {
     "front": "Negative sentence",
     "back": "Отрицательное предложение"
    },
    {
     "front": "Imperative sentence",
     "back": "Повелительное предложение (просьба, приказ)"
    },
    {
     "front": "Subject",
     "back": "Подлежащее (тот, кто или что совершает действие; отвечает на вопрос who? / what?)"
    },
    {
     "front": "Dummy (Formal) subject",
     "back": "Формальное подлежащее (It или There в конструкциях It is raining, There is a book)"
    },
    {
     "front": "Predicate",
     "back": "Сказуемое (действие или состояние подлежащего)"
    },
    {
     "front": "Subject-Verb agreement",
     "back": "Согласование подлежащего и сказуемого в лице и числе (He works, They work)"
    },
    {
     "front": "Object",
     "back": "Дополнение (лицо или предмет, на который направлено действие)"
    },
    {
     "front": "Direct object",
     "back": "Прямое дополнение (без предлога: She gave a book to him)"
    },
    {
     "front": "Indirect object",
     "back": "Косвенное дополнение (адресат действия: She gave a book to him / She gave him a book)"
    },
    {
     "front": "Prepositional object",
     "back": "Предложное дополнение (стоит после предлога: depend on my parents)"
    },
    {
     "front": "Attribute (Modifier)",
     "back": "Определение (признак предмета, выраженный прилагательным, причастием или существительным: a red car)"
    },
    {
     "front": "Adverbial (Adverbial modifier)",
     "back": "Обстоятельство (указывает на время, место, причину, цель или образ действия: walk slowly in the park yesterday)"
    },
    {
     "front": "Complement (Subject / Object complement)",
     "back": "Комплемент / предикатив (именная часть после глагола-связки, дополняющая смысл подлежащего или дополнения: She is a doctor; They elected him president)"
    },
    {
     "front": "Clause",
     "back": "Клауза / часть сложного предложения (содержит свою грамматическую основу: подлежащее + сказуемое)"
    },
    {
     "front": "Main (Independent) clause",
     "back": "Главное (независимое) предложение"
    },
    {
     "front": "Subordinate (Dependent) clause",
     "back": "Придаточное (зависимое) предложение (Relative, Conditional, Time, Reason, Result, Concession, Noun clause)"
    },
    {
     "front": "Phrase",
     "back": "Словосочетание (группа слов без грамматической основы: Noun phrase, Verb phrase, Prepositional phrase)"
    },
    {
     "front": "Word order (Direct / Inverted)",
     "back": "Порядок слов (прямой Subject + Verb + Object / обратный Inversion)"
    }
   ]
  },
  {
   "id": "tm7",
   "title": "Фонетика и орфография (Phonetics & Spelling)",
   "icon": "🔊",
   "cards": [
    {
     "front": "Monophthong",
     "back": "Монофтонг (одиночный гласный звук, при произнесении которого артикуляция не меняется, напр. /iː/, /æ/)"
    },
    {
     "front": "Diphthong",
     "back": "Дифтонг (сложный гласный звук из двух элементов, произносимых слитно в одном слоге, напр. /aɪ/, /eɪ/)"
    },
    {
     "front": "Silent letter",
     "back": "Немая буква (буква, которая пишется, но не читается, напр. k в knife, b в debt)"
    },
    {
     "front": "Consonant / Vowel",
     "back": "Согласный / гласный (звук или буква)"
    },
    {
     "front": "Syllable / Word stress",
     "back": "Слог / словесное ударение (критически важно для различения существительных и глаголов в омографах, напр. a REcord vs to reCORD)"
    }
   ]
  },
  {
   "id": "tm8",
   "title": "Морфология и словообразование (Word Formation)",
   "icon": "🔤",
   "cards": [
    {
     "front": "Root / Stem",
     "back": "Корень / основа слова"
    },
    {
     "front": "Affix (Prefix / Suffix)",
     "back": "Аффикс (приставка / суффикс)"
    },
    {
     "front": "Negative prefix",
     "back": "Отрицательная приставка (un-, dis-, mis-, in-, im-, il-, ir-)"
    },
    {
     "front": "Compound noun / adjective",
     "back": "Сложное существительное / прилагательное (образованное сложением двух и более основ, напр. toothpaste, well-known)"
    },
    {
     "front": "Conversion",
     "back": "Конверсия (переход слова из одной части речи в другую без изменения формы, напр. to email — an email)"
    }
   ]
  },
  {
   "id": "tm9",
   "title": "Части речи и их категории (Parts of Speech)",
   "icon": "📖",
   "cards": [
    {
     "front": "Countable / Uncountable nouns",
     "back": "Исчисляемые / неисчисляемые существительные"
    },
    {
     "front": "Singular / Plural form",
     "back": "Единственное / множественное число (включая Irregular plurals — исключения, напр. phenomena, criteria)"
    },
    {
     "front": "Zero article",
     "back": "Нулевой артикль (отсутствие артикля перед существительным)"
    },
    {
     "front": "Determiner",
     "back": "Определитель (слово перед существительным: артикль, указательное/притяжательное местоимение, квантификатор)"
    },
    {
     "front": "Quantifier",
     "back": "Квантификатор / слово количества (much, many, a lot of, few, little, enough, some, any, all, most, both, either, neither, each, every)"
    },
    {
     "front": "Subject / Object pronoun",
     "back": "Личное местоимение в именительном (I, he) / объектном (me, him) падеже"
    },
    {
     "front": "Possessive adjective / Possessive pronoun",
     "back": "Притяжательное прилагательное (зависимая форма перед существительным: my, her) / притяжательное местоимение (абсолютная форма: mine, hers)"
    },
    {
     "front": "Reflexive pronoun",
     "back": "Возвратное местоимение (myself, themselves)"
    },
    {
     "front": "Demonstrative pronoun",
     "back": "Указательное местоимение (this, that, these, those)"
    },
    {
     "front": "Indefinite pronoun",
     "back": "Неопределённое местоимение (somebody, anything, nowhere)"
    },
    {
     "front": "Gradable / Ungradable (Extreme) adjectives",
     "back": "Градуируемые (имеющие степени сравнения и сочетающиеся с very: cold, big) / неградуируемые или предельные прилагательные (сочетаются с absolutely, completely: freezing, huge)"
    },
    {
     "front": "Participle (-ed / -ing adjectives)",
     "back": "Причастие (прилагательные на -ed описывают чувства/состояние человека, на -ing — характеристику предмета/ситуации)"
    },
    {
     "front": "Comparative / Superlative degree",
     "back": "Сравнительная / превосходная степень сравнения"
    },
    {
     "front": "Cardinal / Ordinal numerals",
     "back": "Количественные (one, two) / порядковые (first, second) числительные"
    }
   ]
  },
  {
   "id": "tm10",
   "title": "Глагол и глагольные конструкции (Verbs & Verbals)",
   "icon": "🔗",
   "cards": [
    {
     "front": "Auxiliary verb",
     "back": "Вспомогательный глагол (be, do, have, will)"
    },
    {
     "front": "Modal verb",
     "back": "Модальный глагол (can, could, may, might, must, should, ought to, need)"
    },
    {
     "front": "Deduction / Speculation",
     "back": "Логический вывод / предположение (функция модальных глаголов must, might, could, can't)"
    },
    {
     "front": "Obligation / Prohibition",
     "back": "Обязанность, долженствование (must, have to) / запрет (mustn't, can't)"
    },
    {
     "front": "Transitive / Intransitive verb",
     "back": "Переходный (требует прямого дополнения, может образовывать пассив) / непереходный глагол (не имеет дополнения и не образует пассив, напр. arrive, happen)"
    },
    {
     "front": "State (Stative) verb",
     "back": "Глагол состояния (не используется в формах Continuous и обычно в пассиве, напр. belong, resemble, seem, own)"
    },
    {
     "front": "Active / Passive voice",
     "back": "Действительный (активный) / страдательный (пассивный) залог"
    },
    {
     "front": "Causative form (have/get something done)",
     "back": "Каузативная конструкция (действие выполняется кем-то для нас по заказу или случается с нами помимо воли)"
    },
    {
     "front": "Gerund (-ing form)",
     "back": "Герундий (глагол с окончанием -ing, выполняющий функции существительного)"
    },
    {
     "front": "Infinitive (Full infinitive / Bare infinitive)",
     "back": "Инфинитив (с частицей to / «голый» инфинитив без частицы to)"
    },
    {
     "front": "Dependent preposition",
     "back": "Зависимый предлог (предлог, закреплённый за конкретным глаголом, существительным или прилагательным)"
    },
    {
     "front": "Prepositional verb",
     "back": "Предложный глагол (глагол + предлог, не разделяются дополнением, напр. look for it)"
    },
    {
     "front": "Phrasal verb",
     "back": "Фразовый глагол (глагол + наречная частица, может разделяться существительным и всегда разделяется местоимением, напр. turn it off)"
    },
    {
     "front": "Phrasal-prepositional verb",
     "back": "Фразово-предложный глагол (глагол + наречие + предлог, напр. look forward to, put up with)"
    }
   ]
  },
  {
   "id": "tm11",
   "title": "Синтаксис и типы придаточных (Syntax & Clauses)",
   "icon": "🌐",
   "cards": [
    {
     "front": "Word order (SVO)",
     "back": "Прямой порядок слов (Subject – Verb – Object: подлежащее – сказуемое – дополнение)"
    },
    {
     "front": "Main (Independent) clause",
     "back": "Главное (независимое) предложение"
    },
    {
     "front": "Subordinate (Dependent) clause",
     "back": "Придаточное (зависимое) предложение"
    },
    {
     "front": "Conditional clause (Zero, 1st, 2nd, 3rd, Mixed)",
     "back": "Условное придаточное предложение (реальные, нереальные и смешанные условия)"
    },
    {
     "front": "Relative clause (Defining / Non-defining)",
     "back": "Определительное придаточное (ограничительное — без запятых, необходимо для смысла; описательное — выделяется запятыми, даёт доп. информацию)"
    },
    {
     "front": "Participle clause",
     "back": "Причастный оборот (придаточное, сокращённое с помощью причастия V-ing / V3)"
    },
    {
     "front": "Infinitive clause",
     "back": "Инфинитивный оборот"
    },
    {
     "front": "Noun clause",
     "back": "Изъяснительное придаточное (придаточное в функции подлежащего или дополнения, вводится that, whether, what и др.)"
    },
    {
     "front": "Adverbial linking expressions",
     "back": "Вводные наречия и связующие выражения (however, therefore, furthermore, nevertheless)"
    },
    {
     "front": "Conjunction",
     "back": "Союз (связывает части предложения, в отличие от вводных наречий)"
    },
    {
     "front": "Concession",
     "back": "Уступка (значение «несмотря на», напр. although, even though, nevertheless)"
    },
    {
     "front": "Reported (Indirect) speech / Direct speech",
     "back": "Косвенная / прямая речь"
    },
    {
     "front": "Backshift of tenses",
     "back": "Сдвиг времён назад (согласование времён в косвенной речи)"
    },
    {
     "front": "Reporting verb",
     "back": "Глагол, вводящий косвенную речь (say, tell, insist, admit, deny, claim)"
    },
    {
     "front": "Ellipsis",
     "back": "Эллипсис (пропуск слов, понятных из контекста, во избежание повтора)"
    },
    {
     "front": "Substitution",
     "back": "Субституция / замена (замена слова или фразы словами one/ones, do/does/did, so, not)"
    },
    {
     "front": "Emphasis",
     "back": "Эмфаза (смысловое выделение элемента в предложении)"
    },
    {
     "front": "Cleft sentence",
     "back": "Расщеплённое предложение (конструкции It is/was ... that/who... или What ... is/was... для акцента)"
    },
    {
     "front": "Inversion",
     "back": "Инверсия (обратный порядок слов после отрицательных/ограничительных наречий в начале предложения, напр. Never have I seen...)"
    },
    {
     "front": "Fronting",
     "back": "Вынесение элемента в начало предложения для акцента (напр. Down came the rain)"
    }
   ]
  },
  {
   "id": "tm12",
   "title": "Лексикология и стилистика (Lexicology & Reading)",
   "icon": "✍️",
   "cards": [
    {
     "front": "Synonym",
     "back": "Синоним (слово с близким значением; важно учитывать scale/intensity — степень, connotation — оценку, register — стиль)"
    },
    {
     "front": "Antonym (Binary / Gradable / Reciprocal)",
     "back": "Антоним (взаимоисключающий dead/alive, градуируемый hot/cold, взаимный/конверсивный buy/sell)"
    },
    {
     "front": "Homonym",
     "back": "Омоним (одинаковое написание и звучание, разное значение: bat — bat)"
    },
    {
     "front": "Homograph",
     "back": "Омограф (одинаковое написание, разное значение и иногда звучание: lead — lead)"
    },
    {
     "front": "Homophone",
     "back": "Омофон (одинаковое звучание, разное написание и значение: flower — flour)"
    },
    {
     "front": "Collocation",
     "back": "Коллокация (устойчивое словосочетание, напр. heavy rain, pay attention, make a call)"
    },
    {
     "front": "Idiom / Proverb / Saying",
     "back": "Идиома (фразеологизм) / пословица / поговорка"
    },
    {
     "front": "Register (Formal / Neutral / Informal)",
     "back": "Регистр / стиль речи (официальный, нейтральный, разговорный)"
    },
    {
     "front": "Skimming / Scanning",
     "back": "Просмотровое чтение (поиск главной идеи) / поисковое чтение (поиск конкретной детали: даты, имени, цифры)"
    }
   ]
  }
 ],
 "vocab": [
  {
   "id": "pv1",
   "title": "Фразовые глаголы: bring, blow, give",
   "icon": "🔗",
   "cards": [
    {
     "front": "bring down",
     "back": "снизить; свергнуть",
     "ex": "The government brought down taxes."
    },
    {
     "front": "bring back",
     "back": "вернуть; напомнить",
     "ex": "This song brings back happy memories."
    },
    {
     "front": "bring in",
     "back": "ввести (правило, закон); приносить доход",
     "ex": "The school brought in a new rule."
    },
    {
     "front": "bring on",
     "back": "вызвать (болезнь, проблему)",
     "ex": "Stress can bring on a headache."
    },
    {
     "front": "bring off",
     "back": "успешно справиться с трудным делом",
     "ex": "She brought off a difficult deal."
    },
    {
     "front": "bring out",
     "back": "выпустить (продукт); проявить",
     "ex": "The band brought out a new album."
    },
    {
     "front": "bring about",
     "back": "вызвать, привести к",
     "ex": "The internet brought about huge changes."
    },
    {
     "front": "bring round",
     "back": "привести в сознание; переубедить",
     "ex": "We finally brought him round to our idea."
    },
    {
     "front": "bring up",
     "back": "воспитывать; поднимать тему",
     "ex": "She was brought up by her grandmother."
    },
    {
     "front": "bring forward",
     "back": "перенести на более раннее время",
     "ex": "The meeting was brought forward to Monday."
    },
    {
     "front": "blow out",
     "back": "задуть",
     "ex": "Make a wish and blow out the candles!"
    },
    {
     "front": "blow up",
     "back": "взорвать; надуть",
     "ex": "We blew up fifty balloons for the party."
    },
    {
     "front": "blow over",
     "back": "утихнуть, миновать",
     "ex": "Don’t worry, the scandal will blow over."
    },
    {
     "front": "give up",
     "back": "бросить, сдаться",
     "ex": "Never give up on your dreams."
    },
    {
     "front": "give out",
     "back": "раздавать; иссякнуть",
     "ex": "The teacher gave out the test papers."
    },
    {
     "front": "give in",
     "back": "уступить, сдаться; сдать работу",
     "ex": "He finally gave in and said yes."
    }
   ]
  },
  {
   "id": "pv2",
   "title": "Фразовые глаголы: turn, get, check",
   "icon": "🔁",
   "cards": [
    {
     "front": "turn out",
     "back": "оказаться",
     "ex": "It turned out that she was right."
    },
    {
     "front": "turn into",
     "back": "превратиться в",
     "ex": "The caterpillar turned into a butterfly."
    },
    {
     "front": "turn down",
     "back": "отклонить; убавить (звук)",
     "ex": "She turned down the job offer."
    },
    {
     "front": "turn off",
     "back": "выключить",
     "ex": "Turn off the lights, please."
    },
    {
     "front": "turn up",
     "back": "прибавить (звук); появиться",
     "ex": "He turned up an hour late."
    },
    {
     "front": "get in",
     "back": "войти; сесть (в машину)",
     "ex": "Get in the car, we’re late!"
    },
    {
     "front": "get on (well) with",
     "back": "ладить с кем-то",
     "ex": "I get on well with my classmates."
    },
    {
     "front": "get off",
     "back": "выйти (из транспорта)",
     "ex": "Get off the bus at the next stop."
    },
    {
     "front": "get over",
     "back": "оправиться, пережить",
     "ex": "It took her a week to get over the flu."
    },
    {
     "front": "check in",
     "back": "зарегистрироваться (в отеле, аэропорту)",
     "ex": "We checked in at the hotel at 3 p.m."
    },
    {
     "front": "check out",
     "back": "выписаться; проверить, посмотреть",
     "ex": "Check out this new app!"
    },
    {
     "front": "check up on",
     "back": "проверять, присматривать за кем-то",
     "ex": "Mum often checks up on my homework."
    },
    {
     "front": "check off",
     "back": "отмечать галочкой в списке",
     "ex": "Check off each task when you finish it."
    }
   ]
  },
  {
   "id": "pv3",
   "title": "Фразовые глаголы: break, go, keep",
   "icon": "💥",
   "cards": [
    {
     "front": "break down",
     "back": "сломаться",
     "ex": "Our car broke down on the way home."
    },
    {
     "front": "break in / break into",
     "back": "вломиться, проникнуть со взломом",
     "ex": "Thieves broke into the shop at night."
    },
    {
     "front": "break out",
     "back": "внезапно начаться (пожар, война); сбежать",
     "ex": "A fire broke out in the building."
    },
    {
     "front": "break up",
     "back": "расстаться; закончиться (о занятиях)",
     "ex": "They broke up after two years."
    },
    {
     "front": "break through",
     "back": "прорваться; совершить прорыв",
     "ex": "Scientists broke through in cancer research."
    },
    {
     "front": "break off",
     "back": "прервать; отломить",
     "ex": "She broke off the conversation and left."
    },
    {
     "front": "go off",
     "back": "сработать (будильник); взорваться; испортиться",
     "ex": "My alarm went off at 6 a.m."
    },
    {
     "front": "go down in history",
     "back": "войти в историю",
     "ex": "Gagarin’s flight went down in history."
    },
    {
     "front": "go on",
     "back": "продолжать",
     "ex": "Go on, I’m listening."
    },
    {
     "front": "go over",
     "back": "просмотреть, повторить",
     "ex": "Let’s go over the answers together."
    },
    {
     "front": "go for",
     "back": "выбрать; попытаться получить",
     "ex": "I’ll go for the chocolate cake."
    },
    {
     "front": "keep out",
     "back": "не впускать; не входить",
     "ex": "Keep out! Private property."
    },
    {
     "front": "keep away",
     "back": "держаться подальше",
     "ex": "Keep away from the edge!"
    },
    {
     "front": "keep off",
     "back": "не заходить; не касаться",
     "ex": "Keep off the grass, please."
    },
    {
     "front": "keep on",
     "back": "продолжать",
     "ex": "He kept on talking during the film."
    },
    {
     "front": "keep up",
     "back": "поддерживать, продолжать",
     "ex": "Keep up the good work!"
    },
    {
     "front": "keep up with",
     "back": "не отставать от",
     "ex": "I can’t keep up with the new technologies."
    }
   ]
  },
  {
   "id": "pv4",
   "title": "Фразовые глаголы: take, come, look и др.",
   "icon": "🧭",
   "cards": [
    {
     "front": "take off",
     "back": "взлететь; снять (одежду); стать успешным",
     "ex": "The plane took off on time."
    },
    {
     "front": "take to",
     "back": "сразу полюбить; пристраститься",
     "ex": "The kids took to their new teacher."
    },
    {
     "front": "take after",
     "back": "быть похожим на родственника",
     "ex": "Aruzhan takes after her grandmother."
    },
    {
     "front": "take up",
     "back": "начать заниматься (хобби)",
     "ex": "He took up chess last year."
    },
    {
     "front": "come across",
     "back": "случайно найти, наткнуться",
     "ex": "I came across an old photo."
    },
    {
     "front": "come down with",
     "back": "заболеть",
     "ex": "She came down with a cold."
    },
    {
     "front": "come up with",
     "back": "придумать",
     "ex": "He came up with a brilliant idea."
    },
    {
     "front": "look like",
     "back": "быть похожим",
     "ex": "You look like your father."
    },
    {
     "front": "look round",
     "back": "осмотреть (место)",
     "ex": "Let’s look round the museum."
    },
    {
     "front": "part with",
     "back": "расстаться с чем-то",
     "ex": "I don’t want to part with my old books."
    },
    {
     "front": "pay for",
     "back": "заплатить за",
     "ex": "Who will pay for the tickets?"
    },
    {
     "front": "rely on",
     "back": "полагаться на",
     "ex": "You can always rely on me."
    },
    {
     "front": "run into",
     "back": "случайно встретить",
     "ex": "I ran into my teacher at the mall."
    },
    {
     "front": "see to",
     "back": "позаботиться, проследить",
     "ex": "Don’t worry, I’ll see to the tickets."
    },
    {
     "front": "send for",
     "back": "послать за, вызвать",
     "ex": "Send for a doctor!"
    },
    {
     "front": "stand for",
     "back": "означать (о сокращении)",
     "ex": "UN stands for United Nations."
    },
    {
     "front": "stick to",
     "back": "придерживаться",
     "ex": "Stick to the plan!"
    },
    {
     "front": "talk about",
     "back": "говорить о",
     "ex": "What are you talking about?"
    },
    {
     "front": "think about",
     "back": "думать о",
     "ex": "I’m thinking about my future."
    },
    {
     "front": "carry out",
     "back": "выполнять, проводить",
     "ex": "They carried out an experiment."
    },
    {
     "front": "depend on",
     "back": "зависеть от",
     "ex": "It depends on the weather."
    },
    {
     "front": "deal with",
     "back": "справляться; иметь дело с",
     "ex": "How do you deal with stress?"
    },
    {
     "front": "lead to",
     "back": "приводить к",
     "ex": "Hard work leads to success."
    }
   ]
  },
  {
   "id": "id1",
   "title": "Идиомы: time и mind",
   "icon": "⏰",
   "cards": [
    {
     "front": "have time on one’s hands",
     "back": "иметь много свободного времени",
     "ex": "I have time on my hands this weekend."
    },
    {
     "front": "kill time",
     "back": "убить время",
     "ex": "We played cards to kill time."
    },
    {
     "front": "in time / on time",
     "back": "вовремя (заранее) / точно по расписанию",
     "ex": "The train arrived on time. We came in time for dinner."
    },
    {
     "front": "take your time",
     "back": "не торопись",
     "ex": "Take your time, there’s no rush."
    },
    {
     "front": "make time for someone",
     "back": "найти время для кого-то",
     "ex": "Always make time for your family."
    },
    {
     "front": "be out of one’s mind",
     "back": "сойти с ума",
     "ex": "Are you out of your mind?"
    },
    {
     "front": "slip someone’s mind",
     "back": "вылететь из головы",
     "ex": "Sorry, your birthday slipped my mind."
    },
    {
     "front": "keep / have in mind",
     "back": "иметь в виду, помнить",
     "ex": "Keep in mind that the test is on Friday."
    },
    {
     "front": "on your mind",
     "back": "на уме, беспокоит",
     "ex": "What’s on your mind?"
    },
    {
     "front": "come to mind",
     "back": "прийти на ум",
     "ex": "Nothing comes to mind right now."
    },
    {
     "front": "get something out of one’s mind",
     "back": "выбросить из головы",
     "ex": "I can’t get that song out of my mind."
    }
   ]
  },
  {
   "id": "id2",
   "title": "Идиомы: учёба, настроение и общие",
   "icon": "💡",
   "cards": [
    {
     "front": "hit the books",
     "back": "засесть за учёбу",
     "ex": "Exams are soon — time to hit the books."
    },
    {
     "front": "pass with flying colours",
     "back": "сдать блестяще",
     "ex": "She passed the exam with flying colours."
    },
    {
     "front": "learn by heart",
     "back": "выучить наизусть",
     "ex": "We learnt the poem by heart."
    },
    {
     "front": "teacher’s pet",
     "back": "любимчик учителя",
     "ex": "Everyone calls him the teacher’s pet."
    },
    {
     "front": "it’s not rocket science",
     "back": "это не так уж сложно",
     "ex": "Come on, it’s not rocket science!"
    },
    {
     "front": "brainstorm",
     "back": "мозговой штурм; генерировать идеи",
     "ex": "Let’s brainstorm ideas for the project."
    },
    {
     "front": "bookworm",
     "back": "книжный червь, любитель читать",
     "ex": "My sister is a real bookworm."
    },
    {
     "front": "under the weather",
     "back": "нездоровится",
     "ex": "I’m a bit under the weather today."
    },
    {
     "front": "as right as rain",
     "back": "в полном порядке, здоров",
     "ex": "After a good sleep, I was as right as rain."
    },
    {
     "front": "on top of the world",
     "back": "на седьмом небе от счастья",
     "ex": "She felt on top of the world after the exam."
    },
    {
     "front": "a blessing in disguise",
     "back": "нет худа без добра",
     "ex": "Missing the bus was a blessing in disguise."
    },
    {
     "front": "beat around the bush",
     "back": "ходить вокруг да около",
     "ex": "Stop beating around the bush!"
    },
    {
     "front": "better late than never",
     "back": "лучше поздно, чем никогда",
     "ex": "You’re late, but better late than never."
    },
    {
     "front": "break a leg",
     "back": "ни пуха ни пера, удачи",
     "ex": "Break a leg at your exam!"
    },
    {
     "front": "miss the boat",
     "back": "упустить шанс",
     "ex": "Apply now or you’ll miss the boat."
    },
    {
     "front": "pull someone’s leg",
     "back": "разыгрывать, подшучивать",
     "ex": "Relax, I’m just pulling your leg."
    },
    {
     "front": "that’s the last straw",
     "back": "это последняя капля",
     "ex": "You’re late again? That’s the last straw!"
    },
    {
     "front": "get out of hand",
     "back": "выйти из-под контроля",
     "ex": "The party got out of hand."
    },
    {
     "front": "call it a day",
     "back": "закончить на сегодня",
     "ex": "We’re tired, let’s call it a day."
    },
    {
     "front": "make a long story short",
     "back": "короче говоря",
     "ex": "To make a long story short, we got lost."
    }
   ]
  },
  {
   "id": "kv1",
   "title": "Учёба и экзамены",
   "icon": "🎓",
   "cards": [
    {
     "front": "score",
     "back": "балл; набрать баллы",
     "ex": "She got a high score on the test."
    },
    {
     "front": "pass (an exam)",
     "back": "сдать (экзамен)",
     "ex": "I passed my driving test!"
    },
    {
     "front": "fail",
     "back": "провалить",
     "ex": "He failed the exam because he didn’t study."
    },
    {
     "front": "revise",
     "back": "повторять (материал)",
     "ex": "I need to revise for the test."
    },
    {
     "front": "applicant",
     "back": "абитуриент, кандидат",
     "ex": "Every applicant must send the documents."
    },
    {
     "front": "scholarship",
     "back": "стипендия, грант",
     "ex": "She won a scholarship to study abroad."
    },
    {
     "front": "curriculum",
     "back": "учебная программа",
     "ex": "Coding is now part of the school curriculum."
    },
    {
     "front": "assignment",
     "back": "задание",
     "ex": "Hand in your assignment by Friday."
    },
    {
     "front": "deadline",
     "back": "крайний срок",
     "ex": "The deadline is 1 June."
    },
    {
     "front": "research",
     "back": "исследование",
     "ex": "They are doing research on climate change."
    },
    {
     "front": "knowledge",
     "back": "знания (неисчисл.)",
     "ex": "Knowledge is power."
    },
    {
     "front": "achievement",
     "back": "достижение",
     "ex": "Getting a grant is a great achievement."
    }
   ]
  },
  {
   "id": "kv2",
   "title": "Наука и технологии",
   "icon": "🔬",
   "cards": [
    {
     "front": "discovery",
     "back": "открытие",
     "ex": "Penicillin was an important discovery."
    },
    {
     "front": "invention",
     "back": "изобретение",
     "ex": "The telephone is a great invention."
    },
    {
     "front": "scientist",
     "back": "учёный",
     "ex": "The scientist explained her experiment."
    },
    {
     "front": "experiment",
     "back": "эксперимент",
     "ex": "We did an experiment in the chemistry lab."
    },
    {
     "front": "data",
     "back": "данные",
     "ex": "The data shows a big increase."
    },
    {
     "front": "device",
     "back": "устройство",
     "ex": "A smartphone is a useful device."
    },
    {
     "front": "artificial intelligence",
     "back": "искусственный интеллект",
     "ex": "Artificial intelligence can translate texts."
    },
    {
     "front": "digital literacy",
     "back": "цифровая грамотность",
     "ex": "Digital literacy is important today."
    },
    {
     "front": "source",
     "back": "источник",
     "ex": "Always check the source of information."
    },
    {
     "front": "evidence",
     "back": "доказательства (неисчисл.)",
     "ex": "There is no evidence that he did it."
    }
   ]
  },
  {
   "id": "kv3",
   "title": "Устойчивые словосочетания",
   "icon": "🧩",
   "cards": [
    {
     "front": "make a decision",
     "back": "принять решение",
     "ex": "It’s hard to make a decision."
    },
    {
     "front": "make a mistake",
     "back": "сделать ошибку",
     "ex": "Everyone makes mistakes."
    },
    {
     "front": "make progress",
     "back": "делать успехи",
     "ex": "You are making great progress!"
    },
    {
     "front": "do research",
     "back": "проводить исследование",
     "ex": "Scientists do research in the lab."
    },
    {
     "front": "do an experiment",
     "back": "проводить эксперимент",
     "ex": "We did an experiment with water."
    },
    {
     "front": "take an exam",
     "back": "сдавать экзамен",
     "ex": "I’m taking an exam tomorrow."
    },
    {
     "front": "take measures",
     "back": "принимать меры",
     "ex": "The city took measures against pollution."
    },
    {
     "front": "pay attention (to)",
     "back": "обращать внимание (на)",
     "ex": "Pay attention to the teacher."
    }
   ]
  }
 ],
 "tests": [
  {
   "id": "mt1",
   "title": "Пробный тест 1",
   "subtitle": "Формат ЕНТ",
   "passages": {
    "p": [
     "The Most Amazing Structure on Earth",
     "The human brain is very mysterious. Many questions about the brain have not yet been answered. For example, why do we need to sleep or why do we dream? There is a lot about the brain that we do not yet understand. Believe it or not, people used to think of the brain as useless stuffing. Of course, we now know the brain is our control centre. The surface of the brain is called the cerebral cortex. It is the part of the brain that makes us intelligent, and it consists of four parts called lobes. The front lobe is where much of our thinking and feeling happens. The top lobe processes information which is coming from parts of our bodies, such as our skin and muscles. The side lobe plays an important role in hearing, speech and long-term memories while the back lobe processes images from our eyes.\nWhich do you think is more powerful: your brain or a supercomputer? You might be surprised to learn that the world’s best supercomputer is only about as powerful as half a mouse brain! Your brain is packed with 100 billion brain cells called neurons. They send information to your body telling it what to do, and they receive information from each of your senses, what you see, feel, taste, hear and touch. All of this information travels to and from parts of your body along your spinal cord, which is like a highway found down the centre of your back. As the information travels from neuron to neuron, pathways are created. When you think about or practice something again and again, those pathways get stronger. That’s how the brain learns and remembers.\nActually, you were born with most of the neurons you have now, but when you were a baby, you didn’t have many pathways to connect them. As an adult, you now have more than 125 trillion connections between your neurons. No computer on earth can compete with the speed of your brain and how much information it can hold."
    ]
   },
   "questions": [
    {
     "n": 1,
     "explain": "Present Perfect: have/has + V3 → has just cut.",
     "type": "single",
     "q": "Present Perfect",
     "ctx": [],
     "options": [
      "Max has just cut his finger",
      "Max had his finger bandaged",
      "Max’s cutting some bread",
      "Max’s finger hurt"
     ],
     "answer": 0
    },
    {
     "n": 2,
     "explain": "enjoy + -able → enjoyable (приятный).",
     "type": "single",
     "q": "Adjective suffix to enjoy",
     "ctx": [],
     "options": [
      "-able",
      "-al",
      "-ous",
      "-ful"
     ],
     "answer": 0
    },
    {
     "n": 3,
     "explain": "Will — для решений, обещаний и предсказаний без доказательств.",
     "type": "single",
     "q": "The correct variant",
     "ctx": [],
     "options": [
      "Is going to",
      "Going to",
      "Was going to",
      "Will"
     ],
     "answer": 3
    },
    {
     "n": 4,
     "explain": "Cleft-предложение с акцентом на место: The place where… was…",
     "type": "single",
     "q": "The correct option emphasizing place",
     "ctx": [],
     "options": [
      "What Mary loves most is watching serials",
      "The place where I met a film star was a hotel",
      "It wasn’t Mary who met a film star in a hotel",
      "The person who met a film star was Mary"
     ],
     "answer": 1
    },
    {
     "n": 5,
     "explain": "see в значении «понимать» — глагол состояния (stative).",
     "type": "single",
     "q": "The correct stative verb",
     "ctx": [],
     "options": [
      "He stayed a long time with us",
      "I see why you would think that",
      "He visited a lot of friends",
      "They will work at the shop"
     ],
     "answer": 1
    },
    {
     "n": 6,
     "explain": "Пословица: My home is my castle — мой дом — моя крепость.",
     "type": "single",
     "q": "Proverb about home",
     "ctx": [],
     "options": [
      "Bugs live in clean houses",
      "I like my house",
      "To be or not to be",
      "My home, My castle"
     ],
     "answer": 3
    },
    {
     "n": 7,
     "explain": "Порезался в походе — нужна аптечка (first aid kit).",
     "type": "single",
     "q": "Suitable word",
     "ctx": [
      "If you cut your leg in a trip, you need.."
     ],
     "options": [
      "Backpack",
      "Headphones",
      "Suitcase",
      "First aid kit"
     ],
     "answer": 3
    },
    {
     "n": 8,
     "explain": "herself подчёркивает, что она сделала это сама, никто другой.",
     "type": "single",
     "q": "The correct explanation",
     "ctx": [
      "She wrote the story herself"
     ],
     "options": [
      "Nobody else wrote it",
      "Somebody wrote her a story",
      "He helped her to write a story",
      "Somebody else wrote it"
     ],
     "answer": 0
    },
    {
     "n": 9,
     "explain": "polite → politer / more polite: допустимы обе формы.",
     "type": "single",
     "q": "The adjective which can take both -er/-est, more/most",
     "ctx": [],
     "options": [
      "Polite",
      "Popular",
      "Famous",
      "Interesting"
     ],
     "answer": 0
    },
    {
     "n": 10,
     "explain": "Наречия частотности стоят между подлежащим и смысловым глаголом.",
     "type": "single",
     "q": "The place of an adverb in the sentence",
     "ctx": [
      "They frequently attend meetings"
     ],
     "options": [
      "After the subject and the main verb",
      "Adverb after the main verb",
      "Between the subject and the main verb",
      "At the end of a sentence"
     ],
     "answer": 2
    },
    {
     "n": 11,
     "explain": "Безличная конструкция there is / there are.",
     "type": "single",
     "q": "Impersonal sentence",
     "ctx": [],
     "options": [
      "My son is a PT teacher",
      "Adil has been to the USA",
      "There are many trees in the garden",
      "I have many friends"
     ],
     "answer": 2
    },
    {
     "n": 12,
     "explain": "Participle clause: Having + V3 — действие произошло раньше.",
     "type": "single",
     "q": "The correct participle clause",
     "ctx": [],
     "options": [
      "They arrived after the play had started",
      "What a beautiful song they are singing",
      "Having missed the bus, we took a taxi",
      "As Ulan had nothing to do, he watched TV"
     ],
     "answer": 2
    },
    {
     "n": 13,
     "explain": "Non-defining clause выделяется запятыми: Tony, whose father…",
     "type": "single",
     "q": "The correct non-defining relative clause",
     "ctx": [],
     "options": [
      "The shop where I bought my new shoes is near my house",
      "The actor starred in the Tourist was sitting next to me",
      "Tony, whose father is a lawyer, is in trouble with the police",
      "We went to a wedding last week that we all found emotional"
     ],
     "answer": 2
    },
    {
     "n": 14,
     "explain": "Обобщение о виде животных — без артикля: Zebras come from Africa.",
     "type": "single",
     "q": "The correct article in the sentence",
     "ctx": [],
     "options": [
      "Tigers eat meat",
      "The cows give us milk",
      "Zebras come from Africa",
      "Sharks live in sea"
     ],
     "answer": 2
    },
    {
     "n": 15,
     "explain": "come up with — придумать (теорию, идею).",
     "type": "single",
     "q": "Correct particle",
     "ctx": [
      "Newton came … with the theory of a gravity in a garden"
     ],
     "options": [
      "In",
      "Up",
      "On",
      "At"
     ],
     "answer": 1
    },
    {
     "n": 16,
     "explain": "themselves — возвратное (reflexive) местоимение.",
     "type": "single",
     "q": "The correct type of the pronoun",
     "ctx": [
      "Teenagers enjoyed themselves in the pool"
     ],
     "options": [
      "Quantitative",
      "Demonstrative",
      "Reflexive",
      "Possessive"
     ],
     "answer": 2
    },
    {
     "n": 17,
     "explain": "English, Art, History — школьные предметы, Monday — день недели.",
     "type": "single",
     "q": "Odd one out",
     "ctx": [],
     "options": [
      "English",
      "Art",
      "Monday",
      "History"
     ],
     "answer": 2
    },
    {
     "n": 18,
     "explain": "Конкретная, известная книга → the.",
     "type": "single",
     "q": "The correct article",
     "ctx": [
      "Look! That’s … book I want to buy"
     ],
     "options": [
      "A",
      "No article",
      "An",
      "The"
     ],
     "answer": 3
    },
    {
     "n": 19,
     "explain": "Unless = if not: Unless we work together, we won’t succeed.",
     "type": "single",
     "q": "The correct conditional sentence for the situation",
     "ctx": [
      "We have to work together. Then we will succeed. … work together, we won’t succeed"
     ],
     "options": [
      "If we didn’t",
      "Unless we don’t",
      "Unless we",
      "If we will"
     ],
     "answer": 2
    },
    {
     "n": 20,
     "explain": "eagle → eagles; foot, tooth, child — исключения (feet, teeth, children).",
     "type": "single",
     "q": "Plural noun with -s/es",
     "ctx": [],
     "options": [
      "Eagle",
      "Foot",
      "Tooth",
      "Child"
     ],
     "answer": 0
    },
    {
     "n": 21,
     "explain": "be named after — быть названным в честь кого-то.",
     "type": "single",
     "q": "Correct preposition",
     "ctx": [
      "Our school was named … a famous Kazakh writer"
     ],
     "options": [
      "For",
      "Of",
      "From",
      "After"
     ],
     "answer": 3
    },
    {
     "n": 22,
     "explain": "Косвенный вопрос: прямой порядок слов + Past Perfect.",
     "type": "single",
     "q": "Complete the sentence",
     "ctx": [
      "“When did the accident happen?” he asked",
      "He asked when…"
     ],
     "options": [
      "Did the accident happen",
      "Had the accident happened",
      "Did the accident happened",
      "The accident had happened"
     ],
     "answer": 3
    },
    {
     "n": 23,
     "explain": "Действие в процессе в момент в прошлом → Past Continuous (were you doing).",
     "type": "single",
     "q": "The correct form of the verb",
     "ctx": [
      "What… last night when I called you? You didn’t answer"
     ],
     "options": [
      "Do you do",
      "Did you do",
      "Was you doing",
      "Were you doing"
     ],
     "answer": 3
    },
    {
     "n": 24,
     "explain": "Обобщение, множественное число → без артикля.",
     "type": "single",
     "q": "The correct article",
     "ctx": [
      "To me, … elephants are lovely. Cats are not"
     ],
     "options": [
      "An",
      "The",
      "A",
      "No article"
     ],
     "answer": 3
    },
    {
     "n": 25,
     "explain": "Вопрос с used to: Did + подлежащее + use to.",
     "type": "single",
     "q": "Correct question",
     "ctx": [
      "Lucy used to have long hair"
     ],
     "options": [
      "Does Lucy use to have long hair?",
      "Did Lucy have used to have long hair",
      "Did Lucy use long hair?",
      "Did Lucy use to have long hair?"
     ],
     "answer": 3
    },
    {
     "n": 26,
     "explain": "В тексте: the cerebral cortex… consists of four parts called lobes.",
     "passage": "p",
     "type": "single",
     "q": "The cerebral cortex consists of..",
     "ctx": [],
     "options": [
      "125 trillion connections between your neurons",
      "Four parts called lobes",
      "Brain cells called neurons",
      "Spinal cord, which is like a highway"
     ],
     "answer": 1
    },
    {
     "n": 27,
     "explain": "Информация передаётся along your spinal cord.",
     "passage": "p",
     "type": "single",
     "q": "The whole information travels…",
     "ctx": [],
     "options": [
      "With 100 billion brain cells called neurons",
      "With the speed of the computer",
      "While you think about or practice something again",
      "Along your spinal cord"
     ],
     "answer": 3
    },
    {
     "n": 28,
     "explain": "Боковая доля отвечает за слух, речь и долговременную память.",
     "passage": "p",
     "type": "single",
     "q": "The side lobe is significant in…",
     "ctx": [],
     "options": [
      "Making people think and feel",
      "Remembering things",
      "Processing information coming from parts of our bodies",
      "Processing images from our eyes"
     ],
     "answer": 1
    },
    {
     "n": 29,
     "explain": "Последний абзац: никакой компьютер не сравнится по скорости с мозгом.",
     "passage": "p",
     "type": "single",
     "q": "What is the main idea of the last paragraph?",
     "ctx": [],
     "options": [
      "Babies were born with most of the neurons than adults and have many pathways to connect them",
      "The speed of your brain isn’t as fast as computer’s in spite of holding much information",
      "The brain’s neurons send and receive information throughout the body faster than any computer",
      "The brain learns and remembers by thinking and practising"
     ],
     "answer": 2
    },
    {
     "n": 30,
     "explain": "Суперкомпьютер ≈ половина мозга мыши → мозг мыши в 2 раза мощнее.",
     "passage": "p",
     "type": "single",
     "q": "According to the text",
     "ctx": [
      "A mouse brain is … the world’s best supercomputer"
     ],
     "options": [
      "Twice as strong as",
      "As much as",
      "Three times as strong as",
      "Twice as weak as"
     ],
     "answer": 0
    },
    {
     "n": 31,
     "explain": "Планы и намерения → Helen’s going to be…; предсказание по признакам → Look at those clouds!",
     "type": "match",
     "q": "Match the suitable sentences to the meanings of “be going to”",
     "premises": [
      "To talk about future plans and intentions",
      "To make predictions based on what we can see"
     ],
     "options": [
      "Helen’s going to be a professional dancer in the future",
      "The Browns are coming to dinner tonight",
      "Look at those clouds! It is going to rain",
      "He is going to the cinema with his friends"
     ],
     "answer": [
      [
       0
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 32,
     "explain": "Вопрос «…уже?» → yet; «лучший из всех, кого я когда-либо встречал» → ever.",
     "type": "match",
     "q": "Match the appropriate time expressions",
     "premises": [
      "— Yes. The best roommate I have … met!",
      "— Have you met your new roommate …?"
     ],
     "options": [
      "yet",
      "usually",
      "since",
      "ever"
     ],
     "answer": [
      [
       3
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 33,
     "explain": "by 10 o’clock → Future Perfect; since 2010 → Present Perfect.",
     "type": "match",
     "q": "Match the correct tense forms with the appropriate time expressions",
     "premises": [
      "Future perfect",
      "Present perfect"
     ],
     "options": [
      "Arsen bought a new car yesterday",
      "She will have finished her interview by 10 o’clock",
      "This time last week we were standing on a volcano",
      "Anara has worked as an accountant since 2010"
     ],
     "answer": [
      [
       1
      ],
      [
       3
      ]
     ]
    },
    {
     "n": 34,
     "explain": "say to somebody / tell somebody (без to).",
     "type": "match",
     "q": "Match the correct verbs with reported statements",
     "premises": [
      "Say",
      "Tell"
     ],
     "options": [
      "Anara said to me that she was afraid of snakes",
      "Aidana said me that she woke up feeling ill",
      "Marat told us he didn’t have much free time",
      "She told us about helping endangered species"
     ],
     "answer": [
      [
       0
      ],
      [
       2,
       3
      ]
     ]
    },
    {
     "n": 35,
     "explain": "Behave yourself = веди себя хорошо; Enjoy yourself = хорошо проведи время.",
     "type": "match",
     "q": "Match the correct meaning of reflexive pronouns",
     "premises": [
      "Behave yourself",
      "Enjoy yourself"
     ],
     "options": [
      "Have a good time",
      "You are welcome",
      "Don’t worry",
      "Be good"
     ],
     "answer": [
      [
       3
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 36,
     "explain": "Для предметов: which и that.",
     "type": "multi",
     "q": "The relative pronoun(s) for things",
     "ctx": [],
     "options": [
      "Whom",
      "That",
      "Why",
      "Which",
      "How",
      "What"
     ],
     "answer": [
      1,
      3
     ]
    },
    {
     "n": 37,
     "explain": "Просьба разрешения: Can I…? / Could I…?",
     "type": "multi",
     "q": "The suitable modal verb(s)",
     "ctx": [
      "Is it okay if I borrow your laptop?"
     ],
     "options": [
      "Might",
      "Would",
      "Can",
      "Should",
      "Could",
      "Must"
     ],
     "answer": [
      2,
      4
     ]
    },
    {
     "n": 38,
     "explain": "colourless (бесцветный), colourful (красочный).",
     "type": "multi",
     "q": "Suitable suffix(es) for the word colour",
     "ctx": [],
     "options": [
      "-less",
      "-al",
      "-ty",
      "-ate",
      "-ful",
      "-ous"
     ],
     "answer": [
      0,
      4
     ]
    },
    {
     "n": 39,
     "explain": "apologise for doing, say (that) he was sorry for, inform that.",
     "type": "multi",
     "q": "Reported speech",
     "ctx": [
      "“I’m sorry. I’ve broken the cup” he said",
      "He… the cup"
     ],
     "options": [
      "Apologized for breaking",
      "Denied he broke",
      "Suggested breaking",
      "Informed that he broke",
      "Said he was sorry for breaking",
      "Wondered who had broken"
     ],
     "answer": [
      0,
      3,
      4
     ]
    },
    {
     "n": 40,
     "explain": "Доля 55+ в 2016 резко выросла; данные за 2011 и 2016 — это 5 лет, а не 7.",
     "type": "multi",
     "q": "According to the chart true statement(s)",
     "ctx": [],
     "options": [
      "People aged 66 are the main owners of smartphones in 2011",
      "The decrease in number of smartphone ownership in the category 16+",
      "The number of smartphone ownership by old people (55+) has increased in 2016",
      "The number of owners in the category 55+ increased up to 100%",
      "The chart shows the data within a period of 7 years",
      "The rapid increase of smartphone ownership in the category 55+ in 2016"
     ],
     "answer": [
      2,
      5
     ],
     "image": "chart_test1.png"
    }
   ]
  },
  {
   "id": "mt2",
   "title": "Пробный тест 2",
   "subtitle": "Формат ЕНТ",
   "passages": {
    "p": [
     "Arctic animals",
     "Arctic animals have developed interesting ways to survive in the icy, snowy and windy Arctic. Everywhere you look, there is snow and rocks, no trees or bushes. The winters are very cold, and it is mostly dark all day long because the Sun never rises. During the summer, the Sun never sets, so it is bright all day and night. The northernmost place on Earth unlike Antarctica, the Arctic is not a continent. The Arctic Ocean freezes in the winter, making a thick sheet of ice. Animals can live on the islands and continents that touch the Arctic Circle, as well as in the ocean, either on the ice or under it.\nAll Arctic animals have found ways to keep themselves warm. Scientists call that special way to handle an environment adaptation. Different kinds of birds and mammals live in the Arctic Circle such as polar bears, arctic hares, seals, whales, snowy owls and puffins but no reptiles, since they need the environment to be warm to live. Arctic animals use thick fur or feathers, blubber (underskin fat), or make burrows as adaptations to help keep themselves warm.\nBoth polar bears and snowy owls have features that protect them when they are out hunting in the wild. The polar bear is probably the first animal most people think of when they think of Arctic animals. They are famous for their thick white coats of fur, but their skin also helps keep them warm. Their skin is black, which helps keep them warm when the Sun is out in the winter time. Likewise, snowy owls are covered in thick, fluffy white feathers which help trap warm air close to their skin. They even have feathers on their legs!"
    ]
   },
   "questions": [
    {
     "n": 1,
     "explain": "recharge one’s batteries — отдохнуть, набраться сил.",
     "type": "single",
     "q": "The correct sentence",
     "ctx": [
      "She took a day off to recharge her batteries"
     ],
     "options": [
      "She charged her gadget",
      "She started a new hobby",
      "She took her job serious",
      "She took time out to rest"
     ],
     "answer": 3
    },
    {
     "n": 2,
     "explain": "Car, tram, bike — наземный транспорт, plane — воздушный.",
     "type": "single",
     "q": "Odd word",
     "ctx": [],
     "options": [
      "Plane",
      "Car",
      "Tram",
      "Bike"
     ],
     "answer": 0
    },
    {
     "n": 3,
     "explain": "run across — случайно встретить.",
     "type": "single",
     "q": "The correct participle",
     "ctx": [
      "I ran ___ my old high school friends at the football match"
     ],
     "options": [
      "Across",
      "Over",
      "Through",
      "In"
     ],
     "answer": 0
    },
    {
     "n": 4,
     "explain": "do your best — сделать всё возможное.",
     "type": "single",
     "q": "Collocation to “do”",
     "ctx": [],
     "options": [
      "A mess",
      "A noise",
      "Your best",
      "Sure"
     ],
     "answer": 2
    },
    {
     "n": 5,
     "explain": "Двое (Tony и брат) → both.",
     "type": "single",
     "q": "The correct determiner",
     "ctx": [
      "…. Tony and his brother have been to Kazakhstan"
     ],
     "options": [
      "Each",
      "All",
      "Every",
      "Both"
     ],
     "answer": 3
    },
    {
     "n": 6,
     "explain": "I wish = If only: оба про сожаление о настоящем.",
     "type": "single",
     "q": "The sentence with the same meaning",
     "ctx": [
      "I wish I passed my exam"
     ],
     "options": [
      "If only I passed my exam",
      "If only I’d passed my exam",
      "I’d better pass my exam",
      "If I passed my exam"
     ],
     "answer": 0
    },
    {
     "n": 7,
     "explain": "Искала везде → everywhere.",
     "type": "single",
     "q": "The correct variant",
     "ctx": [
      "She looked … but she didn’t find her sandals"
     ],
     "options": [
      "Everywhere",
      "Anywhere",
      "Somewhere",
      "Nowhere"
     ],
     "answer": 0
    },
    {
     "n": 8,
     "explain": "strange-looking — странно выглядящий (сложное прилагательное).",
     "type": "single",
     "q": "The compound adjective",
     "ctx": [
      "Strange-"
     ],
     "options": [
      "Famous",
      "Eatable",
      "Looking",
      "Expensive"
     ],
     "answer": 2
    },
    {
     "n": 9,
     "explain": "hers — притяжательное местоимение без существительного после.",
     "type": "single",
     "q": "The sentence with a possessive pronoun",
     "ctx": [],
     "options": [
      "They told her",
      "She did herself",
      "It’s her laptop",
      "The laptop is hers"
     ],
     "answer": 3
    },
    {
     "n": 10,
     "explain": "hurrying towards me — спешить навстречу ко мне.",
     "type": "single",
     "q": "Complete the sentence",
     "ctx": [
      "I saw Peter hurrying … me along the drive"
     ],
     "options": [
      "Into",
      "From",
      "Over",
      "Towards"
     ],
     "answer": 3
    },
    {
     "n": 11,
     "explain": "If + Past, would + V → Second Conditional.",
     "type": "single",
     "q": "Type of conditional",
     "ctx": [
      "If I had a few days off, I’d go to the seaside"
     ],
     "options": [
      "Zero",
      "First",
      "Second",
      "Third"
     ],
     "answer": 2
    },
    {
     "n": 12,
     "explain": "Предмет (resort) → that / which.",
     "type": "single",
     "q": "Complete the sentence",
     "ctx": [
      "The resort … we spent our holiday in was quite popular"
     ],
     "options": [
      "That",
      "When",
      "Why",
      "Whom"
     ],
     "answer": 0
    },
    {
     "n": 13,
     "explain": "Предположение о будущем (I think) → will.",
     "type": "single",
     "q": "The correct construction",
     "ctx": [
      "I think the weather… nice this afternoon"
     ],
     "options": [
      "Is going",
      "Will be",
      "Will go",
      "Was going"
     ],
     "answer": 1
    },
    {
     "n": 14,
     "explain": "Принадлежность → Whose book is this?",
     "type": "single",
     "q": "Correct question",
     "ctx": [
      "… book is this?"
     ],
     "options": [
      "Whose",
      "Who",
      "Where",
      "When"
     ],
     "answer": 0
    },
    {
     "n": 15,
     "explain": "Non-defining clause даёт дополнительную информацию.",
     "type": "single",
     "q": "Clause gives extra information",
     "ctx": [],
     "options": [
      "Non-defining",
      "Defining",
      "Relative adverb",
      "Relative pronoun"
     ],
     "answer": 0
    },
    {
     "n": 16,
     "explain": "Принадлежность (his niece) → whose.",
     "type": "single",
     "q": "The correct variant",
     "ctx": [
      "That’s a man… niece is a ballet dancer"
     ],
     "options": [
      "Which",
      "Who is",
      "Who",
      "Whose"
     ],
     "answer": 3
    },
    {
     "n": 17,
     "explain": "Unless = if not.",
     "type": "single",
     "q": "The correct variant",
     "ctx": [
      "… Mr Evans attends our meeting, we won’t discuss his new project"
     ],
     "options": [
      "That",
      "If",
      "Unless",
      "Only"
     ],
     "answer": 2
    },
    {
     "n": 18,
     "explain": "a few — немного, но достаточно.",
     "type": "single",
     "q": "Similar meaning to a quantifier",
     "ctx": [
      "We have __a few__ apples, we can make a small apple pie"
     ],
     "options": [
      "Too many",
      "Not many, but enough",
      "Not much",
      "Many but not enough"
     ],
     "answer": 1
    },
    {
     "n": 19,
     "explain": "None of the students — никто из учеников.",
     "type": "single",
     "q": "The appropriate option",
     "ctx": [
      "… of the students in my class have travelled on a plane"
     ],
     "options": [
      "Either",
      "Another",
      "Each",
      "None"
     ],
     "answer": 3
    },
    {
     "n": 20,
     "explain": "several + исчисляемое во множественном числе.",
     "type": "single",
     "q": "The statement with the correct quantifier",
     "ctx": [],
     "options": [
      "There were several people at the meeting",
      "She has to pay a rent monthly",
      "I will go bungee jumping this Sunday",
      "He likes swimming and dancing"
     ],
     "answer": 0
    },
    {
     "n": 21,
     "explain": "All of + местоимение (them).",
     "type": "single",
     "q": "The correct structure",
     "ctx": [
      "All of them had a good time"
     ],
     "options": [
      "All of + verb",
      "All of + adjective",
      "All of + pronoun",
      "All of + noun"
     ],
     "answer": 2
    },
    {
     "n": 22,
     "explain": "«You’re right, we should…» → agreed to.",
     "type": "single",
     "q": "Appropriate reported statement",
     "ctx": [
      "“You’re right, we should stay in tonight”"
     ],
     "options": [
      "I threatened to stay in tonight",
      "She demanded to stay in tonight",
      "They refused to stay in tonight",
      "He agreed to stay in that night"
     ],
     "answer": 3
    },
    {
     "n": 23,
     "explain": "let + голый инфинитив (без to).",
     "type": "single",
     "q": "The verb followed by bare infinitive",
     "ctx": [],
     "options": [
      "Deny",
      "Avoid",
      "Let",
      "Hope"
     ],
     "answer": 2
    },
    {
     "n": 24,
     "explain": "Personal passive: The book is expected to be published.",
     "type": "single",
     "q": "Sentence with the same meaning",
     "ctx": [
      "We expect that they will publish the book next month"
     ],
     "options": [
      "The book is expected to be published next month",
      "They are expected publish the book next month",
      "The book is expected to publish next month",
      "They will be expected to publish the book next month"
     ],
     "answer": 0
    },
    {
     "n": 25,
     "explain": "tell + somebody + to do — передаём приказ (command).",
     "type": "single",
     "q": "Tell is used for",
     "ctx": [],
     "options": [
      "Suggestion",
      "Command",
      "Apology",
      "Advice"
     ],
     "answer": 1
    },
    {
     "n": 26,
     "explain": "Правильное предложение с relative clause про Арктику.",
     "passage": "p",
     "type": "single",
     "q": "The correctly organised sentence",
     "ctx": [],
     "options": [
      "Snowy owls are covered in thick, fluffy feathers who (that/which) help trap warm air",
      "The arctic is a term that describes the northernmost place on earth",
      "Bear is the first animal people think where they think of arctic animals",
      "The polar bear’s skin is black, whose helps keep it warm in winter"
     ],
     "answer": 1
    },
    {
     "n": 27,
     "explain": "Пассив во множественном числе: reptiles are not found.",
     "passage": "p",
     "type": "single",
     "q": "Correct usage of passive (voice)",
     "ctx": [
      "You may be surprised to learn that reptiles … in the arctic at all"
     ],
     "options": [
      "Is found",
      "Were finded",
      "Was not find",
      "Are not found"
     ],
     "answer": 3
    },
    {
     "n": 28,
     "explain": "В тексте: животные живут и на льду, и подо льдом.",
     "passage": "p",
     "type": "single",
     "q": "The false statement",
     "ctx": [],
     "options": [
      "Due to the black skin polar bears stay warm when there is no sun during the long winter",
      "Thanks to thick white feathers covering the whole body of the snow owl, they always feel warm in such severe climate",
      "The arctic ocean freezes in the winter, making such a thick sheet of ice that no animals can live under the ice at all",
      "Different kinds of animals live in the arctic ocean except reptiles as they need much warmer climate"
     ],
     "answer": 2
    },
    {
     "n": 29,
     "explain": "Арктика — самое северное место, где везде снег и лёд.",
     "passage": "p",
     "type": "single",
     "q": "The statement about the arctic environment",
     "ctx": [],
     "options": [
      "Ice and snow are prevalent describing features of the northernmost place",
      "Day temperature within the entire year is the same",
      "You may be surprised to learn that birds do not inhabit in the arctic",
      "The sun never rises in the cold and dark arctic circle"
     ],
     "answer": 0
    },
    {
     "n": 30,
     "explain": "Чёрная кожа помогает медведю не замёрзнуть.",
     "passage": "p",
     "type": "single",
     "q": "True statement about the arctic bears",
     "ctx": [],
     "options": [
      "There is no use of fat about the temperature control",
      "The colour of the skin doesn’t play a large role in keeping the body warm",
      "Fur is a small and not important component of the adaptation",
      "You may be surprised to learn that the black skin helps not to get frozen"
     ],
     "answer": 3
    },
    {
     "n": 31,
     "explain": "this week → that week; yesterday → the previous day.",
     "type": "match",
     "q": "Match time expressions in reported speech",
     "premises": [
      "This week",
      "Yesterday"
     ],
     "options": [
      "The day after",
      "The previous day",
      "The next week",
      "That week"
     ],
     "answer": [
      [
       3
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 32,
     "explain": "Опыт → It’s the first time I’ve seen…; недавнее действие → They have just moved in.",
     "type": "match",
     "q": "Match the present perfect sentences to their meaning",
     "premises": [
      "Personal experiences/changes",
      "Recently completed actions"
     ],
     "options": [
      "Mary never drinks milk",
      "They have just moved in",
      "It’s the first time I’ve seen a rat",
      "Since I am tired, I’m relaxing"
     ],
     "answer": [
      [
       2
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 33,
     "explain": "be allowed + to do; let + do (без to).",
     "type": "match",
     "q": "Match suitable infinitive",
     "premises": [
      "I was allowed",
      "She let me"
     ],
     "options": [
      "Doing lessons",
      "To playing games",
      "Go for a walk",
      "To travel alone"
     ],
     "answer": [
      [
       3
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 34,
     "explain": "Подлежащее → Jane cleaned the attic herself; дополнение → I met Messi himself.",
     "type": "match",
     "q": "Match the correct sentence with reflexive pronouns to their meanings",
     "premises": [
      "To emphasize the subject of a sentence",
      "To emphasize the object of a sentence"
     ],
     "options": [
      "I met him in Paris",
      "He lives by himself",
      "I met Messi himself",
      "Jane cleaned the attic herself"
     ],
     "answer": [
      [
       3
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 35,
     "explain": "Приказ → ordered us to leave; просьба → asked her to close.",
     "type": "match",
     "q": "Match the suitable sentence to the correct use of reported speech",
     "premises": [
      "Reported command",
      "Reported request"
     ],
     "options": [
      "I suggested going on a holiday",
      "He asked her to close the window",
      "Teachers ordered us to leave immediately",
      "She asked if I liked rock music"
     ],
     "answer": [
      [
       2
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 36,
     "explain": "Tag question: I love → don’t I?",
     "type": "multi",
     "q": "The right variant to make a correct question",
     "ctx": [
      "I love movies, … I?"
     ],
     "options": [
      "Love",
      "Am",
      "Don’t",
      "Doesn’t",
      "Do",
      "Aren’t"
     ],
     "answer": [
      2
     ]
    },
    {
     "n": 37,
     "explain": "so + наречие + that: so slowly that…",
     "type": "multi",
     "q": "The correct option to the gap",
     "ctx": [
      "The teacher delivered the lecture … slowly, … half of the students just pretended to listen to him"
     ],
     "options": [
      "Such , that",
      "So few, that",
      "So, that",
      "So as, that",
      "Such as, that",
      "So that, too"
     ],
     "answer": [
      2
     ]
    },
    {
     "n": 38,
     "explain": "Намерение: am going to / am planning to.",
     "type": "multi",
     "q": "The correct variant to express intention",
     "ctx": [
      "I … travel much this summer"
     ],
     "options": [
      "Told about my",
      "Am going to",
      "Didn’t like my",
      "Regretted to",
      "Hated to",
      "Am planning to"
     ],
     "answer": [
      1,
      5
     ]
    },
    {
     "n": 39,
     "explain": "remember + -ing — помнить то, что было в прошлом.",
     "type": "multi",
     "q": "The correct variant to fill in the gaps",
     "ctx": [
      "I remember … to the British museum with my tutor as a child"
     ],
     "options": [
      "To have been going",
      "Went",
      "Have gone",
      "To go",
      "Going",
      "To be going"
     ],
     "answer": [
      4
     ]
    },
    {
     "n": 40,
     "explain": "Некоторые считают Майка лучшим; игрокам 16, 17 и 18 лет.",
     "type": "multi",
     "q": "Read the text and choose to correct statement(s)",
     "ctx": [
      "Mike is only 16 years old. Everyone else in the team is either 17 or 18. Even so, he’s a much valued member of the team. In fact, some people think he’s the best player the team has."
     ],
     "options": [
      "Mike is considered to be the best by some people",
      "Mike will be the best in the team when he is 16",
      "Mike is the best player only among 16 year-olds",
      "Everybody on the team is best",
      "The players are three different ages",
      "The other players are not valued"
     ],
     "answer": [
      0,
      4
     ]
    }
   ]
  },
  {
   "id": "mt3",
   "title": "Пробный тест 3",
   "subtitle": "Формат ЕНТ",
   "passages": {
    "p": [
     "The principles of the New High Protein Diet",
     "This diet is the most effective way of losing body fat. Remember, if we go on a starvation diet, we lose weight but not much fat. In starvation mode, we use up our energy stores of carbohydrate first (in the form of a substance called glycogen). However, the body can store only a little glycogen, and this is used up within two days. Then we start breaking down fat and protein. But we can’t afford to lose body proteins: our muscle mass decreases, we become noticeably weaker, and our immunity is compromised because the lack of protective immunoglobulin proteins means we are subject to an increased risk of infection. Not good!\nQuite simply, we are going to virtually eliminate all refined carbohydrates and sugars leaving us with a low-carbohydrate, high-protein diet. Remember, unless you switch off the mechanism to make fat, and switch on the mechanism to burn fat, it is very difficult to lose body fat. On this diet, you will be cutting out virtually all refined carbohydrates so that body fat is burned preferentially, to provide energy. You should definitely cut out all pasta, rice, cakes and biscuits, and stick to a maximum of one slice of bread per day. Your body will rapidly adjust to a healthy, high-protein, low-carbohydrate diet, and will burn body fat. The bottom line is that you don’t need refined carbohydrates and processed sugars. These foods provide energy and no other form of essential nutrition – and when you eat more than the energy you can use immediately the rest is stored as fat. If you’re worried that by cutting out refined carbohydrates you’ll have virtually no foods left to choose from, fear not. In fact, high-protein and nutritious foods such as meat, poultry, fish, shellfish and eggs are all open to you, along with vegetables, cheese, spices and herbs, from which you can easily produce delicious, healthy and quick meals."
    ]
   },
   "questions": [
    {
     "n": 1,
     "explain": "money — неисчисляемое; little — мало, почти нет.",
     "type": "single",
     "q": "Suitable quantifier",
     "ctx": [
      "I’ve got … money on me. Perhaps I can’t buy a sandwich"
     ],
     "options": [
      "Any",
      "Many",
      "Little",
      "Few"
     ],
     "answer": 2
    },
    {
     "n": 2,
     "explain": "Противопоставление → but.",
     "type": "single",
     "q": "Contrast the ideas",
     "ctx": [
      "There’s a table, … there isn’t a chair"
     ],
     "options": [
      "Or",
      "Because",
      "But",
      "So"
     ],
     "answer": 2
    },
    {
     "n": 3,
     "explain": "video games — множественное число, близко → these.",
     "type": "single",
     "q": "The correct demonstrative pronouns",
     "ctx": [
      "… video games are very interesting"
     ],
     "options": [
      "That",
      "There",
      "These",
      "This"
     ],
     "answer": 2
    },
    {
     "n": 4,
     "explain": "much + сравнительная степень: much noisier.",
     "type": "single",
     "q": "The correct quantitative",
     "ctx": [
      "The children are… noisier than yesterday"
     ],
     "options": [
      "Few",
      "The least",
      "Much",
      "Fewer"
     ],
     "answer": 2
    },
    {
     "n": 5,
     "explain": "walk around the world — обойти вокруг света.",
     "type": "single",
     "q": "The correct use of preposition",
     "ctx": [
      "Dave Kunst walked … the world"
     ],
     "options": [
      "Around",
      "Under",
      "Into",
      "Down"
     ],
     "answer": 0
    },
    {
     "n": 6,
     "explain": "a few — с исчисляемыми во множественном числе (apples).",
     "type": "single",
     "q": "A quantifier “a few”",
     "ctx": [],
     "options": [
      "Milk",
      "Juice",
      "Science",
      "Apples"
     ],
     "answer": 3
    },
    {
     "n": 7,
     "explain": "the reason why — причина, почему.",
     "type": "single",
     "q": "Suitable relative clause",
     "ctx": [
      "That’s a reason … the sitcom is so popular"
     ],
     "options": [
      "Whom",
      "Whose",
      "Which",
      "Why"
     ],
     "answer": 3
    },
    {
     "n": 8,
     "explain": "Место → where.",
     "type": "single",
     "q": "This is a sports center… we had a competition",
     "ctx": [],
     "options": [
      "What",
      "Where",
      "When",
      "Why"
     ],
     "answer": 1
    },
    {
     "n": 9,
     "explain": "Предсказание по видимым признакам → be going to.",
     "type": "single",
     "q": "Correct form of the verb",
     "ctx": [
      "Be careful! You … spill your drink"
     ],
     "options": [
      "Are going",
      "Is going to",
      "Will",
      "Are going to"
     ],
     "answer": 3
    },
    {
     "n": 10,
     "explain": "I think + will — решение или предположение.",
     "type": "single",
     "q": "Correct form of the verb",
     "ctx": [
      "I think I … an Art course at college"
     ],
     "options": [
      "Will do",
      "Am doing",
      "Am going to",
      "Does"
     ],
     "answer": 0
    },
    {
     "n": 11,
     "explain": "hope + to do.",
     "type": "single",
     "q": "Suitable form of the verb",
     "ctx": [
      "I hope … the exam"
     ],
     "options": [
      "Have passed",
      "Am passing",
      "To pass",
      "Passing"
     ],
     "answer": 2
    },
    {
     "n": 12,
     "explain": "If only + Past Simple — сожаление о настоящем.",
     "type": "single",
     "q": "The right variant",
     "ctx": [
      "If only … enough money"
     ],
     "options": [
      "I had",
      "I have",
      "I have had",
      "I’m having"
     ],
     "answer": 0
    },
    {
     "n": 13,
     "explain": "Zero Conditional: Present + Present → it melts.",
     "type": "single",
     "q": "Zero conditional",
     "ctx": [
      "If you heat ice, …"
     ],
     "options": [
      "It melts",
      "It’ll melt",
      "It melted",
      "It melt"
     ],
     "answer": 0
    },
    {
     "n": 14,
     "explain": "windows — множественное число, any → there aren’t.",
     "type": "single",
     "q": "Correct form",
     "ctx": [
      "… any windows"
     ],
     "options": [
      "There is",
      "There isn’t",
      "There are",
      "There aren’t"
     ],
     "answer": 3
    },
    {
     "n": 15,
     "explain": "Косвенный вопрос: прямой порядок + сдвиг времени.",
     "type": "single",
     "q": "Reported question",
     "ctx": [
      "“Where’s the football match?” he asked"
     ],
     "options": [
      "He said where the football match is",
      "He asked where was the football match",
      "He asked where the football match was",
      "He asked where is the football match"
     ],
     "answer": 2
    },
    {
     "n": 16,
     "explain": "This time next week → Future Continuous.",
     "type": "single",
     "q": "Correct variant",
     "ctx": [
      "This time next week we… to Chile"
     ],
     "options": [
      "Travel",
      "Are travelling",
      "Will be travelling",
      "Will travel"
     ],
     "answer": 2
    },
    {
     "n": 17,
     "explain": "Намерение → am going to.",
     "type": "single",
     "q": "Correct variant",
     "ctx": [
      "I’ve got some money I … to buy a new PC"
     ],
     "options": [
      "Are going",
      "Will",
      "Won’t",
      "Am going"
     ],
     "answer": 3
    },
    {
     "n": 18,
     "explain": "After I go to the gym — после спортзала.",
     "type": "single",
     "q": "Correct variant",
     "ctx": [
      "… I go to the gym, I usually have a shower"
     ],
     "options": [
      "After",
      "But",
      "As",
      "While"
     ],
     "answer": 0
    },
    {
     "n": 19,
     "explain": "Абстрактное неисчисляемое в общем смысле → без артикля.",
     "type": "single",
     "q": "Appropriate article",
     "ctx": [
      "… knowledge is the foundation on which science was built"
     ],
     "options": [
      "An",
      "This",
      "The",
      "No article"
     ],
     "answer": 3
    },
    {
     "n": 20,
     "explain": "Расстояние → It is…",
     "type": "single",
     "q": "The correct impersonal structure",
     "ctx": [
      "…. A three-kilometer walk from the station to the university"
     ],
     "options": [
      "There are",
      "Those are",
      "These is",
      "It is"
     ],
     "answer": 3
    },
    {
     "n": 21,
     "explain": "such a + прилагательное + существительное.",
     "type": "single",
     "q": "The correct variant",
     "ctx": [
      "There was. … good documentary on TV last night that I stayed up until late"
     ],
     "options": [
      "As",
      "Such a",
      "Such",
      "An"
     ],
     "answer": 1
    },
    {
     "n": 22,
     "explain": "Third Conditional: If only you hadn’t burnt…, I wouldn’t have had…",
     "type": "single",
     "q": "Correct conditional",
     "ctx": [
      "If only you … the cake, I … to buy one"
     ],
     "options": [
      "Hadn’t burnt / wouldn’t have had",
      "Didn’t burn / wouldn’t have had",
      "Hadn’t burnt / won’t have had",
      "Had burnt / would have had"
     ],
     "answer": 0
    },
    {
     "n": 23,
     "explain": "Personal passive о прошлом: is said to have been.",
     "type": "single",
     "q": "Correct variant of personal passive construction",
     "ctx": [
      "He is said … a brilliant musician"
     ],
     "options": [
      "Has been",
      "Have been",
      "To have been",
      "To has been"
     ],
     "answer": 2
    },
    {
     "n": 24,
     "explain": "Past Simple: offered, accepted.",
     "type": "single",
     "q": "Sentence in the past simple",
     "ctx": [],
     "options": [
      "What were you doing at 6 o’clock last evening?",
      "The director offered me the job and I accepted it",
      "If she had met you, she would have said hello",
      "I have had my breakfast early in the morning"
     ],
     "answer": 1
    },
    {
     "n": 25,
     "explain": "hard-working — трудолюбивый.",
     "type": "single",
     "q": "Compound adjective",
     "ctx": [
      "Hard-"
     ],
     "options": [
      "Going",
      "Hearted",
      "Minded",
      "Working"
     ],
     "answer": 3
    },
    {
     "n": 26,
     "explain": "При голодании сначала расходуются запасы углеводов (гликогена).",
     "passage": "p",
     "type": "single",
     "q": "In a starvation diet we",
     "ctx": [],
     "options": [
      "Increase risk of infection",
      "Use up energy stores of carbohydrate",
      "Lose much fat",
      "Grow mass muscles"
     ],
     "answer": 1
    },
    {
     "n": 27,
     "explain": "high-protein, low-carbohydrate — сложные прилагательные.",
     "passage": "p",
     "type": "single",
     "q": "High-protein, low-carbohydrate are examples of",
     "ctx": [],
     "options": [
      "Compound adjectives",
      "Complex adverbs",
      "Abbreviated nouns",
      "Compound nouns"
     ],
     "answer": 0
    },
    {
     "n": 28,
     "explain": "В тексте: cut out all refined carbohydrates.",
     "passage": "p",
     "type": "single",
     "q": "In a high protein diet we have to cut out",
     "ctx": [],
     "options": [
      "Refined carbohydrates",
      "Meat , poultry, fish",
      "Nutritious foods",
      "Eggs, cheese and vegetables"
     ],
     "answer": 0
    },
    {
     "n": 29,
     "explain": "If + Present, will → First Conditional.",
     "passage": "p",
     "type": "single",
     "q": "The given sentence functions as",
     "ctx": [
      "“If you’re worried that by cutting out refined carbohydrates you’ll have virtually no foods left, fear not!"
     ],
     "options": [
      "Third conditional",
      "Second conditional",
      "First conditional",
      "Zero conditional"
     ],
     "answer": 2
    },
    {
     "n": 30,
     "explain": "Текст подробно объясняет высокобелковую диету.",
     "passage": "p",
     "type": "single",
     "q": "The general purpose of the given text is to give",
     "ctx": [],
     "options": [
      "Detailed explanation of high protein diet",
      "Advantages of starvation diet",
      "Elimination all refined sugar",
      "Disadvantages of high protein diet"
     ],
     "answer": 0
    },
    {
     "n": 31,
     "explain": "Специальный вопрос → Whose car…?; разделительный → …, don’t you?",
     "type": "match",
     "q": "Match questions to the following",
     "premises": [
      "Special question",
      "Tag question"
     ],
     "options": [
      "Do you have a car?",
      "Whose car is this?",
      "You have a car, don’t you?",
      "Did you have a car?"
     ],
     "answer": [
      [
       1
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 32,
     "explain": "Решение в момент речи → I’ll make a snack; предсказание по признакам → is going to freeze.",
     "type": "match",
     "q": "Match future form",
     "premises": [
      "Prediction based on what we see",
      "Decision made at the moment of speaking"
     ],
     "options": [
      "I’m hungry, so I’ll make a snack",
      "I promise that we will go to France on holiday next year",
      "Laura’s going to be a graphic designer when she finishes university",
      "It’s very cold today; the pond is going to freeze tonight"
     ],
     "answer": [
      [
       3
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 33,
     "explain": "cleverer — сравнительная; the most attractive — превосходная.",
     "type": "match",
     "q": "Match adjectives",
     "premises": [
      "Comparative",
      "Superlative"
     ],
     "options": [
      "She is cleverer than her sister",
      "She is a talented student",
      "She is the most attractive person",
      "They are the only people in their village"
     ],
     "answer": [
      [
       0
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 34,
     "explain": "ugly — мнение (opinion); silk — факт (материал).",
     "type": "match",
     "q": "Match types of adjectives",
     "premises": [
      "Opinion",
      "Fact"
     ],
     "options": [
      "Well",
      "Ugly",
      "Origin",
      "Silk"
     ],
     "answer": [
      [
       1
      ],
      [
       3
      ]
     ]
    },
    {
     "n": 35,
     "explain": "How long…? → длительность (duration); How was…? → образ, впечатление (manner).",
     "type": "match",
     "q": "Match sentences to the usage",
     "premises": [
      "A: How long did he stay? B: 2 weeks",
      "A: How was the party? B: It was great"
     ],
     "options": [
      "Duration",
      "Manner",
      "Reason",
      "Place"
     ],
     "answer": [
      [
       0
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 36,
     "explain": "Ошибки: are go → went; enjoyed → enjoy; does → do.",
     "type": "multi",
     "q": "Incorrect variant(s) in Past simple",
     "ctx": [],
     "options": [
      "We listened to the music yesterday",
      "Carol didn’t eat very much",
      "We are go to the beach last week",
      "Did you enjoyed the film?",
      "She loved the music",
      "What did you does yesterday?"
     ],
     "answer": [
      2,
      3,
      5
     ]
    },
    {
     "n": 37,
     "explain": "Личные местоимения: we, it.",
     "type": "multi",
     "q": "The correct personal pronouns",
     "ctx": [],
     "options": [
      "Their",
      "We",
      "My",
      "It",
      "Mine",
      "Our"
     ],
     "answer": [
      1,
      3
     ]
    },
    {
     "n": 38,
     "explain": "Cleft-предложения выделяют часть: All he does is…, It wasn’t me who…, What I love most is…",
     "type": "multi",
     "q": "Cleft sentence(s)",
     "ctx": [],
     "options": [
      "All he does is practising the dombyra all day",
      "Supermarkets are very convenient",
      "It wasn’t me who saw you yesterday",
      "Canada has a smaller population than the USA",
      "It seems to me that there is a problem",
      "What I love the most is watching movie"
     ],
     "answer": [
      0,
      2,
      5
     ]
    },
    {
     "n": 39,
     "explain": "car — исчисляемое единственного числа: a car / the car.",
     "type": "multi",
     "q": "The correct use of determiner",
     "ctx": [
      "… car is a necessary means of transport nowadays"
     ],
     "options": [
      "These",
      "The",
      "Is",
      "Those",
      "A",
      "That"
     ],
     "answer": [
      1,
      4
     ]
    },
    {
     "n": 40,
     "explain": "Отъезд 6.11, группа до 20 человек, в северной части — открытые грузовики.",
     "type": "multi",
     "q": "Identify correct information according to the tour guide",
     "ctx": [
      "The tiger tour",
      "Stephen’s profession: an artist",
      "Date of departure: 6.11",
      "Meal: lunch",
      "Number of tourists in group: 18-20",
      "Means of transportation in the park: open trucks in the north, elephants in the south"
     ],
     "options": [
      "They should travel on elephants in the north",
      "The maximum number of tourists in the group is 20",
      "Meal is not included at all",
      "Stephen’s profession is a tour guide",
      "They should leave on 6th of November",
      "The type of transportation is open trucks in the north"
     ],
     "answer": [
      1,
      4,
      5
     ]
    }
   ]
  },
  {
   "id": "mt4",
   "title": "Пробный тест 4",
   "subtitle": "Формат ЕНТ",
   "passages": {
    "p": [
     "The First Man in Space",
     "On 12 April 1961, the Soviet spacecraft Vostok 1 took off from the Baikonur Cosmodrome in Kazakhstan. On board was a 27-year-old pilot, Yuri Gagarin. The flight lasted only 108 minutes, but it went down in history as the first time a human being had travelled into outer space.\nGagarin had grown up in a poor village family. During the Second World War, the region where he lived was occupied, and his family went through very hard times. However, he never gave up his dream of flying. After finishing his studies, he joined a flying club and later became a military pilot.\nIn 1960, Gagarin was picked out from thousands of candidates to train as a cosmonaut. The training was extremely difficult, but he kept up with the other trainees and was finally chosen for the first flight. Just before take-off, he famously said \"Poyekhali!\", which means \"Let's go!\".\nAfter the flight, Gagarin became a world celebrity. People in many countries looked up to him as a hero. Sadly, he died in a plane crash in 1968, at the age of 34. Today, his flight is remembered every year on 12 April, which is celebrated as Cosmonautics Day."
    ]
   },
   "questions": [
    {
     "n": 1,
     "explain": "call off — отменить.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "The meeting was called off because of the storm"
     ],
     "options": [
      "Postponed",
      "Started",
      "Cancelled",
      "Moved"
     ],
     "answer": 2
    },
    {
     "n": 2,
     "explain": "Местоимение ставится между глаголом и частицей: turn it off.",
     "type": "single",
     "q": "The correct word order",
     "ctx": [],
     "options": [
      "Can you turn it off?",
      "Can you turn off it?",
      "Can you off turn it?",
      "Can you turn of it?"
     ],
     "answer": 0
    },
    {
     "n": 3,
     "explain": "take after — быть похожим на родственника.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "Aruzhan takes after her grandmother"
     ],
     "options": [
      "Looks after",
      "Follows",
      "Visits",
      "Resembles"
     ],
     "answer": 3
    },
    {
     "n": 4,
     "explain": "take off — быстро стать успешным.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "Her online business really took off last year"
     ],
     "options": [
      "Left unexpectedly",
      "Became successful very quickly",
      "Was removed",
      "Closed down"
     ],
     "answer": 1
    },
    {
     "n": 5,
     "explain": "go on = continue — продолжать.",
     "type": "single",
     "q": "The formal equivalent of \"go on\"",
     "ctx": [],
     "options": [
      "Stop",
      "Continue",
      "Leave",
      "Begin"
     ],
     "answer": 1
    },
    {
     "n": 6,
     "explain": "give up — бросить (привычку).",
     "type": "single",
     "q": "The correct phrasal verb",
     "ctx": [
      "I'm going to ___ smoking for my health"
     ],
     "options": [
      "Give in",
      "Give away",
      "Give out",
      "Give up"
     ],
     "answer": 3
    },
    {
     "n": 7,
     "explain": "run out of — закончиться (о запасах).",
     "type": "single",
     "q": "The correct word order",
     "ctx": [],
     "options": [
      "We've run out of sugar",
      "We've run sugar out of",
      "We've run out sugar of",
      "We've out run of sugar"
     ],
     "answer": 0
    },
    {
     "n": 8,
     "explain": "look up — найти в словаре.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "Could you look up this word, please?"
     ],
     "options": [
      "Visit",
      "Admire",
      "Find information in a dictionary",
      "Look higher"
     ],
     "answer": 2
    },
    {
     "n": 9,
     "explain": "look after — неразделяемый (предложный) глагол.",
     "type": "single",
     "q": "The verb that cannot be separated",
     "ctx": [],
     "options": [
      "Pick up the phone",
      "Turn on the TV",
      "Fill in the form",
      "Look after the baby"
     ],
     "answer": 3
    },
    {
     "n": 10,
     "explain": "Местоимение — между глаголом и частицей: picked them up.",
     "type": "single",
     "q": "The correct sentence",
     "ctx": [],
     "options": [
      "She picked up them",
      "She picked them up",
      "She up picked them",
      "She picked up of them"
     ],
     "answer": 1
    },
    {
     "n": 11,
     "explain": "Пассив фразового глагола сохраняет частицу и предлог: is looked down on.",
     "type": "single",
     "q": "The correct passive sentence",
     "ctx": [
      "Everyone looks down on him"
     ],
     "options": [
      "He is looked down on by everyone",
      "He is looked on down by everyone",
      "He is down looked on by everyone",
      "Everyone is looked down by him"
     ],
     "answer": 0
    },
    {
     "n": 12,
     "explain": "break down — сломаться.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "Our car broke down on the way to Astana"
     ],
     "options": [
      "Crashed",
      "Was stolen",
      "Stopped working",
      "Went faster"
     ],
     "answer": 2
    },
    {
     "n": 13,
     "explain": "let somebody in on a secret — посвятить в тайну.",
     "type": "single",
     "q": "The correct word order",
     "ctx": [],
     "options": [
      "We let in Dana on the secret",
      "We let Dana in on the secret",
      "We let in on Dana the secret",
      "We let in on the secret Dana"
     ],
     "answer": 1
    },
    {
     "n": 14,
     "explain": "Наречие можно поставить после частицы: came up quickly with.",
     "type": "single",
     "q": "The correct position of the adverb",
     "ctx": [],
     "options": [
      "He came quickly up with a solution",
      "He came up with quickly a solution",
      "He quickly up came with a solution",
      "He came up quickly with a solution"
     ],
     "answer": 3
    },
    {
     "n": 15,
     "explain": "hold on — подожди.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "Hold on a minute, I'll get my coat"
     ],
     "options": [
      "Wait",
      "Hold something",
      "Hurry",
      "Leave"
     ],
     "answer": 0
    },
    {
     "n": 16,
     "explain": "turn up — сделать громче.",
     "type": "single",
     "q": "The correct particle",
     "ctx": [
      "I can't hear the TV. Can you turn it ___?"
     ],
     "options": [
      "Down",
      "Off",
      "Up",
      "Over"
     ],
     "answer": 2
    },
    {
     "n": 17,
     "explain": "make up — помириться.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "They argued yesterday but quickly made up"
     ],
     "options": [
      "Invented a story",
      "Became friends again",
      "Put on make-up",
      "Made a decision"
     ],
     "answer": 1
    },
    {
     "n": 18,
     "explain": "look into = investigate — расследовать.",
     "type": "single",
     "q": "The informal equivalent of \"investigate\"",
     "ctx": [],
     "options": [
      "Look into",
      "Look for",
      "Look after",
      "Look up to"
     ],
     "answer": 0
    },
    {
     "n": 19,
     "explain": "hurry up — непереходный глагол, используется в повелительном наклонении.",
     "type": "single",
     "q": "The intransitive phrasal verb used as an imperative",
     "ctx": [],
     "options": [
      "Pick it up!",
      "Turn it off!",
      "Put it on!",
      "Hurry up!"
     ],
     "answer": 3
    },
    {
     "n": 20,
     "explain": "look forward to + -ing.",
     "type": "single",
     "q": "The correct form",
     "ctx": [
      "I'm looking forward ___ you soon"
     ],
     "options": [
      "To see",
      "See",
      "To seeing",
      "For seeing"
     ],
     "answer": 2
    },
    {
     "n": 21,
     "explain": "turn down — отказаться.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "She turned down the job offer"
     ],
     "options": [
      "Refused",
      "Accepted",
      "Reduced",
      "Considered"
     ],
     "answer": 0
    },
    {
     "n": 22,
     "explain": "put out — потушить.",
     "type": "single",
     "q": "The correct phrasal verb",
     "ctx": [
      "The firefighters ___ the fire quickly"
     ],
     "options": [
      "Put off",
      "Put out",
      "Put up",
      "Put on"
     ],
     "answer": 1
    },
    {
     "n": 23,
     "explain": "cut down on — сократить.",
     "type": "single",
     "q": "The correct meaning",
     "ctx": [
      "We need to cut down on sugar"
     ],
     "options": [
      "Stop eating it completely",
      "Cut it into pieces",
      "Buy more of it",
      "Reduce the amount"
     ],
     "answer": 3
    },
    {
     "n": 24,
     "explain": "get along with — глагол + частица + предлог.",
     "type": "single",
     "q": "The phrasal-prepositional verb",
     "ctx": [],
     "options": [
      "Give up",
      "Look at",
      "Get along with",
      "Turn on"
     ],
     "answer": 2
    },
    {
     "n": 25,
     "explain": "come across — неразделяемый: came across an old letter.",
     "type": "single",
     "q": "The correct sentence",
     "ctx": [],
     "options": [
      "I came it across yesterday",
      "I came across an old letter yesterday",
      "I came an old letter across yesterday",
      "I across came an old letter yesterday"
     ],
     "answer": 1
    },
    {
     "n": 26,
     "explain": "В тексте: took off from the Baikonur Cosmodrome in Kazakhstan.",
     "passage": "p",
     "type": "single",
     "q": "According to the text, Vostok 1 took off from…",
     "ctx": [],
     "options": [
      "The Baikonur Cosmodrome in Kazakhstan",
      "Moscow",
      "A flying club",
      "Gagarin's village"
     ],
     "answer": 0
    },
    {
     "n": 27,
     "explain": "go down in history — войти в историю.",
     "passage": "p",
     "type": "single",
     "q": "The meaning of \"went down in history\" in the text",
     "ctx": [],
     "options": [
      "Was forgotten",
      "Failed",
      "Fell down",
      "Was remembered as an important event"
     ],
     "answer": 3
    },
    {
     "n": 28,
     "explain": "look up to — восхищаться, уважать.",
     "passage": "p",
     "type": "single",
     "q": "The meaning of \"looked up to\" in the text",
     "ctx": [],
     "options": [
      "Admired and respected",
      "Watched in the sky",
      "Searched for",
      "Visited"
     ],
     "answer": 0
    },
    {
     "n": 29,
     "explain": "Второй абзац — о трудном детстве Гагарина и его мечте летать.",
     "passage": "p",
     "type": "single",
     "q": "What is the main idea of the second paragraph?",
     "ctx": [],
     "options": [
      "Gagarin's flight lasted 108 minutes",
      "The training of cosmonauts was very difficult",
      "Gagarin's difficult childhood and his determination to fly",
      "Gagarin died in a plane crash"
     ],
     "answer": 2
    },
    {
     "n": 30,
     "explain": "Полёт длился 108 минут — меньше двух часов.",
     "passage": "p",
     "type": "single",
     "q": "According to the text, true statement",
     "ctx": [],
     "options": [
      "Gagarin was 34 years old during his flight",
      "Gagarin's flight lasted less than two hours",
      "Gagarin gave up his dream of flying",
      "Cosmonautics Day is celebrated on 12 March"
     ],
     "answer": 1
    },
    {
     "n": 31,
     "explain": "get over → оправиться; set up → основать.",
     "type": "match",
     "q": "Match the phrasal verbs with their meanings",
     "premises": [
      "Get over",
      "Set up"
     ],
     "options": [
      "To wake up",
      "To start a business or organization",
      "To invent a story",
      "To recover from an illness or a problem"
     ],
     "answer": [
      [
       3
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 32,
     "explain": "Самолёт взлетает → become airborne; снять обувь → remove clothes.",
     "type": "match",
     "q": "Match the sentences with the meanings of \"take off\"",
     "premises": [
      "To become airborne",
      "To remove clothes"
     ],
     "options": [
      "Please take off your shoes before entering",
      "The plane will take off in ten minutes",
      "To take care of someone",
      "She takes after her mother"
     ],
     "answer": [
      [
       1
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 33,
     "explain": "find out = discover; put off = postpone.",
     "type": "match",
     "q": "Match the phrasal verbs with their formal synonyms",
     "premises": [
      "Find out",
      "Put off"
     ],
     "options": [
      "Refuse",
      "Arrive",
      "Discover",
      "Postpone"
     ],
     "answer": [
      [
       2
      ],
      [
       3
      ]
     ]
    },
    {
     "n": 34,
     "explain": "throw away — разделяемый; get on with — фразово-предложный.",
     "type": "match",
     "q": "Match the verb types with the examples",
     "premises": [
      "Separable phrasal verb",
      "Phrasal-prepositional verb"
     ],
     "options": [
      "Get on with your neighbours",
      "Look at the board",
      "Sleep well",
      "Throw the old newspapers away"
     ],
     "answer": [
      [
       3
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 35,
     "explain": "bring up → воспитывать; turn up → неожиданно появиться.",
     "type": "match",
     "q": "Match the phrasal verbs with their meanings",
     "premises": [
      "Bring up",
      "Turn up"
     ],
     "options": [
      "To fall asleep",
      "To appear or arrive unexpectedly",
      "To raise a child",
      "To leave a place"
     ],
     "answer": [
      [
       2
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 36,
     "explain": "turn on, pick up, put off — разделяемые.",
     "type": "multi",
     "q": "The separable phrasal verb(s)",
     "ctx": [],
     "options": [
      "Look after",
      "Turn on",
      "Get over",
      "Pick up",
      "Put off",
      "Run into"
     ],
     "answer": [
      1,
      3,
      4
     ]
    },
    {
     "n": 37,
     "explain": "Местоимение — между глаголом и частицей; run into — неразделяемый.",
     "type": "multi",
     "q": "The correct sentence(s)",
     "ctx": [],
     "options": [
      "Could you switch it off?",
      "Could you switch off it?",
      "I ran into an old friend at the mall",
      "I ran an old friend into at the mall",
      "They called the party off",
      "They called off it"
     ],
     "answer": [
      0,
      2,
      4
     ]
    },
    {
     "n": 38,
     "explain": "give up — бросить; call off — отменить.",
     "type": "multi",
     "q": "The phrasal verb(s) meaning \"to stop\" or \"to cancel\"",
     "ctx": [],
     "options": [
      "Grow up",
      "Give up",
      "Look up",
      "Call off",
      "Set up",
      "Show off"
     ],
     "answer": [
      1,
      3
     ]
    },
    {
     "n": 39,
     "explain": "grow up, sit down, fall over не требуют дополнения.",
     "type": "multi",
     "q": "The intransitive phrasal verb(s)",
     "ctx": [],
     "options": [
      "Grow up",
      "Put on",
      "Sit down",
      "Fill in",
      "Pick up",
      "Fall over"
     ],
     "answer": [
      0,
      2,
      5
     ]
    },
    {
     "n": 40,
     "explain": "run out of, look up to, come up with — частицы не разрываются.",
     "type": "multi",
     "q": "The correct sentence(s)",
     "ctx": [],
     "options": [
      "We are running out time of",
      "We are running out of time",
      "She was looked to up by her students",
      "She was looked up to by her students",
      "He came up a brilliant idea with",
      "He came up with a brilliant idea"
     ],
     "answer": [
      1,
      3,
      5
     ]
    }
   ]
  },
  {
   "id": "mt5",
   "title": "Пробный тест 5",
   "subtitle": "Формат ЕНТ",
   "passages": {
    "p": [
     "The teenage polar explorer",
     "Have you got any idea where you’ll be waking up on Christmas morning? Well, if everything goes to plan, teenager Parker Liautaud will be spending the day at the South Pole. For now, though, the nineteen-year-old Californian is in London, completing his preparations and seeking publicity for his adventure. I set out to meet him in the tent he had pitched in a glass box full of snow not far from London’s famous Tower Bridge. Inside the climate-controlled box, the temperature was well below freezing, and passing Londoners were all keen to climb inside to get a selfie with Parker. I was happier to chat out in the milder air of a September afternoon in the capital. Parker turned out to be not just a well-connected adventurer from a wealthy background, but a young man determined to raise the issue of climate change to a broader audience. While crossing the Antarctic ice from the continent’s coast to its pole, Parker and his co-explorer Doug Stoop will be carrying out vital scientific experiments to investigate the impact of global warming.\nDespite his youthful appearance, Parker is an experienced polar explorer. He grew up with an interest in the icy wastes and, even in his early teens, had a passion for protecting these last great wildernesses. That’s why he took advantage of the fact that his family was rich to finance trips to the Arctic and Antarctic. He wanted to see what was happening for himself, and to publicise the problems for the world to see.\nAs we finished our conversation, and he made his way back to the glass box, I wished him all the best. With luck, by the end of the year, he will have achieved his latest dream. So, in the end, what happened to Parker’s exhibition to the South Pole? Well, following a 560-kilometre trek on skis from the edge of Antarctica, the young man and his co-explorer Stoop reached their goal. It was the fastest human-powered trek from the coast to the South Pole, and Parker became the youngest man to ski to the Pole."
    ]
   },
   "questions": [
    {
     "n": 1,
     "explain": "approve of — одобрять.",
     "type": "single",
     "q": "The correct preposition",
     "ctx": [
      "To approve…"
     ],
     "options": [
      "about",
      "for",
      "of",
      "with"
     ],
     "answer": 2
    },
    {
     "n": 2,
     "explain": "turn off — выключить (свет).",
     "type": "single",
     "q": "The correct phrasal verb",
     "ctx": [
      "Don’t forget to turn … the light before you leave the work."
     ],
     "options": [
      "off",
      "up",
      "into",
      "over"
     ],
     "answer": 0
    },
    {
     "n": 3,
     "explain": "in practice — на практике.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "The app looks great, but ____ practice it’s fairly useless."
     ],
     "options": [
      "in",
      "to",
      "of",
      "at"
     ],
     "answer": 0
    },
    {
     "n": 4,
     "explain": "come up with = придумать, изобрести → invented.",
     "type": "single",
     "q": "Synonym to the word",
     "ctx": [
      "Newton came up with the theory of gravity in a garden."
     ],
     "options": [
      "studied",
      "published",
      "brought out",
      "invented"
     ],
     "answer": 3
    },
    {
     "n": 5,
     "explain": "come across — случайно найти.",
     "type": "single",
     "q": "The correct phrasal verb",
     "ctx": [
      "Find smth by accident"
     ],
     "options": [
      "come across",
      "come back",
      "come down with",
      "come up with"
     ],
     "answer": 0
    },
    {
     "n": 6,
     "explain": "over — через что-то высокое (мост над рекой).",
     "type": "single",
     "q": "The correct preposition",
     "ctx": [
      "He rode … the bridge above the river and turned right."
     ],
     "options": [
      "over",
      "past",
      "across",
      "along"
     ],
     "answer": 0
    },
    {
     "n": 7,
     "explain": "If only + Past Simple — сожаление о настоящем.",
     "type": "single",
     "q": "Appropriate situation",
     "ctx": [
      "If only I visited you more often!"
     ],
     "options": [
      "perfect",
      "present",
      "future",
      "past"
     ],
     "answer": 1
    },
    {
     "n": 8,
     "explain": "so + adjective (good) + that clause.",
     "type": "single",
     "q": "The correct structure",
     "ctx": [
      "She’s so good (that) she could be a professional."
     ],
     "options": [
      "so+noun+that clause",
      "so+adverb+that clause",
      "so+adjective+that clause",
      "so+verb+that clause"
     ],
     "answer": 2
    },
    {
     "n": 9,
     "explain": "in recent years — устойчивое выражение.",
     "type": "single",
     "q": "The correct preposition",
     "ctx": [
      "____ recent years"
     ],
     "options": [
      "on",
      "by",
      "in",
      "at"
     ],
     "answer": 2
    },
    {
     "n": 10,
     "explain": "the Moon — единственный объект → the.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "The Earth looks beautiful from ___ Moon."
     ],
     "options": [
      "a",
      "an",
      "the",
      "-"
     ],
     "answer": 2
    },
    {
     "n": 11,
     "explain": "multi- = много (multinational).",
     "type": "single",
     "q": "The meaning of multi-",
     "ctx": [],
     "options": [
      "more",
      "again",
      "three",
      "many"
     ],
     "answer": 3
    },
    {
     "n": 12,
     "explain": "Let’s …, shall we? — хвостик после Let’s.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "Let’s go shopping tomorrow, … ."
     ],
     "options": [
      "won’t you?",
      "did we?",
      "shall we?",
      "do you?"
     ],
     "answer": 2
    },
    {
     "n": 13,
     "explain": "for whom — предлог перед whom.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "The people for ___ this new housing development is planned are unhappy about the lack of public transport."
     ],
     "options": [
      "what",
      "whom",
      "where",
      "when"
     ],
     "answer": 1
    },
    {
     "n": 14,
     "explain": "Расписание → Present Simple: starts.",
     "type": "single",
     "q": "The correct verb",
     "ctx": [
      "The wood sculpting class … at 9 a.m."
     ],
     "options": [
      "starts",
      "start",
      "will start",
      "is starting"
     ],
     "answer": 0
    },
    {
     "n": 15,
     "explain": "used to + V — привычка в прошлом.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "I_____ play basketball every Saturday when I was a teenager."
     ],
     "options": [
      "use to",
      "used from",
      "used to",
      "used with"
     ],
     "answer": 2
    },
    {
     "n": 16,
     "explain": "promise (that) … would — обещать.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "Mum_____ she would pick me up at 4 pm."
     ],
     "options": [
      "promised",
      "explained",
      "invited",
      "wanted"
     ],
     "answer": 0
    },
    {
     "n": 17,
     "explain": "have to + be + V3: have to be built.",
     "type": "single",
     "q": "The correct passive form",
     "ctx": [
      "Jan has to build houses.",
      "Houses … by Jan."
     ],
     "options": [
      "have been built",
      "have built",
      "have to be built",
      "were built"
     ],
     "answer": 2
    },
    {
     "n": 18,
     "explain": "all of + pronoun (them).",
     "type": "single",
     "q": "The correct structure",
     "ctx": [
      "All of them had a good time."
     ],
     "options": [
      "all of+noun",
      "all of+adjective",
      "all of+pronoun",
      "all of+verb"
     ],
     "answer": 2
    },
    {
     "n": 19,
     "explain": "by far the worst — превосходная степень.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "He has several injures but his head hurts by far the worst."
     ],
     "options": [
      "positive",
      "superlative",
      "negative",
      "comparative"
     ],
     "answer": 1
    },
    {
     "n": 20,
     "explain": "Постоянные ситуации → Present Simple.",
     "type": "single",
     "q": "Permanent situations are described by",
     "ctx": [],
     "options": [
      "present continuous",
      "present perfect",
      "present perfect continuous",
      "present simple"
     ],
     "answer": 3
    },
    {
     "n": 21,
     "explain": "the chance to do something.",
     "type": "single",
     "q": "The correct form of the verb",
     "ctx": [
      "The course gave Maksat the chance … his writing skill."
     ],
     "options": [
      "to develop",
      "developing",
      "develop",
      "developed"
     ],
     "answer": 0
    },
    {
     "n": 22,
     "explain": "ago в косвенной речи → before.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "Ago in Reported speech"
     ],
     "options": [
      "the day before",
      "before",
      "then",
      "the next day"
     ],
     "answer": 1
    },
    {
     "n": 23,
     "explain": "see somebody do something (без to).",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "We saw a group of immigrants … the country for the first time."
     ],
     "options": [
      "enter",
      "to entering",
      "entered",
      "to enter"
     ],
     "answer": 0
    },
    {
     "n": 24,
     "explain": "tell somebody to do — приказ (command).",
     "type": "single",
     "q": "Tell is used for",
     "ctx": [],
     "options": [
      "suggestion",
      "advice",
      "apology",
      "command"
     ],
     "answer": 3
    },
    {
     "n": 25,
     "explain": "ask somebody to do — просьба (request).",
     "type": "single",
     "q": "Ask is used for",
     "ctx": [],
     "options": [
      "request",
      "order",
      "command",
      "suggestion"
     ],
     "answer": 0
    },
    {
     "n": 26,
     "explain": "Цель — первым и быстрее всех пройти Антарктиду на лыжах (рекорд).",
     "type": "single",
     "q": "The goal of Parker Liautaud was to… .",
     "ctx": [],
     "options": [
      "achieve the feat at the age of twenty",
      "become a significant figure in the world",
      "become a significant figure in the media",
      "break the record for skiing across Antarctica"
     ],
     "answer": 3,
     "passage": "p"
    },
    {
     "n": 27,
     "explain": "Он хотел привлечь внимание к изменению климата.",
     "type": "single",
     "q": "What was his motivation?",
     "ctx": [],
     "options": [
      "To desire of protecting the Earth.",
      "To raise awareness about climate change.",
      "To raise awareness about environment.",
      "To investigate the cause of global warming."
     ],
     "answer": 1,
     "passage": "p"
    },
    {
     "n": 28,
     "explain": "Внутри коробки температура была ниже нуля, как на полюсе.",
     "type": "single",
     "q": "The significance of the glass box full of snow was to … .",
     "ctx": [],
     "options": [
      "raise awareness about environment",
      "attract someone’s attention",
      "simulate the freezing conditions",
      "control outside temperature"
     ],
     "answer": 2,
     "passage": "p"
    },
    {
     "n": 29,
     "explain": "С юности он увлекался полярными экспедициями.",
     "type": "single",
     "q": "His experiences to the South and North Pole show cased… .",
     "ctx": [],
     "options": [
      "his skills and determination",
      "his contribution to the world",
      "his valuable knowledge",
      "his dedication to polar exploration"
     ],
     "answer": 3,
     "passage": "p"
    },
    {
     "n": 30,
     "explain": "Это был самый быстрый переход до Южного полюса.",
     "type": "single",
     "q": "What was the outcome of Parker Liautaud's expedition to the South Pole?",
     "ctx": [],
     "options": [
      "He didn’t achieve his goal.",
      "He reached the North Pole.",
      "He was the youngest to reach the North Pole.",
      "He achieved the fastest human-powered trek."
     ],
     "answer": 3,
     "passage": "p"
    },
    {
     "n": 31,
     "explain": "Impersonal: It is expected that…; personal: He is expected to…",
     "type": "match",
     "q": "Match to the following",
     "premises": [
      "Impersonal Passive",
      "Personal Passive"
     ],
     "options": [
      "People expect that he will win the contest.",
      "It is expected that he will win the contest.",
      "He is expected to win the contest.",
      "They say that he will win the contest."
     ],
     "answer": [
      [
       1
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 32,
     "explain": "It’s half past ten — безличное; What Jen loves… — cleft.",
     "type": "match",
     "q": "Match sentences to followings",
     "premises": [
      "It’s half past ten.",
      "What Jen loves most is going to the park."
     ],
     "options": [
      "impersonal",
      "interrogative",
      "cleft",
      "negative"
     ],
     "answer": [
      [
       0
      ],
      [
       2
      ]
     ]
    },
    {
     "n": 33,
     "explain": "good — прилагательное, well — наречие.",
     "type": "match",
     "q": "Match the followings",
     "premises": [
      "good",
      "well"
     ],
     "options": [
      "adverb",
      "pronoun",
      "adjective",
      "verb"
     ],
     "answer": [
      [
       2
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 34,
     "explain": "Меняющаяся ситуация → getting dark; постоянное состояние → live.",
     "type": "match",
     "q": "Match the verb tense",
     "premises": [
      "changing or developing situation",
      "permanent states"
     ],
     "options": [
      "It’s getting dark.",
      "We live in Astana.",
      "We are living in the hotel now.",
      "It is going to rain."
     ],
     "answer": [
      [
       0
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 35,
     "explain": "It wasn’t John who… — cleft; It looks like… — безличное.",
     "type": "match",
     "q": "Match sentences to the types",
     "premises": [
      "It wasn’t John who saw an opera last night.",
      "It looks like John is going to be late."
     ],
     "options": [
      "impersonal",
      "cleft sentence",
      "interrogative",
      "exclamation"
     ],
     "answer": [
      [
       1
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 36,
     "explain": "Zero Conditional — общий факт: If + Present, Present. (Платформа засчитала этот вопрос на 1 из 2 баллов, вариант General Conditional скорее всего лишний.)",
     "type": "multi",
     "q": "The following sentence is/are",
     "ctx": [
      "If I stay up late, I feel awful the next day."
     ],
     "options": [
      "Zero Conditional",
      "Third Conditional",
      "First Conditional",
      "General Conditional",
      "Mixed Conditional",
      "Second Conditional"
     ],
     "answer": [
      0
     ]
    },
    {
     "n": 37,
     "explain": "Неисчисляемые: milk, sugar, rice.",
     "type": "multi",
     "q": "Uncountable noun(s)",
     "ctx": [],
     "options": [
      "Onion",
      "Milk",
      "Egg",
      "Banana",
      "Sugar",
      "Rice"
     ],
     "answer": [
      1,
      4,
      5
     ]
    },
    {
     "n": 38,
     "explain": "If only / I wish + Past Perfect — сожаление о прошлом.",
     "type": "multi",
     "q": "The correct option (s)",
     "ctx": [],
     "options": [
      "If only I hadn’t lied to my friends.",
      "I wish I’ll make money.",
      "If only I don’t miss the party.",
      "I wish I can speak French.",
      "I wish I had listened to his suggestions.",
      "If only I’ll visit more often."
     ],
     "answer": [
      0,
      4
     ]
    },
    {
     "n": 39,
     "explain": "Present Simple: zero conditional и постоянные ситуации.",
     "type": "multi",
     "q": "The correct option(s)",
     "ctx": [
      "Present simple is used"
     ],
     "options": [
      "happening now",
      "temporary situations",
      "zero conditional",
      "in the near future",
      "developing situations",
      "permanent situations"
     ],
     "answer": [
      2,
      5
     ]
    },
    {
     "n": 40,
     "explain": "По карте: парк на западе, железная дорога рядом с центром, река проходит через город.",
     "type": "multi",
     "q": "True statement(s) according to the map",
     "ctx": [],
     "image": "map_test5.png",
     "options": [
      "Housing estate is far from the line.",
      "Golf course and park are in the west.",
      "Railway line is close to the city centre.",
      "River runs through the town.",
      "Industrial estate is next to golf park.",
      "There is no access to the city centre."
     ],
     "answer": [
      1,
      2,
      3
     ]
    }
   ]
  },
  {
   "id": "mt6",
   "title": "Пробный тест 6",
   "subtitle": "Формат ЕНТ",
   "passages": {
    "p": [
     "How useful is travelling",
     "Travelling has long been considered a leisure activity, but it is much more than just visiting new places. It provides a powerful means for personal growth and learning. First and foremost, travelling broadens one's perspective. When individuals immerse themselves in new cultures and environments, they gain a deeper understanding of diverse lifestyles, traditions, and viewpoints. This exposure often challenges preconceived notions and promotes empathy and open-mindedness.\nAdditionally, travelling helps develop problem-solving and adaptability skills. Being in a foreign environment can present unexpected situations, from navigating transportation in a new city to dealing with language barriers. Such experiences teach travelers to think quickly and find creative solutions, enhancing their resilience and confidence. Moreover, these challenges often become memorable stories and valuable life lessons.\nBeyond personal development, travelling can be a gateway to self-discovery. Time spent away from familiar surroundings allows individuals to reflect on their lives, aspirations, and priorities. They may discover new hobbies or interests, such as photography or gastronomy, or even decide on new career paths inspired by what they experience abroad.\nFinally, travelling fosters social connections which is indeed vital. Meeting people from different backgrounds, whether fellow travelers or locals, often results in meaningful friendships and professional networks. These connections can enrich a person's social and professional life long after the trip is over. In essence, travelling is a multifaceted experience that transforms individuals by broadening their perspectives, enhancing skills, fostering self-discovery, and building relationships."
    ]
   },
   "questions": [
    {
     "n": 1,
     "explain": "such + a/an + adjective + noun.",
     "type": "single",
     "q": "Complete the sentence with correct word",
     "ctx": [
      "Ainur is ... an intelligent student in the group."
     ],
     "options": [
      "only",
      "what",
      "one",
      "such"
     ],
     "answer": 3
    },
    {
     "n": 2,
     "explain": "confused — растерянный, запутавшийся.",
     "type": "single",
     "q": "The right variant of the word",
     "ctx": [
      "He was ... because the map of the city was too hard to understand."
     ],
     "options": [
      "confused",
      "bored",
      "lucky",
      "shy"
     ],
     "answer": 0
    },
    {
     "n": 3,
     "explain": "All + существительное во мн. числе; each/every — с ед. числом.",
     "type": "single",
     "q": "The correct determiner",
     "ctx": [
      "... children deserve encouragement."
     ],
     "options": [
      "Each",
      "Every",
      "All",
      "None"
     ],
     "answer": 2
    },
    {
     "n": 4,
     "explain": "concentrate on — сосредоточиться на.",
     "type": "single",
     "q": "The correct dependent preposition",
     "ctx": [
      "I can't ... my work with all that noise."
     ],
     "options": [
      "interested in",
      "complain about",
      "concentrate on",
      "aware of"
     ],
     "answer": 2
    },
    {
     "n": 5,
     "explain": "in its path — на своём пути.",
     "type": "single",
     "q": "The correct preposition",
     "ctx": [
      "The tsunami destroyed everything ... its path."
     ],
     "options": [
      "at",
      "for",
      "in",
      "of"
     ],
     "answer": 2
    },
    {
     "n": 6,
     "explain": "as + прилагательное + as: supportive.",
     "type": "single",
     "q": "The correct variant",
     "ctx": [
      "Be as ... as possible towards kids."
     ],
     "options": [
      "supported",
      "support",
      "supporter",
      "supportive"
     ],
     "answer": 3
    },
    {
     "n": 7,
     "explain": "Farm life — ед. число, общий факт → starts.",
     "type": "single",
     "q": "Complete the sentence",
     "ctx": [
      "Farm life ... early."
     ],
     "options": [
      "start",
      "starts",
      "have started",
      "starting"
     ],
     "answer": 1
    },
    {
     "n": 8,
     "explain": "though в конце предложения = однако.",
     "type": "single",
     "q": "Suitable conjunction",
     "ctx": [
      "It was raining heavily. The game took place, ... ."
     ],
     "options": [
      "while",
      "despite",
      "in spite",
      "though"
     ],
     "answer": 3
    },
    {
     "n": 9,
     "explain": "Исчисляемое в ед. числе в отрицании → a keyboard.",
     "type": "single",
     "q": "Correct article",
     "ctx": [
      "This computer hasn't got ... keyboard."
     ],
     "options": [
      "zero",
      "some",
      "a",
      "an"
     ],
     "answer": 2
    },
    {
     "n": 10,
     "explain": "dis- + agree + -ment → disagreement.",
     "type": "single",
     "q": "Noun with prefix",
     "ctx": [],
     "options": [
      "arragement",
      "apperance",
      "disagreement",
      "relationship"
     ],
     "answer": 2
    },
    {
     "n": 11,
     "explain": "accidents — мн. число → are caused.",
     "type": "single",
     "q": "The correct passive",
     "ctx": [
      "Many accidents ... ... by dangerous driving."
     ],
     "options": [
      "is caused",
      "are caused",
      "were cause",
      "was caused"
     ],
     "answer": 1
    },
    {
     "n": 12,
     "explain": "Отрицательный приказ → told us not to.",
     "type": "single",
     "q": "The correct form of the verb",
     "ctx": [
      "\"Don't touch\" he said to us. He ... ... touch."
     ],
     "options": [
      "told us not to",
      "said us didn't",
      "told us don't",
      "said us not"
     ],
     "answer": 0
    },
    {
     "n": 13,
     "explain": "when — для времени.",
     "type": "single",
     "q": "In relative clauses we use WHEN for",
     "ctx": [],
     "options": [
      "people",
      "time",
      "reason",
      "place"
     ],
     "answer": 1
    },
    {
     "n": 14,
     "explain": "Third Conditional: в реальности всё наоборот → написал и встретил.",
     "type": "single",
     "q": "The correct explanation",
     "ctx": [
      "If I hadn't texted him, I wouldn't have met him on time."
     ],
     "options": [
      "I texted him and I didn't meet him.",
      "I didn't text him and I didn't meet him.",
      "I texted him and I met him.",
      "I didn't text him and I met him."
     ],
     "answer": 2
    },
    {
     "n": 15,
     "explain": "she + doesn't + V; двойное отрицание недопустимо.",
     "type": "single",
     "q": "The correct negative sentence",
     "ctx": [],
     "options": [
      "I not get up early at the weekend.",
      "He don't go to football on Mondays.",
      "She doesn't eat sea food.",
      "They don't walk to school never."
     ],
     "answer": 2
    },
    {
     "n": 16,
     "explain": "В косвенном вопросе прямой порядок слов: where the bank is.",
     "type": "single",
     "q": "The correct sentence in the Reported Speech",
     "ctx": [],
     "options": [
      "Could you tell me where the nearest bank is?",
      "I wonder where are my keys.",
      "Do you know what is the latest news?",
      "She wants to know how can she get to the airport."
     ],
     "answer": 0
    },
    {
     "n": 17,
     "explain": "goose — geese.",
     "type": "single",
     "q": "Irregular plural",
     "ctx": [],
     "options": [
      "sport",
      "goose",
      "boy",
      "video"
     ],
     "answer": 1
    },
    {
     "n": 18,
     "explain": "apart from = except for.",
     "type": "single",
     "q": "The right synonymous expression",
     "ctx": [
      "Everyone in the class laughed apart from the teacher."
     ],
     "options": [
      "notwithstanding",
      "without",
      "unless",
      "except for"
     ],
     "answer": 3
    },
    {
     "n": 19,
     "explain": "В отрицании → any.",
     "type": "single",
     "q": "The correct option",
     "ctx": [
      "We didn't buy ... flowers."
     ],
     "options": [
      "some",
      "no",
      "none",
      "any"
     ],
     "answer": 3
    },
    {
     "n": 20,
     "explain": "by herself — одна, сама.",
     "type": "single",
     "q": "The right variant",
     "ctx": [
      "The princess lived in that huge castle ... herself."
     ],
     "options": [
      "in",
      "on",
      "by",
      "with"
     ],
     "answer": 2
    },
    {
     "n": 21,
     "explain": "sunlight = sun + light (существительное); остальные — прилагательные или словосочетание.",
     "type": "single",
     "q": "Compound noun",
     "ctx": [],
     "options": [
      "well-known",
      "old-fashioned",
      "sunlight",
      "fresh food"
     ],
     "answer": 2
    },
    {
     "n": 22,
     "explain": "Let’s … → suggest + -ing.",
     "type": "single",
     "q": "The correct sentence in the Reported speech",
     "ctx": [
      "\"Let's raise some money for charity\" she said."
     ],
     "options": [
      "She suggested raising some money for charity.",
      "She complained about raising some money for charity.",
      "She refused to raise money for charity.",
      "She raised some money for charity."
     ],
     "answer": 0
    },
    {
     "n": 23,
     "explain": "when — время.",
     "type": "single",
     "q": "Relative pronoun is for",
     "ctx": [
      "Summer is the season when I go on holiday."
     ],
     "options": [
      "possession",
      "reason",
      "time",
      "place"
     ],
     "answer": 2
    },
    {
     "n": 24,
     "explain": "Present Perfect Continuous → Past Perfect Continuous.",
     "type": "single",
     "q": "The correct Reported speech",
     "ctx": [
      "\"I've been working all morning\" said Aisana."
     ],
     "options": [
      "Aisana said that she had been working all morning.",
      "Aisana said that she had working all morning.",
      "Aisana says that she had been worked all morning.",
      "Aisana said that she has been working all morning."
     ],
     "answer": 0
    },
    {
     "n": 25,
     "explain": "others — другие (без существительного).",
     "type": "single",
     "q": "Correct determiner",
     "ctx": [
      "Two of my friends want to go to the theatre but ... wanted to go to the cinema."
     ],
     "options": [
      "another",
      "every",
      "others",
      "each"
     ],
     "answer": 2
    },
    {
     "n": 26,
     "explain": "Весь текст о пользе путешествий.",
     "type": "single",
     "q": "The text is mainly about ... of travelling.",
     "ctx": [],
     "options": [
      "challenges",
      "demerits",
      "benefits",
      "difficulties"
     ],
     "answer": 2,
     "passage": "p"
    },
    {
     "n": 27,
     "explain": "1-й абзац: travelling broadens one’s perspective.",
     "type": "single",
     "q": "Understanding other cultures is an example of the benefit-...",
     "ctx": [],
     "options": [
      "broadening one's outlook",
      "social communication",
      "problem-solving",
      "adaptability skills"
     ],
     "answer": 0,
     "passage": "p"
    },
    {
     "n": 28,
     "explain": "2-й абзац: problem-solving and adaptability, creative solutions.",
     "type": "single",
     "q": "The text says, dealing with difficulties of a foreign language can improve one's ...",
     "ctx": [],
     "options": [
      "social skills and interaction",
      "creative and adaptability skills",
      "communication skills",
      "physical fitness"
     ],
     "answer": 1,
     "passage": "p"
    },
    {
     "n": 29,
     "explain": "3-й абзац: self-discovery.",
     "type": "single",
     "q": "Time spent travelling can mainly improve one's ...",
     "ctx": [],
     "options": [
      "technical skills",
      "critical thinking",
      "knowledge of oneself",
      "self-defense"
     ],
     "answer": 2,
     "passage": "p"
    },
    {
     "n": 30,
     "explain": "4-й абзац: social connections, which is indeed vital.",
     "type": "single",
     "q": "The text mentions ... as a crucial merit of travelling.",
     "ctx": [],
     "options": [
      "acquiring new contacts",
      "gaining linguistic skills",
      "printing travel photos",
      "comparing cultures"
     ],
     "answer": 0,
     "passage": "p"
    },
    {
     "n": 31,
     "explain": "since + длительность → Present Perfect Continuous; результат → Present Perfect.",
     "type": "match",
     "q": "Match the correct tenses",
     "premises": [
      "We have been working on it since September.",
      "I have done my part of the project."
     ],
     "options": [
      "Present Perfect",
      "Present Perfect Continuous",
      "Future Continuous",
      "Past Simple"
     ],
     "answer": [
      [
       1
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 32,
     "explain": "was being recorded — Past Continuous Passive; has been postponed — Present Perfect Passive.",
     "type": "match",
     "q": "Match appropriate passive forms",
     "premises": [
      "Past continuous",
      "Present Perfect"
     ],
     "options": [
      "The meeting has been postponed.",
      "Someone was cleaning the room when I arrived.",
      "I didn't realise that our conversation was being recorded.",
      "It had been cleaned on Monday by teachers."
     ],
     "answer": [
      [
       2
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 33,
     "explain": "a great deal of + неисчисляемое; a couple of + мн. число.",
     "type": "match",
     "q": "Match the correct quantifier to the sentence",
     "premises": [
      "These games take up ... of computer's memory.",
      "... my friends don't play computer games."
     ],
     "options": [
      "a couple of",
      "a great deal",
      "every deal",
      "each couple"
     ],
     "answer": [
      [
       1
      ],
      [
       0
      ]
     ]
    },
    {
     "n": 34,
     "explain": "needs to be + V3; lose time + -ing.",
     "type": "match",
     "q": "Match the correct verbs with the sentences",
     "premises": [
      "The coffee maker needs to be ... .",
      "They lost a lot of time ... the problems with the computer network."
     ],
     "options": [
      "repair",
      "repairing",
      "done repair",
      "repaired"
     ],
     "answer": [
      [
       3
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 35,
     "explain": "shall → would в косвенной речи; where to keep — инфинитив после вопросительного слова.",
     "type": "match",
     "q": "Match the correct variant",
     "premises": [
      "Where shall we go for it? She asked where ... it.",
      "Where can I keep it? She asked where ... it."
     ],
     "options": [
      "we would go for",
      "to keep",
      "can she keep",
      "we shall go for"
     ],
     "answer": [
      [
       0
      ],
      [
       1
      ]
     ]
    },
    {
     "n": 36,
     "explain": "Нужно вопросительное слово-дополнение: what, who, which.",
     "type": "multi",
     "q": "The correct variant(s)",
     "ctx": [
      "... did you see in the cave?"
     ],
     "options": [
      "Why not",
      "Which",
      "What",
      "Whose",
      "Where",
      "Who"
     ],
     "answer": [
      1,
      2,
      5
     ]
    },
    {
     "n": 37,
     "explain": "don’t need to / don’t have to + V; ought to, has to (he), must без to.",
     "type": "multi",
     "q": "Complete the sentence",
     "ctx": [
      "You ... lose weight."
     ],
     "options": [
      "ought",
      "don't need to",
      "has to",
      "don't have to",
      "must to",
      "shouldn't to"
     ],
     "answer": [
      1,
      3
     ]
    },
    {
     "n": 38,
     "explain": "Времени: as long as, every time, the moment that; whereas — контраст, provided that — условие.",
     "type": "multi",
     "q": "Correct time clause(s)",
     "ctx": [],
     "options": [
      "as long as",
      "whereas",
      "every time",
      "the moment that",
      "if only",
      "provided that"
     ],
     "answer": [
      0,
      2,
      3
     ]
    },
    {
     "n": 39,
     "explain": "remember и stop употребляются и с -ing, и с to (с разным смыслом).",
     "type": "multi",
     "q": "Underlined verb(s) is/are followed both by gerund and to infinitive",
     "ctx": [
      "I promised not to tell your secret.",
      "I remember meeting you at Miras's party.",
      "Maksat often pretends to be ill.",
      "Stop laughing at me!",
      "I'm fed up with doing housework.",
      "I'm looking forward to seeing my friends."
     ],
     "options": [
      "promised",
      "remember",
      "pretends",
      "Stop",
      "fed up with",
      "looking forward to"
     ],
     "answer": [
      1,
      3
     ]
    },
    {
     "n": 40,
     "explain": "Записаться нужно до пятничного обеда, иначе занятия выберут за них.",
     "type": "multi",
     "q": "The notice board gives information",
     "ctx": [
      "Activity School Notice Board: \"Please sign up for next week's afternoon activities before Friday lunchtime. If you don't do this, we will select activities for you.\""
     ],
     "options": [
      "They will have to work in the afternoons next week.",
      "If they don't choose, the activities will be selected for them.",
      "They will be available to choose the activities after Friday.",
      "The next week's activities should be chosen this Friday.",
      "They won't be available to sign up next week.",
      "They have a chance to make decision the whole Friday."
     ],
     "answer": [
      1,
      3
     ]
    }
   ]
  }
 ]
};
