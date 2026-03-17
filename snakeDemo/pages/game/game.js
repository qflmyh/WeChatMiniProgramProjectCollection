// pages/game/game.js
//=======================
// 游戏参数设置
//=======================
// 蛇的身长
let t = 3
// 记录蛇的运行轨迹
let snakeMap = []
// 蛇身单元格大小
let w = 20
// 方向代码：上1，下2，左3，右4
let direction = 1
// 蛇初始坐标
let x = 0
let y = 0
// 食物初始坐标
let foodX = 0
let foodY = 0
// 画布宽和高
let width = 320
let height = 320
// 游戏界面刷新时间（数字越大，蛇速度越慢）
let time = 1000
Page({

  /**
   * 页面的初始数据
   */
  data: {
    score:0
  },
/**
 * 自定义函数——启动游戏
 * @param {*} options 
 */
gameStart:function() {
// 初始化蛇身长度
  t = 3
// 初始化蛇生坐标
  snakeMap = []
// 随即生成初始蛇头坐标
  x = Math.floor(Math.random() * width/w) * w
  y = Math.floor(Math.random() * height/w) * w
// 随机生成蛇初始前进方向
  direction = Math.ceil(Math.random() * 4)
// 随机生成食物的初始坐标
  foodX = Math.floor(Math.random() * width/w) * w
  foodY = Math.floor(Math.random() * height/w) * w  
  // 每隔time毫秒刷新一次游戏内容
  let that = this
  this.interval = setInterval(function() {
    that.gameRefresh()
  },time)
},

/**
 * 自定义函数————绘制贪吃蛇
 * @param {*} options 
 */
drawSnake:function() {
  let ctx = this.ctx
// 设置蛇身填充夜色
  ctx.setFillStyle('lightblue')
// 绘制全部蛇身
  for(let i = 0;i < snakeMap.length;i++){
    ctx.fillRect(snakeMap[i].x,snakeMap[i].y,w,w)
  }
},

/**
 * 自定义函数————游戏画面刷新
 * @param {*} options 
 */
gameRefresh:function() {
  // 在随机位置绘制一个食物
  this.drawFood()
// 将当前坐标添加到贪吃蛇运动轨迹坐标数组中
  snakeMap.push({
    'x':x,
    'y':y
  })
// 蛇前进了，删除最旧的坐标
  if(snakeMap.length > t){
    snakeMap.shift()
  }
// 绘制贪吃蛇
  this.drawSnake()
// 吃到食物的判定
  if(foodX == x && foodY == y){
    let score = this.data.score + 10
    this.setData({
      score:score
    })
    foodX = Math.floor(Math.random() * width/w) * w
    foodY = Math.floor(Math.random() * height/w) * w    
    this.drawFood()
    t++
  }
// 在画布上绘制全部内容
  this.ctx.draw()
// 根据方向移动蛇头
  switch(direction) {
    case 1:
      y -= w
      break
    case 2:
      y += w
      break
    case 3:
      x -= w
      break
    case 4:
      x += w
      break
  }
// 碰撞检测
  let code = this.detectCollision()
  if(code != 0){
    clearInterval(this.interval)
  let msg = ''
  if(code == 1){
    msg = '游戏失败，撞到了墙'
  }
  else if(code == 2){
    msg = '游戏失败，撞到了蛇身'
  }
  wx.showModal({
    title: '游戏失败，是否重来',
    content: 'msg',
    complete: (res) => {
      if (res.confirm) {
        // 重新开始游戏
        this.gameStart()
      }
    }
  })
}
},

/**
 * 自定义函数————监听方向键：上
 * @param {*} options 
 */
up:function() {
  direction = 1
},

/**
 * 自定义函数————监听方向键：下
 * @param {*} options 
 */
down:function() {
  direction = 2
},

/**
 * 自定义函数————监听方向键：左
 * @param {*} options 
 */
left:function() {
  direction = 3
},

/**
 * 自定义函数————监听方向键：右
 * @param {*} options 
 */
right:function() {
  direction = 4
},

/**
 * 自定义函数————食物绘制
 * @param {*} options 
 */
drawFood:function() {
  let ctx = this.ctx
// 设置食物填充颜色
  ctx.setFillStyle('red')
// 绘制食物
  ctx.fillRect(foodX,foodY,w,w)
},

/**
 * 
 * @param {*} options 
 */
detectCollision:function() {
  if(x > width || y > height || x < 0 || y < 0){
    return 1
  }
// 蛇头碰到蛇身失败
  for(let i = 0;i < snakeMap.length;i++){
    if(snakeMap[i].x == x && snakeMap[i].y == y){
      return 2
    }
  }
  return 0
},

/**
 * 自定义函数——重新开始游戏
 * @param {*} options 
 */
restartGame:function(){
  clearInterval(this.interval)
  this.gameStart()
},
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    // 更新游戏界面刷新时间
    time = options.time
    // 创建画布上下文
    this.ctx = wx.createCanvasContext('myCanvas')
    this.gameStart()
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
    //游戏停止
    clearInterval(this.interval)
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