// pages/category/category.js
Page({
  data: {
    searchValue: '',
    currentCategory: 1,
    currentCategoryName: '手机数码',
    hasMore: true,
    categoryList: [
      { id: 1, name: '手机数码' },
      { id: 2, name: '电脑办公' },
      { id: 3, name: '家用电器' },
      { id: 4, name: '服装内衣' },
      { id: 5, name: '美妆护肤' },
      { id: 6, name: '食品生鲜' },
      { id: 7, name: '运动户外' },
      { id: 8, name: '母婴用品' },
      { id: 9, name: '家居家装' },
      { id: 10, name: '汽车用品' }
    ],
    productList: []
  },

  onLoad() {
    this.loadCategoryProducts()
  },

  onPullDownRefresh() {
    this.loadCategoryProducts()
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  // 加载分类商品数据
  loadCategoryProducts() {
    this.setData({
      productList: this.generateProducts(),
      hasMore: true
    })
  },

  // 生成模拟商品数据
  generateProducts() {
    const products = []
    const categories = ['手机', '平板', '耳机', '充电器', '数据线', '保护壳', '贴膜', '支架']
    const tags = ['热销', '新品', '推荐', '特价']
    
    for (let i = 1; i <= 12; i++) {
      products.push({
        id: i,
        name: `${categories[Math.floor(Math.random() * categories.length)]} ${i}`,
        price: Math.floor(Math.random() * 2000) + 99,
        originalPrice: Math.floor(Math.random() * 500) + 200,
        image: `https://picsum.photos/200/200?random=${i}`,
        sales: Math.floor(Math.random() * 1000) + 100,
        tag: Math.random() > 0.7 ? tags[Math.floor(Math.random() * tags.length)] : null
      })
    }
    return products
  },

  // 选择分类
  selectCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      currentCategory: category.id,
      currentCategoryName: category.name
    })
    this.loadCategoryProducts()
  },

  // 搜索相关事件
  onSearchChange(e) {
    this.setData({
      searchValue: e.detail.value
    })
  },

  onSearchSubmit(e) {
    console.log('搜索分类:', e.detail.value)
    // 实现搜索功能
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore) return
    
    // 模拟加载更多
    setTimeout(() => {
      const moreProducts = this.generateProducts()
      const newProductList = [...this.data.productList, ...moreProducts]
      this.setData({
        productList: newProductList,
        hasMore: newProductList.length < 50
      })
    }, 1000)
  },

  // 跳转到商品详情
  goToProductDetail(e) {
    const product = e.currentTarget.dataset.product
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${product.id}`
    })
  }
})

