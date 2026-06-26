const { getSolarTerm, getSeason, getSeasonName } = require('../../utils/season.js');
const { getFoodsBySeason } = require('../../data/foods.js');
const { getRecipesBySeason } = require('../../data/recipes.js');
const { solarTerms } = require('../../data/seasons.js');

Page({
  data: {
    currentSeasonName: '',
    currentTermName: '',
    termDescription: '',
    termPoem: '',
    termPoemAuthor: '',
    guideList: [],
    seasonalFoods: [],
    seasonalRecipes: []
  },

  onLoad() {
    this.loadSeasonInfo();
    this.loadGuideList();
    this.loadSeasonalFoods();
    this.loadSeasonalRecipes();
  },

  loadSeasonInfo() {
    const now = new Date();
    const term = getSolarTerm(now);
    const season = getSeason(now);
    
    const termDetail = solarTerms.find(t => t.name === term.name);
    
    this.setData({
      currentSeasonName: season.name + '日',
      currentTermName: term.name,
      termDescription: termDetail ? termDetail.description : '',
      termPoem: termDetail ? termDetail.poem : '',
      termPoemAuthor: termDetail ? termDetail.poemAuthor : ''
    });
  },

  loadGuideList() {
    const guideList = [
      {
        id: 1,
        tag: '专题',
        title: '春日食鲜记',
        image: '/images/foods/bamboo-shoot.jpg'
      },
      {
        id: 2,
        tag: '食俗',
        title: '清明食俗志',
        image: '/images/foods/shepherds-purse.jpg'
      },
      {
        id: 3,
        tag: '器物',
        title: '春茶与器',
        image: '/images/foods/toona.jpg'
      },
      {
        id: 4,
        tag: '生活',
        title: '春日野菜图鉴',
        image: '/images/foods/lotus-root.jpg'
      }
    ];
    
    this.setData({ guideList });
  },

  loadSeasonalFoods() {
    const now = new Date();
    const season = getSeason(now);
    const foods = getFoodsBySeason(season.name === '春' ? 'spring' : 
                                    season.name === '夏' ? 'summer' : 
                                    season.name === '秋' ? 'autumn' : 'winter');
    
    this.setData({
      seasonalFoods: foods.slice(0, 4)
    });
  },

  loadSeasonalRecipes() {
    const now = new Date();
    const season = getSeason(now);
    const recipes = getRecipesBySeason(season.name === '春' ? 'spring' : 
                                        season.name === '夏' ? 'summer' : 
                                        season.name === '秋' ? 'autumn' : 'winter');
    
    this.setData({
      seasonalRecipes: recipes.slice(0, 6)
    });
  },

  goToSeasonal() {
    wx.switchTab({
      url: '/pages/seasonal/seasonal'
    });
  },

  goToRecipe() {
    wx.switchTab({
      url: '/pages/recipe/recipe'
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
      title: '不时不食 - 顺四时，食应季',
      path: '/pages/index/index'
    };
  }
});
