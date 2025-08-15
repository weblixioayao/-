// pages/huiyu/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    taozhuangList:[
      {
        name: "九转护心套装",
        hunyu: ["坚甲", "卫士", "神躯", "天蚕茧"],
        dengji: [0, 1, 1, 1],
        effects: {
          twoPiece: "每1000点护甲上限，增加10%基础攻击力",
          fourPiece: "近战攻击额外附带大范围打击，造成自身护甲上限60%的伤害，此效果8秒触发一次"
        },
        zhongjie: "能抗能输出，提升容错率，但上限有限"
      },
      {
        name: "玄阴真阳套装",
        hunyu: ['阴蚀','阴蚀·四象','阴毒▪诛','阳啄'],
        dengji: [0, 0, 1, 1],
        effects: {
          twoPiece: "阴毒的最高叠加层数提高至10，每次对敌人施加阴毒时，提升自身攻击力25%，持续6秒",
          fourPiece: "阳啄结算阴毒剩余伤害时，结算伤害提升50%"
        },
        zhongjie: "依赖四象反击及普攻伤害,爆发高,出伤快,适合单目标首领"
      },
      {
        name: "焚神怒套装",
        hunyu: ['淬火','淬火·四象','猛火▪诛','猛火·斗'],
        dengji: [0, 0, 1, 1],
        effects: {
          twoPiece: "对敌人造成的【猛火】伤害提升80%",
          fourPiece: "【猛火】持续时间翻倍"
        },
        zhongjie: "依赖四象反击及普攻伤害,依赖对目标添加的猛火buff输出,更适合长时间多目标boss"
      },
      {
        name: "霹雳震天套装",
        hunyu: ['擒龙▪近战','夺魂·近战','',''],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "振刀追击招式命中时,附带落雷打击",
          fourPiece: ""
        },
        zhongjie: "振刀的极意,无需多言,冲榜必带(长枪)"
      },
      {
        name: "赤火灵套装",
        hunyu: ['自烬·霸','共烬·烈焰','烬元','摄魄'],
        dengji: [0, 0, 1, 1],
        effects: {
          twoPiece: "自身不会因【猛火】致死，【猛火】状态下所有打击伤害提升30%",
          fourPiece: "自身每被施加4次【猛火】,下次近战武器打击命中时触发1次共烬烈焰。燃烧-火炮自身受到的【猛火】伤害降低50%。"
        },
        zhongjie: "一般使用共烬·烈焰+烬元组合,装配在长枪上,用于增加自身攻击力且造成额外伤害"
      },
      {
        name: "四化衍一套装",
        hunyu: ['四象化·真武','四象化·夺魂', "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "达成四象化时，减少30%技能冷却时间",
          fourPiece: ""
        },
        zhongjie: "当前版本核心套装,具备增加攻击力回复生命的效果,套装效果可以减少小技能的冷却时间"
      },
      {
        name: "固本回元套装",
        hunyu: ["疗愈劲", "星回诀", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "造成伤害时,回复15%体力值,每20秒可触发1次",
          fourPiece: ""
        },
        zhongjie: "一般需要疗愈劲就够了"
      },
      {
        name: "破罡碎影套装",
        hunyu: ['破罡式·近战','摧罡手','噬元','暴凌'],
        dengji: [0, 0, 1, 1],
        effects: {
          twoPiece: "罡气伤害提升10%,敌人罡气值高于50%时,额外提升10%",
          fourPiece: "体力伤害提升15%,敌人体力值低于50%时,额外提升15%"
        },
        zhongjie: "没什么用,先留着"
      },
      {
        name: "水龙吟套装",
        hunyu: ["游龙步", "汲厄", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "【游龙步】的触发间隔降低至8秒,且打击伤害提升50%",
          fourPiece: ""
        },
        zhongjie: "没什么用,先留着"
      },
      {
        name: "百步穿杨套装",
        hunyu: ["神威▪远程", "贯云·远程", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "远程武器耐久值为0时,闪避后回复全部耐久",
          fourPiece: ""
        },
        zhongjie: "用于远程武器,无需装填,无耐久情况下闪避一下直接回满耐久,非常好用"
      },
      {
        name: "无极剑套装",
        hunyu: ["凤凰羽·长剑", "神威▪长剑", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "凤凰羽命中敌人时,附带残影打击",
          fourPiece: ""
        },
        zhongjie: "长剑的武器套装"
      },
      {
        name: "雷霆怒套装",
        hunyu: ["巽风震雷刀·阔刀", "神威▪阔刀", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "巽风震雷刀命中敌人时,附带落雷打击",
          fourPiece: ""
        },
        zhongjie: "阔刀的武器套装"
      },
      {
        name: "破穹刀套装",
        hunyu: ["过关斩将·斩马刀", "神威·斩马刀", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "过关斩将命中敌人时,附带刀影打击",
          fourPiece: ""
        },
        zhongjie: "斩马刀的武器套装"
      },
      {
        name: "斩孤梦套装",
        hunyu: ["乾坤日月斩", "神威·双刀", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "乾坤日月斩命中敌人时,附带残影打击",
          fourPiece: ""
        },
        zhongjie: "双刀的武器套装"
      },
      {
        name: "苍龙吟套装",
        hunyu: ["风火穿心脚·枪", "神威▪枪", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "风火穿心脚命中敌人时,附带枪影打击",
          fourPiece: ""
        },
        zhongjie: "长枪的武器套装"
      },
      {
        name: "火云崩套装",
        hunyu: ["御地雷·五眼铳", "流天雷·五眼铳", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "五眼铳伤害提升26%",
          fourPiece: ""
        },
        zhongjie: "五眼铳的武器套装"
      },
      {
        name: "绝命弦套装",
        hunyu: ["毒箭▪连弩", "治疗弩·连弩", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "连弩伤害提升25%",
          fourPiece: ""
        },
        zhongjie: "连弩的武器套装"
      },
      {
        name: "问天手套装",
        hunyu: ["破罡·鸟铳", "缓射·鸟铳", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "鸟铳伤害提升25%",
          fourPiece: ""
        },
        zhongjie: "鸟铳的武器套装"
      },
      {
        name: "炎日煞套装",
        hunyu: ["爆裂箭▪弓箭", "火箭·弓箭", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "弓箭伤害提升25%",
          fourPiece: ""
        },
        zhongjie: "弓箭的武器套装"
      },
      {
        name: "轰天炮套装",
        hunyu: ["火龙炮·火炮", "燃烧▪火炮", "", ""],
        dengji: [0, 1, 2, 2],
        effects: {
          twoPiece: "火炮伤害提升25%",
          fourPiece: ""
        },
        zhongjie: "火炮的武器套装"
      }
    ]
    
  },
  onShareAppMessage() {
    return {
      title: '永劫无间手游共斗诛神助手',
      path: '/pages/hunyu/index', // 分享路径，必须是有效页面路径
      imageUrl: 'https://mmbiz.qpic.cn/sz_mmbiz_jpg/jicg5WN7869TrofM7lPIw576kLonF6uyFjlmVbxzCFO25TOoKD3Acqvic7ZHSViciczTRPNEN9J1At495Nhz3BCE5A/640?wx_fmt=jpeg&amp;from=appmsg' // 可选，分享图片
    };
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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