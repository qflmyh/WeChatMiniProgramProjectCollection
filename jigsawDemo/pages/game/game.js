// pages/game/game.js
// 方块初始位置
let num = [
  ['00','01','02'],
  ['10','11','12'],
  ['20','21','22'],  
]
// 方块的宽度
let w = 100
// 图片的初始地址
let url = '/images/pic01.jpeg'
Page({

  /**
   * 页面的初始数据
   */
  data: {
      isWin:false
  },
/**
 * 自定义函数——随机打乱方块顺序
 * @param {*} options 
 */
shuffle:function() {
// 令所有方块回到初始位置
  num = [
    ['00','01','02'],
    ['10','11','12'],
    ['20','21','22'],  
  ]
// 记录当前空白方块的行和列
  let row = 2
  let col = 2
// 打乱方块顺序100次
  for (let i = 0;i < 100; i++){
// 随机产生其中一个方向：上（0），下（1），左（2），右（3）
    let direction = Math.round(Math.random()*3)
// 上（0）
    if(direction == 0) {
// 空白方块不在最上面一行
      if(row != 0){
// 交换位置
        num[row][col] = num[row - 1][col]
        num[row - 1][col] = '22'
// 更新空白方块行
        row -= 1
      }
    }
// 下（1）
    else if(direction == 1){
// 空白方块不在最下面一行
      if(row != 2){
        // 交换位置
        num[row][col] = num[row + 1][col]
        num[row + 1][col] = '22'
// 更新空白方块行
        row += 1
      }
    }
// 左2
    else if(direction == 2){
// 空白方块不在最左侧
      if(col != 0){
        // 交换位置
        num[row][col] = num[row][col - 1]
        num[row][col - 1] = '22'
// 更新空白方块列
        col -= 1
      }
    }
// 右3
    else if(direction == 3){
// 空白方块不在最右侧
      if(col != 2){
        // 交换位置
        num[row][col] = num[row][col + 1]
        num[row][col + 1] = '22'
// 更新空白方块列
        col += 1
      }
    }
  }
},

/**
 * 自定义函数——绘制画布内容
 * @param {*} options 
 */
drawCanvas: function() {
  let ctx = this.ctx
// 清空画布
  ctx.clearRect(0,0,300,300)
// 绘制拼图
  for(let i = 0;i < 3;i++){
    for(let j = 0;j < 3;j++){
      if(num[i][j] != '22'){
// 获取行和列
        let row = parseInt(num[i][j] / 10)
        let col = num[i][j] % 10
// 绘制方块
        ctx.drawImage(url,col * w,row * w,w,w,j * w,i * w,w,w)
      }
    }
  }
  ctx.draw()
},

/**
 * 自定义函数——监听点击方块事件
 * @param {*} options 
 */
touchBox:function(e){
// 如果游戏成功，不做操作
  if(this.data.isWin){
    return
  }
// 获取坐标
  let x = e.changedTouches[0].x
  let y = e.changedTouches[0].y
  // console.log('x:' + x + ',y=' + y)
// 换算成行和列
  let row = parseInt(y/w)
  let col = parseInt(x/w)
// 如果点击的不是空白位置
  if(num[row][col] != '22'){
// 尝试移动方块
    this.moveBox(row,col)
// 重新绘制画布内容
    this.drawCanvas()
// 判断游戏是否成功
    if(this.isWin()){
// 绘制提示语句
      let ctx = this.ctx
// 绘制图片
      ctx.drawImage(url,0,0,300,300)
// 绘制文字
      ctx.setFillStyle('#E64340')
      ctx.setTextAlign('center')
      ctx.setFontSize(60)
      ctx.fillText('游戏成功',150,150)
      ctx.draw()
    }
  }
},

/**
 * 自定义函数——移动被点击的方块
 * @param {*} options 
 */
moveBox:function(i,j) {
// 如果点击的方块不在最上方，检查可否上移
  if(i > 0){
// 如果方块上方是空白
    if(num[i - 1][j] == '22'){
// 交换方块与空白的位置
      num[i - 1][j] = num[i][j]
      num[i][j] = '22'
      return
    }
  }

  // 如果点击的方块不在最下方，检查可否下移
  if(i < 2){
    // 如果方块下方是空白
        if(num[i + 1][j] == '22'){
    // 交换方块与空白的位置
          num[i + 1][j] = num[i][j]
          num[i][j] = '22'
          return
        }
      }

      // 如果点击的方块不在最左方，检查可否左移
  if(j > 0){
    // 如果方块左方是空白
        if(num[i][j - 1] == '22'){
    // 交换方块与空白的位置
          num[i][j - 1] = num[i][j]
          num[i][j] = '22'
          return
        }
      }

      // 如果点击的方块不在最右边，检查可否右移
  if(j < 2){
    // 如果方块右边是空白
        if(num[i][j + 1] == '22'){
    // 交换方块与空白的位置
          num[i][j + 1] = num[i][j]
          num[i][j] = '22'
          return
        }
      }
},

/**
 * 自定义函数——判断游戏是否成功
 * @param {*} options 
 */
isWin:function(){
  for(let i = 0;i < 3;i++){
    for(let j = 0;j < 3;j++){
// 判断方块位置是否正确
      if(parseInt(num[i][j]) != i * 10 + j){
        return false
      }
    }
  }
  // 更新游戏成功状态
  this.setData({isWin:true})
  return true
},

/**
 * 自定义函数——重新开始游戏
 * @param {*} options 
 */
restartGame:function(){
  this.setData({isWin:false})
  this.shuffle()
  this.drawCanvas()
},
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 更新图片路径地址
    url = '/images/' + options.level;
    // 更新提示图的地址
    this.setData({url:url});
    // 创建画布上下文
    this.ctx = wx.createCanvasContext('myCanvas')
    // 打乱方块顺序
    this.shuffle()
    // 绘制画布内容
    this.drawCanvas()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})