const { getSeason } = require('../../utils/season.js');
const { recipes, getRecipesBySeason } = require('../../data/recipes.js');

Page({
  data: {
    currentCategory: 'all',
    filteredRecipes: []
  },

  onLoad() {
    this.filterRecipes('all');
  },

  onShow() {
    this.filterRecipes(this.data.currentCategory);
  },

  filterRecipes(category) {
    let filtered = recipes;
    
    if (category !== 'all') {
      filtered = recipes.filter(recipe => recipe.category === category);
    }
    
    this.setData({
      currentCategory: category,
      filteredRecipes: filtered
    });
  },

  switchCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.filterRecipes(category);
  },

  goToDetail(e) {
    const { id, type } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}&type=${type}`
    });
  },

  onShareAppMessage() {
    return {
      title: '不时不食 - 应季食单',
      path: '/pages/recipe/recipe'
    };
  }
});
