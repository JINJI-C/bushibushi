const BASE_URL = 'https://api.bushibushi.com';

function request(options) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode === 200) {
          if (res.data.code === 0) {
            resolve(res.data.data);
          } else {
            wx.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            });
            reject(res.data);
          }
        } else {
          wx.showToast({
            title: '网络错误',
            icon: 'none'
          });
          reject(res);
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络连接失败',
          icon: 'none'
        });
        reject(err);
      }
    });
  });
}

function get(url, data) {
  return request({
    url,
    method: 'GET',
    data
  });
}

function post(url, data) {
  return request({
    url,
    method: 'POST',
    data
  });
}

function put(url, data) {
  return request({
    url,
    method: 'PUT',
    data
  });
}

function del(url, data) {
  return request({
    url,
    method: 'DELETE',
    data
  });
}

module.exports = {
  request,
  get,
  post,
  put,
  del
};
