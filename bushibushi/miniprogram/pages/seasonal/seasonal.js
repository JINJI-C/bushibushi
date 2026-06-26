const { getSeason } = require('../../utils/season.js');
const { getFoodsBySeason } = require('../../data/foods.js');
const { getSolarTermsBySeason } = require('../../data/seasons.js');

Page({
  data: {
    currentSeason: 'spring',
    currentTermIndex: 0,
    seasonTerms: [],
    currentTermDetail: null,
    foodList: [],
    leftColumnFoods: [],
    rightColumnFoods: []
  },

  onLoad() {
    const now = new Date();
    const season = getSeason(now);
    const seasonMap = { '春': 'spring', '夏': 'summer', '秋': 'autumn', '冬': 'winter' };
    const currentSeason = seasonMap[season.name] || 'spring';
    
    this.setData({ currentSeason });
    this.loadSeasonTerms(currentSeason);
    this.loadFoods(currentSeason);
  },

  loadSeasonTerms(season) {
    const terms = getSolarTermsBySeason(season);
    this.setData({
      seasonTerms: terms,
      currentTermIndex: 0,
      currentTermDetail: terms[0]
    });
  },

  loadFoods(season) {
    const foods = getFoodsBySeason(season);
    
    const leftFoods = [];
    const rightFoods = [];
    
    foods.forEach((food, index) => {
      if (index % 2 === 0) {
        leftFoods.push(food);
      } else {
        rightFoods.push(food);
      }
    });
    
    this.setData({
      foodList: foods,
      leftColumnFoods: leftFoods,
      rightColumnFoods: rightFoods
    });
  },

  switchSeason(e) {
    const season = e.currentTarget.dataset.season;
    this.setData({ currentSeason: season });
    this.loadSeasonTerms(season);
    this.loadFoods(season);
  },

  selectTerm(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentTermIndex: index,
      currentTermDetail: this.data.seasonTerms[index]
    });
  },

  goToDetail(e) {
    const { id, type } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}&type=${type}`
    });
  },

  onShareAppMessage() {
    return {
      title: '不时不食 - 时令食材图鉴',
      path: '/pages/seasonal/seasonal'
    };
  }
});
