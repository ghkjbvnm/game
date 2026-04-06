// 性格测试题目数据 v2（乐嘉版 + 即时反馈 + 反直觉题）
// 🔴 红色 = 快乐型：热情、开朗、感染力
// 🟡 黄色 = 力量型：果断、掌控、执行力
// 🔵 蓝色 = 完美型：逻辑、细节、严谨
// 🟢 绿色 = 和平型：温和、耐心、包容

const QUESTIONS = [
  {
    id: 1,
    scene: "周末早上你还在床上，突然接到朋友的电话：'出来玩！'",
    options: [
      {
        text: "走！去哪？我已经在穿鞋了",
        feedback: "说走就走，行动力满分 🏃",
        scores: { red: 8, blue: 1, yellow: 3, green: 1, ei: 5 }
      },
      {
        text: "啊…让我再想想，今天不太想出门",
        feedback: "被窝的引力，谁也逃不过 🛏️",
        scores: { red: 0, blue: 3, yellow: 0, green: 8, ei: -5 }
      },
      {
        text: "好啊，去哪里？我来规划一下路线",
        feedback: "还没出门就开始做攻略了 📋",
        scores: { red: 3, blue: 8, yellow: 2, green: 0, ei: 3 }
      },
      {
        text: "你决定就好，我都可以，随缘",
        feedback: "佛系本系，随缘大师 🧘",
        scores: { red: 0, blue: 1, yellow: 0, green: 8, ei: -3 }
      }
    ]
  },
  {
    id: 2,
    scene: "工作中你和同事对一个方案产生了严重分歧",
    options: [
      {
        text: "摆事实讲道理，拿数据说话",
        feedback: "数据说话，最有说服力 📊",
        scores: { red: 3, blue: 8, yellow: 0, green: 0, ei: -2 }
      },
      {
        text: "找个时间面对面好好聊聊，求同存异",
        feedback: "关系比输赢重要 ❤️",
        scores: { red: 0, blue: 2, yellow: 0, green: 8, ei: 2 }
      },
      {
        text: "直接说出我的想法，他不同意我也坚持",
        feedback: "不拐弯抹角，干脆 🎯",
        scores: { red: 0, blue: 2, yellow: 8, green: 0, ei: 1 }
      },
      {
        text: "先在群里发个轻松的表情包缓和一下气氛",
        feedback: "气氛组组长申请出战 😄",
        scores: { red: 8, blue: 0, yellow: 0, green: 3, ei: 4 }
      }
    ]
  },
  {
    id: 3,
    scene: "你到了一个完全陌生的聚会，一个人都不认识",
    options: [
      {
        text: "主动找看起来最友好的人搭话",
        feedback: "社交达人的本能反应 🦁",
        scores: { red: 8, blue: 0, yellow: 2, green: 2, ei: 5 }
      },
      {
        text: "先找个角落待着，观察一下再行动",
        feedback: "先摸清地形再出手 👀",
        scores: { red: 0, blue: 8, yellow: 0, green: 3, ei: -5 }
      },
      {
        text: "直接走到人群中间，开始自我介绍",
        feedback: "直接当自己人，够胆 👊",
        scores: { red: 3, blue: 0, yellow: 8, green: 0, ei: 4 }
      },
      {
        text: "安静坐着，等别人来找你聊",
        feedback: "安静的观察者，看到的世界不一样 👀",
        scores: { red: 0, blue: 2, yellow: 0, green: 8, ei: -4 }
      }
    ]
  },
  {
    id: 4,
    scene: "你发现了一个朋友的小毛病（比如总是迟到）",
    options: [
      {
        text: "直接告诉他，这样对他更好",
        feedback: "真朋友才敢说实话 💪",
        scores: { red: 0, blue: 2, yellow: 8, green: 0, ei: 2 }
      },
      {
        text: "默默记下来，以后调整自己的相处方式",
        feedback: "备忘录里藏着对别人的在意 📝",
        scores: { red: 0, blue: 8, yellow: 0, green: 3, ei: -3 }
      },
      {
        text: "开个玩笑点出来，既提醒了又不尴尬",
        feedback: "高情商，不着痕迹 👏",
        scores: { red: 8, blue: 0, yellow: 2, green: 2, ei: 3 }
      },
      {
        text: "算了，谁没缺点呢，不影响感情",
        feedback: "格局大，不纠结 🕊️",
        scores: { red: 0, blue: 0, yellow: 0, green: 8, ei: -2 }
      }
    ]
  },
  {
    id: 5,
    scene: "你决定学一项新技能，比如吉他或者编程",
    options: [
      {
        text: "立刻报课，制定详细的学习计划和时间表",
        feedback: "执行力拉满，卷王实锤 📅",
        scores: { red: 2, blue: 8, yellow: 2, green: 2, ei: -3 }
      },
      {
        text: "先看几个教程试试，能搞定就自己学",
        feedback: "自学成才型选手 💪",
        scores: { red: 0, blue: 6, yellow: 4, green: 0, ei: -2 }
      },
      {
        text: "拉朋友一起学，互相监督更有动力",
        feedback: "一个人学多没意思 🤝",
        scores: { red: 8, blue: 0, yellow: 0, green: 3, ei: 4 }
      },
      {
        text: "先不急，等哪天有心情了再说",
        feedback: "这个计划…可能在平行宇宙 😂",
        scores: { red: 0, blue: 2, yellow: 0, green: 8, ei: -3 }
      }
    ]
  },
  {
    id: 6,
    scene: "团队项目突然出了大问题，deadline 就在明天",
    options: [
      {
        text: "冷静分析问题在哪，快速列出解决方案",
        feedback: "危局中最冷静的那个人 🧊",
        scores: { red: 2, blue: 8, yellow: 0, green: 0, ei: -1 }
      },
      {
        text: "召集所有人，大家一起想办法解决",
        feedback: "一个人扛不如一群人上 🏃",
        scores: { red: 8, blue: 0, yellow: 0, green: 3, ei: 4 }
      },
      {
        text: "直接拍板一个方案，先做再说",
        feedback: "犹豫就会败北，干就完了 ⚡",
        scores: { red: 0, blue: 0, yellow: 8, green: 0, ei: 2 }
      },
      {
        text: "先安抚大家的情绪，确保团队不要慌",
        feedback: "全队的定海神针 🛡️",
        scores: { red: 0, blue: 0, yellow: 0, green: 8, ei: 2 }
      }
    ]
  },
  {
    id: 7,
    scene: "朋友找你倾诉烦恼，已经说了很久",
    options: [
      {
        text: "认真听完，然后帮他分析问题出在哪",
        feedback: "人间清醒，理性担当 🧠",
        scores: { red: 0, blue: 8, yellow: 0, green: 3, ei: -2 }
      },
      {
        text: "让他尽情说，我就在旁边陪着就行",
        feedback: "最好的陪伴有时就是不说话 👂",
        scores: { red: 0, blue: 0, yellow: 0, green: 8, ei: -1 }
      },
      {
        text: "讲讲自己的类似经历，让他不孤单",
        feedback: "用共鸣代替说教，高级 ✨",
        scores: { red: 8, blue: 0, yellow: 0, green: 3, ei: 3 }
      },
      {
        text: "听完直接告诉他应该怎么做",
        feedback: "行走的解决方案库 💡",
        scores: { red: 0, blue: 2, yellow: 8, green: 0, ei: 1 }
      }
    ]
  },
  {
    id: 8,
    scene: "你被安排了一个从没做过的新任务",
    options: [
      {
        text: "兴奋！终于有新鲜的事了，直接开干",
        feedback: "挑战？正好缺这个 🔥",
        scores: { red: 0, blue: 0, yellow: 8, green: 0, ei: 2 }
      },
      {
        text: "先查资料请教别人，研究透了再动手",
        feedback: "磨刀不误砍柴工 📖",
        scores: { red: 0, blue: 8, yellow: 0, green: 3, ei: -3 }
      },
      {
        text: "找人合作，大家一起搞更有意思",
        feedback: "能组队绝不 solo 🤝",
        scores: { red: 8, blue: 0, yellow: 0, green: 3, ei: 4 }
      },
      {
        text: "有点紧张，但如果必须做就尽力做好",
        feedback: "低调的实力派，闷声干大事 😎",
        scores: { red: 0, blue: 3, yellow: 0, green: 8, ei: -2 }
      }
    ]
  },
  {
    id: 9,
    scene: "你独自旅行到了一个陌生的城市",
    options: [
      {
        text: "先做好攻略，规划好每天的路线和景点",
        feedback: "不打无准备之仗 🗺️",
        scores: { red: 2, blue: 8, yellow: 0, green: 0, ei: -3 }
      },
      {
        text: "不规划，走到哪算哪，有意思就停",
        feedback: "自由灵魂不设限 🌊",
        scores: { red: 4, blue: 0, yellow: 6, green: 0, ei: 2 }
      },
      {
        text: "发个社交动态看看有没有当地朋友可以约",
        feedback: "社交雷达永远开着 📡",
        scores: { red: 8, blue: 0, yellow: 0, green: 0, ei: 5 }
      },
      {
        text: "找个安静的地方待着，慢慢感受这个城市",
        feedback: "和自己对话，也是旅行 🧘",
        scores: { red: 0, blue: 3, yellow: 0, green: 8, ei: -4 }
      }
    ]
  },
  {
    id: 10,
    scene: "你觉得最让你开心的事情是",
    options: [
      {
        text: "解决了一个很难的问题",
        feedback: "解题的快乐，懂的都懂 🧩",
        scores: { red: 0, blue: 8, yellow: 2, green: 0, ei: -2 }
      },
      {
        text: "和朋友们在一起的快乐时光",
        feedback: "人在一起就是最好的时光 🥂",
        scores: { red: 8, blue: 0, yellow: 0, green: 3, ei: 4 }
      },
      {
        text: "完成了一个重要目标，实现了自己的计划",
        feedback: "打勾的那一刻，成就感拉满 ✅",
        scores: { red: 0, blue: 3, yellow: 8, green: 0, ei: -1 }
      },
      {
        text: "和在乎的人安安静静地待在一起",
        feedback: "最好的陪伴就是什么都不做 🌙",
        scores: { red: 0, blue: 0, yellow: 0, green: 8, ei: -3 }
      }
    ]
  },
  // ===== 反直觉题：让人犹豫的瞬间 =====
  {
    id: 11,
    scene: "以下哪种情况让你最难受？（想想第一反应）",
    options: [
      {
        text: "在一群人中说着说着，突然没人接你的话了",
        feedback: "这种瞬间，谁都会有 🫂",
        scores: { red: 6, blue: 0, yellow: 2, green: 3, ei: 3 }
      },
      {
        text: "发现一个你很信任的人，说了一套做了一套",
        feedback: "诚信是底线，碰不得 ⚖️",
        scores: { red: 0, blue: 8, yellow: 3, green: 2, ei: -2 }
      },
      {
        text: "被安排了一堆无聊但又不得不做的事情",
        feedback: "自由被限制的感觉最窒息 🔒",
        scores: { red: 2, blue: 0, yellow: 8, green: 0, ei: 1 }
      },
      {
        text: "被夹在两个好朋友的矛盾中间，两边都不想得罪",
        feedback: "比自己吵架还难受 😵",
        scores: { red: 0, blue: 2, yellow: 0, green: 8, ei: -1 }
      }
    ]
  },
  {
    id: 12,
    scene: "你最不想被别人评价为哪一个？（认真想想）",
    options: [
      {
        text: "无趣",
        feedback: "被说无趣比被说丑还难受… 😅",
        scores: { red: 8, blue: 1, yellow: 0, green: 0, ei: 2 }
      },
      {
        text: "不靠谱",
        feedback: "靠谱是本命，绝对不能崩 📌",
        scores: { red: 0, blue: 8, yellow: 3, green: 0, ei: -3 }
      },
      {
        text: "软弱",
        feedback: "可以输，但不能怂 💢",
        scores: { red: 0, blue: 0, yellow: 8, green: 1, ei: 0 }
      },
      {
        text: "自私",
        feedback: "善良是你的底色，不能被否认 🌿",
        scores: { red: 0, blue: 0, yellow: 1, green: 8, ei: -1 }
      }
    ]
  }
];
