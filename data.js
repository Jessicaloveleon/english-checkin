// ============================================================
// data.js — 英语打卡小程序内容数据（人教版 PEP 三升四）
// ============================================================

const APP_DATA = {
  // ── 单词库 ──────────────────────────────────────────────
  vocabulary: [
    // Unit 1: 颜色
    { id: 'v001', word: 'red',       zh: '红色', emoji: '🔴', unit: '颜色', pronunciation: 'red' },
    { id: 'v002', word: 'yellow',    zh: '黄色', emoji: '🟡', unit: '颜色', pronunciation: 'yellow' },
    { id: 'v003', word: 'blue',      zh: '蓝色', emoji: '🔵', unit: '颜色', pronunciation: 'blue' },
    { id: 'v004', word: 'green',     zh: '绿色', emoji: '🟢', unit: '颜色', pronunciation: 'green' },
    { id: 'v005', word: 'white',     zh: '白色', emoji: '⬜', unit: '颜色', pronunciation: 'white' },
    { id: 'v006', word: 'black',     zh: '黑色', emoji: '⬛', unit: '颜色', pronunciation: 'black' },
    { id: 'v007', word: 'orange',    zh: '橙色', emoji: '🟠', unit: '颜色', pronunciation: 'orange' },
    { id: 'v008', word: 'pink',      zh: '粉色', emoji: '🩷', unit: '颜色', pronunciation: 'pink' },
    { id: 'v009', word: 'purple',    zh: '紫色', emoji: '🟣', unit: '颜色', pronunciation: 'purple' },
    { id: 'v010', word: 'brown',     zh: '棕色', emoji: '🟤', unit: '颜色', pronunciation: 'brown' },

    // Unit 2: 文具
    { id: 'v011', word: 'pencil',      zh: '铅笔',   emoji: '✏️',  unit: '文具', pronunciation: 'pencil' },
    { id: 'v012', word: 'ruler',       zh: '尺子',   emoji: '📏',  unit: '文具', pronunciation: 'ruler' },
    { id: 'v013', word: 'eraser',      zh: '橡皮',   emoji: '🧹',  unit: '文具', pronunciation: 'eraser' },
    { id: 'v014', word: 'bag',         zh: '书包',   emoji: '🎒',  unit: '文具', pronunciation: 'bag' },
    { id: 'v015', word: 'book',        zh: '书',     emoji: '📚',  unit: '文具', pronunciation: 'book' },
    { id: 'v016', word: 'pen',         zh: '钢笔',   emoji: '🖊️',  unit: '文具', pronunciation: 'pen' },
    { id: 'v017', word: 'pencil case', zh: '铅笔盒', emoji: '🗃️', unit: '文具', pronunciation: 'pencil case' },

    // Unit 3: 身体部位
    { id: 'v018', word: 'head',   zh: '头',  emoji: '🙂', unit: '身体', pronunciation: 'head' },
    { id: 'v019', word: 'eye',    zh: '眼睛', emoji: '👁️', unit: '身体', pronunciation: 'eye' },
    { id: 'v020', word: 'ear',    zh: '耳朵', emoji: '👂', unit: '身体', pronunciation: 'ear' },
    { id: 'v021', word: 'nose',   zh: '鼻子', emoji: '👃', unit: '身体', pronunciation: 'nose' },
    { id: 'v022', word: 'mouth',  zh: '嘴巴', emoji: '👄', unit: '身体', pronunciation: 'mouth' },
    { id: 'v023', word: 'hand',   zh: '手',  emoji: '✋', unit: '身体', pronunciation: 'hand' },
    { id: 'v024', word: 'foot',   zh: '脚',  emoji: '🦶', unit: '身体', pronunciation: 'foot' },
    { id: 'v025', word: 'arm',    zh: '手臂', emoji: '💪', unit: '身体', pronunciation: 'arm' },
    { id: 'v026', word: 'leg',    zh: '腿',  emoji: '🦵', unit: '身体', pronunciation: 'leg' },

    // Unit 4: 动物
    { id: 'v027', word: 'cat',     zh: '猫',   emoji: '🐱', unit: '动物', pronunciation: 'cat' },
    { id: 'v028', word: 'dog',     zh: '狗',   emoji: '🐶', unit: '动物', pronunciation: 'dog' },
    { id: 'v029', word: 'bird',    zh: '鸟',   emoji: '🐦', unit: '动物', pronunciation: 'bird' },
    { id: 'v030', word: 'fish',    zh: '鱼',   emoji: '🐟', unit: '动物', pronunciation: 'fish' },
    { id: 'v031', word: 'rabbit',  zh: '兔子', emoji: '🐰', unit: '动物', pronunciation: 'rabbit' },
    { id: 'v032', word: 'monkey',  zh: '猴子', emoji: '🐵', unit: '动物', pronunciation: 'monkey' },
    { id: 'v033', word: 'panda',   zh: '熊猫', emoji: '🐼', unit: '动物', pronunciation: 'panda' },
    { id: 'v034', word: 'bear',    zh: '熊',   emoji: '🐻', unit: '动物', pronunciation: 'bear' },
    { id: 'v035', word: 'duck',    zh: '鸭子', emoji: '🦆', unit: '动物', pronunciation: 'duck' },
    { id: 'v036', word: 'pig',     zh: '猪',   emoji: '🐷', unit: '动物', pronunciation: 'pig' },
    { id: 'v037', word: 'elephant', zh: '大象', emoji: '🐘', unit: '动物', pronunciation: 'elephant' },
    { id: 'v038', word: 'tiger',   zh: '老虎', emoji: '🐯', unit: '动物', pronunciation: 'tiger' },

    // Unit 5: 食物
    { id: 'v039', word: 'rice',       zh: '米饭',   emoji: '🍚', unit: '食物', pronunciation: 'rice' },
    { id: 'v040', word: 'noodles',    zh: '面条',   emoji: '🍜', unit: '食物', pronunciation: 'noodles' },
    { id: 'v041', word: 'bread',      zh: '面包',   emoji: '🍞', unit: '食物', pronunciation: 'bread' },
    { id: 'v042', word: 'milk',       zh: '牛奶',   emoji: '🥛', unit: '食物', pronunciation: 'milk' },
    { id: 'v043', word: 'water',      zh: '水',     emoji: '💧', unit: '食物', pronunciation: 'water' },
    { id: 'v044', word: 'juice',      zh: '果汁',   emoji: '🧃', unit: '食物', pronunciation: 'juice' },
    { id: 'v045', word: 'egg',        zh: '鸡蛋',   emoji: '🥚', unit: '食物', pronunciation: 'egg' },
    { id: 'v046', word: 'cake',       zh: '蛋糕',   emoji: '🎂', unit: '食物', pronunciation: 'cake' },
    { id: 'v047', word: 'candy',      zh: '糖果',   emoji: '🍬', unit: '食物', pronunciation: 'candy' },
    { id: 'v048', word: 'hamburger',  zh: '汉堡',   emoji: '🍔', unit: '食物', pronunciation: 'hamburger' },
    { id: 'v049', word: 'apple',      zh: '苹果',   emoji: '🍎', unit: '食物', pronunciation: 'apple' },
    { id: 'v050', word: 'banana',     zh: '香蕉',   emoji: '🍌', unit: '食物', pronunciation: 'banana' },

    // Unit 6: 形容词/数字
    { id: 'v051', word: 'big',    zh: '大的',   emoji: '🔵', unit: '形容词', pronunciation: 'big' },
    { id: 'v052', word: 'small',  zh: '小的',   emoji: '🔹', unit: '形容词', pronunciation: 'small' },
    { id: 'v053', word: 'long',   zh: '长的',   emoji: '📏', unit: '形容词', pronunciation: 'long' },
    { id: 'v054', word: 'short',  zh: '短的/矮的', emoji: '📐', unit: '形容词', pronunciation: 'short' },
    { id: 'v055', word: 'tall',   zh: '高的',   emoji: '🏗️', unit: '形容词', pronunciation: 'tall' },
    { id: 'v056', word: 'fat',    zh: '胖的',   emoji: '🐷', unit: '形容词', pronunciation: 'fat' },
    { id: 'v057', word: 'thin',   zh: '瘦的',   emoji: '🐭', unit: '形容词', pronunciation: 'thin' },
    { id: 'v058', word: 'cute',   zh: '可爱的', emoji: '🥰', unit: '形容词', pronunciation: 'cute' },

    // 四年级预习词汇
    { id: 'v059', word: 'spring', zh: '春天', emoji: '🌸', unit: '季节天气', pronunciation: 'spring' },
    { id: 'v060', word: 'summer', zh: '夏天', emoji: '☀️', unit: '季节天气', pronunciation: 'summer' },
    { id: 'v061', word: 'autumn', zh: '秋天', emoji: '🍂', unit: '季节天气', pronunciation: 'autumn' },
    { id: 'v062', word: 'winter', zh: '冬天', emoji: '❄️', unit: '季节天气', pronunciation: 'winter' },
    { id: 'v063', word: 'sunny',  zh: '晴天的', emoji: '🌞', unit: '季节天气', pronunciation: 'sunny' },
    { id: 'v064', word: 'rainy',  zh: '下雨的', emoji: '🌧️', unit: '季节天气', pronunciation: 'rainy' },
    { id: 'v065', word: 'windy',  zh: '刮风的', emoji: '💨', unit: '季节天气', pronunciation: 'windy' },
    { id: 'v066', word: 'cloudy', zh: '多云的', emoji: '☁️', unit: '季节天气', pronunciation: 'cloudy' },
    { id: 'v067', word: 'snowy',  zh: '下雪的', emoji: '🌨️', unit: '季节天气', pronunciation: 'snowy' },
    { id: 'v068', word: 'sport',  zh: '运动',   emoji: '⚽', unit: '运动爱好', pronunciation: 'sport' },
    { id: 'v069', word: 'football', zh: '足球',  emoji: '⚽', unit: '运动爱好', pronunciation: 'football' },
    { id: 'v070', word: 'basketball', zh: '篮球', emoji: '🏀', unit: '运动爱好', pronunciation: 'basketball' },
  ],

  // ── 听力练习题库 ──────────────────────────────────────────
  listening: [
    {
      id: 'l001',
      type: 'word', // 听单词选图
      audio: 'cat',
      question: '听录音，选出你听到的单词',
      options: [
        { text: 'cat',    emoji: '🐱', correct: true },
        { text: 'car',    emoji: '🚗', correct: false },
        { text: 'cup',    emoji: '☕', correct: false },
      ]
    },
    {
      id: 'l002',
      type: 'word',
      audio: 'apple',
      question: '听录音，选出你听到的单词',
      options: [
        { text: 'orange', emoji: '🟠', correct: false },
        { text: 'apple',  emoji: '🍎', correct: true },
        { text: 'banana', emoji: '🍌', correct: false },
      ]
    },
    {
      id: 'l003',
      type: 'sentence',
      audio: 'I like milk.',
      question: '听句子，选择正确的图片',
      options: [
        { text: 'milk',  emoji: '🥛', correct: true },
        { text: 'juice', emoji: '🧃', correct: false },
        { text: 'water', emoji: '💧', correct: false },
      ]
    },
    {
      id: 'l004',
      type: 'word',
      audio: 'rabbit',
      question: '听录音，选出你听到的单词',
      options: [
        { text: 'rabbit', emoji: '🐰', correct: true },
        { text: 'bear',   emoji: '🐻', correct: false },
        { text: 'panda',  emoji: '🐼', correct: false },
      ]
    },
    {
      id: 'l005',
      type: 'sentence',
      audio: 'It is sunny today.',
      question: '听句子，选择描述的天气',
      options: [
        { text: 'rainy',  emoji: '🌧️', correct: false },
        { text: 'cloudy', emoji: '☁️', correct: false },
        { text: 'sunny',  emoji: '🌞', correct: true },
      ]
    },
    {
      id: 'l006',
      type: 'word',
      audio: 'pencil',
      question: '听录音，选出你听到的单词',
      options: [
        { text: 'pencil', emoji: '✏️', correct: true },
        { text: 'ruler',  emoji: '📏', correct: false },
        { text: 'eraser', emoji: '🧹', correct: false },
      ]
    },
    {
      id: 'l007',
      type: 'sentence',
      audio: 'I have a big dog.',
      question: '听句子，选择正确的动物',
      options: [
        { text: 'cat',    emoji: '🐱', correct: false },
        { text: 'dog',    emoji: '🐶', correct: true },
        { text: 'fish',   emoji: '🐟', correct: false },
      ]
    },
    {
      id: 'l008',
      type: 'word',
      audio: 'winter',
      question: '听录音，选出你听到的季节',
      options: [
        { text: 'spring', emoji: '🌸', correct: false },
        { text: 'summer', emoji: '☀️', correct: false },
        { text: 'winter', emoji: '❄️', correct: true },
      ]
    },
    {
      id: 'l009',
      type: 'sentence',
      audio: 'She has long hair.',
      question: '听句子，选择正确的描述',
      options: [
        { text: 'short hair', emoji: '💇', correct: false },
        { text: 'long hair',  emoji: '👩', correct: true },
        { text: 'no hair',    emoji: '🧑‍🦲', correct: false },
      ]
    },
    {
      id: 'l010',
      type: 'word',
      audio: 'hamburger',
      question: '听录音，选出你听到的食物',
      options: [
        { text: 'bread',      emoji: '🍞', correct: false },
        { text: 'hamburger',  emoji: '🍔', correct: true },
        { text: 'cake',       emoji: '🎂', correct: false },
      ]
    },
  ],

  // ── 口语跟读句子 ──────────────────────────────────────────
  speaking: [
    { id: 's001', text: 'Hello! My name is Tom.',   zh: '你好！我叫汤姆。',      level: 1 },
    { id: 's002', text: 'I like apples.',            zh: '我喜欢苹果。',          level: 1 },
    { id: 's003', text: 'I have a cat.',             zh: '我有一只猫。',          level: 1 },
    { id: 's004', text: 'It is sunny today.',        zh: '今天天气晴朗。',         level: 1 },
    { id: 's005', text: 'What colour is it?',        zh: '它是什么颜色的？',       level: 1 },
    { id: 's006', text: 'It is red and yellow.',     zh: '它是红色和黄色的。',     level: 2 },
    { id: 's007', text: 'I like playing football.',  zh: '我喜欢踢足球。',         level: 2 },
    { id: 's008', text: 'My favourite animal is a panda.', zh: '我最喜欢的动物是熊猫。', level: 2 },
    { id: 's009', text: 'What is the weather like?', zh: '天气怎么样？',           level: 2 },
    { id: 's010', text: 'How many pencils do you have?', zh: '你有多少支铅笔？',  level: 3 },
    { id: 's011', text: 'I have five pencils in my pencil case.', zh: '我的铅笔盒里有五支铅笔。', level: 3 },
    { id: 's012', text: 'Spring is my favourite season.', zh: '春天是我最喜欢的季节。', level: 3 },
  ],

  // ── 阅读理解 ──────────────────────────────────────────────
  reading: [
    {
      id: 'r001',
      title: 'My Classroom',
      titleZh: '我的教室',
      emoji: '🏫',
      text: `This is my classroom. It is big and clean. I have a desk and a chair. On my desk, there is a book, a pencil and an eraser. My pencil is yellow. My eraser is pink. I like my classroom very much!`,
      textZh: '这是我的教室。它又大又干净。我有一张桌子和一把椅子。桌子上有一本书、一支铅笔和一块橡皮。我的铅笔是黄色的，橡皮是粉色的。我非常喜欢我的教室！',
      questions: [
        {
          q: 'What colour is the pencil?',
          qZh: '铅笔是什么颜色的？',
          options: ['Pink 粉色', 'Yellow 黄色', 'Red 红色'],
          answer: 1
        },
        {
          q: 'What colour is the eraser?',
          qZh: '橡皮是什么颜色的？',
          options: ['Blue 蓝色', 'Green 绿色', 'Pink 粉色'],
          answer: 2
        },
        {
          q: 'Is the classroom big?',
          qZh: '教室大吗？',
          options: ['Yes, it is. 是的', 'No, it isn\'t. 不是', 'I don\'t know. 不知道'],
          answer: 0
        },
      ]
    },
    {
      id: 'r002',
      title: 'My Favourite Animal',
      titleZh: '我最喜欢的动物',
      emoji: '🐼',
      text: `My name is Amy. My favourite animal is the panda. The panda is black and white. It is fat and cute. Pandas like eating bamboo. They live in China. I think pandas are very lovely!`,
      textZh: '我叫艾米。我最喜欢的动物是熊猫。熊猫是黑色和白色的，又胖又可爱。熊猫喜欢吃竹子，它们住在中国。我觉得熊猫非常可爱！',
      questions: [
        {
          q: 'What is Amy\'s favourite animal?',
          qZh: 'Amy最喜欢的动物是什么？',
          options: ['Tiger 老虎', 'Panda 熊猫', 'Rabbit 兔子'],
          answer: 1
        },
        {
          q: 'What do pandas like eating?',
          qZh: '熊猫喜欢吃什么？',
          options: ['Apples 苹果', 'Fish 鱼', 'Bamboo 竹子'],
          answer: 2
        },
        {
          q: 'What colour is the panda?',
          qZh: '熊猫是什么颜色？',
          options: ['Black and white 黑白', 'Brown 棕色', 'Yellow 黄色'],
          answer: 0
        },
      ]
    },
    {
      id: 'r003',
      title: 'What\'s the Weather Like?',
      titleZh: '今天天气怎么样？',
      emoji: '⛅',
      text: `Today is Monday. The weather is sunny and warm. Tom and his friends are playing in the park. Tom likes flying a kite. His friend Lucy likes running. The sky is blue and the flowers are beautiful. They are very happy!`,
      textZh: '今天是星期一，天气晴朗温暖。汤姆和朋友们在公园里玩耍。汤姆喜欢放风筝，他的朋友露西喜欢跑步。天空是蓝色的，花朵很美丽。他们非常快乐！',
      questions: [
        {
          q: 'What is the weather like today?',
          qZh: '今天天气怎么样？',
          options: ['Rainy 下雨', 'Sunny 晴朗', 'Snowy 下雪'],
          answer: 1
        },
        {
          q: 'What does Tom like doing?',
          qZh: '汤姆喜欢做什么？',
          options: ['Running 跑步', 'Swimming 游泳', 'Flying a kite 放风筝'],
          answer: 2
        },
        {
          q: 'Where are they playing?',
          qZh: '他们在哪里玩？',
          options: ['In the park 公园', 'At school 学校', 'At home 家里'],
          answer: 0
        },
      ]
    },
    {
      id: 'r004',
      title: 'My Family',
      titleZh: '我的家人',
      emoji: '👨‍👩‍👧',
      text: `I have a happy family. There are four people in my family: my father, my mother, my sister and me. My father is tall and strong. My mother is beautiful and kind. My sister is small and cute. She is three years old. I love my family!`,
      textZh: '我有一个幸福的家庭，家里有四个人：爸爸、妈妈、妹妹和我。爸爸高大强壮，妈妈漂亮善良，妹妹小巧可爱，她三岁了。我爱我的家人！',
      questions: [
        {
          q: 'How many people are in the family?',
          qZh: '家里有几个人？',
          options: ['Three 三个', 'Four 四个', 'Five 五个'],
          answer: 1
        },
        {
          q: 'How old is the sister?',
          qZh: '妹妹几岁了？',
          options: ['Two 两岁', 'Three 三岁', 'Four 四岁'],
          answer: 1
        },
        {
          q: 'What does the father look like?',
          qZh: '爸爸长什么样？',
          options: ['Short and fat 矮胖', 'Tall and strong 高大强壮', 'Small and cute 小巧可爱'],
          answer: 1
        },
      ]
    },
  ],
};
