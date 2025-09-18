// pages/index/index.js
Page({
  data: {
    searchValue: '',
    bannerList: [
      {
        image: 'https://picsum.photos/750/300?random=1',
        title: '新品上市',
        url: '/pages/category/category'
      },
      {
        image: 'https://picsum.photos/750/300?random=2',
        title: '限时优惠',
        url: '/pages/category/category'
      },
      {
        image: 'https://picsum.photos/750/300?random=3',
        title: '品质保证',
        url: '/pages/category/category'
      }
    ],
    quickNavList: [
      { name: '分类', icon: 'view-module', color: '#ff6b6b', url: '/pages/category/category' },
      { name: '购物车', icon: 'view-module', color: '#4ecdc4', url: '/pages/cart/cart' },
      { name: '订单', icon: 'view-module', color: '#45b7d1', url: '/pages/order/order' },
      { name: '客服', icon: 'service', color: '#96ceb4', url: '/pages/settings/settings' }
    ],
    recommendProducts: [
      {
        id: 1,
        name: '高品质智能手机',
        price: 2999,
        originalPrice: 3999,
        image: 'https://picsum.photos/200/200?random=1',
        sales: 1234,
        tag: '热销'
      },
      {
        id: 2,
        name: '无线蓝牙耳机',
        price: 199,
        originalPrice: 299,
        image: 'https://picsum.photos/200/200?random=2',
        sales: 856,
        tag: '新品'
      },
      {
        id: 3,
        name: '智能手表',
        price: 1299,
        originalPrice: 1599,
        image: 'https://picsum.photos/200/200?random=3',
        sales: 432,
        tag: '推荐'
      },
      {
        id: 4,
        name: '便携充电宝',
        price: 89,
        originalPrice: 129,
        image: 'https://picsum.photos/200/200?random=4',
        sales: 2156,
        tag: '特价'
      }
    ],
    hotProducts: [
      {
        id: 5,
        name: '笔记本电脑',
        price: 5999,
        image: 'https://picsum.photos/150/150?random=5'
      },
      {
        id: 6,
        name: '平板电脑',
        price: 3299,
        image: 'https://picsum.photos/150/150?random=6'
      },
      {
        id: 7,
        name: '游戏手柄',
        price: 299,
        image: 'https://picsum.photos/150/150?random=7'
      },
      {
        id: 8,
        name: '机械键盘',
        price: 599,
        image: 'https://picsum.photos/150/150?random=8'
      }
    ]
  },

  onLoad() {
    this.loadData()
  },

  onPullDownRefresh() {
    this.loadData()
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  // 加载数据
  loadData() {
    console.log('加载首页数据')
  },

  // 搜索相关事件
  onSearchChange(e) {
    this.setData({
      searchValue: e.detail.value
    })
  },

  onSearchSubmit(e) {
    console.log('搜索:', e.detail.value)
    // 跳转到搜索结果页面
  },

  onSearchFocus() {
    wx.navigateTo({
      url: '/pages/category/category'
    })
  },

  // 轮播图事件
  onBannerChange(e) {
    console.log('轮播图切换:', e.detail.current)
  },

  onBannerTap(e) {
    const index = e.currentTarget.dataset.index
    const banner = this.data.bannerList[index]
    wx.navigateTo({
      url: banner.url
    })
  },

  // 快捷导航
  onQuickNavTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: item.url
    })
  },

  // 跳转到分类页
  goToCategory() {
    wx.switchTab({
      url: '/pages/category/category'
    })
  },

  // 跳转到商品详情
  goToProductDetail(e) {
    const product = e.currentTarget.dataset.product
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${product.id}`
    })
  }
})

