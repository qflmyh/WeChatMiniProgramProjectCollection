Page({

  /**
   * 页面的初始数据
   */
  data: {
    lat:31.19,
    lon:121.49,
    guest: [{
      avatar:'/images/avatar/avatar1.jpg',
      name:'Ahmed Khamis El Saeed 联合国 全球脉动行动 亚太区域负责人'
    },
    {
      avatar:'/images/avatar/avatar2.jpg',
      name:'Aina Meng 欧亚经济峰会 执行董事会主席'
    }
  ]
  },

  /**
   * 查看位置
   * @param {*} options 
   */
  showGuide: function() {
    let that = this;
    wx.openLocation({
      latitude: that.data.lat,
      longitude: that.data.lon,
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {
    
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
    
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {
    
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {
    
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    
  }
})