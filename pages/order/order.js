// pages/order/order.js
Page({
  data: {
    orderList: [
      {
        id: 1,
        orderNo: '202312150001',
        status: 'pending',
        statusText: '待付款',
        totalPrice: 2999,
        products: [
          {
            id: 1,
            name: '高品质智能手机',
            spec: '黑色 128GB',
            price: 2999,
            quantity: 1,
            image: 'https://picsum.photos/200/200?random=1'
          }
        ]
      },
      {
        id: 2,
        orderNo: '202312150002',
        status: 'shipping',
        statusText: '待发货',
        totalPrice: 398,
        products: [
          {
            id: 2,
            name: '无线蓝牙耳机',
            spec: '白色',
            price: 199,
            quantity: 2,
            image: 'https://picsum.photos/200/200?random=2'
          }
        ]
      }
    ]
  },

  onLoad(options) {
    const status = options.status
    if (status) {
      this.filterOrdersByStatus(status)
    }
  },

  // 根据状态筛选订单
  filterOrdersByStatus(status) {
    // 实现订单状态筛选逻辑
    console.log('筛选订单状态:', status)
  }
})

