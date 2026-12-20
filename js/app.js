// ===================== data =====================
const WORDS = [
 {id:'w01',kana:'どうやって きましたか',kanji:'どうやって来ましたか',en:'How did you get here?',ex:'えきから どうやって きましたか。',exEn:'How did you get here from the station?',wrote:'どやってきましたか'},
 {id:'w02',kana:'できましたか',kanji:'出来ましたか',en:'Is it done? / Were you able to?',ex:'しゅくだいは できましたか。',exEn:'Is your homework done?',wrote:'できましたが',note:'か makes it a question. できましたが means "it\'s done, but…".'},
 {id:'w03',kana:'おかいけい',kanji:'お会計',en:'the bill, the check',ex:'あの、おかいけい おねがいします。',exEn:'Excuse me, the check please.',wrote:'あのおかい',guess:true},
 {id:'w04',kana:'つかれました',kanji:'疲れました',en:'I\'m tired',ex:'きょうは とても つかれました。',exEn:'I\'m really tired today.',wrote:'れました',guess:true},
 {id:'w05',kana:'おりて',kanji:'降りて',en:'get off (a train/bus) and…',form:'dictionary: おりる · て-form: おりて',ex:'つぎの えきで おりて ください。',exEn:'Please get off at the next station.',wrote:'こわりて',guess:true},
 {id:'w06',kana:'きれい',kanji:'綺麗',en:'pretty; clean',ex:'きれいな へやですね。',exEn:'What a nice, clean room.'},
 {id:'w07',kana:'このかた',kanji:'この方',en:'this person (polite)',ex:'このかたは たなかさんです。',exEn:'This is Mr. Tanaka.'},
 {id:'w08',kana:'どちら',kanji:'',en:'which one; where (polite)',ex:'おくには どちらですか。',exEn:'Which country are you from?'},
 {id:'w09',kana:'あっち',kanji:'',en:'over there (casual)',ex:'トイレは あっちです。',exEn:'The toilet is over there.'},
 {id:'w10',kana:'だけ',kanji:'',en:'only, just',ex:'みずだけ ください。',exEn:'Just water, please.'},
 {id:'w11',kana:'もう',kanji:'',en:'already; (one) more',ex:'もう おわりました。',exEn:'It\'s already finished.'},
 {id:'w12',kana:'あのかた',kanji:'あの方',en:'that person over there (polite)',ex:'あのかたは どなたですか。',exEn:'Who is that person?'},
 {id:'w13',kana:'みせ',kanji:'店',en:'shop, store',ex:'この みせは やすいです。',exEn:'This shop is cheap.'},
 {id:'w14',kana:'ふって',kanji:'降って',en:'falling (rain, snow)',form:'dictionary: ふる · て-form: ふって',ex:'あめが ふって います。',exEn:'It\'s raining.'},
 {id:'w15',kana:'わたって',kanji:'渡って',en:'cross (and…)',form:'dictionary: わたる · て-form: わたって',ex:'はしを わたって ください。',exEn:'Please cross the bridge.'},
 {id:'w16',kana:'ちず',kanji:'地図',en:'map',ex:'ちずを かいて ください。',exEn:'Please draw a map.'},
 {id:'w17',kana:'かど',kanji:'角',en:'corner',ex:'つぎの かどを みぎに まがって ください。',exEn:'Turn right at the next corner.'},
 {id:'w18',kana:'しんごう',kanji:'信号',en:'traffic light',ex:'しんごうを わたって ください。',exEn:'Cross at the traffic light.'},
 {id:'w19',kana:'ぎんこう',kanji:'銀行',en:'bank',ex:'ぎんこうは どこですか。',exEn:'Where is the bank?'},
 {id:'w20',kana:'きて',kanji:'来て',en:'come (and…)',form:'dictionary: くる · て-form: きて',ex:'あした きて ください。',exEn:'Please come tomorrow.'},
 {id:'w21',kana:'それ',kanji:'',en:'that (near you)',ex:'それは なんですか。',exEn:'What is that?',wrote:'ぞれ'},
 {id:'w22',kana:'こっち',kanji:'',en:'this way, over here (casual)',ex:'こっちに きて ください。',exEn:'Come over here.'},
 {id:'w23',kana:'いや',kanji:'嫌',en:'unpleasant; no way',ex:'あめは いやです。',exEn:'I don\'t like rain.'},
 {id:'w24',kana:'りっぱ',kanji:'立派',en:'splendid, impressive',ex:'りっぱな たてものですね。',exEn:'What an impressive building.'},
 {id:'w25',kana:'たいへん',kanji:'大変',en:'tough, hard; very',ex:'しごとは たいへんです。',exEn:'Work is tough.'},
 {id:'w26',kana:'きたない',kanji:'汚い',en:'dirty, messy',ex:'へやが きたないです。',exEn:'The room is messy.'},
 {id:'w27',kana:'ところ',kanji:'所',en:'place',ex:'しずかな ところですね。',exEn:'It\'s a quiet place.'},
 {id:'w28',kana:'こわい',kanji:'怖い',en:'scary',ex:'この えいがは こわいです。',exEn:'This movie is scary.'},
 {id:'w29',kana:'たかい',kanji:'高い',en:'expensive; tall, high',ex:'この かばんは たかいです。',exEn:'This bag is expensive.'},
 {id:'w30',kana:'さびしい',kanji:'寂しい',en:'lonely',ex:'ひとりで さびしいです。',exEn:'I\'m lonely on my own.'},
 {id:'w31',kana:'かなしい',kanji:'悲しい',en:'sad',ex:'かなしい えいがでした。',exEn:'It was a sad movie.'},
 {id:'w32',kana:'おわりました',kanji:'終わりました',en:'finished, ended',ex:'しごとが おわりました。',exEn:'Work is finished.'},
 {id:'w33',kana:'あまり',kanji:'',en:'not very (with a negative)',ex:'あまり たかくないです。',exEn:'It\'s not very expensive.'},
 {id:'w34',kana:'おおぜい',kanji:'大勢',en:'lots of people',ex:'ひとが おおぜい います。',exEn:'There are lots of people.'},
 {id:'w35',kana:'だいたい',kanji:'大体',en:'about; mostly',ex:'だいたい ごふんです。',exEn:'It\'s about five minutes.'},
 {id:'w36',kana:'おくります',kanji:'送ります',en:'send; see someone off',ex:'にもつを おくります。',exEn:'I\'ll send a package.'},
 {id:'w37',kana:'つまらない',kanji:'',en:'boring',ex:'この ほんは つまらないです。',exEn:'This book is boring.'},
 {id:'w38',kana:'まじめではない',kanji:'真面目ではない',en:'not serious',ex:'かれは まじめではないです。',exEn:'He isn\'t serious.'},
 {id:'w39',kana:'あがる',kanji:'上がる',en:'go up; come in (to a home)',ex:'どうぞ、あがって ください。',exEn:'Please, come on in.'},
 {id:'w40',kana:'とき',kanji:'時',en:'when; time',ex:'ひまな とき、なにを しますか。',exEn:'What do you do when you\'re free?'},
 {id:'w41',kana:'だします',kanji:'出します',en:'take out; send; hand in',ex:'てがみを だします。',exEn:'I\'ll send a letter.'},
 {id:'w42',kana:'とります',kanji:'取ります・撮ります',en:'take; take (a photo)',ex:'しゃしんを とります。',exEn:'I\'ll take a photo.'},
 {id:'w43',kana:'ぬぎます',kanji:'脱ぎます',en:'take off (shoes, clothes)',ex:'くつを ぬぎます。',exEn:'I take off my shoes.',wrote:'めぎます',guess:true},
 {id:'w44',kana:'けします',kanji:'消します',en:'turn off; erase',ex:'でんきを けします。',exEn:'I turn off the light.'},
 {id:'w45',kana:'でんき',kanji:'電気',en:'electricity; the light(s)',ex:'でんきを つけて ください。',exEn:'Please turn on the light.'},
 {id:'w46',kana:'まち',kanji:'町',en:'town; neighborhood',ex:'わたしの まちは しずかです。',exEn:'My town is quiet.'},
 {id:'w47',kana:'きゅうじつ',kanji:'休日',en:'holiday, day off',ex:'休日は、家ですごす。',exKana:'きゅうじつは、いえで すごす。',exEn:'On my days off, I stay home.'},
 {id:'w48',kana:'にちべい',kanji:'日米',en:'Japan and the US',ex:'日米の同盟がむすばれる。',exKana:'にちべいの どうめいが むすばれる。',exEn:'A Japan–US alliance is formed.'},
 {id:'w49',kana:'にっこう',kanji:'日光',en:'sunlight',ex:'外に出て、日光をあびる。',exKana:'そとに でて、にっこうを あびる。',exEn:'I go outside and soak up the sun.'},
 {id:'w50',kana:'とおかかん',kanji:'十日間',en:'ten days',ex:'夏休みは十日間ある。',exKana:'なつやすみは とおかかん ある。',exEn:'Summer vacation is ten days long.'},
 {id:'w51',kana:'あした',kanji:'明日',en:'tomorrow',ex:'明日は雨が降りそうだ。',exKana:'あしたは あめが ふりそうだ。',exEn:'It looks like it will rain tomorrow.'},
 {id:'w52',kana:'きゅうじつは、いえで すごす。',kanji:'休日は、家ですごす。',en:'On my days off, I stay home.'},
 {id:'w53',kana:'にちべいの どうめいが むすばれる。',kanji:'日米の同盟がむすばれる。',en:'A Japan–US alliance is formed.'},
 {id:'w54',kana:'そとに でて、にっこうを あびる。',kanji:'外に出て、日光をあびる。',en:'I go outside and soak up the sun.'},
 {id:'w55',kana:'なつやすみは とおかかん ある。',kanji:'夏休みは十日間ある。',en:'Summer vacation is ten days long.'},
 {id:'w56',kana:'あしたは あめが ふりそうだ。',kanji:'明日は雨が降りそうだ。',en:'It looks like it will rain tomorrow.'},
 {id:'w57',kana:'いえ',kanji:'家',en:'house, home',ex:'いえに かえります。',exEn:'I\'m going home.'},
 {id:'w58',kana:'すごす',kanji:'過ごす',en:'spend (time)',ex:'しゅうまつは かぞくと すごす。',exEn:'I spend weekends with my family.'},
 {id:'w59',kana:'どうめい',kanji:'同盟',en:'alliance',ex:'ふたつの くにが どうめいを むすんだ。',exEn:'The two countries formed an alliance.'},
 {id:'w60',kana:'むすばれる',kanji:'結ばれる',en:'be tied; be formed (a pact); be joined',ex:'ふたりは けっこんで むすばれた。',exEn:'The two were joined in marriage.'},
 {id:'w61',kana:'そと',kanji:'外',en:'outside',ex:'そとは さむいです。',exEn:'It\'s cold outside.'},
 {id:'w62',kana:'でて',kanji:'出て',en:'go out, leave (and…)',form:'dictionary: でる · て-form: でて',ex:'へやを でて ください。',exEn:'Please leave the room.'},
 {id:'w63',kana:'あびる',kanji:'浴びる',en:'bathe in; take (a shower); soak up (the sun)',ex:'あさ シャワーを あびる。',exEn:'I take a shower in the morning.'},
 {id:'w64',kana:'なつやすみ',kanji:'夏休み',en:'summer vacation',ex:'なつやすみに うみへ いきます。',exEn:'I\'m going to the sea for summer vacation.'},
 {id:'w65',kana:'ある',kanji:'',en:'there is (things); have',ex:'つくえの うえに ほんが あります。',exEn:'There\'s a book on the desk.'},
 {id:'w66',kana:'あめ',kanji:'雨',en:'rain',ex:'きょうは あめです。',exEn:'It\'s rainy today.'},
 {id:'w67',kana:'ふりそう',kanji:'降りそう',en:'looks like it will fall (rain, snow)',ex:'ゆきが ふりそうです。',exEn:'It looks like it will snow.'},
 {id:'w68',kana:'げつようび',kanji:'月曜日',en:'Monday',ex:'月曜日にプールで泳ぐ。',exKana:'げつようびに プールで およぐ。',exEn:'I swim in the pool on Monday.'},
 {id:'w69',kana:'いちがつ',kanji:'一月',en:'January',ex:'一月の天気をよそくする。',exKana:'いちがつの てんきを よそくする。',exEn:'I forecast the weather for January.'},
 {id:'w70',kana:'ひとつき',kanji:'一月',en:'one month',ex:'一月先の予定を決める。',exKana:'ひとつきさきの よていを きめる。',exEn:'I set my plans a month ahead.'},
 {id:'w71',kana:'こんげつ',kanji:'今月',en:'this month',ex:'今月の売上を計算する。',exKana:'こんげつの うりあげを けいさんする。',exEn:'I calculate this month\'s sales.'},
 {id:'w72',kana:'つきみ',kanji:'月見',en:'moon viewing',ex:'庭で月見をする。',exKana:'にわで つきみを する。',exEn:'We enjoy viewing the moon in the garden.'},
 {id:'w73',kana:'しょうがつ',kanji:'正月',en:'New Year (holidays)',ex:'正月は家族で過ごす。',exKana:'しょうがつは かぞくで すごす。',exEn:'I spend New Year with my family.'},
 {id:'w74',kana:'げつようびに プールで およぐ。',kanji:'月曜日にプールで泳ぐ。',en:'I swim in the pool on Monday.'},
 {id:'w75',kana:'いちがつの てんきを よそくする。',kanji:'一月の天気をよそくする。',en:'I forecast the weather for January.'},
 {id:'w76',kana:'ひとつきさきの よていを きめる。',kanji:'一月先の予定を決める。',en:'I set my plans a month ahead.'},
 {id:'w77',kana:'こんげつの うりあげを けいさんする。',kanji:'今月の売上を計算する。',en:'I calculate this month\'s sales.'},
 {id:'w78',kana:'にわで つきみを する。',kanji:'庭で月見をする。',en:'We enjoy viewing the moon in the garden.'},
 {id:'w79',kana:'しょうがつは かぞくで すごす。',kanji:'正月は家族で過ごす。',en:'I spend New Year with my family.'},
 {id:'w80',kana:'プール',kanji:'',en:'swimming pool',ex:'なつは プールに いきます。',exEn:'I go to the pool in summer.'},
 {id:'w81',kana:'およぐ',kanji:'泳ぐ',en:'swim',ex:'うみで およぐのが すきです。',exEn:'I like swimming in the sea.'},
 {id:'w82',kana:'てんき',kanji:'天気',en:'weather',ex:'きょうは いい てんきですね。',exEn:'Nice weather today, isn\'t it?'},
 {id:'w83',kana:'よそくする',kanji:'予測する',en:'predict, forecast',ex:'けっかを よそくするのは むずかしい。',exEn:'It\'s hard to predict the result.'},
 {id:'w84',kana:'さき',kanji:'先',en:'ahead; future; first',ex:'さきに いって ください。',exEn:'Please go ahead.'},
 {id:'w85',kana:'よてい',kanji:'予定',en:'plan, schedule',ex:'あしたの よていは なんですか。',exEn:'What are your plans for tomorrow?'},
 {id:'w86',kana:'きめる',kanji:'決める',en:'decide, set',ex:'りょこうの ひを きめる。',exEn:'I set the date for the trip.'},
 {id:'w87',kana:'うりあげ',kanji:'売上',en:'sales (amount)',ex:'こんしゅうは うりあげが いいです。',exEn:'Sales are good this week.'},
 {id:'w88',kana:'けいさんする',kanji:'計算する',en:'calculate',ex:'でんたくで けいさんする。',exEn:'I calculate it with a calculator.'},
 {id:'w89',kana:'にわ',kanji:'庭',en:'garden, yard',ex:'にわに はなが さいて います。',exEn:'Flowers are blooming in the garden.'},
 {id:'w90',kana:'かぞく',kanji:'家族',en:'family',ex:'かぞくは よにんです。',exEn:'There are four people in my family.'},
 {id:'w91',kana:'もくようび',kanji:'木曜日',en:'Thursday',ex:'もくようびに あいましょう。',exEn:'Let\'s meet on Thursday.'},
 {id:'w92',kana:'にちようび',kanji:'日曜日',en:'Sunday',ex:'にちようびは やすみです。',exEn:'Sunday is my day off.'},
 {id:'w93',kana:'かようび',kanji:'火曜日',en:'Tuesday',ex:'かようびに びょういんへ いきます。',exEn:'I\'m going to the hospital on Tuesday.'},
 {id:'w94',kana:'すいようび',kanji:'水曜日',en:'Wednesday',ex:'すいようびは いそがしいです。',exEn:'I\'m busy on Wednesday.'},
 {id:'w95',kana:'きんようび',kanji:'金曜日',en:'Friday',ex:'きんようびの よる、のみに いきましょう。',exEn:'Let\'s go for a drink on Friday night.'},
 {id:'w96',kana:'どようび',kanji:'土曜日',en:'Saturday',ex:'どようびに かいものを します。',exEn:'I go shopping on Saturday.'},
 {id:'w97',kana:'パーティー',kanji:'',en:'party',ex:'どようびの パーティーに いきます。',exEn:'I\'m going to the party on Saturday.'},
 {id:'w98',kana:'おんな',kanji:'女',en:'woman; female',ex:'あの おんなの ひとは だれですか。',exEn:'Who is that woman?'},
 {id:'w99',kana:'おとこ',kanji:'男',en:'man; male',ex:'おとこの こが ふたり います。',exEn:'There are two boys.'},
 {id:'w100',kana:'いくつ',kanji:'',en:'how many; how old',ex:'りんごは いくつ ありますか。',exEn:'How many apples are there?'},
 {id:'w101',kana:'おいくつですか',kanji:'',en:'How old are you? (polite)',ex:'しつれいですが、おいくつですか。',exEn:'Excuse me for asking, but how old are you?'},
 {id:'w102',kana:'つめたい',kanji:'冷たい',en:'cold (to the touch); cold (person)',ex:'この みずは つめたいです。',exEn:'This water is cold.'},
 {id:'w103',kana:'さむい',kanji:'寒い',en:'cold (weather, air)',ex:'きょうは さむいです。',exEn:'It\'s cold today.'},
 {id:'w104',kana:'あつい',kanji:'暑い・熱い',en:'hot (weather; to the touch)',ex:'なつは あついです。',exEn:'Summer is hot.'},
 {id:'w105',kana:'あたたかい',kanji:'暖かい・温かい',en:'warm (weather; things)',ex:'はるは あたたかいです。',exEn:'Spring is warm.'},
 {id:'w106',kana:'すずしい',kanji:'涼しい',en:'cool, pleasantly cool (weather, air)',ex:'あきは すずしいです。',exEn:'Autumn is cool.'},
 {id:'w107',kana:'はる',kanji:'春',en:'spring',ex:'はるに さくらが さきます。',exEn:'Cherry blossoms bloom in spring.'},
 {id:'w108',kana:'なつ',kanji:'夏',en:'summer',ex:'なつは うみに いきます。',exEn:'I go to the sea in summer.'},
 {id:'w109',kana:'あき',kanji:'秋',en:'autumn, fall',ex:'あきは たべものが おいしいです。',exEn:'Food tastes great in autumn.'},
 {id:'w110',kana:'ふゆ',kanji:'冬',en:'winter',ex:'ふゆは ゆきが ふります。',exEn:'It snows in winter.'},
 {id:'w111',kana:'うえ',kanji:'上',en:'up, above, on top',ex:'つくえの うえに ねこが います。',exEn:'There\'s a cat on the desk.'},
 {id:'w112',kana:'した',kanji:'下',en:'down, below, under',ex:'つくえの したに いぬが います。',exEn:'There\'s a dog under the desk.'},
 {id:'w113',kana:'わたしたち',kanji:'私たち',en:'we, us',ex:'わたしたちは ともだちです。',exEn:'We are friends.'},
 {id:'w114',kana:'おして',kanji:'押して',en:'push, press (and…)',form:'dictionary: おす · て-form: おして',ex:'この ボタンを おして ください。',exEn:'Please press this button.'},
 {id:'w115',kana:'あげて',kanji:'上げて',en:'raise, lift (and…); give',form:'dictionary: あげる · て-form: あげて',ex:'てを あげて ください。',exEn:'Please raise your hand.',wrote:'おげて',guess:true},
 {id:'w116',kana:'だして',kanji:'出して',en:'take out; hand in (and…)',form:'dictionary: だす · て-form: だして',ex:'しゅくだいを だして ください。',exEn:'Please hand in your homework.'},
 {id:'w117',kana:'さして',kanji:'差して',en:'hold up (an umbrella)',form:'dictionary: さす · て-form: さして',ex:'あめなので かさを さして います。',exEn:'It\'s raining, so I have my umbrella up.'},
 {id:'w118',kana:'これから',kanji:'',en:'from now (on)',ex:'これから よろしく おねがいします。',exEn:'I look forward to working with you from now on.'},
 {id:'w119',kana:'では、また',kanji:'',en:'Well then, see you.',ex:'では、また あした。',exEn:'Well then, see you tomorrow.'},
 {id:'w120',kana:'よろしくおねがいします',kanji:'よろしくお願いします',en:'Nice to meet you; I\'m counting on you',ex:'はじめまして。たなかです。よろしく おねがいします。',exEn:'Nice to meet you. I\'m Tanaka.'},
 {id:'w121',kana:'どういたしまして',kanji:'',en:'You\'re welcome.',ex:'ありがとう。 ― どういたしまして。',exEn:'Thank you. — You\'re welcome.'},
 {id:'w122',kana:'おととし',kanji:'一昨年',en:'the year before last',ex:'おととし にほんに きました。',exEn:'I came to Japan the year before last.'},
 {id:'w123',kana:'かぶって',kanji:'被って',en:'wear on the head (hat, cap)',form:'dictionary: かぶる · て-form: かぶって',ex:'ぼうしを かぶって います。',exEn:'I\'m wearing a hat.'},
 {id:'w124',kana:'はいて',kanji:'履いて・穿いて',en:'wear on legs/feet (shoes, socks, pants, skirt)',form:'dictionary: はく · て-form: はいて',ex:'くつを はいて ください。',exEn:'Please put on your shoes.'},
 {id:'w125',kana:'かけて',kanji:'掛けて',en:'wear (glasses); hang; make (a call)',form:'dictionary: かける · て-form: かけて',ex:'めがねを かけて います。',exEn:'I\'m wearing glasses.'},
 {id:'w126',kana:'つけて',kanji:'着けて',en:'put on (ring, necklace, earrings); turn on',form:'dictionary: つける · て-form: つけて',ex:'ゆびわを つけて います。',exEn:'I\'m wearing a ring.'},
 {id:'w127',kana:'ぐらい',kanji:'',en:'about, around (amount, time)',ex:'えきまで じゅっぷん ぐらい です。',exEn:'It\'s about ten minutes to the station.'},
 {id:'w128',kana:'すぎ',kanji:'過ぎ',en:'past, after (time); too much',ex:'いま、さんじ すぎです。',exEn:'It\'s just past three now.'},
 {id:'w129',kana:'ちょうど',kanji:'',en:'exactly, just',ex:'いま、ちょうど ごじです。',exEn:'It\'s exactly five o\'clock.'},
 {id:'w130',kana:'じょうぶ',kanji:'丈夫',en:'sturdy, strong; healthy',ex:'この かばんは じょうぶです。',exEn:'This bag is sturdy.'},
 {id:'w131',kana:'ひろい',kanji:'広い',en:'wide, spacious',ex:'この へやは ひろいです。',exEn:'This room is spacious.',wrote:'ひるい',guess:true},
 {id:'w132',kana:'つよい',kanji:'強い',en:'strong',ex:'きょうは かぜが つよいです。',exEn:'The wind is strong today.'},
 {id:'w133',kana:'みじかい',kanji:'短い',en:'short (length, time)',ex:'かみが みじかいです。',exEn:'My hair is short.'},
 {id:'w134',kana:'おわりません',kanji:'終わりません',en:'won\'t finish; isn\'t over',ex:'しごとが なかなか おわりません。',exEn:'The work just won\'t finish.'},
 {id:'w135',kana:'なりましたが',kanji:'',en:'became…, but',ex:'さむく なりましたが、げんきです。',exEn:'It\'s gotten cold, but I\'m fine.',note:'が here means "but".'},
 {id:'w136',kana:'すわって',kanji:'座って',en:'sit down (and…)',form:'dictionary: すわる · て-form: すわって',ex:'どうぞ、すわって ください。',exEn:'Please, have a seat.'},
 {id:'w137',kana:'けさは',kanji:'今朝は',en:'this morning (as the topic)',ex:'けさは なにを たべましたか。',exEn:'What did you eat this morning?'},
 {id:'w138',kana:'かぜ',kanji:'風・風邪',en:'wind; a cold (illness)',ex:'かぜを ひきました。',exEn:'I caught a cold.'},
 {id:'w139',kana:'そっち',kanji:'',en:'that way, over there by you (casual)',ex:'そっちは どうですか。',exEn:'How are things over there?'},
 {id:'w140',kana:'そちら',kanji:'',en:'that way; your side (polite)',ex:'そちらに すわって ください。',exEn:'Please sit over there.'},
 {id:'w141',kana:'それでは ごゆっくり',kanji:'それではごゆっくり',en:'Well then, please take your time / enjoy',ex:'それでは、ごゆっくり どうぞ。',exEn:'Well then, please enjoy yourself.',wrote:'それではくつり',guess:true},
 {id:'w142',kana:'それから',kanji:'',en:'and then, after that',ex:'ごはんを たべて、それから ねます。',exEn:'I eat, and then I go to bed.'},
 {id:'w143',kana:'いいました',kanji:'言いました',en:'said',ex:'せんせいは あした テストが あると いいました。',exEn:'The teacher said there\'s a test tomorrow.'},
 {id:'w144',kana:'きて',kanji:'着て',en:'wear on the body (shirt, coat, dress)',form:'dictionary: きる · て-form: きて',ex:'あかい シャツを きて います。',exEn:'I\'m wearing a red shirt.'},
 {id:'w145',kana:'して',kanji:'',en:'wear (tie, watch, scarf, mask)',form:'dictionary: する · て-form: して',ex:'ネクタイを して います。',exEn:'I\'m wearing a tie.'},
 {id:'w146',kana:'ぬいで',kanji:'脱いで',en:'take off (clothes, shoes)',form:'dictionary: ぬぐ · て-form: ぬいで',ex:'ここで くつを ぬいで ください。',exEn:'Please take off your shoes here.'},
 {id:'w147',kana:'ひいて',kanji:'弾いて',en:'play (piano, guitar, violin)',form:'dictionary: ひく · て-form: ひいて',ex:'ピアノを ひいて います。',exEn:'I\'m playing the piano.'},
 {id:'w148',kana:'ふいて',kanji:'吹いて',en:'play (flute, trumpet, harmonica)',form:'dictionary: ふく · て-form: ふいて',ex:'フルートを ふいて います。',exEn:'I\'m playing the flute.'},
 {id:'w149',kana:'たたいて',kanji:'叩いて',en:'play (drums); hit, tap',form:'dictionary: たたく · て-form: たたいて',ex:'ドラムを たたいて います。',exEn:'I\'m playing the drums.'},
 {id:'w150',kana:'どっち',kanji:'',en:'which one, which way (casual)',ex:'どっちが いいですか。',exEn:'Which one is better?'},
 {id:'w151',kana:'こちら',kanji:'',en:'this way; this person (polite)',ex:'こちらへ どうぞ。',exEn:'This way, please.'},
 {id:'w152',kana:'あちら',kanji:'',en:'that way, over there (polite)',ex:'でぐちは あちらです。',exEn:'The exit is over there.'},
 {id:'w153',kana:'いしゃ',kanji:'医者',en:'doctor',ex:'むすこは しょうらい いしゃに なりたいと いって います。',exEn:'My son says he wants to be a doctor in the future.'},
 {id:'w154',kana:'もらった',kanji:'貰った',en:'received, got',form:'dictionary: もらう · past: もらった',ex:'ともだちに ほんを もらった。',exEn:'I got a book from a friend.',note:'Usually written in kana.'},
 {id:'w155',kana:'かるくて',kanji:'軽くて',en:'light (not heavy), and…',form:'dictionary: かるい · て-form: かるくて',ex:'この かばんは かるくて べんりです。',exEn:'This bag is light and handy.'},
 {id:'w156',kana:'くにの',kanji:'国の',en:'(my) country\'s, of the country',ex:'くにの りょうりを つくりました。',exEn:'I cooked food from my country.'},
 {id:'w157',kana:'さくぶん',kanji:'作文',en:'essay, composition',ex:'「わたしの くにの のみもの」の さくぶんを かきます。',exEn:'I\'m writing an essay called "Drinks of My Country".'},
 {id:'w158',kana:'かいて',kanji:'書いて',en:'write (and…)',form:'dictionary: かく · て-form: かいて',ex:'さくぶんを かいて、クラスの みんなの まえで よみます。',exEn:'I write an essay and read it in front of the class.'},
 {id:'w159',kana:'よみます',kanji:'読みます',en:'read',form:'dictionary: よむ · ます-form: よみます',ex:'クラスの みんなの まえで よみます。',exEn:'I read it in front of everyone in the class.'},
 {id:'w160',kana:'すきな',kanji:'好きな',en:'favorite; that (I) like',ex:'わたしの すきな のみものは ヨーグルトです。',exEn:'My favorite drink is yogurt.'},
 {id:'w161',kana:'しおを',kanji:'塩を',en:'salt (as the object)',ex:'わたしの くにでは ヨーグルトに しおを いれて のみます。',exEn:'In my country we drink yogurt with salt in it.'},
 {id:'w162',kana:'いれる',kanji:'入れる',en:'put in',ex:'コーヒーに さとうを いれる。',exEn:'I put sugar in my coffee.'},
 {id:'w163',kana:'あつい',kanji:'暑い',en:'hot (weather)',ex:'あつい とき、ヨーグルトを のみます。',exEn:'When it\'s hot, I drink yogurt.',note:'熱い (hot to touch) and 厚い (thick) are also read あつい.'},
 {id:'w164',kana:'ざんねんです',kanji:'残念です',en:'that\'s too bad; disappointing',ex:'にほんの ヨーグルトは あまいですから、ちょっと ざんねんです。',exEn:'Japanese yogurt is sweet, so it\'s a bit disappointing.',wrote:'ざんれんです',note:'ねん, not れん.'},
 {id:'w165',kana:'あかい',kanji:'赤い',en:'red',ex:'あかい くるまが すきです。',exEn:'I like red cars.'},
 {id:'w166',kana:'おそくなったので',kanji:'遅くなったので',en:'because it got late',form:'dictionary: おそい · past: おそくなった + ので',ex:'おそく なったので、タクシーで かえりました。',exEn:'It got late, so I went home by taxi.'},
 {id:'w167',kana:'まわって',kanji:'回って',en:'go around, turn (and…)',form:'dictionary: まわる · て-form: まわって',ex:'いろいろな くにを まわって みたいです。',exEn:'I want to travel around many countries.'},
 {id:'w168',kana:'おくって',kanji:'送って',en:'send (and…)',form:'dictionary: おくる · て-form: おくって',ex:'しゃしんを おくって ください。',exEn:'Please send me the photos.'},
 {id:'w169',kana:'のって',kanji:'乗って',en:'ride, get on (and…)',form:'dictionary: のる · て-form: のって',ex:'バスに のって がっこうへ いきます。',exEn:'I take the bus to school.'},
 {id:'w170',kana:'はしって',kanji:'走って',en:'run (and…)',form:'dictionary: はしる · て-form: はしって',ex:'えきまで はしって いきました。',exEn:'I ran to the station.'},
 {id:'w171',kana:'どうぶつえん',kanji:'動物園',en:'zoo',ex:'どうぶつえんで パンダを みました。',exEn:'I saw a panda at the zoo.'},
 {id:'w172',kana:'ながい',kanji:'長い',en:'long',ex:'かのじょは かみが ながいです。',exEn:'She has long hair.'},
 {id:'w173',kana:'わるく',kanji:'悪く',en:'bad, badly (adverb)',form:'dictionary: わるい · adverb: わるく',ex:'てんきが わるく なりました。',exEn:'The weather got bad.'},
 {id:'w174',kana:'あいます',kanji:'合います',en:'match, suit, go well with',form:'dictionary: あう · ます-form: あいます',ex:'この ネクタイは どんな スーツにも あいます。',exEn:'This tie goes with any suit.',note:'会います (meet) is also read あいます. 合 is not read こ or ご here.'},
 {id:'w175',kana:'あるいて',kanji:'歩いて',en:'walk (and…); on foot',form:'dictionary: あるく · て-form: あるいて',ex:'えきから あるいて きました。',exEn:'I walked from the station.'},
 {id:'w176',kana:'むすこは',kanji:'息子は',en:'my son (as the topic)',ex:'むすこは しょうがくせいです。',exEn:'My son is in elementary school.'},
 {id:'w177',kana:'しょうらい',kanji:'将来',en:'the future',ex:'しょうらい なにに なりたいですか。',exEn:'What do you want to be in the future?'},
 {id:'w178',kana:'なりたいと',kanji:'',en:'(says) that (he) wants to become',form:'dictionary: なる · たい-form: なりたい + と',ex:'せんせいに なりたいと いって います。',exEn:'He says he wants to become a teacher.'},
 {id:'w179',kana:'いって',kanji:'言って',en:'say (and…)',form:'dictionary: いう · て-form: いって',ex:'もう いちど いって ください。',exEn:'Please say it once more.',note:'行って (go) is also read いって.'},
 {id:'w180',kana:'かぎ',kanji:'鍵',en:'key; lock',ex:'でかける まえに かぎを かけます。',exEn:'I lock the door before I go out.',note:'Usually written in kana.'},
 {id:'w181',kana:'なくしたが',kanji:'無くしたが',en:'lost (something), but',form:'dictionary: なくす · past: なくした + が',ex:'かぎを なくしたが、すぐ みつかりました。',exEn:'I lost my key, but found it right away.'},
 {id:'w182',kana:'しんせつ',kanji:'親切',en:'kind, helpful',ex:'えきの ひとは とても しんせつでした。',exEn:'The station staff were very kind.'},
 {id:'w183',kana:'めしあがれ',kanji:'召し上がれ',en:'Enjoy your meal; dig in (said by the cook)',form:'dictionary: めしあがる · command: めしあがれ',ex:'いただきます。 ― どうぞ、めしあがれ。',exEn:'Let\'s eat. — Go ahead, enjoy.',note:'The reply to いただきます. Polite: めしあがって ください.'},
 {id:'w184',kana:'せいせき',kanji:'成績',en:'grades, results (school, tests)',ex:'テストの せいせきが よく なりました。',exEn:'My test results got better.'},
 {id:'w185',kana:'でんきだい',kanji:'電気代',en:'electricity bill',ex:'ふゆは でんきだいが たかいです。',exEn:'The electricity bill is high in winter.',note:'〜だい (代) is the charge for something: ガスだい, すいどうだい.'},
 {id:'w186',kana:'ふつかよい',kanji:'二日酔い',en:'hangover',ex:'きのう のみすぎて、きょうは ふつかよいです。',exEn:'I drank too much yesterday, so I have a hangover today.',note:'Literally "two-day drunk": ふつか (2 days) + よい (drunk).'},
 {id:'w187',kana:'せいじ',kanji:'政治',en:'politics',ex:'ともだちと せいじの はなしは あまり しません。',exEn:'I don\'t talk about politics much with friends.',note:'A politician is せいじか (政治家).'},
 {id:'w188',kana:'かぜを ひいた',kanji:'風邪を引いた',en:'caught a cold',form:'dictionary: かぜを ひく · past: かぜを ひいた',ex:'かぜを ひいたので、きょうは やすみます。',exEn:'I caught a cold, so I\'m taking today off.',note:'To catch a cold is かぜを ひく (引く). The cold itself is card かぜ.'},
 {id:'w189',kana:'する つもり',kanji:'',en:'plan to do, intend to do',form:'dictionary form + つもりです · negative: しない つもりです',ex:'らいねん にほんで しごとを する つもりです。',exEn:'I plan to work in Japan next year.',note:'つもりでした = I meant to (but didn\'t).'},
 {id:'w190',kana:'ごろごろ',kanji:'',en:'lazing around (at home); rumbling (thunder, stomach)',form:'ごろごろ する = laze around',ex:'しゅうまつは うちで ごろごろ しました。',exEn:'I lazed around at home on the weekend.'},
 {id:'w191',kana:'ようじ',kanji:'用事',en:'errand, something to do (a reason to go out or leave)',ex:'きょうは ようじが あるので、さきに かえります。',exEn:'I have something to do today, so I\'ll head home first.',note:'Also a polite way to turn down plans: ちょっと ようじが あって….'},
 {id:'w192',kana:'かしゅ',kanji:'歌手',en:'singer',ex:'すきな かしゅの コンサートに いきました。',exEn:'I went to my favorite singer\'s concert.',note:'歌 (song, read か here) + 手 (〜しゅ, a person who does it), like うんてんしゅ (運転手, driver).'},
 {id:'w193',kana:'しゅうでん',kanji:'終電',en:'last train (of the night)',ex:'しゅうでんに まにあいませんでした。',exEn:'I didn\'t make the last train.',note:'終 (end) + 電 (でんしゃ, train). The first train is しはつ (始発).'},
 {id:'w194',kana:'のりおくれる',kanji:'乗り遅れる',en:'miss (a train, bus, plane)',form:'ます-form: のりおくれます · て-form: のりおくれて · past: のりおくれた',ex:'しゅうでんに のりおくれて、タクシーで かえりました。',exEn:'I missed the last train and went home by taxi.',note:'The thing you miss takes に: でんしゃに のりおくれる. のる (ride) + おくれる (be late).'},
 {id:'w195',kana:'はやおき',kanji:'早起き',en:'getting up early; an early riser',form:'はやおき する = get up early',ex:'あしたは はやおき しなければ いけません。',exEn:'I have to get up early tomorrow.',note:'早 (early) + 起き (from おきる, get up). Oversleeping is ねぼう.'},
 {id:'w196',kana:'きょうかしょ',kanji:'教科書',en:'textbook',ex:'きょうかしょの ３０ページを みて ください。',exEn:'Please look at page 30 of the textbook.',note:'教 (teach) + 科 (subject) + 書 (book).'},
 {id:'w197',kana:'せんしゅう',kanji:'先週',en:'last week',ex:'せんしゅう きょうとに いきました。',exEn:'I went to Kyoto last week.',note:'先 = last, 今 = this, 来 = next: せんしゅう · こんしゅう · らいしゅう.'},
 {id:'w198',kana:'こんしゅう',kanji:'今週',en:'this week',ex:'こんしゅうは しごとが いそがしいです。',exEn:'Work is busy this week.'},
 {id:'w199',kana:'らいしゅう',kanji:'来週',en:'next week',ex:'らいしゅう テストが あります。',exEn:'I have a test next week.',note:'These time words take no に: らいしゅう いきます.'},
 {id:'w200',kana:'せんげつ',kanji:'先月',en:'last month',ex:'せんげつ あたらしい アパートに ひっこしました。',exEn:'I moved to a new apartment last month.'},
 {id:'w201',kana:'らいげつ',kanji:'来月',en:'next month',ex:'らいげつ りょこうする つもりです。',exEn:'I plan to travel next month.',note:'月 is げつ here, not がつ: らいげつ, せんげつ, こんげつ.'},
 {id:'w202',kana:'きょねん',kanji:'去年',en:'last year',ex:'きょねん にほんに きました。',exEn:'I came to Japan last year.',note:'Years break the pattern: きょねん · ことし · らいねん.'},
 {id:'w203',kana:'ことし',kanji:'今年',en:'this year',ex:'ことしの ふゆは さむいですね。',exEn:'This winter is cold, isn\'t it?',note:'Not こんねん.'},
 {id:'w204',kana:'らいねん',kanji:'来年',en:'next year',ex:'らいねん N4を うけます。',exEn:'I\'ll take the N4 next year.'},
 {id:'w205',kana:'しあい',kanji:'試合',en:'match, game (sports)',ex:'らいしゅうの にちようびに サッカーの しあいが あります。',exEn:'There\'s a soccer match next Sunday.',note:'You win a match with に かつ and lose with に まける: しあいに かちました.'},
 {id:'w206',kana:'びょうき',kanji:'病気',en:'illness; sick',ex:'びょうきなので、きょうは がっこうを やすみます。',exEn:'I\'m sick, so I\'m staying home from school today.',note:'A noun, so: びょうきです, びょうきなので, びょうきに なる (get sick). For a cold, say かぜを ひく.'},
 {id:'w207',kana:'せんたく',kanji:'洗濯',en:'laundry, washing clothes',form:'せんたく する = do the laundry',ex:'しゅうまつに せんたくを します。',exEn:'I do the laundry on the weekend.',note:'A washing machine is せんたくき (洗濯機).'},
 {id:'w208',kana:'アルバイトを やめる',kanji:'アルバイトを辞める',en:'quit a part-time job',form:'ます-form: やめます · て-form: やめて · past: やめた',ex:'らいげつ アルバイトを やめる つもりです。',exEn:'I plan to quit my part-time job next month.',note:'辞める (やめる) = quit a job or school. 止める, also read やめる, = stop doing something. People often shorten アルバイト to バイト.'},
 {id:'w209',kana:'たのしい',kanji:'楽しい',en:'fun, enjoyable',form:'past: たのしかった · negative: たのしくない',ex:'しゅうまつの りょこうは とても たのしかったです。',exEn:'The weekend trip was a lot of fun.',note:'For an activity or time you enjoy. For a funny or interesting thing, use おもしろい.'},
];

// Words from each practice exam, newest first.
const EXAMS = [
 {key:'2026-12-08',en:'Practice exam · Dec 8',ids:['w18','w153','w154','w155','w156','w157','w158','w159','w160','w161','w162','w163','w164','w144','w165','w166','w167','w168','w169','w170','w171','w172','w173','w174','w175','w176','w177','w178','w179','w180','w181','w182']},
];

// Words added on each day, newest first.
const ADDED_BY_DAY = [
 {key:'2026-12-20',kana:'12がつ 20にち',en:'Added on Dec 20',ids:['w195','w196','w197','w198','w199','w200','w201','w202','w203','w204','w205','w206','w207','w208','w209']},
 {key:'2026-12-19',kana:'12がつ 19にち',en:'Added on Dec 19',ids:['w184','w185','w186','w187','w188','w189','w190','w191','w192','w193','w194','w177']},
];

// Sets to learn together: the word changes with the thing it goes with.
const GROUPS = [
 {key:'wear',kana:'きる・はく',en:'Wearing clothes',ids:['w144','w124','w123','w125','w126','w145','w117','w146']},
 {key:'play',kana:'ひく・ふく',en:'Playing instruments',ids:['w147','w148','w149']},
 {key:'dir',kana:'こっち・そっち',en:'This / that / which way',ids:['w22','w139','w09','w150','w151','w140','w152','w08']},
 {key:'temp',kana:'あつい・さむい',en:'Hot & cold',ids:['w104','w103','w105','w106','w102']},
 {key:'week',kana:'ようび',en:'Days of the week',ids:['w68','w93','w94','w91','w95','w96','w92']},
 {key:'season',kana:'きせつ',en:'Seasons',ids:['w107','w108','w109','w110']},
 {key:'when',kana:'せん・こん・らい',en:'Last / this / next',ids:['w197','w198','w199','w200','w71','w201','w202','w203','w204']},
 {key:'time',kana:'いつ',en:'Time words',ids:['w122','w137','w118','w129','w127','w128','w40','w71']},
 {key:'greet',kana:'あいさつ',en:'Greetings',ids:['w120','w121','w119','w141','w183']},
];

// line: [who, kanji text, kana text, English, alt answers?]
const SCENARIOS = [
 {id:'s1',kana:'みちを きく',kanji:'道を聞く',en:'Asking for directions',with:'A passer-by',npc:'Passer-by',where:'Outside the station',lines:[
  ['you','すみません。銀行はどこですか。','すみません。ぎんこうは どこですか。','Excuse me. Where is the bank?'],
  ['npc','銀行ですか。あっちですよ。地図はありますか。','ぎんこうですか。あっちですよ。ちずは ありますか。','The bank? It\'s over that way. Do you have a map?'],
  ['you','はい、これです。','はい、これです。','Yes, here it is.'],
  ['npc','今、ここです。この道をまっすぐ行って、信号を渡ってください。','いま、ここです。この みちを まっすぐ いって、しんごうを わたって ください。','We\'re here. Go straight down this street and cross at the traffic light.'],
  ['you','信号を渡って、それから？','しんごうを わたって、それから？','Cross at the light, and then?'],
  ['npc','二つ目の角を右に曲がってください。銀行は店の隣です。','ふたつめの かどを みぎに まがって ください。ぎんこうは みせの となりです。','Turn right at the second corner. The bank is next to a shop.'],
  ['you','二つ目の角ですね。ここからどのぐらいですか。','ふたつめの かどですね。ここから どのぐらいですか。','The second corner, got it. How far is it from here?',['2つ目の角ですね。ここからどのぐらいですか。']],
  ['npc','だいたい五分ですよ。','だいたい ごふんですよ。','About five minutes.'],
  ['you','ありがとうございます。','ありがとうございます。','Thank you very much.'],
  ['npc','いいえ。気をつけて。','いいえ。きを つけて。','No problem. Take care.'],
 ]},
 {id:'s2',kana:'ともだちの いえ',kanji:'友だちの家',en:'Visiting a friend\'s home',with:'Yuki',npc:'Yuki',where:'Yuki\'s apartment',lines:[
  ['npc','いらっしゃい！どうぞ、上がってください。','いらっしゃい！どうぞ、あがって ください。','Welcome! Come on in.'],
  ['you','お邪魔します。','おじゃまします。','Sorry to intrude. (said when entering someone\'s home)'],
  ['npc','ここまでどうやって来ましたか。','ここまで どうやって きましたか。','How did you get here?'],
  ['you','電車で来ました。駅から歩きました。','でんしゃで きました。えきから あるきました。','I came by train. I walked from the station.'],
  ['npc','駅から遠いでしょう。大変でしたね。','えきから とおいでしょう。たいへんでしたね。','It\'s far from the station, right? That must have been tough.'],
  ['you','いいえ、大丈夫です。わあ、きれいな部屋ですね。','いいえ、だいじょうぶです。わあ、きれいな へやですね。','No, it was fine. Wow, what a nice room.'],
  ['npc','ありがとう。でも、こっちの部屋はちょっと汚いです。','ありがとう。でも、こっちの へやは ちょっと きたないです。','Thanks. But this room over here is a bit messy.'],
  ['you','あの方はどなたですか。','あの かたは どなたですか。','Who is that person? (pointing at a photo)',['あのかたはどなたですか']],
  ['npc','祖母です。今は一人で住んでいて、寂しいと言っています。','そぼです。いまは ひとりで すんでいて、さびしいと いって います。','My grandmother. She lives alone now and says she\'s lonely.'],
  ['you','そうですか。立派な家ですね。','そうですか。りっぱな いえですね。','I see. It\'s a splendid house.'],
 ]},
 {id:'s3',kana:'レストラン',kanji:'',en:'Ordering and paying',with:'Restaurant staff',npc:'Staff',where:'A ramen shop',lines:[
  ['npc','いらっしゃいませ。何名様ですか。','いらっしゃいませ。なんめいさまですか。','Welcome. How many people?'],
  ['you','二人です。','ふたりです。','Two people.',['2人です']],
  ['npc','こちらへどうぞ。ご注文は？','こちらへ どうぞ。ごちゅうもんは？','This way, please. What would you like?'],
  ['you','ラーメンを二つください。それと、水だけお願いします。','ラーメンを ふたつ ください。それと、みずだけ おねがいします。','Two ramen, please. And just water.',['ラーメンを2つください。それと、水だけお願いします。']],
  ['npc','かしこまりました。','かしこまりました。','Certainly.'],
  ['npc','辛さは大丈夫でしたか。','からさは だいじょうぶでしたか。','Was the spiciness OK?'],
  ['you','はい、あまり辛くなかったです。','はい、あまり からくなかったです。','Yes, it wasn\'t very spicy.'],
  ['you','もうお腹いっぱいです。あの、お会計お願いします。','もう おなか いっぱいです。あの、おかいけい おねがいします。','I\'m already full. Um, the check, please.'],
  ['npc','はい。全部で二千四百円です。','はい。ぜんぶで にせんよんひゃくえんです。','Sure. That\'s 2,400 yen in total.'],
  ['you','カードで大丈夫ですか。','カードで だいじょうぶですか。','Can I pay by card?'],
  ['npc','はい、大丈夫です。ありがとうございました。','はい、だいじょうぶです。ありがとうございました。','Yes, that\'s fine. Thank you very much.'],
 ]},
 {id:'s4',kana:'ゆうびんきょく',kanji:'郵便局',en:'Sending a package',with:'Post office clerk',npc:'Clerk',where:'The post office',lines:[
  ['you','すみません、この荷物をアメリカに送りたいです。','すみません、この にもつを アメリカに おくりたいです。','Excuse me, I\'d like to send this package to America.'],
  ['npc','航空便と船便、どちらにしますか。','こうくうびんと ふなびん、どちらに しますか。','Airmail or sea mail, which would you like?'],
  ['you','航空便はいくらですか。','こうくうびんは いくらですか。','How much is airmail?'],
  ['npc','三千円です。船便はだいたい千二百円です。','さんぜんえんです。ふなびんは だいたい せんにひゃくえんです。','3,000 yen. Sea mail is about 1,200 yen.'],
  ['you','航空便は高いですね。船便でお願いします。','こうくうびんは たかいですね。ふなびんで おねがいします。','Airmail is expensive. Sea mail, please.'],
  ['npc','船便は二か月ぐらいかかりますが、いいですか。','ふなびんは にかげつ ぐらい かかりますが、いいですか。','Sea mail takes about two months. Is that OK?'],
  ['you','はい、大丈夫です。','はい、だいじょうぶです。','Yes, that\'s fine.'],
  ['npc','では、ここに名前と住所を書いてください。','では、ここに なまえと じゅうしょを かいて ください。','Then please write your name and address here.'],
  ['you','できました。これでいいですか。','できました。これで いいですか。','Done. Is this OK?'],
  ['npc','はい、結構です。ほかに出すものはありますか。','はい、けっこうです。ほかに だす ものは ありますか。','Yes, that\'s fine. Anything else to send?'],
  ['you','この手紙も出します。','この てがみも だします。','I\'ll send this letter too.'],
 ]},
 {id:'s5',kana:'しゅうまつの はなし',kanji:'週末の話',en:'Talking about the weekend',with:'Tanaka, a coworker',npc:'Tanaka',where:'At the office, Monday evening',lines:[
  ['npc','週末、何をしましたか。','しゅうまつ、なにを しましたか。','What did you do on the weekend?'],
  ['you','映画を見に行きました。','えいがを みに いきました。','I went to see a movie.'],
  ['npc','どうでしたか。','どうでしたか。','How was it?'],
  ['you','ちょっと怖かったです。でも、最後は悲しかったです。','ちょっと こわかったです。でも、さいごは かなしかったです。','It was a little scary. But the ending was sad.'],
  ['npc','映画館は人が大勢いましたか。','えいがかんは ひとが おおぜい いましたか。','Were there lots of people at the theater?'],
  ['you','はい、大勢いました。田中さんは？','はい、おおぜい いました。たなかさんは？','Yes, lots. How about you, Tanaka-san?'],
  ['npc','雨が降っていたので、ずっと家にいました。','あめが ふって いたので、ずっと いえに いました。','It was raining, so I stayed home the whole time.'],
  ['you','そうですか。つまらなかったですか。','そうですか。つまらなかったですか。','I see. Was it boring?'],
  ['npc','いいえ、本を読みました。ところで、仕事はもう終わりましたか。','いいえ、ほんを よみました。ところで、しごとは もう おわりましたか。','No, I read a book. By the way, are you done with work already?'],
  ['you','はい、終わりました。疲れました。','はい、おわりました。つかれました。','Yes, I\'m done. I\'m tired.'],
  ['npc','お疲れ様でした。','おつかれさまでした。','Thanks for your hard work today.'],
 ]},
 {id:'s6',kana:'りょかん',kanji:'旅館',en:'Checking in at an inn',with:'The inn host',npc:'Host',where:'A traditional inn',lines:[
  ['npc','いらっしゃいませ。どうぞ、靴を脱いで上がってください。','いらっしゃいませ。どうぞ、くつを ぬいで あがって ください。','Welcome. Please take off your shoes and come in.'],
  ['you','はい。靴はどこに置きますか。','はい。くつは どこに おきますか。','OK. Where do I put my shoes?'],
  ['npc','こちらの棚にどうぞ。','こちらの たなに どうぞ。','On this shelf, please.'],
  ['you','写真を撮ってもいいですか。','しゃしんを とっても いいですか。','May I take photos?'],
  ['npc','はい、どうぞ。お部屋は二階です。','はい、どうぞ。おへやは にかいです。','Yes, go ahead. Your room is on the second floor.'],
  ['npc','部屋を出る時は、電気を消してください。','へやを でる ときは、でんきを けして ください。','When you leave the room, please turn off the lights.'],
  ['you','わかりました。出る時、消します。','わかりました。でる とき、けします。','Got it. I\'ll turn them off when I leave.'],
  ['npc','朝ご飯は七時からです。','あさごはんは しちじからです。','Breakfast is from seven o\'clock.'],
  ['you','ありがとうございます。とてもきれいな旅館ですね。','ありがとうございます。とても きれいな りょかんですね。','Thank you. It\'s a really beautiful inn.'],
 ]},
];

// ===================== picture scenes =====================
const SCENES = {
 body:{kana:'からだ',en:'Body',W:520,H:430,art:`
  <ellipse class="a-shadow" cx="260" cy="414" rx="96" ry="9"/>
  <ellipse class="a-skin" cx="213" cy="88" rx="9" ry="14"/><ellipse class="a-skin" cx="307" cy="88" rx="9" ry="14"/>
  <rect class="a-skin" x="248" y="118" width="24" height="30"/>
  <path class="a-skin" d="M196 196 L214 200 L196 268 L178 263Z"/><path class="a-skin" d="M324 196 L306 200 L324 268 L342 263Z"/>
  <circle class="a-skin" cx="186" cy="277" r="13"/><circle class="a-skin" cx="334" cy="277" r="13"/>
  <path class="a-pants" d="M216 288 H304 L302 400 H266 L260 322 L254 400 H218Z"/>
  <path class="a-stroke" d="M226 352 q10 6 20 0 M274 352 q10 6 20 0"/>
  <ellipse class="a-dark" cx="236" cy="406" rx="25" ry="9"/><ellipse class="a-dark" cx="284" cy="406" rx="25" ry="9"/>
  <path class="a-shirt" d="M214 142 H306 Q320 142 323 156 L328 200 L306 205 L304 292 H216 L214 205 L192 200 L197 156 Q200 142 214 142Z"/>
  <path class="a-stroke" d="M246 142 Q260 156 274 142"/>
  <circle class="a-skin" cx="260" cy="82" r="44"/>
  <path class="a-hair" d="M215 82 Q212 32 260 31 Q308 32 305 82 Q298 55 262 51 Q230 53 215 82Z"/>
  <circle class="a-ink" cx="244" cy="84" r="4.5"/><circle class="a-ink" cx="276" cy="84" r="4.5"/>
  <path class="a-stroke" d="M236 72 q8 -5 16 0 M268 72 q8 -5 16 0"/>
  <path class="a-stroke" d="M260 89 L255 101 Q260 104 265 101"/>
  <path class="a-stroke" d="M248 112 Q260 121 272 112"/>`,
  t:[
   {kana:'かみ',kanji:'髪',en:'hair',px:240,py:44,sx:60,sy:28},
   {kana:'まゆげ',kanji:'眉毛',en:'eyebrow',px:244,py:71,sx:60,sy:82},
   {kana:'みみ',kanji:'耳',en:'ear',px:212,py:92,sx:60,sy:136},
   {kana:'くち',kanji:'口',en:'mouth',px:260,py:116,sx:60,sy:190},
   {kana:'くび',kanji:'首',en:'neck',px:260,py:134,sx:60,sy:244},
   {kana:'うで',kanji:'腕',en:'arm',px:203,py:228,sx:60,sy:298},
   {kana:'て',kanji:'手',en:'hand',px:186,py:277,sx:60,sy:352},
   {kana:'あし',kanji:'足',en:'foot, leg',px:236,py:405,sx:60,sy:406,alts:['脚']},
   {kana:'め',kanji:'目',en:'eye',px:276,py:84,sx:460,sy:28},
   {kana:'はな',kanji:'鼻',en:'nose',px:260,py:99,sx:460,sy:82},
   {kana:'かお',kanji:'顔',en:'face',px:292,py:108,sx:460,sy:136},
   {kana:'かた',kanji:'肩',en:'shoulder',px:314,py:150,sx:460,sy:190},
   {kana:'むね',kanji:'胸',en:'chest',px:284,py:180,sx:460,sy:244},
   {kana:'おなか',kanji:'お腹',en:'belly',px:260,py:250,sx:460,sy:298},
   {kana:'ゆび',kanji:'指',en:'finger',px:342,py:284,sx:460,sy:352},
   {kana:'ひざ',kanji:'膝',en:'knee',px:284,py:353,sx:460,sy:406},
  ]},
 dog:{kana:'いぬ',en:'Dog',W:520,H:400,art:`
  <ellipse class="a-shadow" cx="312" cy="344" rx="165" ry="10"/>
  <path class="a-tail" d="M418 198 Q462 172 474 124"/>
  <rect class="a-dog2" x="356" y="236" width="26" height="100" rx="12"/><rect class="a-dog2" x="236" y="236" width="26" height="100" rx="12"/>
  <ellipse class="a-dog" cx="315" cy="215" rx="112" ry="53"/>
  <ellipse class="a-dog3" cx="318" cy="244" rx="72" ry="22"/>
  <rect class="a-dog" x="270" y="236" width="26" height="100" rx="12"/><rect class="a-dog" x="390" y="236" width="26" height="100" rx="12"/>
  <ellipse class="a-dog2" cx="250" cy="338" rx="17" ry="7"/><ellipse class="a-dog" cx="284" cy="338" rx="17" ry="7"/>
  <ellipse class="a-dog2" cx="370" cy="338" rx="17" ry="7"/><ellipse class="a-dog" cx="404" cy="338" rx="17" ry="7"/>
  <path class="a-collar" d="M222 190 Q236 212 250 222"/>
  <circle class="a-dog" cx="192" cy="165" r="46"/>
  <ellipse class="a-dog3" cx="152" cy="186" rx="33" ry="21"/>
  <ellipse class="a-ink" cx="124" cy="178" rx="10" ry="7.5"/>
  <circle class="a-ink" cx="194" cy="152" r="6"/><circle class="a-white" cx="196" cy="150" r="2"/>
  <path class="a-dog2" d="M204 124 Q242 114 236 180 Q214 172 204 124Z"/>
  <path class="a-red" d="M143 203 Q149 218 157 203Z"/>
  <path class="a-stroke" d="M134 199 Q148 207 163 199"/>`,
  t:[
   {kana:'あたま',kanji:'頭',en:'head',px:180,py:122,sx:110,sy:28},
   {kana:'みみ',kanji:'耳',en:'ear',px:224,py:148,sx:230,sy:28},
   {kana:'せなか',kanji:'背中',en:'back',px:330,py:166,sx:350,sy:28},
   {kana:'しっぽ',kanji:'尻尾',en:'tail',px:470,py:134,sx:470,sy:28},
   {kana:'め',kanji:'目',en:'eye',px:194,py:152,sx:50,sy:100},
   {kana:'はな',kanji:'鼻',en:'nose',px:124,py:178,sx:50,sy:160},
   {kana:'くち',kanji:'口',en:'mouth',px:163,py:199,sx:50,sy:220},
   {kana:'した',kanji:'舌',en:'tongue',px:149,py:211,sx:50,sy:280},
   {kana:'くび',kanji:'首',en:'neck',px:238,py:207,sx:60,sy:376},
   {kana:'まえあし',kanji:'前足',en:'front leg',px:283,py:300,sx:180,sy:376,w:84},
   {kana:'おなか',kanji:'お腹',en:'belly',px:320,py:252,sx:320,sy:376},
   {kana:'うしろあし',kanji:'後ろ足',en:'back leg',px:403,py:300,sx:450,sy:376,w:96},
   {kana:'け',kanji:'毛',en:'fur, hair',px:400,py:190,sx:470,sy:200},
   {kana:'からだ',kanji:'体',en:'body',px:330,py:220,sx:470,sy:260},
  ]},
 room:{kana:'へや',en:'Room',W:680,H:440,art:`<g transform="translate(80 0)">
  <rect class="a-wall" x="0" y="45" width="520" height="272"/>
  <rect class="a-floor" x="0" y="315" width="520" height="80"/>
  <path class="a-thin" d="M0 315 H520 M0 345 H520 M0 372 H520"/>
  <rect class="a-sky" x="40" y="95" width="120" height="100"/><rect class="a-frame" x="40" y="95" width="120" height="100"/>
  <path class="a-frame" d="M100 95 V195 M40 145 H160"/>
  <path class="a-thin" d="M20 88 H180"/>
  <path class="a-accent2" d="M24 88 H48 Q42 150 50 212 H22 Q28 150 24 88Z"/><path class="a-accent2" d="M152 88 H176 Q172 150 178 212 H150 Q158 150 152 88Z"/>
  <circle class="a-white" cx="250" cy="103" r="22"/><circle class="a-frame" cx="250" cy="103" r="22"/>
  <path class="a-stroke" d="M250 103 V90 M250 103 L259 108"/>
  <rect class="a-wood" x="400" y="135" width="80" height="180"/><rect class="a-thin" x="410" y="148" width="60" height="70"/><rect class="a-thin" x="410" y="232" width="60" height="70"/>
  <circle class="a-ink" cx="468" cy="232" r="5"/>
  <rect class="a-wood" x="290" y="165" width="72" height="150"/>
  <path class="a-thin" d="M290 215 H362 M290 265 H362"/>
  <rect class="a-accent" x="298" y="182" width="9" height="32"/><rect class="a-accent2" x="309" y="188" width="8" height="26"/><rect class="a-shirt" x="319" y="180" width="10" height="34"/>
  <rect class="a-shirt" x="300" y="236" width="10" height="28"/><rect class="a-accent" x="312" y="232" width="9" height="32"/><rect class="a-sheet" x="334" y="240" width="20" height="24"/>
  <rect class="a-accent2" x="298" y="282" width="40" height="10"/><rect class="a-accent" x="302" y="292" width="34" height="10"/>
  <ellipse class="a-rug" cx="160" cy="372" rx="96" ry="17"/>
  <rect class="a-wood" x="36" y="273" width="160" height="10"/><rect class="a-wood2" x="44" y="283" width="9" height="62"/><rect class="a-wood2" x="179" y="283" width="9" height="62"/>
  <rect class="a-dark" x="108" y="222" width="66" height="46" rx="3"/><rect class="a-screen" x="113" y="227" width="56" height="36"/><rect class="a-dark" x="136" y="268" width="10" height="5"/>
  <ellipse class="a-dark" cx="62" cy="271" rx="12" ry="3"/><path class="a-stroke" d="M62 270 V238"/><path class="a-accent" d="M48 240 L76 240 L70 220 L54 220Z"/>
  <rect class="a-wood2" x="208" y="246" width="8" height="62"/><rect class="a-wood" x="208" y="300" width="48" height="8"/>
  <rect class="a-wood2" x="210" y="308" width="5" height="42"/><rect class="a-wood2" x="249" y="308" width="5" height="42"/>
  <rect class="a-wood" x="490" y="300" width="14" height="78"/>
  <rect class="a-wood" x="288" y="338" width="214" height="40"/>
  <rect class="a-sheet" x="292" y="322" width="200" height="18"/>
  <ellipse class="a-sheet" cx="466" cy="320" rx="22" ry="9"/>
  <rect class="a-shirt" x="292" y="328" width="150" height="16"/>
  <rect class="a-wood2" x="372" y="292" width="20" height="23" rx="3"/>
  <path class="a-leaf" d="M382 292 Q364 274 370 254 Q382 268 382 292 Q380 264 394 252 Q400 274 382 292Z"/></g>`,
  t:[
   {kana:'カーテン',kanji:'',en:'curtain',px:115,py:150,sx:125,sy:22,w:84},
   {kana:'まど',kanji:'窓',en:'window',px:180,py:120,sx:210,sy:22},
   {kana:'かべ',kanji:'壁',en:'wall',px:295,py:170,sx:295,sy:22},
   {kana:'とけい',kanji:'時計',en:'clock',px:330,py:103,sx:380,sy:22},
   {kana:'ほんだな',kanji:'本棚',en:'bookshelf',px:432,py:300,sx:465,sy:22,w:84},
   {kana:'ドア',kanji:'',en:'door',px:520,py:200,sx:550,sy:22,alts:['とびら','扉']},
   {kana:'ほん',kanji:'本',en:'book',px:393,py:197,sx:640,sy:110},
   {kana:'うえき',kanji:'植木',en:'potted plant',px:461,py:272,sx:640,sy:190},
   {kana:'まくら',kanji:'枕',en:'pillow',px:546,py:320,sx:640,sy:270},
   {kana:'ふとん',kanji:'布団',en:'futon, blanket',px:420,py:336,sx:640,sy:350},
   {kana:'じゅうたん',kanji:'絨毯',en:'rug, carpet',px:200,py:372,sx:44,sy:340,w:84,alts:['ラグ','カーペット']},
   {kana:'でんき',kanji:'電気',en:'light, lamp',px:142,py:229,sx:125,sy:418,alts:['ライト','ランプ','スタンド']},
   {kana:'テレビ',kanji:'',en:'TV',px:221,py:245,sx:210,sy:418},
   {kana:'つくえ',kanji:'机',en:'desk',px:263,py:300,sx:295,sy:418},
   {kana:'いす',kanji:'椅子',en:'chair',px:311,py:304,sx:380,sy:418},
   {kana:'ゆか',kanji:'床',en:'floor',px:342,py:388,sx:465,sy:418},
   {kana:'ベッド',kanji:'',en:'bed',px:560,py:362,sx:550,sy:418},
  ]},
 street:{kana:'まち',en:'Street',W:680,H:440,art:`<g transform="translate(80 0)">
  <rect class="a-sky" x="0" y="45" width="520" height="217"/>
  <path class="a-far" d="M0 262 V170 H40 V140 H80 V180 H120 V150 H170 V190 H230 V130 H280 V170 H330 V120 H380 V160 H430 V140 H480 V175 H520 V262Z"/>
  <path class="a-road" d="M150 262 L190 262 L183 200 L157 200Z"/>
  <rect class="a-stone" x="20" y="112" width="130" height="150"/>
  <path class="a-stone" d="M12 114 L85 84 L158 114Z"/>
  <rect class="a-panel" x="38" y="122" width="94" height="22" rx="3"/><text class="a-txt" x="85" y="138" text-anchor="middle">銀行 BANK</text>
  <rect class="a-white" x="34" y="156" width="10" height="100" opacity=".55"/><rect class="a-white" x="62" y="156" width="10" height="100" opacity=".55"/>
  <rect class="a-white" x="98" y="156" width="10" height="100" opacity=".55"/><rect class="a-white" x="126" y="156" width="10" height="100" opacity=".55"/>
  <rect class="a-dark" x="74" y="206" width="22" height="56"/>
  <rect class="a-shop" x="190" y="160" width="110" height="102"/>
  <path class="a-accent" d="M186 160 H304 L300 180 H190Z"/>
  <path class="a-white" d="M200 160 H214 L212 180 H200Z M228 160 H242 L241 180 H228Z M256 160 H270 L270 180 H257Z M284 160 H298 L298 180 H286Z"/>
  <rect class="a-sky" x="202" y="192" width="54" height="44"/><rect class="a-dark" x="266" y="196" width="24" height="66"/>
  <rect class="a-station" x="318" y="100" width="184" height="162"/>
  <rect class="a-shirt" x="318" y="100" width="184" height="10"/>
  <rect class="a-panel" x="352" y="118" width="116" height="26" rx="3"/><text class="a-txt" x="410" y="136" text-anchor="middle">駅 STATION</text>
  <rect class="a-sky" x="396" y="170" width="90" height="92"/><path class="a-thin" d="M441 170 V262"/>
  <rect class="a-dark" x="172" y="150" width="6" height="134"/>
  <rect class="a-dark" x="150" y="128" width="52" height="20" rx="5"/>
  <circle class="a-green" cx="163" cy="138" r="6"/><circle class="a-amber" cx="176" cy="138" r="6" opacity=".35"/><circle class="a-red" cx="189" cy="138" r="6" opacity=".35"/>
  <path class="a-thin" d="M338 232 V262 M372 232 V262" style="stroke-width:4"/>
  <rect class="a-panel" x="330" y="198" width="50" height="36" rx="2"/>
  <path class="a-thin" d="M336 206 H360 L366 222 H374 M344 228 V210 M336 218 H352" style="stroke:var(--art-accent2)"/>
  <rect class="a-walk" x="0" y="262" width="520" height="24"/>
  <rect class="a-road" x="0" y="286" width="520" height="110"/>
  <path class="a-dash" d="M0 341 H196 M320 341 H520"/>
  <rect class="a-stripe" x="206" y="290" width="10" height="102"/><rect class="a-stripe" x="226" y="290" width="10" height="102"/>
  <rect class="a-stripe" x="246" y="290" width="10" height="102"/><rect class="a-stripe" x="266" y="290" width="10" height="102"/>
  <rect class="a-stripe" x="286" y="290" width="10" height="102"/><rect class="a-stripe" x="306" y="290" width="10" height="102"/>
  <path class="a-car" d="M360 366 V346 Q362 336 374 334 L392 316 H446 L466 334 Q482 336 484 348 V366Z"/>
  <path class="a-sky" d="M398 321 H420 V334 H386Z M426 321 H443 L456 334 H426Z"/>
  <circle class="a-dark" cx="384" cy="367" r="11"/><circle class="a-dark" cx="460" cy="367" r="11"/></g>`,
  t:[
   {kana:'ぎんこう',kanji:'銀行',en:'bank',px:165,py:180,sx:125,sy:22,w:84},
   {kana:'かど',kanji:'角',en:'corner',px:230,py:240,sx:210,sy:22},
   {kana:'しんごう',kanji:'信号',en:'traffic light',px:256,py:138,sx:295,sy:22,w:84},
   {kana:'みせ',kanji:'店',en:'shop',px:325,py:215,sx:380,sy:22},
   {kana:'ちず',kanji:'地図',en:'map',px:435,py:216,sx:465,sy:22},
   {kana:'えき',kanji:'駅',en:'station',px:490,py:131,sx:550,sy:22},
   {kana:'そら',kanji:'空',en:'sky',px:340,py:70,sx:40,sy:80},
   {kana:'ほどう',kanji:'歩道',en:'sidewalk',px:140,py:274,sx:40,sy:274},
   {kana:'ビル',kanji:'',en:'building',px:591,py:200,sx:640,sy:130},
   {kana:'まど',kanji:'窓',en:'window',px:545,py:215,sx:640,sy:210},
   {kana:'タイヤ',kanji:'',en:'tire',px:464,py:367,sx:640,sy:370},
   {kana:'みち',kanji:'道',en:'road, street',px:160,py:340,sx:160,sy:418},
   {kana:'おうだんほどう',kanji:'横断歩道',en:'crosswalk',px:330,py:330,sx:340,sy:418,w:136},
   {kana:'くるま',kanji:'車',en:'car',px:500,py:325,sx:520,sy:418},
  ]},
 nature:{kana:'しぜん',kanji:'自然',en:'Nature',W:680,H:440,art:`
  <rect class="a-sky" x="80" y="45" width="520" height="210"/>
  <circle class="a-amber" cx="540" cy="95" r="26"/>
  <ellipse class="a-white" cx="372" cy="90" rx="36" ry="13"/><ellipse class="a-white" cx="392" cy="80" rx="22" ry="15"/><ellipse class="a-white" cx="356" cy="83" rx="16" ry="11"/>
  <path class="a-stroke" d="M204 90 q8 -10 16 0 q8 -10 16 0"/>
  <path class="a-far" d="M330 255 L430 168 L530 255Z" opacity=".7"/>
  <path class="a-far" d="M130 255 L255 125 L380 255Z"/>
  <path class="a-white" d="M232 149 L255 125 L278 149 L267 144 L255 153 L243 144Z"/>
  <rect class="a-grass" x="80" y="250" width="520" height="145"/>
  <rect class="a-wood2" x="109" y="252" width="6" height="12"/><rect class="a-wood2" x="137" y="252" width="6" height="12"/><rect class="a-wood2" x="163" y="252" width="6" height="12"/>
  <path class="a-leaf" d="M96 256 L112 206 L128 256Z M122 256 L140 196 L158 256Z M150 256 L166 210 L182 256Z"/>
  <rect class="a-wood2" x="512" y="205" width="14" height="58"/><circle class="a-leaf" cx="519" cy="192" r="32"/>
  <rect class="a-field" x="105" y="300" width="120" height="62" rx="3"/><path class="a-fieldline" d="M165 300 V362 M105 331 H225"/>
  <path class="a-water" d="M312 255 Q296 300 322 330 Q350 362 326 395 H272 Q298 362 276 330 Q256 300 296 255Z"/>
  <ellipse class="a-accent" cx="310" cy="364" rx="10" ry="5"/><path class="a-accent" d="M319 364 L328 357 L328 371Z"/>
  <ellipse class="a-stone" cx="395" cy="378" rx="20" ry="11"/>
  <path class="a-leafline" d="M450 390 V356"/>
  <circle class="a-red" cx="443" cy="352" r="5"/><circle class="a-red" cx="457" cy="352" r="5"/><circle class="a-red" cx="450" cy="345" r="5"/><circle class="a-red" cx="450" cy="359" r="5"/><circle class="a-amber" cx="450" cy="352" r="4"/>
  <path class="a-leafline" d="M565 392 l4 -16 l4 16 l4 -13 l4 13 l4 -18 l4 18"/>
  <circle class="a-skin" cx="585" cy="298" r="9"/>
  <path class="a-stroke" d="M585 307 V334 M585 334 L577 352 M585 334 L593 352 M585 314 L575 326 M585 314 L595 326"/>`,
  t:[
   {kana:'とり',kanji:'鳥',en:'bird',px:220,py:88,sx:150,sy:22,w:60},
   {kana:'やま',kanji:'山',en:'mountain',px:255,py:165,sx:260,sy:22,w:60},
   {kana:'くも',kanji:'雲',en:'cloud',px:375,py:86,sx:370,sy:22,w:60},
   {kana:'そら',kanji:'空',en:'sky',px:470,py:70,sx:470,sy:22,w:60},
   {kana:'ひ',kanji:'日',en:'sun',px:540,py:95,sx:570,sy:22,w:60,alts:['たいよう','太陽']},
   {kana:'もり',kanji:'森',en:'forest',px:140,py:235,sx:40,sy:200,w:60},
   {kana:'た',kanji:'田',en:'rice field',px:165,py:331,sx:40,sy:330,w:60,alts:['たんぼ','田んぼ']},
   {kana:'き',kanji:'木',en:'tree',px:519,py:190,sx:640,sy:190,w:60},
   {kana:'ひと',kanji:'人',en:'person',px:585,py:318,sx:640,sy:280,w:60},
   {kana:'かわ',kanji:'川',en:'river',px:291,py:292,sx:230,sy:418,w:60},
   {kana:'さかな',kanji:'魚',en:'fish',px:310,py:364,sx:320,sy:418,w:60},
   {kana:'いし',kanji:'石',en:'stone',px:395,py:376,sx:410,sy:418,w:60},
   {kana:'はな',kanji:'花',en:'flower',px:450,py:352,sx:500,sy:418,w:60},
   {kana:'くさ',kanji:'草',en:'grass',px:577,py:380,sx:590,sy:418,w:60},
  ]},
};
for(const [sid,s] of Object.entries(SCENES)) s.t.forEach((t,i)=>{t.id=sid+'-'+i});

// ===================== helpers =====================
const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5;
const ICON={
 play:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
 mic:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 1 0-7 0v6A3.5 3.5 0 0 0 12 15zm6-3.5a1 1 0 1 0-2 0 4 4 0 0 1-8 0 1 1 0 1 0-2 0 6 6 0 0 0 5 5.91V20H8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2H13v-2.59a6 6 0 0 0 5-5.91z"/></svg>',
 stop:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect fill="currentColor" x="6" y="6" width="12" height="12" rx="2"/></svg>',
 slow:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 12h9M4 7h5M4 17h12"/></svg>',
 edit:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>',
 x:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
};

const KMAP={};
'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo ゔvu'
 .split(' ').forEach(p=>{KMAP[p[0]]=p.slice(1)});
const PUNCT={'、':', ','。':'. ','？':'? ','！':'! ','・':' / ','〜':'~','「':'"','」':'"'};
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
function romaji(kana){
  return toHira(kana||'').split(/(\s+)/).map(tok=>{
    if(!tok.trim()) return tok?' ':'';
    const ch=[...tok]; let last=ch.length-1;
    while(last>=0 && PUNCT[ch[last]]!==undefined) last--;
    let out='', sok=false;
    for(let i=0;i<ch.length;i++){
      const c=ch[i], n=ch[i+1];
      if(c==='っ'){sok=true;continue}
      if(c==='ー'){const v=out.slice(-1); if('aeiou'.includes(v)) out+=v; continue}
      let r=KMAP[c];
      if(r===undefined){out+=PUNCT[c]??c;continue}
      if(i===last && i>0 && PUNCT[ch[i-1]]===undefined){ if(c==='は') r=' wa'; else if(c==='へ') r=' e'; else if(c==='を') r=' o' }
      else if(i===last && ch.length===1 && c==='は') r='wa';
      if(n && 'ゃゅょ'.includes(n) && r.length>1 && r.endsWith('i')){
        const v={'ゃ':'a','ゅ':'u','ょ':'o'}[n], stem=r.slice(0,-1);
        r=/(sh|ch|j)$/.test(stem)?stem+v:stem+'y'+v; i++;
      }
      if(sok){r=r.startsWith('ch')?'t'+r:r[0]+r;sok=false}
      out+=r;
    }
    return out;
  }).join('').replace(/\s+([,.?!])/g,'$1').replace(/\s{2,}/g,' ').trim();
}
const normJa=s=>toHira((s||'').normalize('NFKC')).replace(/[\s、。，．,.!?！？「」『』…・〜~"'()（）]/g,'').toLowerCase();
function lev(a,b){
  a=[...a];b=[...b]; if(!a.length) return b.length; if(!b.length) return a.length;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur}
  return prev[b.length];
}
function similarity(heard,targets){
  const h=normJa(heard); if(!h) return 0;
  let best=0;
  for(const t of targets){const n=normJa(t); if(!n) continue;
    let s=1-lev(h,n)/Math.max([...h].length,[...n].length);
    if([...n].length<=3 && h.includes(n)) s=Math.max(s,.9);
    best=Math.max(best,s)}
  return best;
}
const gradeOf=s=>s>=.85?{t:'Perfect',j:'かんぺき',c:'ok'}:s>=.6?{t:'Good',j:'いいね',c:'line'}:{t:'Try again',j:'もういちど',c:'bad'};

// ===================== state =====================
const LS_KEY='kotoba-line-v1';
const defaultState=()=>({srs:{},edits:{},custom:[],hidden:[],scen:{},label:{},gram:{done:{},drill:{right:0,total:0}},settings:{kanji:true,romaji:true,challenge:false,dir:'jp',deck:'my-all',mode:'flip',lvl:'all',newPer:10},updatedAt:0});
let state=defaultState();
function adopt(obj){const d=defaultState(); state=Object.assign(d,obj||{}); state.settings=Object.assign(d.settings,(obj&&obj.settings)||{});
  const s=state.settings; if(s.deck==='mine') s.deck='my-'+(s.group||'all'); delete s.group}
try{const raw=localStorage.getItem(LS_KEY); if(raw) adopt(JSON.parse(raw))}catch(e){}
let dbRef=null, saveTimer=null, saving=false, again=false;
function save(){
  state.updatedAt=Date.now();
  try{localStorage.setItem(LS_KEY,JSON.stringify(state))}catch(e){}
  if(dbRef){clearTimeout(saveTimer); saveTimer=setTimeout(flushDb,1500)}
}
async function flushDb(){
  if(!dbRef) return; if(saving){again=true;return}
  saving=true;
  try{await dbRef.set(JSON.parse(JSON.stringify(state))); setSync(true)}
  catch(e){ if(e&&e.code==='invalid_argument'){dbRef=null} setSync(false) }
  saving=false; if(again){again=false; flushDb()}
}
function setSync(on){ $('#syncStatus').textContent = on ? 'Progress is saved to your account.' : 'Progress is saved in this browser.' }
async function initDb(){
  if(!window.claude||!window.claude.use) return;
  try{
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user) return;
    const uid=await user.id(); if(!uid) return;
    const ref=db.doc('data/users/'+uid+'/progress');
    const snap=await Promise.race([ref.get(),new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),10000))]);
    const remote=snap.exists?JSON.parse(JSON.stringify(snap.data())):null;
    dbRef=ref; setSync(true);
    if(remote && (remote.updatedAt||0)>(state.updatedAt||0)){
      adopt(remote); try{localStorage.setItem(LS_KEY,JSON.stringify(state))}catch(e){}
      route(true);
    } else if(!remote || (state.updatedAt||0)>(remote.updatedAt||0)) flushDb();
  }catch(e){}
}

function myWords(){
  const hidden=new Set(state.hidden);
  const base=WORDS.filter(w=>!hidden.has(w.id)).map(w=>Object.assign({},w,state.edits[w.id]||{}));
  return base.concat(state.custom.map(w=>Object.assign({custom:true},w)));
}
function pictureWords(){
  const seen=new Map();
  for(const s of Object.values(SCENES)) for(const t of s.t){
    const key=t.kana+'|'+(t.kanji||''); if(seen.has(key)) continue;
    const dup=[...seen.values()].some(w=>w.kana===t.kana);
    seen.set(key,{id:'p-'+t.kana+(dup?'-'+t.kanji:''),kana:t.kana,kanji:t.kanji,en:t.en,alts:t.alts,scene:s.en});
  }
  return [...seen.values()];
}
function wordsById(ids){
  const byId=Object.fromEntries(myWords().map(w=>[w.id,w]));
  return ids.map(id=>byId[id]).filter(Boolean);
}
function groupWords(key){
  const g=GROUPS.find(x=>x.key===key); return g?wordsById(g.ids):myWords();
}
const levelOf=words=>{const ls=[...new Set(words.map(w=>w.level))]; return ls.length===1?ls[0]:'N5·N4'};
const DECKS=[
 ...JLPT_SETS.map(s=>({key:'set-'+s.key,shelf:'similar',level:levelOf(s.words),kana:s.kana,en:s.en,tip:s.tip,similar:true,words:()=>s.words})),
 ...JLPT_LISTS.map(l=>({key:l.key,shelf:l.shelf,level:l.level,kana:l.kana,en:l.en,words:()=>l.words})),
 ...EXAMS.map((x,i)=>({key:'exam-'+x.key,shelf:'exam',kana:'しけん '+(EXAMS.length-i),en:x.en,words:()=>wordsById(x.ids)})),
 ...(EXAMS.length>1?[{key:'exam-all',shelf:'exam',kana:'しけん ぜんぶ',en:'All practice exam words',words:()=>wordsById([...new Set(EXAMS.flatMap(x=>x.ids))])}]:[]),
 ...ADDED_BY_DAY.map(d=>({key:'added-'+d.key,shelf:'added',kana:d.kana,en:d.en,words:()=>wordsById(d.ids)})),
 {key:'my-all',shelf:'mine',kana:'ぜんぶ',en:'All my words',words:myWords},
 ...GROUPS.map(g=>({key:'my-'+g.key,shelf:'mine',kana:g.kana,en:g.en,similar:true,words:()=>groupWords(g.key)})),
 {key:'picture',shelf:'mine',kana:'え',en:'Picture words',words:pictureWords},
];
const SHELVES=[
 {key:'exam',title:'Practice exams',sub:'Words from each practice exam. Try 漢字 → よみ to drill the kanji like the reading questions.'},
 {key:'added',title:'Added by day',sub:'The words you added on each day.'},
 {key:'similar',title:'Similar meaning',sub:'Same English word, different Japanese word. Each set shows which one goes with what.'},
 {key:'verbs',title:'All verbs',sub:'Every N5 and N4 verb, in sets of about 20, in あいうえお order.'},
 {key:'adj',title:'All adjectives',sub:'Every N5 and N4 い and な adjective.'},
 {key:'mine',title:'My words',sub:'The words you added yourself.'},
];
const deckOf=key=>DECKS.find(d=>d.key===key)||DECKS.find(d=>d.key==='my-all');
const deckWords=()=>deckOf(state.settings.deck).words();
const codeOf=(w,i)=>w.level?w.level+String(i+1).padStart(2,'0'):w.id.startsWith('w')?'KL'+w.id.slice(1):w.id.startsWith('c')?'KL+'+(i+1):'PX'+String(i+1).padStart(2,'0');
const targetsOf=w=>[w.kana,...String(w.kanji||'').split('・'),...(w.alts||[])].filter(Boolean);

// ===================== audio out =====================
const TTS={
  ok:'speechSynthesis' in window, voice:null,
  init(){ if(!this.ok) return; const pick=()=>{const vs=speechSynthesis.getVoices();
    this.voice=vs.find(v=>/^ja/i.test(v.lang)&&/Google|Kyoko|Nanami|Otoya|Haruka|Ayumi/i.test(v.name))||vs.find(v=>/^ja/i.test(v.lang))||null};
    pick(); speechSynthesis.addEventListener?.('voiceschanged',pick); },
  speak(text,{rate=.95,onend}={}){
    let done=false; const fin=()=>{if(!done){done=true; onend&&onend()}};
    if(!this.ok){setTimeout(fin,900);return}
    try{speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text.replace(/\s+/g,''));
      u.lang='ja-JP'; if(this.voice) u.voice=this.voice; u.rate=rate; u.onend=fin; u.onerror=fin;
      speechSynthesis.speak(u); setTimeout(fin,1800+[...text].length*280/rate);
    }catch(e){setTimeout(fin,900)}
  },
  stop(){ if(this.ok) try{speechSynthesis.cancel()}catch(e){} }
};
TTS.init();

// ===================== audio in =====================
const Speech={
  mode:'checking', d:null, SR:window.SpeechRecognition||window.webkitSpeechRecognition, cur:null, rec:null, timers:[],
  async init(){
    let d=null;
    try{ if(window.claude&&window.claude.use) d=await claude.use('dictation') }catch(e){}
    if(d){
      this.d=d; this.mode='dictation';
      d.onPartial(({text})=>this.cur&&this.cur.partial(text));
      d.onFinal(({text})=>this.cur&&this.cur.final(text));
      d.onState(({state,reason})=>{ if(state==='idle'&&this.cur){const c=this.cur; this.cur=null; c.end(reason)} this.onState&&this.onState(state) });
    } else this.mode=this.SR?'webspeech':'none';
    micStatus();
  },
  can(){return this.mode==='dictation'||this.mode==='webspeech'},
  clear(){this.timers.forEach(clearTimeout); this.timers=[]},
  later(fn,ms){this.timers.push(setTimeout(fn,ms))},
  // call straight from a click handler
  listen(h){
    let settled=false; const H={partial:t=>!settled&&h.partial(t),done:t=>{if(!settled){settled=true;this.clear();h.done(t)}},fail:c=>{if(!settled){settled=true;this.clear();h.fail(c)}}};
    if(this.mode==='dictation') return this.dict(H);
    if(this.mode==='webspeech') return this.web(H);
    H.fail('none');
  },
  dict(H){
    let text='';
    const quiet=ms=>{this.clear(); this.later(()=>this.stop(),ms); this.later(()=>this.stop(),15000)};
    this.cur={partial:t=>{H.partial(text+t); quiet(2200)}, final:t=>{text+=t; H.partial(text); quiet(1400)},
      end:r=>{ text.trim()?H.done(text.trim()):H.fail(r==='stopped'||r==='viewer_stopped'?'nothing':(r||'nothing')) }};
    this.d.start({language:'ja'}).then(()=>quiet(7000)).catch(e=>{
      const code=e&&e.code||'error'; this.cur=null;
      if(code==='unavailable'||code==='not_granted'){this.mode='none'; micStatus()}
      H.fail(code);
    });
  },
  web(H){
    let fin='', err='';
    try{
      const r=new this.SR(); r.lang='ja-JP'; r.interimResults=true; r.continuous=false;
      r.onresult=e=>{let f='',i='';for(const res of e.results){if(res.isFinal)f+=res[0].transcript;else i+=res[0].transcript} fin=f; H.partial(f+i)};
      r.onerror=e=>{err=e.error};
      r.onend=()=>{this.rec=null; this.onState&&this.onState('idle');
        if(fin.trim()) H.done(fin.trim());
        else{ if(err==='not-allowed'||err==='service-not-allowed'){this.mode='none'; micStatus()} H.fail(err||'nothing') } };
      this.rec=r; r.start(); this.onState&&this.onState('listening');
    }catch(e){ this.mode='none'; micStatus(); H.fail('error') }
  },
  stop(){ this.clear(); if(this.mode==='dictation'&&this.d) this.d.stop().catch(()=>{}); if(this.rec) try{this.rec.stop()}catch(e){} },
};
function micStatus(){
  const el=$('#micStatus'); const m=Speech.mode;
  const map={checking:['','Checking microphone…'],dictation:['on','Speech check on · Japanese'],webspeech:['on','Speech check on · browser'],none:['off','No microphone here · type your answers instead']};
  el.innerHTML=`<span class="dot ${map[m][0]}"></span><span>${map[m][1]}</span>`;
  document.querySelectorAll('.say').forEach(s=>s._refresh&&s._refresh());
}
const MIC_ERR={none:'Speech check is not available here. Type your answer instead.',nothing:'Didn\'t catch anything. Tap the mic and speak a little louder.',not_granted:'Microphone access was declined. Type your answer instead, or allow it from this page\'s Permissions menu.',dismissed:'The microphone question was closed. Tap the mic to try again.',unavailable:'Japanese speech check is not available for this account. Type your answer instead.',rate_limited:'Too many tries at once. Wait a moment and tap again.','no-speech':'Didn\'t hear anything. Tap the mic and try again.','not-allowed':'Microphone is blocked here. Type your answer instead.'};

// speak-and-check widget
function sayWidget(targets,onResult,{placeholder='ひらがなで こたえる'}={}){
  const el=document.createElement('div'); el.className='say';
  el.innerHTML=`<div class="row"><button class="mic" type="button">${ICON.mic}<span>Speak</span></button>
    <button class="btn ghost small tt" type="button">Type instead</button></div>
    <div class="heard jp" aria-live="polite"></div>
    <form class="typed" hidden><input type="text" lang="ja" autocomplete="off" placeholder="${esc(placeholder)}" aria-label="Type your answer in Japanese"><button class="btn small" type="submit">Check</button></form>
    <div class="result"></div>`;
  const mic=$('.mic',el), heard=$('.heard',el), form=$('.typed',el), res=$('.result',el), tt=$('.tt',el);
  let listening=false;
  const setMic=on=>{listening=on; mic.classList.toggle('listening',on); mic.innerHTML=on?`${ICON.stop}<span>Listening… tap to stop</span>`:`${ICON.mic}<span>Speak</span>`};
  const finish=(text)=>{
    const s=similarity(text,targets), g=gradeOf(s);
    heard.classList.remove('partial'); heard.textContent='「'+text+'」';
    res.innerHTML=`<span class="pill ${g.c}">${g.t} · ${g.j}</span><span class="note">${Math.round(s*100)}% match</span>`;
    onResult&&onResult(s,text);
  };
  mic.onclick=()=>{
    if(listening){Speech.stop();return}
    TTS.stop(); res.innerHTML=''; heard.textContent=''; setMic(true);
    Speech.listen({partial:t=>{heard.classList.add('partial'); heard.textContent=t},
      done:t=>{setMic(false); finish(t)},
      fail:c=>{setMic(false); heard.textContent=''; res.innerHTML=`<span class="note">${esc(MIC_ERR[c]||'Speech check stopped. Tap the mic to try again.')}</span>`; if(!Speech.can()) el._refresh()}});
  };
  tt.onclick=()=>{form.hidden=!form.hidden; if(!form.hidden) $('input',form).focus()};
  form.onsubmit=e=>{e.preventDefault(); const v=$('input',form).value.trim(); if(v) finish(v)};
  el._refresh=()=>{const can=Speech.can()||Speech.mode==='checking'; mic.hidden=!can; tt.hidden=!can; if(!can) form.hidden=false};
  el._refresh();
  return el;
}
const playBtn=(text,label='Play',rate)=>`<button class="btn ghost small" type="button" data-say="${esc(text)}"${rate?` data-rate="${rate}"`:''} aria-label="${esc(label||(rate?'Play slowly':'Play'))}">${rate?ICON.slow:ICON.play}${label?`<span>${esc(label)}</span>`:''}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]'); if(b){e.stopPropagation(); TTS.speak(b.dataset.say,{rate:+b.dataset.rate||.95})}},true);

// ===================== routing =====================
const VIEWS={scenes:renderScenes,cards:renderCards,label:renderLabel,grammar:renderGrammar,words:renderWords};
let current='';
function route(force){
  const v=(location.hash||'#scenes').slice(1); const name=VIEWS[v]?v:'scenes';
  if(name===current && !force) return;
  current=name; play=null; TTS.stop(); Speech.stop();
  document.querySelectorAll('nav.route a').forEach(a=>{if(a.dataset.v===name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  VIEWS[name]();
}
window.addEventListener('hashchange',()=>route());
const view=()=>$('#view');
function settingsToggles(keys){
  const lab={kanji:'Show kanji',romaji:'Show romaji',challenge:'Hide my lines (challenge)'};
  return `<div class="row">${keys.map(k=>`<label class="toggle"><input type="checkbox" id="set-${k}" data-set="${k}" ${state.settings[k]?'checked':''}>${lab[k]}</label>`).join('')}</div>`;
}
function bindToggles(root,after){root.querySelectorAll('[data-set]').forEach(i=>i.onchange=()=>{state.settings[i.dataset.set]=i.checked; save(); after()})}

// ===================== scenes =====================
let play=null;
function renderScenes(){
  const v=view();
  v.innerHTML=`<div class="eyebrow">Real encounters</div><h2 class="h2">Speak your part</h2>
   <p class="lede">Each scene is a short conversation. The other person speaks first; when it's your turn, say your line out loud and the app checks how close you got.</p>
   <div class="scenes">${SCENARIOS.map((s,i)=>{const best=state.scen[s.id]; const n=s.lines.filter(l=>l[0]==='you').length;
     return `<button class="scard" type="button" data-s="${s.id}">
       <div class="num"><span class="code">KL ${String(i+1).padStart(2,'0')}</span><span class="kanji">${esc(s.kanji)}</span></div>
       <div class="kana">${esc(s.kana)}</div><div class="en">${esc(s.en)}</div>
       <div class="meta"><span>With ${esc(s.with)}</span><span>·</span><span>${n} lines to say</span>
       ${best?`<span class="pill ${best.best>=85?'ok':best.best>=60?'line':'warn'}">Best ${best.best}%</span>`:''}</div></button>`}).join('')}</div>`;
  v.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>startScenario(b.dataset.s));
}
function startScenario(id){
  const s=SCENARIOS.find(x=>x.id===id);
  play={s,idx:-1,scores:{},token:Symbol()};
  const v=view();
  v.innerHTML=`<div class="player-head"><button class="btn small" type="button" id="backScenes">← All scenes</button>
    <div><div class="eyebrow">${esc(s.where)}</div><h2 class="h2"><span class="jp">${esc(s.kana)}</span> · ${esc(s.en)}</h2></div></div>
    ${settingsToggles(['kanji','romaji','challenge'])}
    <div class="thread" id="thread"></div><div id="turn"></div>`;
  $('#backScenes').onclick=()=>{play=null;TTS.stop();renderScenes()};
  bindToggles(v,()=>{redrawThread(); if(play&&play.s.lines[play.idx]&&play.s.lines[play.idx][0]==='you') showTurn()});
  $('#turn').innerHTML=`<div class="turn"><div class="ask">Ready? ${esc(s.npc)} is waiting.</div><div class="note">Turn your sound on. Lines play automatically.</div><div><button class="btn primary" id="go" type="button">${ICON.play}<span>Start the scene</span></button></div></div>`;
  $('#go').onclick=()=>advance();
}
function bubble(l,i){
  const [who,kj,kana,en]=l, st=state.settings, sc=play.scores[i];
  const hide=who==='you'&&st.challenge&&i===play.idx&&sc===undefined;
  return `<div class="bub ${who}"><div class="who">${who==='npc'?esc(play.s.npc):'You'}${sc!==undefined?`<span class="pill ${gradeOf(sc).c}">${Math.round(sc*100)}%</span>`:''}</div>
    ${hide?'':`<div class="k jp">${esc(kana)}</div>${st.kanji?`<div class="kj">${esc(kj)}</div>`:''}${st.romaji?`<div class="rm">${esc(romaji(kana))}</div>`:''}`}
    <div class="en">${esc(en)}</div>
    ${hide?'':`<div class="tools">${playBtn(kj,'')}${playBtn(kj,'',.6)}</div>`}</div>`;
}
function redrawThread(){ if(!play) return; $('#thread').innerHTML=play.s.lines.slice(0,play.idx+1).filter((l,i)=>!(l[0]==='you'&&i===play.idx)).map((l,i)=>bubble(l,i)).join('') }
function advance(){
  if(!play) return; const tok=play.token;
  play.idx++;
  const l=play.s.lines[play.idx];
  if(!l){ return finishScenario() }
  if(l[0]==='npc'){
    $('#turn').innerHTML='';
    redrawThread(); scrollEnd();
    TTS.speak(l[1],{onend:()=>{ if(play&&play.token===tok) setTimeout(()=>{ if(play&&play.token===tok) advance() },450) }});
  } else { redrawThread(); showTurn() }
}
function scrollEnd(){ const t=$('#turn').firstElementChild||$('#thread').lastElementChild; t&&t.scrollIntoView({block:'nearest',behavior:'smooth'}) }
function showTurn(){
  const i=play.idx, [who,kj,kana,en,alts]=play.s.lines[i], st=state.settings;
  const box=document.createElement('div'); box.className='turn';
  const reveal=st.challenge && play.revealed!==i;
  box.innerHTML=`<div class="eyebrow">Your turn</div><div class="ask">${esc(en)}</div>
    ${reveal?`<div class="row"><span class="hidden-line">${esc(kana)}</span><button class="btn small" type="button" id="hint">Show the line</button></div>`
      :`<div><div class="k jp">${esc(kana)}</div>${st.kanji?`<div class="note jp">${esc(kj)}</div>`:''}${st.romaji?`<div class="note"><i>${esc(romaji(kana))}</i></div>`:''}</div>
       <div class="row">${playBtn(kj,'Hear it')}${playBtn(kj,'Slow',.6)}</div>`}
    <div id="sayslot"></div>
    <div class="row"><span class="spacer"></span><button class="btn small" type="button" id="skip">Skip</button><button class="btn primary" type="button" id="next" hidden>Next →</button></div>`;
  $('#turn').innerHTML=''; $('#turn').appendChild(box);
  const w=sayWidget([kj,kana,...(alts||[])],s=>{ const prev=play.scores[i]; play.scores[i]=prev===undefined?s:Math.max(prev,s); $('#next').hidden=false; $('#skip').hidden=true });
  $('#sayslot').appendChild(w);
  if($('#hint')) $('#hint').onclick=()=>{play.revealed=i; showTurn()};
  $('#skip').onclick=()=>{play.scores[i]=play.scores[i]??0; Speech.stop(); advance()};
  $('#next').onclick=()=>{Speech.stop(); advance()};
  scrollEnd();
}
function finishScenario(){
  const s=play.s; const yours=s.lines.map((l,i)=>[l,i]).filter(([l])=>l[0]==='you');
  const avg=Math.round(yours.reduce((a,[,i])=>a+(play.scores[i]||0),0)/yours.length*100);
  const prev=state.scen[s.id]; state.scen[s.id]={best:Math.max(avg,prev?prev.best:0),last:avg,at:Date.now()}; save();
  play.idx=s.lines.length; redrawThread();
  $('#turn').innerHTML=`<div class="turn"><div class="eyebrow">Scene complete</div><div class="ask">You scored ${avg}% on your lines${prev&&avg>prev.best?' · new best':''}.</div>
   <div class="row">${yours.map(([l,i])=>{const g=gradeOf(play.scores[i]||0);return `<span class="pill ${g.c} jp">${esc(l[2].slice(0,10))}${l[2].length>10?'…':''} ${Math.round((play.scores[i]||0)*100)}%</span>`}).join('')}</div>
   <div class="row"><button class="btn primary" id="again" type="button">Play again</button><button class="btn" id="others" type="button">Other scenes</button></div></div>`;
  $('#again').onclick=()=>startScenario(s.id); $('#others').onclick=()=>{play=null;renderScenes()};
  scrollEnd();
}

// ===================== flashcards =====================
const INTERVALS=[0,1,3,7,14,30,60];
let session=null, cardsAt='home';
function srsOf(id){return state.srs[id]||{box:0,due:0,seen:false}}
function buildSession(all){
  const words=deckWords(), now=Date.now();
  const due=words.filter(w=>{const s=srsOf(w.id);return s.seen&&s.due<=now}).sort((a,b)=>srsOf(a.id).due-srsOf(b.id).due);
  const fresh=words.filter(w=>!srsOf(w.id).seen);
  const q=all?shuffle(words):[...due,...fresh.slice(0,state.settings.newPer)];
  session={q:q.map(w=>w.id),pos:0,flipped:false,done:0,choice:null};
}
function deckStats(d){const w=d.words(),now=Date.now();let due=0,nw=0,learned=0;
  w.forEach(x=>{const s=srsOf(x.id); if(!s.seen)nw++; else if(s.due<=now)due++; if(s.box>=3)learned++}); return {due,nw,learned,total:w.length}}
const counts=()=>deckStats(deckOf(state.settings.deck));
function intervalLabel(id,g){
  const s=srsOf(id); if(g===0) return 'again soon';
  const box=g===1?Math.max(1,s.box):Math.min(6,s.box+(g===3?2:1));
  const d=g===1?Math.max(.5,INTERVALS[box]/2):INTERVALS[box];
  return d<1?'12 h':d+(d===1?' day':' days');
}
function gradeCard(id,g){
  const s=Object.assign({},srsOf(id),{seen:true}); const now=Date.now();
  if(g===0){s.box=0;s.due=now; const q=session.q; q.splice(Math.min(q.length,session.pos+4),0,id)}
  else if(g===1){s.box=Math.max(1,s.box); s.due=now+Math.max(.5,INTERVALS[s.box]/2)*DAY}
  else {s.box=Math.min(6,s.box+(g===3?2:1)); s.due=now+INTERVALS[s.box]*DAY}
  state.srs[id]=s; save();
  session.pos++; session.flipped=false; session.done++; session.choice=null;
  drawCard();
}
function renderCards(){ cardsAt==='study'?renderStudy():renderDeckHome() }

function deckTile(d){
  const c=deckStats(d), ws=d.words();
  return `<button class="dtile" type="button" data-open="${d.key}">
    <span class="dtop">${d.level?`<span class="lvl">${esc(d.level)}</span>`:''}<span>${c.total} words</span>${c.due?`<span class="pill warn">${c.due} due</span>`:''}</span>
    <b class="jp">${esc(d.kana)}</b><span class="den">${esc(d.en)}</span>
    <span class="dprev jp">${esc(ws.slice(0,6).map(w=>w.kana).join('・'))}${ws.length>6?' …':''}</span>
    <span class="dbar" title="${c.learned} of ${c.total} learned"><i style="width:${c.total?c.learned/c.total*100:0}%"></i></span>
  </button>`;
}
function renderDeckHome(){
  const v=view(), st=state.settings, last=deckOf(st.deck), lc=deckStats(last), lvl=st.lvl||'all';
  const show=d=>d.shelf==='mine'||d.shelf==='exam'||d.shelf==='added'||lvl==='all'||(lvl==='N5'?d.level==='N5':d.level!=='N5');
  v.innerHTML=`<div class="eyebrow">Flashcards</div><h2 class="h2">Pick a deck</h2>
   <p class="lede">Every deck shows the words inside before you open it. The similar-meaning sets put look-alike words together, so you learn which one to use.</p>
   <button class="continue" type="button" data-open="${last.key}">
     <span><span class="eyebrow">Continue</span><b class="jp">${esc(last.kana)}</b><span class="den">${esc(last.en)}${last.level?' · '+esc(last.level):''}</span></span>
     <span class="row">${lc.due?`<span class="pill warn">${lc.due} due</span>`:''}${lc.nw?`<span class="pill line">${lc.nw} new</span>`:''}<span class="go">Start →</span></span>
   </button>
   <div class="row" style="margin-top:18px"><div class="seg" role="group" aria-label="JLPT level">${['all','N5','N4'].map(l=>`<button type="button" data-lvl="${l}" aria-pressed="${lvl===l}">${l==='all'?'All levels':l}</button>`).join('')}</div></div>
   ${SHELVES.map(sh=>{const ds=DECKS.filter(d=>d.shelf===sh.key&&show(d));
     return ds.length?`<section class="shelf"><div class="ghead">${esc(sh.title)} · ${ds.length}</div><p class="note">${esc(sh.sub)}</p><div class="dgrid">${ds.map(deckTile).join('')}</div></section>`:''}).join('')}
   <p class="note" style="margin-top:20px">JLPT levels and meanings: <a href="https://jisho.org" target="_blank" rel="noopener">jisho.org</a> (JMdict, CC BY-SA). Example sentences: <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR). The JLPT has no official word list since 2010; levels follow the widely used Tanos lists.</p>`;
  v.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openDeck(b.dataset.open));
  v.querySelectorAll('[data-lvl]').forEach(b=>b.onclick=()=>{st.lvl=b.dataset.lvl; save(); renderDeckHome()});
}
function openDeck(key){ state.settings.deck=key; save(); buildSession(); cardsAt='study'; renderStudy(); window.scrollTo(0,0) }

const compareList=d=>`<div class="cmp">${d.words().map(w=>`<div class="cmprow">
  <div><div class="k jp">${esc(w.kana)}</div>${w.kanji?`<div class="kj jp">${esc(w.kanji)}</div>`:''}</div>
  <div class="m">${esc(w.en)}${w.ex?`<div class="note jp">${esc(w.ex)}</div>`:''}</div>${playBtn(w.tts||w.kana,'')}</div>`).join('')}</div>`;
function renderStudy(){
  if(!session) buildSession();
  const v=view(), st=state.settings, d=deckOf(st.deck);
  v.innerHTML=`<div class="player-head"><button class="btn small" type="button" id="backDecks">← All decks</button>
     <div><div class="eyebrow">${d.level?esc(d.level)+' · ':''}${esc(d.en)}</div><h2 class="h2 jp">${esc(d.kana)}</h2></div></div>
   ${d.tip?`<div class="tipline"><b>Rule</b><span>${esc(d.tip)}</span></div>`:''}
   ${d.similar?`<details class="compare"><summary>See all ${d.words().length} side by side</summary>${compareList(d)}</details>`:''}
   <div class="cardbar">
     <div class="seg" role="group" aria-label="Mode"><button type="button" data-mode="flip" aria-pressed="${st.mode!=='choose'}">Flip cards</button><button type="button" data-mode="choose" aria-pressed="${st.mode==='choose'}">Choose</button></div>
     <div class="seg" role="group" aria-label="Direction"><button type="button" data-dir="jp" aria-pressed="${st.dir==='jp'}">日本語 → EN</button><button type="button" data-dir="en" aria-pressed="${st.dir==='en'}">EN → 日本語</button><button type="button" data-dir="kj" aria-pressed="${st.dir==='kj'}">漢字 → よみ</button></div>
     <span class="spacer"></span><div class="counts" id="counts"></div>
   </div>
   <div class="row" style="margin-top:10px">${settingsToggles(['kanji','romaji'])}</div>
   <div id="cardArea"></div>`;
  $('#backDecks').onclick=()=>{cardsAt='home'; TTS.stop(); renderDeckHome()};
  v.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{st.mode=b.dataset.mode; save(); session.flipped=false; session.choice=null; renderStudy()});
  v.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>{st.dir=b.dataset.dir; save(); session.flipped=false; session.choice=null; renderStudy()});
  bindToggles(v,drawCard);
  drawCard();
}
const dupKana=words=>{const n={}; words.forEach(w=>n[w.kana]=(n[w.kana]||0)+1); return k=>n[k]>1};
const exampleHtml=(w,st)=>w.ex?`<div class="ex"><div class="k jp">${esc(w.ex)}</div>${w.exKana?`<div class="note jp">${esc(w.exKana)}</div>`:''}${st.romaji?`<div class="note"><i>${esc(romaji(w.exKana||w.ex))}</i></div>`:''}<div class="note">${esc(w.exEn||'')}${w.exSrc?` · <a href="https://tatoeba.org/en/sentences/show/${w.exSrc}" target="_blank" rel="noopener">Tatoeba</a>`:''}</div><div>${playBtn(w.exKana||w.ex,'Hear the example')}</div></div>`:'';
function drawCard(){
  const area=$('#cardArea'); if(!area) return;
  const c=counts(), d=deckOf(state.settings.deck);
  $('#counts').innerHTML=`<span class="pill warn">${c.due} due</span><span class="pill line">${c.nw} new</span><span class="pill ok">${c.learned}/${c.total} learned</span>`;
  const words=deckWords(), byId=Object.fromEntries(words.map((w,i)=>[w.id,Object.assign({_i:i},w)]));
  session.q=session.q.filter(id=>byId[id]);
  const id=session.q[session.pos];
  if(!id){
    area.innerHTML=`<div class="panel" style="margin-top:18px;text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center">
      <div class="h2">${session.done?'Round finished':'Nothing due right now'}</div>
      <p class="note">${session.done?`You went through ${session.done} cards. `:''}${c.nw?`${c.nw} new words are still waiting.`:'Every word has been seen.'} ${c.due?`${c.due} are due for review.`:''}</p>
      <div class="row" style="justify-content:center">${(c.nw||c.due)?'<button class="btn primary" id="more" type="button">Start another round</button>':''}<button class="btn" id="cram" type="button">Review the whole deck</button><button class="btn" id="decks" type="button">Pick another deck</button></div></div>`;
    $('#more')&&($('#more').onclick=()=>{buildSession();drawCard()});
    $('#cram').onclick=()=>{buildSession(true);drawCard()};
    $('#decks').onclick=()=>{cardsAt='home';renderDeckHome()};
    return;
  }
  const w=byId[id], st=state.settings, s=srsOf(id), dup=dupKana(words);
  const kj=st.dir==='kj', showKj=k=>(st.kanji||kj||dup(k.kana))&&k.kanji;
  const code=codeOf(w,w._i), prevW=byId[session.q[session.pos-1]], nextW=byId[session.q[session.pos+1]];
  const choose=st.mode==='choose', flipped=session.flipped, front=st.dir==='en'&&!flipped;
  const say=w.tts||w.kana;
  const picked=choose&&session.choice&&session.choice.id===id&&session.choice.picked!==null;
  const kjFront=kj&&w.kanji&&!flipped&&!picked, kjOpts=kj&&w.kanji;
  area.innerHTML=`<div class="sign" id="sign" ${choose?'':'role="button" tabindex="0"'} aria-label="${choose?'Question':flipped?'Card back':'Flip card'}">
     <div class="face">
       <span class="badge stn"><div>${esc(code.slice(0,2))}<b>${esc(code.slice(2))}</b></div></span>
       <span class="box" title="Memory level ${s.box} of 6">${[1,2,3,4,5,6].map(n=>`<i class="${s.box>=n?'on':''}"></i>`).join('')}</span>
       ${st.dir==='en'&&(front||choose)?`<div class="eyebrow">${choose?'Which word means':'How do you say'}</div><div class="bigen">${esc(w.en)}</div>`
        :kjFront?`<div class="eyebrow">How do you read it, and what does it mean?</div><div class="bigkj">${esc(w.kanji)}</div>`
        :`${showKj(w)?`<div class="bigkj">${esc(w.kanji)}</div>`:''}<div class="bigk">${esc(w.kana)}</div>${st.romaji?`<div class="bigr">${esc(romaji(w.kana))}</div>`:''}${w.form?`<div class="note jp">${esc(w.form)}</div>`:''}`}
       ${flipped&&st.dir==='en'?`<div class="note">${esc(w.en)}</div>`:''}
     </div>
     <div class="rail"><span>${prevW?'◀ '+esc(prevW.kana):''}</span><b>${session.pos+1} / ${session.q.length}</b><span>${nextW?esc(st.dir==='jp'?nextW.kana:'?')+' ▶':''}</span></div>
   </div><div id="below"></div>`;
  const backHtml=()=>`<div class="back">
      ${choose&&st.dir==='en'?`<div class="mean jp">${esc(w.kana)}${w.kanji?' · '+esc(w.kanji):''}</div>`:st.dir!=='en'||choose?`<div class="mean">${esc(w.en)}</div>`:''}
      ${w.form&&st.dir==='en'?`<div class="note jp">${esc(w.form)}</div>`:''}
      <div class="row">${playBtn(say,'Hear it')}${playBtn(say,'Slow',.6)}${w.scene?`<span class="pill">From the ${esc(w.scene.toLowerCase())} picture</span>`:''}${w.level?`<span class="pill">${esc(w.level)}</span>`:''}</div>
      ${w.defs?`<div class="note">Dictionary: ${esc(w.defs)}</div>`:''}
      ${exampleHtml(w,st)}
      ${d.similar?`<div class="sibs" aria-label="Words in this set">${words.map(x=>`<span class="pill ${x.id===id?'line':''} jp" title="${esc(x.en)}">${esc(x.kana)}${dup(x.kana)&&x.kanji?' '+esc(x.kanji):''}</span>`).join('')}</div>`:''}
      ${w.wrote?`<div class="wrote">You wrote <b class="jp">${esc(w.wrote)}</b>. ${w.guess?'This is my best guess at the word you meant; fix it in Words if it\'s wrong.':esc(w.note||'Corrected spelling.')}</div>`:''}
      ${choose?'':`<details><summary class="note" style="cursor:pointer">Say it out loud</summary><div id="cardSay" style="margin-top:8px"></div></details>`}
    </div>`;
  const below=$('#below');
  if(choose){
    if(!session.choice||session.choice.id!==id){
      const pool=words.filter(x=>x.id!==id&&x.en!==w.en&&x.kana!==w.kana);
      session.choice={id,opts:shuffle([id,...shuffle(pool).slice(0,d.similar?8:3).map(x=>x.id)]),picked:null};
    }
    const ch=session.choice, done=ch.picked!==null;
    below.innerHTML=`<div class="opts">${ch.opts.map((oid,i)=>{const o=byId[oid];
      const cls=done?(oid===id?'right':oid===ch.picked?'wrong':''):'';
      return `<button class="opt ${cls}" type="button" data-pick="${oid}" ${done?'disabled':''}><small>${i+1}</small><span>${kjOpts?`<b class="jp">${esc(o.kana)}</b>`:st.dir==='en'?`<b class="jp">${esc(o.kana)}</b>${showKj(o)?`<span class="jp note">${esc(o.kanji)}</span>`:''}`:esc(o.en)}</span></button>`}).join('')}</div>
      ${done?backHtml()+(ch.picked===id?'':`<div style="text-align:center;margin-top:12px"><button class="btn primary" id="nextQ" type="button">Next →</button> <span class="note">or press Enter</span></div>`):''}`;
    below.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>pickChoice(b.dataset.pick));
    $('#nextQ')&&($('#nextQ').onclick=()=>gradeCard(id,0));
    return;
  }
  below.innerHTML=flipped?backHtml()+`<div class="grades">${['Again','Hard','Good','Easy'].map((t,g)=>`<button class="g${g}" type="button" data-g="${g}">${t}<small>${intervalLabel(id,g)}</small></button>`).join('')}</div>`
   :`<div style="text-align:center;margin-top:16px"><button class="btn primary" id="flip" type="button">Show answer</button> <span class="note">or press Space</span></div>`;
  const flip=()=>{ if(!session.flipped){session.flipped=true; drawCard(); TTS.speak(say)} };
  $('#sign').onclick=flip; $('#flip')&&($('#flip').onclick=flip);
  area.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>gradeCard(id,+b.dataset.g));
  if($('#cardSay')) $('#cardSay').appendChild(sayWidget(targetsOf(w)));
}
function pickChoice(oid){
  const ch=session.choice; if(!ch||ch.picked!==null) return;
  ch.picked=oid; const id=ch.id, w=deckWords().find(x=>x.id===id);
  drawCard(); TTS.speak(w.tts||w.kana);
  if(oid===id) setTimeout(()=>{ if(current==='cards'&&cardsAt==='study'&&session.choice===ch) gradeCard(id,2) },1600);
}
document.addEventListener('keydown',e=>{
  if(current!=='cards'||cardsAt!=='study'||!session||e.target.closest('input,textarea,select')) return;
  const id=session.q[session.pos]; if(!id) return;
  if(state.settings.mode==='choose'){
    const ch=session.choice; if(!ch) return;
    if(ch.picked===null && /^[1-9]$/.test(e.key) && ch.opts[+e.key-1]){ e.preventDefault(); pickChoice(ch.opts[+e.key-1]) }
    else if(ch.picked!==null && (e.key==='Enter'||e.code==='Space')){ e.preventDefault(); gradeCard(id,ch.picked===id?2:0) }
    return;
  }
  if(e.code==='Space'||e.key==='Enter'){ if(e.target.closest('button,[role=button]')&&e.target.id!=='sign') return; e.preventDefault(); if(!session.flipped){session.flipped=true; drawCard(); const w=deckWords().find(x=>x.id===id); w&&TTS.speak(w.tts||w.kana)} }
  else if(session.flipped && '1234'.includes(e.key)){ gradeCard(id,+e.key-1) }
});

// ===================== label =====================
let lab={scene:'body',mode:'drag',kanji:false};
const chipText=t=>lab.kanji&&t.kanji?t.kanji:t.kana;
const LAB_MODES=[['drag',false,'Drag'],['drag',true,'Drag 漢字'],['say',false,'Say it'],['study',false,'Study'],['study',true,'Study 漢字']];
const bestKey=(scene,kanji)=>scene+(kanji?'-kanji':'');
function renderLabel(){
  const v=view();
  v.innerHTML=`<div class="eyebrow">Picture words</div><h2 class="h2">Name the parts</h2>
   <p class="lede">Drag each word to its spot, or tap a word and then tap the box. Switch to Say it to name the flashing part out loud.${lab.kanji?' 漢字 mode: words are shown in kanji (words with no kanji stay in kana). Tap a word to hear how it is read.':''}</p>
   <div class="picker" role="group" aria-label="Picture">${Object.entries(SCENES).map(([k,s])=>`<button type="button" data-scene="${k}" aria-pressed="${lab.scene===k}"><b>${esc(s.kana)}</b><small>${esc(s.en)}${state.label[k]?` · ${state.label[k]}%`:''}${state.label[bestKey(k,true)]?` · 漢字 ${state.label[bestKey(k,true)]}%`:''}</small></button>`).join('')}</div>
   <div class="row" style="margin-top:14px"><div class="seg" role="group" aria-label="Mode">
     ${LAB_MODES.map(([m,k,l])=>`<button type="button" data-mode="${m}" data-kanji="${k}" aria-pressed="${lab.mode===m&&lab.kanji===k}">${l}</button>`).join('')}</div>
     <span class="spacer"></span><span class="note" id="labScore"></span><button class="btn small" type="button" id="labReset">Start over</button></div>
   <div id="boardWrap"></div><div class="caption" id="caption"></div><div id="labPanel"></div>`;
  v.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>{lab.scene=b.dataset.scene; renderLabel()});
  v.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{lab.mode=b.dataset.mode; lab.kanji=b.dataset.kanji==='true'; renderLabel()});
  $('#labReset').onclick=()=>renderLabel();
  startBoard();
}
function startBoard(){
  const sc=SCENES[lab.scene], W=sc.W, H=sc.H, SH=28;
  lab.placed=new Set(); lab.miss=0; lab.sel=null; lab.order=shuffle(sc.t.map(t=>t.id)); lab.ask=0;
  const wrap=$('#boardWrap');
  const lines=sc.t.map(t=>`<line class="leader" x1="${t.px}" y1="${t.py}" x2="${t.sx}" y2="${t.sy}"/>`).join('');
  const pins=sc.t.map(t=>`<circle class="pin" id="pin-${t.id}" cx="${t.px}" cy="${t.py}" r="7"/>`).join('');
  wrap.innerHTML=`<div class="board" style="aspect-ratio:${W}/${H}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sc.en)} picture">${sc.art}${lines}${pins}</svg>
    ${sc.t.map(t=>{const w=t.w||76;return `<div class="slot" data-t="${t.id}" style="left:${(t.sx-w/2)/W*100}%;top:${(t.sy-SH/2)/H*100}%;width:${w/W*100}%;height:${SH/H*100}%"></div>`}).join('')}</div>`;
  const byId=Object.fromEntries(sc.t.map(t=>[t.id,t]));
  lab.byId=byId;
  wrap.querySelectorAll('.slot').forEach(sl=>sl.onclick=()=>slotTap(sl));
  if(lab.mode==='study'){ wrap.querySelectorAll('.slot').forEach(sl=>{const t=byId[sl.dataset.t]; sl.textContent=chipText(t); sl.classList.add('study')}); $('#caption').innerHTML='<span class="note">Tap any box to hear the word.</span>'; $('#labPanel').innerHTML=''; $('#labScore').textContent=''; return }
  if(lab.mode==='drag') drawBank(); else drawAsk();
  updScore();
}
function updScore(){const n=SCENES[lab.scene].t.length; $('#labScore').textContent=`${lab.placed.size}/${n} placed · ${lab.miss} ${lab.miss===1?'miss':'misses'}`}
function showCaption(t){ $('#caption').innerHTML=`<span class="k">${esc(t.kana)}</span>${t.kanji?`<span class="jp note">${esc(t.kanji)}</span>`:''}<span class="note"><i>${esc(romaji(t.kana))}</i> · ${esc(t.en)}</span>${playBtn(t.kana,'')}`; TTS.speak(t.kana) }
function slotTap(sl){
  const t=lab.byId[sl.dataset.t];
  if(lab.mode==='study'||sl.classList.contains('filled')) return showCaption(t);
  if(lab.mode==='drag'&&lab.sel){ tryPlace(lab.sel,sl) }
}
function fill(id){
  const sl=document.querySelector(`.slot[data-t="${id}"]`), t=lab.byId[id];
  sl.className='slot filled'; sl.textContent=chipText(t); $('#pin-'+CSS.escape(id)).classList.add('done');
  lab.placed.add(id); updScore(); showCaption(t);
  if(lab.placed.size===SCENES[lab.scene].t.length) boardDone();
}
function boardDone(){
  const n=SCENES[lab.scene].t.length, pct=Math.round(n/(n+lab.miss)*100);
  const key=bestKey(lab.scene,lab.kanji); state.label[key]=Math.max(state.label[key]||0,pct); save();
  $('#labPanel').innerHTML=`<div class="turn"><div class="eyebrow">All ${n} named</div><div class="ask">${lab.miss?`${lab.miss} ${lab.miss===1?'miss':'misses'} · ${pct}% first-try accuracy`:'No misses. Perfect.'}</div><div class="row"><button class="btn primary" id="labAgain" type="button">Go again</button>${lab.mode==='drag'?'<button class="btn" id="labSay" type="button">Now say them out loud</button>':''}</div></div>`;
  $('#labAgain').onclick=()=>renderLabel(); $('#labSay')&&($('#labSay').onclick=()=>{lab.mode='say';lab.kanji=false;renderLabel()});
}
function tryPlace(chip,sl){
  const id=chip.dataset.t, t=lab.byId[sl.dataset.t];
  if(sl.classList.contains('filled')) return;
  if(lab.byId[id].kana===t.kana){ chip.remove(); lab.sel=null; fill(sl.dataset.t) }
  else { lab.miss++; sl.classList.remove('shake'); void sl.offsetWidth; sl.classList.add('shake'); chip.classList.remove('sel'); lab.sel=null; updScore() }
}
function drawBank(){
  const sc=SCENES[lab.scene];
  $('#labPanel').innerHTML=`<div class="bank" id="bank">${shuffle(sc.t).map(t=>`<button class="chip" type="button" data-t="${t.id}">${esc(chipText(t))}</button>`).join('')}</div>`;
  $('#bank').querySelectorAll('.chip').forEach(dragify);
}
function dragify(chip){
  let sx,sy,ghost=null,moved=false,over=null;
  chip.addEventListener('pointerdown',e=>{
    if(e.button>0) return; e.preventDefault(); sx=e.clientX; sy=e.clientY; moved=false;
    chip.setPointerCapture(e.pointerId);
  });
  chip.addEventListener('pointermove',e=>{
    if(sx===undefined) return;
    if(!moved && Math.hypot(e.clientX-sx,e.clientY-sy)>6){ moved=true; ghost=chip.cloneNode(true); ghost.classList.add('drag-ghost'); document.body.appendChild(ghost); chip.classList.add('gone') }
    if(moved){ ghost.style.left=e.clientX+'px'; ghost.style.top=e.clientY+'px';
      const el=document.elementFromPoint(e.clientX,e.clientY), sl=el&&el.closest('.slot:not(.filled)');
      if(over&&over!==sl) over.classList.remove('hover'); if(sl) sl.classList.add('hover'); over=sl }
  });
  const end=e=>{
    if(sx===undefined) return; sx=undefined;
    if(over) over.classList.remove('hover');
    if(moved){ ghost&&ghost.remove(); ghost=null; chip.classList.remove('gone'); if(over) tryPlace(chip,over); over=null }
    else if(e.type==='pointerup'){ TTS.speak(lab.byId[chip.dataset.t].kana); document.querySelectorAll('.chip.sel').forEach(c=>c!==chip&&c.classList.remove('sel')); chip.classList.toggle('sel'); lab.sel=chip.classList.contains('sel')?chip:null }
  };
  chip.addEventListener('pointerup',end); chip.addEventListener('pointercancel',end);
  chip.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault(); document.querySelectorAll('.chip.sel').forEach(c=>c!==chip&&c.classList.remove('sel')); chip.classList.toggle('sel'); lab.sel=chip.classList.contains('sel')?chip:null} });
}
function drawAsk(){
  document.querySelectorAll('.pin.active').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.slot.ask').forEach(s=>{s.classList.remove('ask'); if(!s.classList.contains('filled')) s.textContent=''});
  const id=lab.order.find(x=>!lab.placed.has(x));
  if(!id) return;
  const t=lab.byId[id];
  $('#pin-'+CSS.escape(id)).classList.add('active');
  const sl=document.querySelector(`.slot[data-t="${id}"]`); sl.classList.add('ask'); sl.textContent='?';
  const panel=$('#labPanel');
  panel.innerHTML=`<div class="turn"><div class="eyebrow">Say it</div><div class="ask">What is the flashing part called in Japanese?</div><div id="askSay"></div>
    <div class="row"><button class="btn small" type="button" id="askHint">Hint</button><button class="btn small" type="button" id="askShow">Show me</button><span class="spacer"></span><button class="btn small" type="button" id="askSkip">Skip</button></div><div class="note" id="askNote"></div></div>`;
  $('#askSay').appendChild(sayWidget([t.kana,t.kanji,...(t.alts||[])],s=>{ if(s>=.6){ fill(id); setTimeout(()=>{ if(current==='label'&&lab.mode==='say') drawAsk() },1400)} else { lab.miss++; updScore() } }));
  $('#askHint').onclick=()=>{$('#askNote').innerHTML=`Starts with <b class="jp">${esc([...t.kana][0])}</b> · ${esc(t.en)}`};
  $('#askShow').onclick=()=>{lab.miss++; updScore(); $('#askNote').innerHTML=`<b class="jp">${esc(t.kana)}</b> ${t.kanji?`(${esc(t.kanji)})`:''} · ${esc(t.en)} — now say it.`; TTS.speak(t.kana)};
  $('#askSkip').onclick=()=>{Speech.stop(); lab.order.push(lab.order.splice(lab.order.indexOf(id),1)[0]); drawAsk()};
}

// ===================== words =====================
let wEdit=null, wQuery='', wShowHidden=false;
function renderWords(){
  const v=view(), words=myWords(), list=words;
  const needsCheck=w=>w.guess&&!(state.edits[w.id]&&state.edits[w.id].checked);
  const guesses=words.filter(needsCheck);
  v.innerHTML=`<div class="eyebrow">Your list</div><h2 class="h2">Words · ${words.length}</h2>
   <p class="lede">Your words, with readings and meanings. A few looked misspelled, so I fixed them; the ones marked <span class="pill warn">check</span> are my best guess at what you meant.</p>
   ${guesses.length?`<div class="wrote" style="margin-top:12px">Please check ${guesses.length}: ${guesses.map(w=>`<b class="jp">${esc(w.wrote)}</b> → <b class="jp">${esc(w.kana)}</b>`).join(' · ')}</div>`:''}
   <div class="row" style="margin-top:16px"><input type="search" id="wq" placeholder="Search kana, kanji, English or romaji" value="${esc(wQuery)}" style="flex:1;min-width:180px" aria-label="Search words"><button class="btn primary" type="button" id="wAdd">+ Add a word</button></div>
   ${wEdit==='new'?formHtml({}):''}
   <div class="wlist">${list.map((w,i)=>wEdit===w.id?formHtml(w):`<div class="wrow" data-s="${esc([w.kana,w.kanji,w.en,romaji(w.kana)].join(' ').toLowerCase())}">
      <span class="code">${esc(codeOf(w,words.indexOf(w)))}</span>
      <div><div class="k">${esc(w.kana)}</div><div class="kj">${esc(w.kanji||'')}${w.kanji?' · ':''}<i>${esc(romaji(w.kana))}</i></div></div>
      <div class="m">${esc(w.en)} ${needsCheck(w)?`<span class="pill warn">check</span> <button class="btn ghost small" type="button" data-ok="${w.id}">Looks right</button>`:''}${w.wrote?`<div class="note">you wrote <span class="jp">${esc(w.wrote)}</span></div>`:''}</div>
      <div class="acts">${playBtn(w.tts||w.kana,'')}<button class="btn ghost small" type="button" data-edit="${w.id}" aria-label="Edit">${ICON.edit}</button><button class="btn ghost small" type="button" data-del="${w.id}" aria-label="Remove">${ICON.x}</button></div></div>`).join('')}</div>
   ${state.hidden.length?`<p class="note" style="margin-top:14px">${state.hidden.length} removed. <button class="btn ghost small" type="button" id="restore">Put them back</button></p>`:''}`;
  const wq=$('#wq'), filter=()=>{wQuery=wq.value; const q=wQuery.trim().toLowerCase(); v.querySelectorAll('.wrow').forEach(r=>{r.hidden=!!q&&!r.dataset.s.includes(q)})};
  wq.oninput=filter; filter();
  v.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>{state.edits[b.dataset.ok]=Object.assign({},state.edits[b.dataset.ok],{checked:true}); save(); renderWords()});
  $('#wAdd').onclick=()=>{wEdit='new'; renderWords(); $('#f-kana').focus()};
  v.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{wEdit=b.dataset.edit; renderWords(); $('#f-kana').focus()});
  v.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const id=b.dataset.del;
    if(id.startsWith('c')) state.custom=state.custom.filter(w=>w.id!==id); else state.hidden.push(id); save(); renderWords()});
  $('#restore')&&($('#restore').onclick=()=>{state.hidden=[]; save(); renderWords()});
  const f=$('#wform'); if(f){
    f.onsubmit=e=>{e.preventDefault(); const val=k=>$('#f-'+k).value.trim();
      const data={kana:val('kana'),kanji:val('kanji'),en:val('en'),ex:val('ex'),exEn:val('exEn')};
      if(!data.kana||!data.en){$('#f-err').textContent='Add the kana and the meaning.';return}
      if(wEdit==='new') state.custom.push(Object.assign({id:'c'+Date.now().toString(36)},data));
      else if(wEdit.startsWith('c')) Object.assign(state.custom.find(w=>w.id===wEdit),data);
      else state.edits[wEdit]=Object.assign({},state.edits[wEdit],data,{checked:true});
      save(); wEdit=null; renderWords()};
    $('#f-cancel').onclick=()=>{wEdit=null; renderWords()};
    $('#f-kana').oninput=()=>{$('#f-rm').textContent=romaji($('#f-kana').value)};
  }
}
function formHtml(w){
  return `<form class="wform" id="wform">
    <label>Kana<input type="text" id="f-kana" lang="ja" value="${esc(w.kana||'')}" placeholder="ひらがな"><span class="note" id="f-rm">${esc(romaji(w.kana||''))}</span></label>
    <label>Kanji (optional)<input type="text" id="f-kanji" lang="ja" value="${esc(w.kanji||'')}"></label>
    <label class="full">Meaning<input type="text" id="f-en" value="${esc(w.en||'')}"></label>
    <label>Example sentence (optional)<input type="text" id="f-ex" lang="ja" value="${esc(w.ex||'')}"></label>
    <label>Example in English<input type="text" id="f-exEn" value="${esc(w.exEn||'')}"></label>
    <div class="full row"><button class="btn primary" type="submit">${w.id?'Save':'Add word'}</button><button class="btn" type="button" id="f-cancel">Cancel</button><span class="note" id="f-err" style="color:var(--bad)"></span></div></form>`;
}

// ===================== boot =====================
route(true);
setTimeout(()=>{ Speech.init(); initDb(); },0);
