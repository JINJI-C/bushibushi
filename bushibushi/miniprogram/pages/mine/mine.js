Page({
  data: {
    favoriteCount: 0,
    viewCount: 0,
    shareCount: 0,
    reminderEnabled: true
  },

  onLoad() {
    this.loadStats();
    this.loadSettings();
  },

  onShow() {
    this.loadStats();
  },

  loadStats() {
    try {
      const favorites = wx.getStorageSync('favorites') || [];
      const viewHistory = wx.getStorageSync('viewHistory') || [];
      const shareCount = wx.getStorageSync('shareCount') || 0;
      
      this.setData({
        favoriteCount: favorites.length,
        viewCount: viewHistory.length,
        shareCount: shareCount
      });
    } catch (e) {
      console.error('loadStats error', e);
    }
  },

  loadSettings() {
    try {
      const reminderEnabled = wx.getStorageSync('reminderEnabled');
      if (reminderEnabled !== '') {
        this.setData({ reminderEnabled });
      }
    } catch (e) {
      console.error('loadSettings error', e);
    }
  },

  toggleReminder(e) {
    const enabled = e.detail.value;
    this.setData({ reminderEnabled: enabled });
    
    try {
      wx.setStorageSync('reminderEnabled', enabled);
      
      if (enabled) {
        wx.showToast({ title: '已开启节气提醒', icon: 'success' });
      } else {
        wx.showToast({ title: '已关闭节气提醒', icon: 'none' });
      }
    } catch (e) {
      console.error('toggleReminder error', e);
    }
  },

  goToFavorites(e) {
    const type = e.currentTarget.dataset.type;
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  goToSeasonSettings() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  goToAbout() {
    wx.showModal({
      title: '不时不食',
      content: '顺四时，食应季。\n\n一款杂志风时令食材生活指南，带你感受二十四节气的饮食智慧。',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  goToFeedback() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  showSettings() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  onShareAppMessage() {
    return {
      title: '不时不食 - 顺四时，食应季',
      path: '/pages/index/index'
    };
  }
});
