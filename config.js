const GAME_CONFIG = {
  // 我方信息（固定展示）
  myInfo: {
    name: "泡泡茶壶大人",
    avatar: "assets/头像.jpg"
  },
  // 朋友默认信息（艺名由输入决定，这里只提供默认头像）
  friendDefault: {
    avatar: "assets/默认头像.png"
  },
  // 奖品信息
  prizes: {
    win: {
      name: "粉星仔的蛋",
      image: "assets/巢穴上.png",
      emo: "assets/哭脸.png",
      trophy: "assets/trophy.png",
      description: "恭喜你！这是你应得的！"
    },
    lose: {
      name: "???",
      image: "assets/问号.png",
      secondImage: "assets/蛋特写.png",
      secondName: "粉星仔的蛋",
      emo: "assets/笑脸.png",
      description: "安慰奖，打开有惊喜！",
      secondDescription: "嘻嘻骗你的，我怎么会不给你呢"
    }
  },
  // 背景图片
  backgroundImage: "assets/进化路线.jpg",
  // 背景装饰用精灵图片数组（用于填充空白区域）
  decorations: [
  ],
  // 对战台词池
  battleLines: [
    "就决定是你了！",
    "准备接受挑战吧！",
    "燃起来了！",
    "一决胜负！"
  ],
  // 失败结局的口令
  losePassword: "孙浩天太帅啦！"
};

// 导出配置对象
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GAME_CONFIG;
} else if (typeof window !== 'undefined') {
  window.GAME_CONFIG = GAME_CONFIG;
}