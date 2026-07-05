const STARTER_LEVELS = [
  level(1, "颜色星球", "颜色", [
    ["red", "红色", "The apple is red.", "苹果是红色的。"],
    ["blue", "蓝色", "The sky is blue.", "天空是蓝色的。"],
    ["green", "绿色", "The leaf is green.", "叶子是绿色的。"],
    ["yellow", "黄色", "I have a yellow bag.", "我有一个黄色书包。"],
    ["black", "黑色", "The cat is black.", "这只猫是黑色的。"],
    ["white", "白色", "The snow is white.", "雪是白色的。"],
    ["pink", "粉色", "My dress is pink.", "我的裙子是粉色的。"],
    ["orange", "橙色", "The ball is orange.", "球是橙色的。"],
    ["purple", "紫色", "I like purple flowers.", "我喜欢紫色的花。"],
    ["brown", "棕色", "The desk is brown.", "桌子是棕色的。"]
  ]),
  level(2, "数字星球", "数字", [
    ["one", "一", "I have one pencil.", "我有一支铅笔。"],
    ["two", "二", "Two birds are in the tree.", "树上有两只鸟。"],
    ["three", "三", "I see three stars.", "我看见三颗星星。"],
    ["four", "四", "There are four cups.", "有四个杯子。"],
    ["five", "五", "Five children are here.", "五个孩子在这里。"],
    ["six", "六", "The box has six toys.", "盒子里有六个玩具。"],
    ["seven", "七", "Seven days make a week.", "七天是一周。"],
    ["eight", "八", "I am eight years old.", "我八岁。"],
    ["nine", "九", "Nine books are on the shelf.", "书架上有九本书。"],
    ["ten", "十", "Count from one to ten.", "从一数到十。"]
  ]),
  level(3, "家庭星球", "家庭", [
    ["mother", "妈妈", "My mother is kind.", "我的妈妈很亲切。"],
    ["father", "爸爸", "My father can cook.", "我的爸爸会做饭。"],
    ["sister", "姐妹", "My sister likes music.", "我的姐姐喜欢音乐。"],
    ["brother", "兄弟", "My brother is funny.", "我的弟弟很有趣。"],
    ["baby", "婴儿", "The baby is sleeping.", "宝宝正在睡觉。"],
    ["family", "家庭", "I love my family.", "我爱我的家庭。"],
    ["grandma", "奶奶；外婆", "Grandma tells a story.", "奶奶讲了一个故事。"],
    ["grandpa", "爷爷；外公", "Grandpa has a hat.", "爷爷有一顶帽子。"],
    ["parent", "父母", "A parent comes to school.", "一位家长来到学校。"],
    ["home", "家", "I go home after school.", "放学后我回家。"]
  ]),
  level(4, "动物星球", "动物", [
    ["cat", "猫", "The cat is on the chair.", "猫在椅子上。"],
    ["dog", "狗", "The dog runs fast.", "狗跑得很快。"],
    ["bird", "鸟", "A bird can fly.", "鸟会飞。"],
    ["fish", "鱼", "The fish is in the water.", "鱼在水里。"],
    ["rabbit", "兔子", "The rabbit has long ears.", "兔子有长耳朵。"],
    ["horse", "马", "The horse is big.", "马很大。"],
    ["cow", "奶牛", "The cow gives milk.", "奶牛产奶。"],
    ["duck", "鸭子", "The duck can swim.", "鸭子会游泳。"],
    ["monkey", "猴子", "The monkey likes bananas.", "猴子喜欢香蕉。"],
    ["tiger", "老虎", "The tiger is strong.", "老虎很强壮。"]
  ]),
  level(5, "食物星球", "食物", [
    ["apple", "苹果", "I eat an apple.", "我吃一个苹果。"],
    ["banana", "香蕉", "The banana is yellow.", "香蕉是黄色的。"],
    ["bread", "面包", "I want some bread.", "我想要一些面包。"],
    ["cake", "蛋糕", "The cake is sweet.", "蛋糕很甜。"],
    ["milk", "牛奶", "Drink some milk.", "喝一些牛奶。"],
    ["water", "水", "I need water.", "我需要水。"],
    ["rice", "米饭", "Rice is on the plate.", "米饭在盘子里。"],
    ["egg", "鸡蛋", "An egg is in the bowl.", "碗里有一个鸡蛋。"],
    ["juice", "果汁", "I like orange juice.", "我喜欢橙汁。"],
    ["cheese", "奶酪", "The mouse likes cheese.", "老鼠喜欢奶酪。"]
  ]),
  level(6, "学校星球", "学校", [
    ["school", "学校", "I go to school.", "我去上学。"],
    ["class", "班级；课", "Our class is happy.", "我们的班级很快乐。"],
    ["teacher", "老师", "The teacher smiles.", "老师微笑了。"],
    ["student", "学生", "A student reads a book.", "一个学生在读书。"],
    ["book", "书", "Open your book.", "打开你的书。"],
    ["pencil", "铅笔", "This pencil is short.", "这支铅笔很短。"],
    ["ruler", "尺子", "Use a ruler.", "用一把尺子。"],
    ["desk", "书桌", "The desk is clean.", "书桌很干净。"],
    ["chair", "椅子", "Sit on the chair.", "坐在椅子上。"],
    ["bag", "书包", "My bag is heavy.", "我的书包很重。"]
  ]),
  level(7, "身体星球", "身体", [
    ["head", "头", "Touch your head.", "摸摸你的头。"],
    ["hair", "头发", "Her hair is long.", "她的头发很长。"],
    ["eye", "眼睛", "Close one eye.", "闭上一只眼睛。"],
    ["ear", "耳朵", "My ear hurts.", "我的耳朵疼。"],
    ["nose", "鼻子", "The dog has a black nose.", "狗有黑色的鼻子。"],
    ["mouth", "嘴巴", "Open your mouth.", "张开你的嘴。"],
    ["hand", "手", "Raise your hand.", "举起你的手。"],
    ["arm", "手臂", "My arm is strong.", "我的手臂很有力。"],
    ["leg", "腿", "My leg is long.", "我的腿很长。"],
    ["foot", "脚", "One foot is wet.", "一只脚湿了。"]
  ]),
  level(8, "衣物星球", "衣物", [
    ["shirt", "衬衫", "This shirt is new.", "这件衬衫是新的。"],
    ["dress", "连衣裙", "The dress is pretty.", "这条裙子很漂亮。"],
    ["skirt", "短裙", "My skirt is blue.", "我的短裙是蓝色的。"],
    ["trousers", "裤子", "His trousers are black.", "他的裤子是黑色的。"],
    ["shoes", "鞋子", "My shoes are clean.", "我的鞋子很干净。"],
    ["hat", "帽子", "Put on your hat.", "戴上你的帽子。"],
    ["coat", "外套", "Wear a coat today.", "今天穿外套。"],
    ["sock", "袜子", "One sock is red.", "一只袜子是红色的。"],
    ["jacket", "夹克", "The jacket is warm.", "夹克很暖和。"],
    ["glove", "手套", "I have one glove.", "我有一只手套。"]
  ]),
  level(9, "房间星球", "房间", [
    ["room", "房间", "This room is small.", "这个房间很小。"],
    ["bed", "床", "The bed is soft.", "床很软。"],
    ["door", "门", "Close the door.", "关上门。"],
    ["window", "窗户", "Open the window.", "打开窗户。"],
    ["table", "桌子", "The table is round.", "桌子是圆的。"],
    ["lamp", "台灯", "The lamp is bright.", "台灯很亮。"],
    ["sofa", "沙发", "Sit on the sofa.", "坐在沙发上。"],
    ["kitchen", "厨房", "Mum is in the kitchen.", "妈妈在厨房里。"],
    ["bathroom", "浴室", "The bathroom is clean.", "浴室很干净。"],
    ["garden", "花园", "Flowers are in the garden.", "花在花园里。"]
  ]),
  level(10, "动作星球", "动作", [
    ["run", "跑", "I can run fast.", "我能跑得很快。"],
    ["walk", "走路", "We walk to school.", "我们走路去学校。"],
    ["jump", "跳", "The frog can jump.", "青蛙会跳。"],
    ["swim", "游泳", "Fish can swim.", "鱼会游泳。"],
    ["read", "读", "Read the story.", "读这个故事。"],
    ["write", "写", "Write your name.", "写下你的名字。"],
    ["draw", "画", "Draw a star.", "画一颗星星。"],
    ["sing", "唱歌", "We sing a song.", "我们唱一首歌。"],
    ["dance", "跳舞", "They dance together.", "他们一起跳舞。"],
    ["play", "玩；打", "I play with a ball.", "我玩球。"]
  ]),
  level(11, "地点星球", "地点", [
    ["park", "公园", "We play in the park.", "我们在公园玩。"],
    ["shop", "商店", "The shop is open.", "商店开门了。"],
    ["street", "街道", "The street is busy.", "街道很热闹。"],
    ["zoo", "动物园", "We go to the zoo.", "我们去动物园。"],
    ["library", "图书馆", "The library is quiet.", "图书馆很安静。"],
    ["hospital", "医院", "Dad goes to the hospital.", "爸爸去医院。"],
    ["station", "车站", "Meet me at the station.", "在车站见我。"],
    ["cinema", "电影院", "The cinema is near.", "电影院很近。"],
    ["beach", "海滩", "The beach is sunny.", "海滩阳光明媚。"],
    ["farm", "农场", "Animals live on the farm.", "动物住在农场。"]
  ]),
  level(12, "交通星球", "交通", [
    ["bus", "公交车", "Take the bus.", "乘公交车。"],
    ["car", "汽车", "The car is red.", "汽车是红色的。"],
    ["bike", "自行车", "I ride a bike.", "我骑自行车。"],
    ["train", "火车", "The train is long.", "火车很长。"],
    ["plane", "飞机", "A plane is in the sky.", "飞机在天空中。"],
    ["boat", "船", "The boat is on the lake.", "船在湖上。"],
    ["taxi", "出租车", "Call a taxi.", "叫一辆出租车。"],
    ["truck", "卡车", "The truck is big.", "卡车很大。"],
    ["ship", "轮船", "The ship is at sea.", "轮船在海上。"],
    ["ride", "骑；乘坐", "Can you ride a bike?", "你会骑自行车吗？"]
  ]),
  level(13, "天气星球", "天气", [
    ["sun", "太阳", "The sun is hot.", "太阳很热。"],
    ["rain", "雨", "Rain is falling.", "雨正在下。"],
    ["snow", "雪", "Snow is white.", "雪是白色的。"],
    ["wind", "风", "The wind is strong.", "风很大。"],
    ["cloud", "云", "A cloud is in the sky.", "天上有一朵云。"],
    ["hot", "热的", "It is hot today.", "今天很热。"],
    ["cold", "冷的", "It is cold outside.", "外面很冷。"],
    ["warm", "暖和的", "The room is warm.", "房间很暖和。"],
    ["cool", "凉爽的", "The water is cool.", "水很凉。"],
    ["weather", "天气", "How is the weather?", "天气怎么样？"]
  ]),
  level(14, "时间星球", "时间", [
    ["day", "白天；一天", "Have a good day.", "祝你今天愉快。"],
    ["night", "夜晚", "Stars come out at night.", "星星在夜晚出来。"],
    ["morning", "早上", "Good morning!", "早上好！"],
    ["afternoon", "下午", "See you this afternoon.", "今天下午见。"],
    ["evening", "晚上", "We read in the evening.", "我们晚上读书。"],
    ["today", "今天", "Today is Monday.", "今天是星期一。"],
    ["tomorrow", "明天", "Tomorrow is my birthday.", "明天是我的生日。"],
    ["week", "星期；周", "A week has seven days.", "一周有七天。"],
    ["month", "月份", "This month is July.", "这个月是七月。"],
    ["year", "年", "A year has twelve months.", "一年有十二个月。"]
  ]),
  level(15, "爱好星球", "爱好", [
    ["music", "音乐", "I like music.", "我喜欢音乐。"],
    ["sport", "运动", "Sport is fun.", "运动很有趣。"],
    ["football", "足球", "We play football.", "我们踢足球。"],
    ["basketball", "篮球", "Basketball is exciting.", "篮球很令人兴奋。"],
    ["game", "游戏", "This game is easy.", "这个游戏很简单。"],
    ["story", "故事", "Tell me a story.", "给我讲个故事。"],
    ["picture", "图片；画", "Look at the picture.", "看这幅图。"],
    ["song", "歌曲", "This song is nice.", "这首歌很好听。"],
    ["toy", "玩具", "The toy is small.", "玩具很小。"],
    ["hobby", "爱好", "My hobby is drawing.", "我的爱好是画画。"]
  ]),
  level(16, "形容词星球", "形容词", [
    ["big", "大的", "The elephant is big.", "大象很大。"],
    ["small", "小的", "The ant is small.", "蚂蚁很小。"],
    ["long", "长的", "The snake is long.", "蛇很长。"],
    ["short", "短的；矮的", "This pencil is short.", "这支铅笔很短。"],
    ["new", "新的", "I have a new bike.", "我有一辆新自行车。"],
    ["old", "旧的；老的", "The house is old.", "房子很旧。"],
    ["happy", "开心的", "The child is happy.", "孩子很开心。"],
    ["sad", "伤心的", "She is sad today.", "她今天很伤心。"],
    ["easy", "容易的", "This word is easy.", "这个单词很容易。"],
    ["difficult", "困难的", "The puzzle is difficult.", "这个谜题很难。"]
  ]),
  level(17, "日常星球", "日常", [
    ["eat", "吃", "I eat breakfast.", "我吃早饭。"],
    ["drink", "喝", "Drink some water.", "喝一些水。"],
    ["sleep", "睡觉", "The baby sleeps.", "宝宝睡觉。"],
    ["wash", "洗", "Wash your hands.", "洗洗你的手。"],
    ["clean", "打扫；干净的", "Clean the table.", "打扫桌子。"],
    ["open", "打开", "Open the box.", "打开盒子。"],
    ["close", "关闭", "Close your book.", "合上你的书。"],
    ["look", "看", "Look at me.", "看着我。"],
    ["listen", "听", "Listen to the song.", "听这首歌。"],
    ["help", "帮助", "Please help me.", "请帮助我。"]
  ]),
  level(18, "购物星球", "购物", [
    ["buy", "买", "I buy a book.", "我买一本书。"],
    ["sell", "卖", "They sell fruit.", "他们卖水果。"],
    ["money", "钱", "I have some money.", "我有一些钱。"],
    ["price", "价格", "What is the price?", "价格是多少？"],
    ["cheap", "便宜的", "This pen is cheap.", "这支笔很便宜。"],
    ["expensive", "昂贵的", "The coat is expensive.", "这件外套很贵。"],
    ["market", "市场", "We go to the market.", "我们去市场。"],
    ["store", "商店", "The store is big.", "商店很大。"],
    ["pay", "付款", "I pay for the cake.", "我付蛋糕的钱。"],
    ["change", "零钱；改变", "Here is your change.", "这是找给你的零钱。"]
  ]),
  level(19, "感觉星球", "感觉", [
    ["hungry", "饿的", "I am hungry.", "我饿了。"],
    ["thirsty", "渴的", "She is thirsty.", "她渴了。"],
    ["tired", "累的", "Dad is tired.", "爸爸累了。"],
    ["sick", "生病的", "The boy is sick.", "男孩生病了。"],
    ["fine", "好的", "I am fine, thank you.", "我很好，谢谢。"],
    ["angry", "生气的", "The cat is angry.", "猫生气了。"],
    ["afraid", "害怕的", "I am afraid of the dark.", "我害怕黑暗。"],
    ["excited", "兴奋的", "We are excited.", "我们很兴奋。"],
    ["kind", "友善的", "My teacher is kind.", "我的老师很友善。"],
    ["careful", "小心的", "Be careful on the road.", "在路上要小心。"]
  ]),
  level(20, "句子星球", "常用表达", [
    ["hello", "你好", "Hello, I am Ben.", "你好，我是本。"],
    ["goodbye", "再见", "Goodbye, see you soon.", "再见，很快见。"],
    ["please", "请", "Please sit down.", "请坐下。"],
    ["thanks", "谢谢", "Thanks for your help.", "谢谢你的帮助。"],
    ["sorry", "对不起", "I am sorry.", "我很抱歉。"],
    ["welcome", "欢迎；不客气", "Welcome to my home.", "欢迎来到我家。"],
    ["again", "再一次", "Say it again, please.", "请再说一遍。"],
    ["ready", "准备好的", "Are you ready?", "你准备好了吗？"],
    ["answer", "回答；答案", "Write the answer.", "写下答案。"],
    ["question", "问题", "I have a question.", "我有一个问题。"]
  ])
];

const ADVANCED_THEMES = [
  theme("home", "家庭生活", "🏠", 110, ["aunt:阿姨", "uncle:叔叔", "cousin:表亲", "daughter:女儿", "son:儿子", "child:孩子", "children:孩子们", "people:人们", "person:人", "address:地址", "flat:公寓", "floor:楼层", "wall:墙", "roof:屋顶", "stairs:楼梯", "garage:车库", "yard:院子", "mirror:镜子", "clock:时钟", "phone:电话", "computer:电脑", "television:电视", "radio:收音机", "blanket:毯子", "pillow:枕头", "cupboard:橱柜", "fridge:冰箱", "plate:盘子", "bowl:碗", "spoon:勺子"]),
  theme("school", "学校学习", "📚", 120, ["lesson:课", "homework:家庭作业", "test:测试", "exam:考试", "answer:答案", "question:问题", "page:页", "line:行", "letter:字母", "word:单词", "sentence:句子", "number:数字", "maths:数学", "science:科学", "history:历史", "geography:地理", "art:美术", "music:音乐", "computer:电脑", "board:黑板", "paper:纸", "notebook:笔记本", "marker:记号笔", "rubber:橡皮", "scissors:剪刀", "glue:胶水", "map:地图", "dictionary:词典", "project:项目", "team:团队"]),
  theme("food", "食物饮品", "🍎", 110, ["breakfast:早餐", "lunch:午餐", "dinner:晚餐", "meal:一餐", "fruit:水果", "vegetable:蔬菜", "potato:土豆", "tomato:西红柿", "carrot:胡萝卜", "onion:洋葱", "salad:沙拉", "soup:汤", "chicken:鸡肉", "meat:肉", "fish:鱼肉", "sausage:香肠", "sandwich:三明治", "pizza:披萨", "pasta:意大利面", "noodle:面条", "butter:黄油", "sugar:糖", "salt:盐", "pepper:胡椒", "tea:茶", "coffee:咖啡", "lemonade:柠檬水", "bottle:瓶子", "glass:玻璃杯", "menu:菜单"]),
  theme("sports", "运动游戏", "⚽", 105, ["ball:球", "race:比赛", "winner:获胜者", "score:得分", "team:队伍", "player:运动员", "coach:教练", "match:比赛", "tennis:网球", "badminton:羽毛球", "baseball:棒球", "volleyball:排球", "hockey:曲棍球", "skate:滑冰", "ski:滑雪", "climb:攀爬", "camp:露营", "run:跑", "runner:跑步者", "jump:跳", "pool:泳池", "club:俱乐部", "exercise:锻炼", "healthy:健康的", "strong:强壮的", "fast:快的", "slow:慢的", "win:赢", "lose:输", "practice:练习"]),
  theme("travel", "旅行交通", "🚌", 115, ["airport:机场", "ticket:票", "passport:护照", "journey:旅程", "trip:旅行", "holiday:假期", "hotel:酒店", "museum:博物馆", "bridge:桥", "road:道路", "traffic:交通", "map:地图", "left:左边", "right:右边", "straight:直的", "near:近的", "far:远的", "arrive:到达", "leave:离开", "visit:参观", "tourist:游客", "suitcase:手提箱", "camera:相机", "photo:照片", "country:国家", "city:城市", "village:村庄", "town:城镇", "island:岛", "mountain:山"]),
  theme("shopping", "购物服务", "🛒", 95, ["customer:顾客", "cashier:收银员", "receipt:收据", "size:尺码", "large:大的", "medium:中号的", "small:小的", "try:试", "choose:选择", "cost:花费", "cash:现金", "card:卡", "pound:英镑", "dollar:美元", "cent:分", "sale:促销", "shopkeeper:店主", "supermarket:超市", "bakery:面包店", "bookshop:书店", "clothes:衣服", "pair:一双", "packet:一包", "box:盒子", "bag:袋子", "gift:礼物", "present:礼物", "list:清单", "need:需要", "want:想要"]),
  theme("health", "身体健康", "🩺", 105, ["doctor:医生", "nurse:护士", "medicine:药", "pain:疼痛", "headache:头痛", "stomach:胃", "tooth:牙齿", "toothache:牙痛", "fever:发烧", "cough:咳嗽", "cold:感冒", "hurt:受伤", "well:健康的", "better:更好的", "rest:休息", "sleepy:困的", "wake:醒来", "brush:刷", "shower:淋浴", "soap:肥皂", "towel:毛巾", "safe:安全的", "dangerous:危险的", "problem:问题", "feel:感觉", "smile:微笑", "cry:哭", "laugh:笑", "voice:声音", "heart:心"]),
  theme("nature", "自然世界", "🌿", 120, ["tree:树", "flower:花", "grass:草", "forest:森林", "river:河流", "lake:湖", "sea:海", "ocean:海洋", "sand:沙子", "stone:石头", "rock:岩石", "field:田野", "hill:小山", "plant:植物", "animal:动物", "insect:昆虫", "bee:蜜蜂", "butterfly:蝴蝶", "spider:蜘蛛", "snake:蛇", "lion:狮子", "bear:熊", "elephant:大象", "giraffe:长颈鹿", "penguin:企鹅", "dolphin:海豚", "whale:鲸鱼", "cloudy:多云的", "rainy:下雨的", "snowy:下雪的"]),
  theme("time", "时间日期", "🕒", 90, ["minute:分钟", "hour:小时", "o'clock:点钟", "half:一半", "quarter:一刻钟", "early:早的", "late:晚的", "before:在以前", "after:在以后", "soon:很快", "always:总是", "often:经常", "sometimes:有时", "never:从不", "Monday:星期一", "Tuesday:星期二", "Wednesday:星期三", "Thursday:星期四", "Friday:星期五", "Saturday:星期六", "Sunday:星期日", "January:一月", "February:二月", "March:三月", "April:四月", "May:五月", "June:六月", "July:七月", "August:八月", "September:九月"]),
  theme("feelings", "情绪品质", "😊", 90, ["bored:无聊的", "busy:忙的", "calm:平静的", "clever:聪明的", "friendly:友好的", "funny:有趣的", "good:好的", "great:很棒的", "bad:坏的", "nice:好的", "polite:有礼貌的", "quiet:安静的", "noisy:吵闹的", "brave:勇敢的", "worried:担心的", "surprised:惊讶的", "interested:感兴趣的", "proud:自豪的", "lazy:懒惰的", "lucky:幸运的", "important:重要的", "special:特别的", "popular:受欢迎的", "favourite:最喜欢的", "different:不同的", "same:相同的", "right:正确的", "wrong:错误的", "true:真实的", "ready:准备好的"]),
  theme("actions", "常见动作", "🏃", 125, ["ask:问", "tell:告诉", "say:说", "speak:讲话", "talk:谈话", "call:打电话", "meet:遇见", "give:给", "take:拿", "bring:带来", "carry:搬", "send:发送", "show:展示", "find:找到", "lose:丢失", "make:制作", "build:建造", "cook:烹饪", "cut:切", "put:放", "move:移动", "turn:转动", "start:开始", "finish:完成", "stop:停止", "wait:等待", "watch:观看", "learn:学习", "teach:教", "remember:记得"]),
  theme("adjectives", "描述词", "✨", 115, ["beautiful:美丽的", "ugly:丑的", "clean:干净的", "dirty:脏的", "dry:干的", "wet:湿的", "full:满的", "empty:空的", "heavy:重的", "light:轻的", "hard:硬的", "soft:软的", "loud:大声的", "quiet:安静的", "bright:明亮的", "dark:黑暗的", "rich:富有的", "poor:贫穷的", "young:年轻的", "high:高的", "low:低的", "deep:深的", "round:圆的", "square:方的", "thin:瘦的", "thick:厚的", "quick:快的", "slow:慢的", "free:空闲的", "late:迟的"])
];

const REWARDS = [
  ["⭐", "星星贴纸"], ["🧤", "蓝色手套"], ["🎒", "氧气背包"], ["🌙", "月亮徽章"], ["🚀", "火箭贴纸"],
  ["🪐", "土星胸章"], ["🛡️", "彩色护盾"], ["💫", "流星肩章"], ["🔭", "小望远镜"], ["🧢", "太空帽"],
  ["🔋", "能量电池"], ["🗺️", "星图贴纸"], ["🛰️", "卫星挂件"], ["💎", "水晶纽扣"], ["🌈", "彩虹喷射器"],
  ["🎖️", "勇气勋章"], ["🧪", "实验瓶"], ["🛸", "飞碟贴纸"], ["👑", "星星皇冠"], ["🧑‍🚀", "高级宇航服"]
];

const STORAGE_KEY = "ket-space-progress-v1";
const allStarterWords = STARTER_LEVELS.flatMap((item) => item.words);
let state = loadProgress();
let currentLevel = Math.min(state.unlockedLevel, 1);
let quiz = null;
let currentThemeId = ADVANCED_THEMES[0].id;

const $ = (id) => document.getElementById(id);

function level(levelNumber, title, themeName, entries) {
  return {
    phase: "starter",
    level: levelNumber,
    title,
    theme: themeName,
    words: entries.map(([word, meaningZh, exampleEn, exampleZh]) => ({
      phase: "starter",
      level: levelNumber,
      theme: themeName,
      word,
      meaningZh,
      exampleEn,
      exampleZh,
      difficulty: levelNumber
    }))
  };
}

function theme(id, title, icon, targetCount, entries) {
  const words = entries.map((entry, index) => {
    const [word, meaningZh] = entry.split(":");
    return {
      phase: "galaxy",
      level: 21 + index,
      theme: title,
      word,
      meaningZh,
      exampleEn: `I can use "${word}" in a KET sentence.`,
      exampleZh: `我能在 KET 句子里使用“${meaningZh}”。`,
      difficulty: 21 + Math.floor(index / 10)
    };
  });
  return { id, title, icon, targetCount, words };
}

function loadProgress() {
  const defaults = {
    unlockedLevel: 1,
    highestScores: {},
    rewards: [],
    stars: 0,
    galaxyUnlocked: false,
    unlockedThemes: [],
    outfit: { sticker: "★", suit: "#ffffff", pack: "#6d86b8" }
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return defaults;
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setView(view) {
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  document.querySelectorAll(".view").forEach((section) => section.classList.remove("active"));
  $(`${view}View`).classList.add("active");
  if (view === "quiz" && !quiz) startQuiz();
}

function render() {
  $("unlockedLevel").textContent = state.unlockedLevel;
  $("starCount").textContent = state.stars;
  $("badgeCount").textContent = state.rewards.length;
  renderLevels();
  renderWords();
  renderGalaxy();
  renderRewards();
  renderOutfit();
}

function renderLevels() {
  $("levelGrid").innerHTML = STARTER_LEVELS.map((item) => {
    const locked = item.level > state.unlockedLevel;
    const active = item.level === currentLevel;
    const score = state.highestScores[item.level];
    return `
      <button class="level-card ${locked ? "locked" : ""} ${active ? "active" : ""}" data-level="${item.level}" ${locked ? "disabled" : ""}>
        <strong>${locked ? "🔒" : "🪐"} 第 ${item.level} 级</strong>
        <span>${item.title}</span>
        <span>${score ? `最高分 ${score}/5` : locked ? "等待解锁" : "可以学习"}</span>
      </button>
    `;
  }).join("");
  document.querySelectorAll(".level-card:not(.locked)").forEach((button) => {
    button.addEventListener("click", () => {
      currentLevel = Number(button.dataset.level);
      quiz = null;
      render();
    });
  });
}

function renderWords() {
  const data = STARTER_LEVELS[currentLevel - 1];
  $("missionTitle").textContent = `第 ${data.level} 级 · ${data.title}`;
  $("currentTheme").textContent = `LEVEL ${data.level} · ${data.theme}`;
  $("wordTitle").textContent = data.title;
  $("wordCards").innerHTML = data.words.map((item) => `
    <article class="word-card">
      <div class="word-top">
        <div>
          <h3>${item.word}</h3>
          <span class="meaning">${item.meaningZh}</span>
        </div>
        <button class="speak-btn" data-speak="${item.word}" aria-label="读 ${item.word}">🔊</button>
      </div>
      <p class="example">${item.exampleEn}</p>
      <p class="example-zh">${item.exampleZh}</p>
    </article>
  `).join("");
  bindSpeakButtons();
}

function startQuiz() {
  const data = STARTER_LEVELS[currentLevel - 1];
  quiz = {
    level: currentLevel,
    questions: shuffle(data.words).slice(0, 5).map((word, index) => makeQuestion(word, index)),
    index: 0,
    score: 0,
    answered: false
  };
  $("quizTitle").textContent = `第 ${currentLevel} 级测验`;
  renderQuestion();
}

function startGalaxyQuiz() {
  const themeItem = ADVANCED_THEMES.find((item) => item.id === currentThemeId) || ADVANCED_THEMES[0];
  if (!state.galaxyUnlocked) return;
  quiz = {
    phase: "galaxy",
    themeId: themeItem.id,
    themeTitle: themeItem.title,
    questions: shuffle(themeItem.words).slice(0, 5).map((word, index) => makeQuestion(word, index, themeItem.words)),
    index: 0,
    score: 0,
    answered: false
  };
  $("quizTitle").textContent = `${themeItem.title} · 主题测验`;
  setView("quiz");
  renderQuestion();
}

function makeQuestion(item, index, customPool = allStarterWords) {
  const mode = index % 3;
  const fallbackPool = customPool.length >= 4 ? customPool : allStarterWords;
  const pool = fallbackPool.filter((word) => word.word !== item.word);
  if (mode === 0) {
    return {
      type: "看中文，选英文",
      prompt: item.meaningZh,
      speak: "",
      answer: item.word,
      options: shuffle([item.word, ...shuffle(pool).slice(0, 3).map((word) => word.word)])
    };
  }
  if (mode === 1) {
    return {
      type: "听发音，选单词",
      prompt: "点一下喇叭，再选择你听到的单词",
      speak: item.word,
      answer: item.word,
      options: shuffle([item.word, ...shuffle(pool).slice(0, 3).map((word) => word.word)])
    };
  }
  return {
    type: "看英文，选中文",
    prompt: item.word,
    speak: item.word,
    answer: item.meaningZh,
    options: shuffle([item.meaningZh, ...shuffle(pool).slice(0, 3).map((word) => word.meaningZh)])
  };
}

function renderQuestion() {
  if (!quiz) return;
  $("quizProgress").textContent = `${quiz.index} / ${quiz.questions.length}`;
  if (quiz.index >= quiz.questions.length) {
    if (quiz.phase === "galaxy") finishGalaxyQuiz();
    else finishQuiz();
    return;
  }
  const question = quiz.questions[quiz.index];
  $("quizStage").innerHTML = `
    <div class="quiz-card">
      <div class="question-type">${question.type}</div>
      <h3 class="question-main">${question.prompt}</h3>
      ${question.speak ? `<button class="primary-btn" data-speak="${question.speak}" type="button">🔊 播放发音</button>` : ""}
      <div class="answer-grid">
        ${question.options.map((option) => `<button class="answer-btn" data-answer="${escapeAttr(option)}">${option}</button>`).join("")}
      </div>
    </div>
  `;
  bindSpeakButtons();
  document.querySelectorAll(".answer-btn").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(button, question));
  });
  if (question.speak) speak(question.speak);
}

function finishGalaxyQuiz() {
  $("quizProgress").textContent = `${quiz.score} / 5`;
  const passed = quiz.score >= 4;
  state.stars += passed ? 3 : 1;
  saveProgress();
  $("quizStage").innerHTML = `
    <div class="result-card">
      <h3>${passed ? "星系练习完成！" : "再练一次主题词"}</h3>
      <p class="muted">${quiz.themeTitle} 本次得分 ${quiz.score}/5，${passed ? "获得 3 颗星星。" : "获得 1 颗鼓励星。"}</p>
      <button class="primary-btn" id="backGalaxyBtn" type="button">回星系地图</button>
      <button class="soft-btn" id="retryGalaxyBtn" type="button">再测一次</button>
    </div>
  `;
  $("backGalaxyBtn").addEventListener("click", () => {
    quiz = null;
    setView("galaxy");
    render();
  });
  $("retryGalaxyBtn").addEventListener("click", () => {
    quiz = null;
    startGalaxyQuiz();
  });
  render();
}

function answerQuestion(button, question) {
  if (quiz.answered) return;
  quiz.answered = true;
  const isCorrect = button.dataset.answer === question.answer;
  if (isCorrect) quiz.score += 1;
  document.querySelectorAll(".answer-btn").forEach((item) => {
    item.disabled = true;
    if (item.dataset.answer === question.answer) item.classList.add("correct");
  });
  if (!isCorrect) button.classList.add("wrong");
  setTimeout(() => {
    quiz.index += 1;
    quiz.answered = false;
    renderQuestion();
  }, 850);
}

function finishQuiz() {
  $("quizProgress").textContent = `${quiz.score} / 5`;
  const passed = quiz.score >= 4;
  const previousScore = state.highestScores[quiz.level] || 0;
  state.highestScores[quiz.level] = Math.max(previousScore, quiz.score);

  let reward = null;
  if (passed) {
    if (quiz.level === state.unlockedLevel && state.unlockedLevel < 20) {
      state.unlockedLevel += 1;
    }
    if (!state.rewards.includes(quiz.level)) {
      state.rewards.push(quiz.level);
      state.stars += 5;
      reward = REWARDS[quiz.level - 1];
    }
    if (quiz.level === 20) {
      state.galaxyUnlocked = true;
      state.unlockedThemes = ADVANCED_THEMES.map((item) => item.id);
      state.outfit = { sticker: "👑", suit: "#fff1a8", pack: "#8f7cff" };
    }
  } else {
    state.stars += 1;
  }

  saveProgress();
  $("quizStage").innerHTML = `
    <div class="result-card">
      <h3>${passed ? "任务成功！" : "再练一次就会啦"}</h3>
      <p class="muted">本次得分 ${quiz.score}/5，${passed ? "已达到通关线。" : "答对 4 题就能通关。"}</p>
      <button class="primary-btn" id="resultLearnBtn" type="button">${passed ? "继续学习" : "回去复习"}</button>
      <button class="soft-btn" id="retryBtn" type="button">再测一次</button>
    </div>
  `;
  $("resultLearnBtn").addEventListener("click", () => {
    quiz = null;
    currentLevel = Math.min(state.unlockedLevel, 20);
    setView(passed && state.galaxyUnlocked ? "galaxy" : "learn");
    render();
  });
  $("retryBtn").addEventListener("click", () => {
    quiz = null;
    startQuiz();
  });
  render();
  if (reward) showReward(reward, quiz.level === 20);
}

function renderGalaxy() {
  const unlocked = state.galaxyUnlocked;
  $("galaxyLock").textContent = unlocked ? "已开放" : "通关 20 级后开放";
  $("galaxyStatus").textContent = unlocked ? "1500词星系地图已开放" : "先完成 200 个入门词";
  $("galaxyCopy").textContent = unlocked
    ? "选择一个主题星系继续学习。当前系统按 1500 总词量规划，入门 200 词已计入总目标。"
    : "星系地图会按主题继续学习 KET 核心词，总目标 1500 词，包含前面的 200 个入门词。";
  $("themeGrid").innerHTML = ADVANCED_THEMES.map((themeItem) => `
    <button class="theme-card ${unlocked ? "" : "locked"}" data-theme="${themeItem.id}" ${unlocked ? "" : "disabled"}>
      <span class="big">${themeItem.icon}</span>
      <strong>${themeItem.title}</strong>
      <span>目标 ${themeItem.targetCount} 词 · 已内置 ${themeItem.words.length} 个示例词</span>
    </button>
  `).join("");
  $("startThemeQuizBtn").disabled = !unlocked;
  $("startThemeQuizBtn").style.display = unlocked ? "inline-flex" : "none";
  document.querySelectorAll(".theme-card:not(.locked)").forEach((button) => {
    button.addEventListener("click", () => {
      currentThemeId = button.dataset.theme;
      renderAdvancedList();
    });
  });
  renderAdvancedList();
}

function renderAdvancedList() {
  const themeItem = ADVANCED_THEMES.find((item) => item.id === currentThemeId) || ADVANCED_THEMES[0];
  if (!state.galaxyUnlocked) {
    $("advancedList").innerHTML = "";
    return;
  }
  $("advancedList").innerHTML = themeItem.words.map((word) => `
    <div class="mini-word">${word.word}<br><span class="muted">${word.meaningZh}</span></div>
  `).join("");
}

function renderRewards() {
  $("rewardGrid").innerHTML = REWARDS.map(([icon, name], index) => {
    const unlocked = state.rewards.includes(index + 1);
    return `
      <div class="reward-item ${unlocked ? "" : "locked"}">
        <span>${unlocked ? icon : "🔒"}</span>
        ${name}
      </div>
    `;
  }).join("");
}

function renderOutfit() {
  $("visorSticker").textContent = state.outfit.sticker || "★";
  $("suitBody").style.background = `linear-gradient(135deg, ${state.outfit.suit || "#ffffff"}, #dff4ff)`;
  $("backpack").style.background = state.outfit.pack || "#6d86b8";
}

function showReward(reward, finalReward = false) {
  $("rewardIcon").textContent = reward[0];
  $("rewardTitle").textContent = finalReward ? "高级宇航服解锁！" : "通关成功！";
  $("rewardText").textContent = finalReward
    ? "你完成了 200 个入门词，1500词星系地图已经开放。"
    : `你获得了：${reward[1]}。`;
  $("rewardModal").classList.add("show");
  $("rewardModal").setAttribute("aria-hidden", "false");
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.78;
  window.speechSynthesis.speak(utterance);
}

function bindSpeakButtons() {
  document.querySelectorAll("[data-speak]").forEach((button) => {
    button.addEventListener("click", () => speak(button.dataset.speak));
  });
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const nextIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
  }
  return copy;
}

function escapeAttr(value) {
  return String(value).replaceAll('"', "&quot;");
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => setView(tab.dataset.view));
});

$("startQuizBtn").addEventListener("click", () => {
  quiz = null;
  setView("quiz");
});

$("startThemeQuizBtn").addEventListener("click", () => {
  startGalaxyQuiz();
});

$("closeRewardBtn").addEventListener("click", () => {
  $("rewardModal").classList.remove("show");
  $("rewardModal").setAttribute("aria-hidden", "true");
});

$("randomOutfitBtn").addEventListener("click", () => {
  const stickers = ["★", "💫", "🌙", "🚀", "🪐", "👑"];
  const suits = ["#ffffff", "#e6f7ff", "#fff1a8", "#ffd9e8", "#d9fff0", "#e8e0ff"];
  const packs = ["#6d86b8", "#2f80ed", "#ff7bb2", "#42d392", "#ff9f43", "#8f7cff"];
  state.outfit = {
    sticker: stickers[Math.floor(Math.random() * stickers.length)],
    suit: suits[Math.floor(Math.random() * suits.length)],
    pack: packs[Math.floor(Math.random() * packs.length)]
  };
  saveProgress();
  renderOutfit();
});

$("resetBtn").addEventListener("click", () => {
  if (!confirm("确定要重置所有学习进度吗？")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadProgress();
  currentLevel = 1;
  quiz = null;
  setView("learn");
  render();
});

render();
