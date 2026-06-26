const SOLAR_TERMS = [
  { name: '立春', index: 0, season: 'spring' },
  { name: '雨水', index: 1, season: 'spring' },
  { name: '惊蛰', index: 2, season: 'spring' },
  { name: '春分', index: 3, season: 'spring' },
  { name: '清明', index: 4, season: 'spring' },
  { name: '谷雨', index: 5, season: 'spring' },
  { name: '立夏', index: 6, season: 'summer' },
  { name: '小满', index: 7, season: 'summer' },
  { name: '芒种', index: 8, season: 'summer' },
  { name: '夏至', index: 9, season: 'summer' },
  { name: '小暑', index: 10, season: 'summer' },
  { name: '大暑', index: 11, season: 'summer' },
  { name: '立秋', index: 12, season: 'autumn' },
  { name: '处暑', index: 13, season: 'autumn' },
  { name: '白露', index: 14, season: 'autumn' },
  { name: '秋分', index: 15, season: 'autumn' },
  { name: '寒露', index: 16, season: 'autumn' },
  { name: '霜降', index: 17, season: 'autumn' },
  { name: '立冬', index: 18, season: 'winter' },
  { name: '小雪', index: 19, season: 'winter' },
  { name: '大雪', index: 20, season: 'winter' },
  { name: '冬至', index: 21, season: 'winter' },
  { name: '小寒', index: 22, season: 'winter' },
  { name: '大寒', index: 23, season: 'winter' }
];

const SEASON_INFO = {
  spring: { name: '春', color: '#6B8E5C', foods: ['春笋', '荠菜', '香椿', '韭菜', '豌豆苗'] },
  summer: { name: '夏', color: '#B5651D', foods: ['西瓜', '冬瓜', '苦瓜', '莲子', '绿豆'] },
  autumn: { name: '秋', color: '#D4853F', foods: ['螃蟹', '柿子', '板栗', '山楂', '藕'] },
  winter: { name: '冬', color: '#5A7A8C', foods: ['白菜', '萝卜', '羊肉', '山药', '银耳'] }
};

function getSolarTerm(date) {
  const d = date || new Date();
  const year = d.getFullYear();
  const month = d.getMonth();
  const day = d.getDate();
  
  const termDates = getYearSolarTerms(year);
  
  for (let i = 0; i < termDates.length; i++) {
    const termDate = new Date(year, termDates[i].month - 1, termDates[i].day);
    if (d < termDate) {
      const prevIndex = (i - 1 + 24) % 24;
      return SOLAR_TERMS[prevIndex];
    }
  }
  
  return SOLAR_TERMS[23];
}

function getYearSolarTerms(year) {
  const baseTerms = [
    { month: 1, day: 6 },
    { month: 1, day: 20 },
    { month: 2, day: 4 },
    { month: 2, day: 19 },
    { month: 3, day: 6 },
    { month: 3, day: 21 },
    { month: 4, day: 5 },
    { month: 4, day: 20 },
    { month: 5, day: 6 },
    { month: 5, day: 21 },
    { month: 6, day: 6 },
    { month: 6, day: 21 },
    { month: 7, day: 7 },
    { month: 7, day: 23 },
    { month: 8, day: 8 },
    { month: 8, day: 23 },
    { month: 9, day: 8 },
    { month: 9, day: 23 },
    { month: 10, day: 8 },
    { month: 10, day: 24 },
    { month: 11, day: 7 },
    { month: 11, day: 22 },
    { month: 12, day: 7 },
    { month: 12, day: 22 }
  ];
  
  return baseTerms.map((term, index) => {
    const daysOffset = Math.floor((year - 2000) * 0.2422 + getOffset(index, year)) - Math.floor((year - 2000) / 4);
    return {
      ...term,
      day: term.day + daysOffset
    };
  });
}

function getOffset(index, year) {
  const offsets = [
    5.4055, 20.12, 3.87, 18.73, 5.63, 20.646,
    4.81, 20.1, 5.52, 21.04, 5.678, 21.37,
    7.108, 22.83, 7.5, 23.13, 8.318, 23.042,
    7.438, 23.362, 7.18, 22.6, 5.678, 20.84
  ];
  return offsets[index % 24] || 0;
}

function getNextSolarTerm(date) {
  const d = date || new Date();
  const currentTerm = getSolarTerm(d);
  const nextIndex = (currentTerm.index + 1) % 24;
  return SOLAR_TERMS[nextIndex];
}

function getSeason(date) {
  const term = getSolarTerm(date);
  return SEASON_INFO[term.season];
}

function getSeasonName(date) {
  const season = getSeason(date);
  return season.name;
}

function getCurrentSeasonFoods(date) {
  const season = getSeason(date);
  return season.foods;
}

function getAllSolarTerms() {
  return SOLAR_TERMS;
}

function getTermsBySeason(season) {
  return SOLAR_TERMS.filter(term => term.season === season);
}

module.exports = {
  SOLAR_TERMS,
  SEASON_INFO,
  getSolarTerm,
  getNextSolarTerm,
  getSeason,
  getSeasonName,
  getCurrentSeasonFoods,
  getAllSolarTerms,
  getTermsBySeason
};
