const recipes = [
  {
    id: 'recipe_001',
    title: '油焖春笋',
    subtitle: '春日限定的清甜',
    coverImage: '/images/recipes/braised-bamboo.jpg',
    season: 'spring',
    difficulty: '简单',
    time: '20分钟',
    category: '家常',
    author: '不时不食',
    summary: '春笋剥壳切段，用酱油与糖慢火焖烧，笋香浓郁，鲜甜脆嫩。',
    ingredients: [
      { name: '春笋', amount: '500g' },
      { name: '生抽', amount: '2勺' },
      { name: '老抽', amount: '半勺' },
      { name: '白糖', amount: '1勺' },
      { name: '盐', amount: '少许' },
      { name: '葱', amount: '适量' }
    ],
    steps: [
      { step: 1, content: '春笋剥去外壳，切去老根，切成滚刀块。', image: '' },
      { step: 2, content: '锅中烧开水，放入春笋焯水2分钟，捞出沥干。', image: '' },
      { step: 3, content: '热锅放油，下春笋翻炒均匀。', image: '' },
      { step: 4, content: '加入生抽、老抽、白糖和少许清水，大火烧开后转小火焖煮10分钟。', image: '' },
      { step: 5, content: '大火收汁，撒上葱花即可出锅。', image: '' }
    ],
    tips: '春笋焯水可以去除涩味，让口感更清甜。',
    foods: ['food_001'],
    tags: ['家常', '快手', '素食']
  },
  {
    id: 'recipe_002',
    title: '春笋炒腊肉',
    subtitle: '咸鲜交织的春日滋味',
    coverImage: '/images/recipes/bamboo-bacon.jpg',
    season: 'spring',
    difficulty: '简单',
    time: '25分钟',
    category: '家常',
    author: '不时不食',
    summary: '春笋的清甜与腊肉的咸香相遇，是春日饭桌上最经典的搭配。',
    ingredients: [
      { name: '春笋', amount: '300g' },
      { name: '腊肉', amount: '150g' },
      { name: '青椒', amount: '1个' },
      { name: '蒜', amount: '3瓣' },
      { name: '生抽', amount: '1勺' },
      { name: '盐', amount: '少许' }
    ],
    steps: [
      { step: 1, content: '春笋切片，腊肉蒸熟后切片，青椒切块，蒜切片。', image: '' },
      { step: 2, content: '春笋焯水去涩，捞出沥干备用。', image: '' },
      { step: 3, content: '锅中放少许油，下腊肉片煸炒出油。', image: '' },
      { step: 4, content: '加入蒜片爆香，放入春笋翻炒均匀。', image: '' },
      { step: 5, content: '加入青椒和少许生抽，翻炒至青椒断生即可。', image: '' }
    ],
    tips: '腊肉本身较咸，注意控制盐的用量。',
    foods: ['food_001'],
    tags: ['家常', '下饭菜']
  },
  {
    id: 'recipe_003',
    title: '荠菜馄饨',
    subtitle: '咬一口春天的鲜',
    coverImage: '/images/recipes/shepherds-purse-wonton.jpg',
    season: 'spring',
    difficulty: '中等',
    time: '60分钟',
    category: '主食',
    author: '不时不食',
    summary: '新鲜荠菜与猪肉做馅，薄皮大馅，一口一个春天的味道。',
    ingredients: [
      { name: '荠菜', amount: '500g' },
      { name: '猪肉馅', amount: '300g' },
      { name: '馄饨皮', amount: '500g' },
      { name: '葱', amount: '适量' },
      { name: '姜', amount: '适量' },
      { name: '盐', amount: '适量' }
    ],
    steps: [
      { step: 1, content: '荠菜摘洗干净，焯水后挤干水分，切碎备用。', image: '' },
      { step: 2, content: '猪肉馅加入葱姜末、盐、生抽，顺时针搅拌上劲。', image: '' },
      { step: 3, content: '将荠菜碎与肉馅混合均匀。', image: '' },
      { step: 4, content: '取馄饨皮，包入适量馅料，包成馄饨。', image: '' },
      { step: 5, content: '锅中水烧开，下馄饨煮熟，配清汤或红油蘸料食用。', image: '' }
    ],
    tips: '荠菜焯水后要充分挤干水分，否则馅料会出水。',
    foods: ['food_002'],
    tags: ['主食', '传统', '春季']
  },
  {
    id: 'recipe_004',
    title: '香椿炒鸡蛋',
    subtitle: '春芽与金液的相遇',
    coverImage: '/images/recipes/toona-egg.jpg',
    season: 'spring',
    difficulty: '简单',
    time: '15分钟',
    category: '家常',
    author: '不时不食',
    summary: '香椿的独特香气配上金黄的鸡蛋，是春天最经典的家常味道。',
    ingredients: [
      { name: '香椿芽', amount: '200g' },
      { name: '鸡蛋', amount: '3个' },
      { name: '盐', amount: '适量' },
      { name: '料酒', amount: '少许' }
    ],
    steps: [
      { step: 1, content: '香椿芽洗净，焯水10秒捞出过凉水，挤干切碎。', image: '' },
      { step: 2, content: '鸡蛋打入碗中，加少许料酒和盐打散。', image: '' },
      { step: 3, content: '将香椿碎加入蛋液中混合均匀。', image: '' },
      { step: 4, content: '热锅倒油，倒入香椿蛋液，待底部凝固后翻炒。', image: '' },
      { step: 5, content: '炒至蛋液完全凝固即可出锅。', image: '' }
    ],
    tips: '香椿含有亚硝酸盐，焯水可以有效去除。',
    foods: ['food_003'],
    tags: ['家常', '快手', '春季']
  },
  {
    id: 'recipe_005',
    title: '西瓜冰沙',
    subtitle: '夏日清凉一口透',
    coverImage: '/images/recipes/watermelon-smoothie.jpg',
    season: 'summer',
    difficulty: '简单',
    time: '10分钟',
    category: '甜品',
    author: '不时不食',
    summary: '无添加的纯西瓜冰沙，天然甘甜，是夏天最纯粹的清凉。',
    ingredients: [
      { name: '西瓜', amount: '500g' },
      { name: '薄荷叶', amount: '少许' },
      { name: '柠檬汁', amount: '少许' }
    ],
    steps: [
      { step: 1, content: '西瓜去皮去籽，切成小块。', image: '' },
      { step: 2, content: '将西瓜块放入冰箱冷冻2小时以上。', image: '' },
      { step: 3, content: '取出冷冻的西瓜块，放入料理机。', image: '' },
      { step: 4, content: '加入少许柠檬汁，打至顺滑。', image: '' },
      { step: 5, content: '倒入碗中，用薄荷叶装饰即可。', image: '' }
    ],
    tips: '可以根据个人口味加入蜂蜜或酸奶。',
    foods: ['food_004'],
    tags: ['甜品', '冷饮', '夏季']
  },
  {
    id: 'recipe_006',
    title: '桂花糯米藕',
    subtitle: '秋日的甜蜜时光',
    coverImage: '/images/recipes/osmanthus-lotus.jpg',
    season: 'autumn',
    difficulty: '中等',
    time: '120分钟',
    category: '甜品',
    author: '不时不食',
    summary: '糯米填满藕孔，慢火炖煮，淋上桂花糖浆，软糯香甜。',
    ingredients: [
      { name: '莲藕', amount: '2节' },
      { name: '糯米', amount: '200g' },
      { name: '红糖', amount: '100g' },
      { name: '冰糖', amount: '50g' },
      { name: '桂花酱', amount: '适量' }
    ],
    steps: [
      { step: 1, content: '糯米提前浸泡4小时，莲藕洗净去皮。', image: '' },
      { step: 2, content: '莲藕一头切开，将糯米灌入藕孔中，用筷子捅实。', image: '' },
      { step: 3, content: '将切下的藕头用牙签固定回去。', image: '' },
      { step: 4, content: '锅中放足量水，加入红糖和冰糖，放入莲藕大火烧开后转小火煮2小时。', image: '' },
      { step: 5, content: '捞出放凉切片，淋上桂花酱即可。', image: '' }
    ],
    tips: '煮藕的汤不要倒掉，可以当糖水喝。',
    foods: ['food_005'],
    tags: ['甜品', '传统', '秋季']
  },
  {
    id: 'recipe_007',
    title: '清炒藕片',
    subtitle: '脆嫩清甜的秋日滋味',
    coverImage: '/images/recipes/lotus-root-stir.jpg',
    season: 'autumn',
    difficulty: '简单',
    time: '15分钟',
    category: '家常',
    author: '不时不食',
    summary: '藕片清炒，保留最本真的脆甜，是秋日餐桌上的清爽。',
    ingredients: [
      { name: '莲藕', amount: '300g' },
      { name: '青椒', amount: '1个' },
      { name: '蒜', amount: '2瓣' },
      { name: '醋', amount: '1勺' },
      { name: '盐', amount: '适量' }
    ],
    steps: [
      { step: 1, content: '莲藕去皮切薄片，放入清水中浸泡防止氧化。', image: '' },
      { step: 2, content: '青椒切片，蒜切片备用。', image: '' },
      { step: 3, content: '热锅放油，下蒜片爆香。', image: '' },
      { step: 4, content: '捞出藕片沥干水分，下锅大火快炒。', image: '' },
      { step: 5, content: '加入青椒、醋和盐，翻炒均匀即可出锅。', image: '' }
    ],
    tips: '炒藕片要大火快炒，才能保持脆嫩的口感。',
    foods: ['food_005'],
    tags: ['家常', '快手', '素食']
  },
  {
    id: 'recipe_008',
    title: '清蒸大闸蟹',
    subtitle: '秋宴的最高礼遇',
    coverImage: '/images/recipes/steamed-crab.jpg',
    season: 'autumn',
    difficulty: '简单',
    time: '25分钟',
    category: '宴客',
    author: '不时不食',
    summary: '清蒸最能体现大闸蟹的本味，金膏玉脂，鲜甜无比。',
    ingredients: [
      { name: '大闸蟹', amount: '4只' },
      { name: '姜', amount: '一块' },
      { name: '醋', amount: '适量' },
      { name: '紫苏叶', amount: '少许' }
    ],
    steps: [
      { step: 1, content: '大闸蟹用刷子刷洗干净，捆绑好。', image: '' },
      { step: 2, content: '蒸锅中加水，放入紫苏叶和姜片。', image: '' },
      { step: 3, content: '水开后将螃蟹肚子朝上放入蒸屉。', image: '' },
      { step: 4, content: '大火蒸15-20分钟。', image: '' },
      { step: 5, content: '姜切末，加醋调成姜醋汁，搭配食用。', image: '' }
    ],
    tips: '螃蟹肚子朝上蒸，可以防止蟹黄流出。',
    foods: ['food_006'],
    tags: ['宴客', '秋季', '珍馐']
  },
  {
    id: 'recipe_009',
    title: '萝卜丝饼',
    subtitle: '冬日街头的温暖',
    coverImage: '/images/recipes/radish-cake.jpg',
    season: 'winter',
    difficulty: '中等',
    time: '45分钟',
    category: '点心',
    author: '不时不食',
    summary: '白萝卜擦丝调馅，酥皮包裹炸至金黄，外酥里嫩。',
    ingredients: [
      { name: '白萝卜', amount: '500g' },
      { name: '面粉', amount: '300g' },
      { name: '虾皮', amount: '30g' },
      { name: '葱', amount: '适量' },
      { name: '盐', amount: '适量' },
      { name: '五香粉', amount: '少许' }
    ],
    steps: [
      { step: 1, content: '白萝卜擦丝，加盐腌制10分钟，挤干水分。', image: '' },
      { step: 2, content: '加入虾皮、葱花、盐和五香粉拌匀成馅。', image: '' },
      { step: 3, content: '面粉用温水和成面团，醒发20分钟。', image: '' },
      { step: 4, content: '面团分成小剂子，擀成皮包入馅料。', image: '' },
      { step: 5, content: '锅中油烧至六成热，放入饼坯，炸至两面金黄即可。', image: '' }
    ],
    tips: '也可以用平底锅煎至金黄，更加健康。',
    foods: ['food_007'],
    tags: ['点心', '街头', '冬季']
  },
  {
    id: 'recipe_010',
    title: '羊肉萝卜汤',
    subtitle: '冬日里的一碗暖',
    coverImage: '/images/recipes/lamb-radish-soup.jpg',
    season: 'winter',
    difficulty: '中等',
    time: '90分钟',
    category: '汤羹',
    author: '不时不食',
    summary: '羊肉与白萝卜慢炖，汤鲜肉嫩，是冬日最治愈的一碗汤。',
    ingredients: [
      { name: '羊肉', amount: '500g' },
      { name: '白萝卜', amount: '300g' },
      { name: '姜', amount: '一块' },
      { name: '葱', amount: '适量' },
      { name: '料酒', amount: '1勺' },
      { name: '盐', amount: '适量' }
    ],
    steps: [
      { step: 1, content: '羊肉切块，冷水下锅焯水，撇去浮沫后捞出。', image: '' },
      { step: 2, content: '白萝卜去皮切滚刀块。', image: '' },
      { step: 3, content: '砂锅中放足量水，放入羊肉、姜片、葱段和料酒。', image: '' },
      { step: 4, content: '大火烧开后转小火炖1小时。', image: '' },
      { step: 5, content: '加入白萝卜，继续炖30分钟，加盐调味即可。', image: '' }
    ],
    tips: '炖汤要一次加足水，中途加水会影响汤的味道。',
    foods: ['food_007', 'food_008'],
    tags: ['汤羹', '温补', '冬季']
  }
];

function getRecipesBySeason(season) {
  return recipes.filter(recipe => recipe.season === season);
}

function getRecipeById(id) {
  return recipes.find(recipe => recipe.id === id);
}

function getRecipesByFood(foodId) {
  return recipes.filter(recipe => recipe.foods.includes(foodId));
}

function searchRecipes(keyword) {
  return recipes.filter(recipe =>
    recipe.title.includes(keyword) ||
    recipe.summary.includes(keyword) ||
    recipe.tags.some(tag => tag.includes(keyword))
  );
}

module.exports = {
  recipes,
  getRecipesBySeason,
  getRecipeById,
  getRecipesByFood,
  searchRecipes
};
