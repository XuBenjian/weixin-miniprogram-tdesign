// pages/profile/profile.js
Page({
  data: {
    logoutLoading: false,
    userInfo: {
      nickname: '用户昵称',
      avatar: 'https://picsum.photos/100/100?random=1',
      desc: '这个人很懒，什么都没留下'
    },
    userStats: {
      orderCount: 12,
      cartCount: 3,
      favoriteCount: 28,
      couponCount: 5
    },
    orderStatus: {
      pending: 2,
      shipping: 1,
      delivered: 3,
      review: 1,
      refund: 0
    }
  },

  onLoad() {
    this.checkLoginStatus()
  },

  onShow() {
    this.loadUserData()
  },

  onPullDownRefresh() {
    this.loadUserData()
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  // 检查登录状态
  checkLoginStatus() {
    const token = wx.getStorageSync('token')
    if (!token) {
      this.setData({
        userInfo: {
          nickname: '',
          avatar: '',
          desc: ''
        }
      })
    }
  },

  // 加载用户数据
  loadUserData() {
    console.log('加载用户数据')
  },

  // 跳转到登录页
  goToLogin() {
    if (!this.data.userInfo.nickname) {
      wx.navigateTo({
        url: '/pages/login/login'
      })
    }
  },

  // 跳转到订单页
  goToOrder(e) {
    const status = e.currentTarget.dataset.status || ''
    wx.navigateTo({
      url: `/pages/order/order${status ? `?status=${status}` : ''}`
    })
  },

  // 跳转到购物车
  goToCart() {
    wx.navigateTo({
      url: '/pages/cart/cart'
    })
  },

  // 跳转到收藏
  goToFavorites() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 跳转到优惠券
  goToCoupons() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 跳转到收货地址
  goToAddress() {
    wx.navigateTo({
      url: '/pages/address/address'
    })
  },

  // 跳转到设置
  goToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  // 跳转到帮助中心
  goToHelp() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 跳转到关于我们
  goToAbout() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 退出登录
  handleLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            logoutLoading: true
          })
          setTimeout(() => {
            wx.removeStorageSync('token')
            this.setData({
              userInfo: {
                nickname: '',
                avatar: '',
                desc: ''
              },
              logoutLoading: false
            })
            wx.showToast({
              title: '已退出登录',
              icon: 'success'
            })
          }, 1000)
        }
      }
    })
  }
})

