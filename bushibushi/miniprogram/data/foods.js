const foods = [
  {
    id: 'food_001',
    name: '春笋',
    pinyin: 'chun sun',
    season: 'spring',
    solarTerms: ['立春', '雨水', '惊蛰', '春分'],
    category: '蔬菜',
    coverImage: '/images/foods/bamboo-shoot.jpg',
    summary: '春日第一鲜，脆嫩甘甜，是春天最动人的味觉信号。',
    description: '春笋，立春后采挖的竹笋，笋体肥壮，呈圆筒状宝塔形，上尖下圆，中间有节。春笋味道清淡鲜嫩，营养丰富，含有充足的水分、丰富的植物蛋白以及钙、磷、铁等人体必需的营养成分和微量元素。',
    nutrition: [
      { name: '植物蛋白', value: '2.6g/100g' },
      { name: '膳食纤维', value: '1.8g/100g' },
      { name: '维生素C', value: '5mg/100g' },
      { name: '钾', value: '300mg/100g' }
    ],
    benefits: ['清热化痰', '益气和胃', '利膈爽胃', '利尿通便'],
    tips: '春笋性寒，脾胃虚弱者不宜多食。食用前建议焯水去涩。',
    recipes: ['recipe_001', 'recipe_002'],
    tags: ['时令', '鲜', '素食']
  },
  {
    id: 'food_002',
    name: '荠菜',
    pinyin: 'ji cai',
    season: 'spring',
    solarTerms: ['雨水', '惊蛰', '春分'],
    category: '野菜',
    coverImage: '/images/foods/shepherds-purse.jpg',
    summary: '春日野蔬之王，清香鲜美，藏着整个春天的味道。',
    description: '荠菜是一种人们喜爱的可食用野菜，味道清香鲜美。荠菜的营养价值很高，含丰富的维生素C和胡萝卜素，有助于增强机体免疫功能。',
    nutrition: [
      { name: '维生素C', value: '43mg/100g' },
      { name: '胡萝卜素', value: '2590μg/100g' },
      { name: '钙', value: '294mg/100g' },
      { name: '铁', value: '5.4mg/100g' }
    ],
    benefits: ['清热利尿', '凉血止血', '平肝明目', '和脾利水'],
    tips: '荠菜不宜久烧久煮，时间过长会破坏其营养成分，也会使颜色变黄。',
    recipes: ['recipe_003'],
    tags: ['野菜', '清香', '春季']
  },
  {
    id: 'food_003',
    name: '香椿',
    pinyin: 'xiang chun',
    season: 'spring',
    solarTerms: ['春分', '清明', '谷雨'],
    category: '芽菜',
    coverImage: '/images/foods/toona.jpg',
    summary: '春菜之王，独特香气，一口咬下就是整个春天。',
    description: '香椿被称为"树上蔬菜"，是香椿树的嫩芽。每年春季谷雨前后，香椿发的嫩芽可做成各种菜肴。它不仅营养丰富，且具有较高的药用价值。',
    nutrition: [
      { name: '维生素E', value: '0.99mg/100g' },
      { name: '钙', value: '96mg/100g' },
      { name: '蛋白质', value: '1.7g/100g' },
      { name: '胡萝卜素', value: '700μg/100g' }
    ],
    benefits: ['健脾开胃', '清热解毒', '润肤明目', '杀虫'],
    tips: '香椿芽以谷雨前为佳，应吃早、吃鲜、吃嫩；谷雨后，其膳食纤维老化，口感乏味，营养价值也会大大降低。',
    recipes: ['recipe_004'],
    tags: ['芽菜', '香气', '珍稀']
  },
  {
    id: 'food_004',
    name: '西瓜',
    pinyin: 'xi gua',
    season: 'summer',
    solarTerms: ['小暑', '大暑', '立秋'],
    category: '水果',
    coverImage: '/images/foods/watermelon.jpg',
    summary: '盛夏解暑第一果，甘甜多汁，是夏天最甜蜜的期待。',
    description: '西瓜是夏季的代表性水果，果肉味甜，能降温去暑。西瓜堪称"盛夏之王"，清爽解渴，味道甘味多汁，是盛夏佳果。',
    nutrition: [
      { name: '水分', value: '93.3g/100g' },
      { name: '维生素C', value: '6mg/100g' },
      { name: '番茄红素', value: '4532μg/100g' },
      { name: '钾', value: '87mg/100g' }
    ],
    benefits: ['清热解暑', '生津止渴', '利尿消肿', '美容养颜'],
    tips: '西瓜性寒，脾胃虚寒、湿盛便溏者不宜食用。糖尿病患者慎食。',
    recipes: ['recipe_005'],
    tags: ['水果', '解暑', '甘甜']
  },
  {
    id: 'food_005',
    name: '莲藕',
    pinyin: 'lian ou',
    season: 'autumn',
    solarTerms: ['立秋', '处暑', '白露', '秋分'],
    category: '根茎',
    coverImage: '/images/foods/lotus-root.jpg',
    summary: '秋日滋补圣品，脆嫩甘甜，出淤泥而不染的清雅。',
    description: '莲藕是莲科植物的根茎，微甜而脆，可生食也可做菜。秋令时节，正是鲜藕应市之时。此时天气干燥，吃些藕，能起到养阴清热、润燥止渴、清心安神的作用。',
    nutrition: [
      { name: '淀粉', value: '16.4g/100g' },
      { name: '维生素C', value: '44mg/100g' },
      { name: '膳食纤维', value: '2.2g/100g' },
      { name: '铁', value: '1.4mg/100g' }
    ],
    benefits: ['清热凉血', '通便止泻', '益血生肌', '止血散瘀'],
    tips: '藕性偏凉，产妇不宜过早食用。煮藕时忌用铁器，以免引起食物发黑。',
    recipes: ['recipe_006', 'recipe_007'],
    tags: ['根茎', '滋补', '秋季']
  },
  {
    id: 'food_006',
    name: '大闸蟹',
    pinyin: 'da zha xie',
    season: 'autumn',
    solarTerms: ['秋分', '寒露', '霜降'],
    category: '水产',
    coverImage: '/images/foods/hairy-crab.jpg',
    summary: '秋宴之王，金膏玉脂，一年只为这一口。',
    description: '大闸蟹是河蟹的一种，蟹壳青黑，腹部雪白，金爪黄毛，肉质鲜嫩。每年农历九月十月是大闸蟹最肥美的季节，有"九月团脐十月尖"之说。',
    nutrition: [
      { name: '蛋白质', value: '17.5g/100g' },
      { name: '维生素A', value: '389μg/100g' },
      { name: '钙', value: '126mg/100g' },
      { name: '硒', value: '56.7μg/100g' }
    ],
    benefits: ['清热解毒', '养筋活血', '滋肝阴', '充胃液'],
    tips: '螃蟹性寒，脾胃虚寒者应慎食。吃蟹时可搭配生姜、醋、黄酒驱寒。',
    recipes: ['recipe_008'],
    tags: ['水产', '珍馐', '秋季']
  },
  {
    id: 'food_007',
    name: '白萝卜',
    pinyin: 'bai luo bo',
    season: 'winter',
    solarTerms: ['立冬', '小雪', '大雪', '冬至'],
    category: '根茎',
    coverImage: '/images/foods/radish.jpg',
    summary: '冬吃萝卜夏吃姜，脆嫩多汁，平民人参。',
    description: '白萝卜是一种常见的蔬菜，生食熟食均可，其味略带辛辣味。白萝卜在我国民间有"小人参"之美称，也有"冬吃萝卜夏吃姜，一年四季保安康"的说法。',
    nutrition: [
      { name: '维生素C', value: '21mg/100g' },
      { name: '膳食纤维', value: '1.6g/100g' },
      { name: '钾', value: '173mg/100g' },
      { name: '芥子油', value: '丰富' }
    ],
    benefits: ['下气消食', '化痰止咳', '利尿通便', '解毒生津'],
    tips: '白萝卜性偏寒凉而利肠，脾虚泄泻者慎食或少食。',
    recipes: ['recipe_009'],
    tags: ['根茎', '平民', '冬季']
  },
  {
    id: 'food_008',
    name: '羊肉',
    pinyin: 'yang rou',
    season: 'winter',
    solarTerms: ['冬至', '小寒', '大寒'],
    category: '肉类',
    coverImage: '/images/foods/lamb.jpg',
    summary: '冬日御寒第一肉，温补气血，从胃里暖到心里。',
    description: '羊肉是我国人民食用的主要肉类之一，羊肉比猪肉的肉质要细嫩，而且比猪肉和牛肉的脂肪、胆固醇含量都要少。冬季食用，可收到进补和防寒的双重效果。',
    nutrition: [
      { name: '蛋白质', value: '19g/100g' },
      { name: '脂肪', value: '14.1g/100g' },
      { name: '铁', value: '2.3mg/100g' },
      { name: '维生素B12', value: '2.1μg/100g' }
    ],
    benefits: ['温补脾胃', '补血温经', '补肾壮阳', '益气补虚'],
    tips: '羊肉性温，暑热天或发热病人慎食。水肿、骨蒸、疟疾、外感、牙痛及一切热性病症者禁食。',
    recipes: ['recipe_010'],
    tags: ['肉类', '温补', '冬季']
  }
];

function getFoodsBySeason(season) {
  return foods.filter(food => food.season === season);
}

function getFoodById(id) {
  return foods.find(food => food.id === id);
}

function getFoodsBySolarTerm(solarTerm) {
  return foods.filter(food => food.solarTerms.includes(solarTerm));
}

function searchFoods(keyword) {
  return foods.filter(food => 
    food.name.includes(keyword) || 
    food.summary.includes(keyword) ||
    food.tags.some(tag => tag.includes(keyword))
  );
}

module.exports = {
  foods,
  getFoodsBySeason,
  getFoodById,
  getFoodsBySolarTerm,
  searchFoods
};
