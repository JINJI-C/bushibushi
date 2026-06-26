const { getFoodById, foods } = require('../../data/foods.js');
const { getRecipeById, recipes, getRecipesByFood } = require('../../data/recipes.js');

Page({
  data: {
    id: '',
    type: 'food',
    detailData: {},
    relatedRecipes: [],
    relatedFoods: [],
    isFavorite: false
  },

  onLoad(options) {
    const { id, type } = options;
    this.setData({ id, type });
    this.loadDetail(id, type);
    this.checkFavorite(id);
  },

  loadDetail(id, type) {
    if (type === 'food') {
      const food = getFoodById(id);
      const relatedRecipes = getRecipesByFood(id);
      this.setData({
        detailData: food || {},
        relatedRecipes
      });
      
      if (food) {
        wx.setNavigationBarTitle({ title: food.name });
      }
    } else if (type === 'recipe') {
      const recipe = getRecipeById(id);
      const relatedFoods = (recipe?.foods || []).map(foodId => getFoodById(foodId)).filter(Boolean);
      this.setData({
        detailData: recipe || {},
        relatedFoods
      });
      
      if (recipe) {
        wx.setNavigationBarTitle({ title: recipe.title });
      }
    }
  },

  checkFavorite(id) {
    try {
      const favorites = wx.getStorageSync('favorites') || [];
      const isFavorite = favorites.includes(id);
      this.setData({ isFavorite });
    } catch (e) {
      console.error('checkFavorite error', e);
    }
  },

  toggleFavorite() {
    try {
      const { id, isFavorite } = this.data;
      let favorites = wx.getStorageSync('favorites') || [];
      
      if (isFavorite) {
        favorites = favorites.filter(item => item !== id);
        wx.showToast({ title: '已取消收藏', icon: 'none' });
      } else {
        favorites.push(id);
        wx.showToast({ title: '收藏成功', icon: 'success' });
      }
      
      wx.setStorageSync('favorites', favorites);
      this.setData({ isFavorite: !isFavorite });
    } catch (e) {
      console.error('toggleFavorite error', e);
      wx.showToast({ title: '操作失败', icon: 'none' });
    }
  },

  goBack() {
    wx.navigateBack({
      delta: 1,
      fail: () => {
        wx.switchTab({ url: '/pages/index/index' });
      }
    });
  },

  goToDetail(e) {
    const { id, type } = e.currentTarget.dataset;
    wx.redirectTo({
      url: `/pages/detail/detail?id=${id}&type=${type}`
    });
  },

  onShare() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },

  onShareAppMessage() {
    const { detailData, type } = this.data;
    const title = type === 'food' ? detailData.name : detailData.title;
    return {
      title: `不时不食 · ${title}`,
      path: `/pages/detail/detail?id=${this.data.id}&type=${this.data.type}`
    };
  },

  onShareTimeline() {
    const { detailData, type } = this.data;
    const title = type === 'food' ? detailData.name : detailData.title;
    return {
      title: `不时不食 · ${title}`
    };
  }
});
