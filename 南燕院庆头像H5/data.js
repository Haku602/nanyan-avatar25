const siteData = {
  "questions": [
    {
      "prompt": "难得周六下午没组会也没课，你大概率会在哪出没？",
      "options": [
        {
          "text": "实验室工位、机房或自习室，趁清静把代码、实验或论文再推一截",
          "scores": {
            "L": 1.0
          }
        },
        {
          "text": "大学城绿道、镜湖边或者深圳哪个有意思的角落，出门透透气",
          "scores": {
            "G": 1.0
          }
        },
        {
          "text": "宿舍床上拉紧窗帘进入省电模式，不到饭点绝不轻易下床",
          "scores": {
            "L": 0.5,
            "ZZZZ": 1.5
          }
        },
        {
          "text": "已经坐在去觅食的地铁上了，目标直指收藏夹里的口碑小店",
          "scores": {
            "G": 0.5,
            "YUMM": 1.5
          }
        }
      ]
    },
    {
      "prompt": "忙完一整天走出教学楼或实验楼，你的第一反应是？",
      "options": [
        {
          "text": "顺路去草丛或固定点位瞅瞅今天“学长猫”在不在，掏出包里的冻干",
          "scores": {
            "G": 0.5,
            "MEOW": 1.5
          }
        },
        {
          "text": "脑子里还在过刚才没理顺的报错或思路，边走边盘算明天怎么改",
          "scores": {
            "L": 1.0,
            "S": 0.5
          }
        },
        {
          "text": "立刻打开外卖软件或约饭群：今晚必须吃顿好的犒劳一下自己",
          "scores": {
            "G": 0.5,
            "YUMM": 1.0
          }
        },
        {
          "text": "戴上耳机吹吹晚风，感觉脑子终于从高负荷里解脱出来了",
          "scores": {
            "G": 1.0
          }
        }
      ]
    },
    {
      "prompt": "刚接到一个新的课题汇报、活动策划或课程大作业，你一般怎么开局？",
      "options": [
        {
          "text": "先搭好框架和目录，把每一步要干嘛、什么时候干理得明明白白",
          "scores": {
            "S": 1.0
          }
        },
        {
          "text": "先天马行空脑暴几个好玩的点子或视觉形式，怎么有意思怎么来",
          "scores": {
            "C": 1.0
          }
        },
        {
          "text": "先跟身边朋友吐槽一句“又要掉头发啦”，笑完心态一松再开干",
          "scores": {
            "C": 0.5,
            "AHHH": 1.5
          }
        },
        {
          "text": "先把文档存进文件夹，心里默念一句“不急，离 DDL 还有好几天呢”",
          "scores": {
            "C": 0.5,
            "WAIT": 1.0
          }
        }
      ]
    },
    {
      "prompt": "翻开你的手机相册或备忘录，里面画风最统一的是哪类存货？",
      "options": [
        {
          "text": "分类整齐的待办清单、文献笔记截图，还有各种报错记录",
          "scores": {
            "S": 1.0
          }
        },
        {
          "text": "突如其来的灵感碎片、晚霞风景照，以及好看的排版配色参考",
          "scores": {
            "C": 1.0
          }
        },
        {
          "text": "食堂各窗口新菜测评、大众点评收藏截图和美食打卡照",
          "scores": {
            "C": 0.5,
            "YUMM": 1.5
          }
        },
        {
          "text": "满满当当全是校园小猫的睡姿、怼脸拍和投喂日常",
          "scores": {
            "C": 0.5,
            "MEOW": 1.5
          }
        }
      ]
    },
    {
      "prompt": "连着几天开会、讨论或社交之后，周末的你处于什么电量状态？",
      "options": [
        {
          "text": "社交电量彻底告急，只想一个人待着看书、写东西或发呆",
          "scores": {
            "I": 1.0
          }
        },
        {
          "text": "依然满格在线，甚至已经开始盘算下周要不要再组个局或参加活动",
          "scores": {
            "O": 1.0
          }
        },
        {
          "text": "不光电量耗尽，还得连续睡满大半天才能重新开机",
          "scores": {
            "I": 0.5,
            "ZZZZ": 1.5
          }
        },
        {
          "text": "只要有人喊我去吃顿大餐，坐上餐桌那一秒电量直接满血复活",
          "scores": {
            "O": 0.5,
            "YUMM": 1.0
          }
        }
      ]
    },
    {
      "prompt": "独自走在校园林荫道上，迎面撞见一位只有一面之缘的同学，你会？",
      "options": [
        {
          "text": "迅速低头看手机或戴好耳机，祈祷对方没认出我，省去一段寒暄",
          "scores": {
            "I": 1.0
          }
        },
        {
          "text": "大方微笑点个头，顺势还能自然聊两句最近在忙什么",
          "scores": {
            "O": 1.0,
            "AHHH": 1.0
          }
        },
        {
          "text": "视线全被路边晒太阳的小猫吸走了，根本没注意旁边有人走过",
          "scores": {
            "I": 0.5,
            "MEOW": 1.0
          }
        },
        {
          "text": "礼貌点个头，内心毫无波澜：打招呼也好，没看见也罢，一切随缘",
          "scores": {
            "I": 0.5,
            "CALM": 1.5
          }
        }
      ]
    },
    {
      "prompt": "距离重要论文、汇报或项目截止还有整整一周，你的进度条在哪？",
      "options": [
        {
          "text": "已经推进一大半了，后面几天主要用来润色细节和查漏补缺",
          "scores": {
            "P": 1.0
          }
        },
        {
          "text": "资料搜集了一堆、脑子里构思得很宏大，但正文还没写几行",
          "scores": {
            "R": 1.0
          }
        },
        {
          "text": "进度条还在起点附近徘徊，总觉得时间还够、不急在这一两晚",
          "scores": {
            "R": 1.0,
            "WAIT": 1.5
          }
        },
        {
          "text": "每天按部就班推进一点点，做完今天的份额就准时休息不内耗",
          "scores": {
            "P": 1.0,
            "CALM": 1.0
          }
        }
      ]
    },
    {
      "prompt": "如果把你的大学日常比作一台电脑的运行状态，最贴切的是？",
      "options": [
        {
          "text": "后台进程干净整洁，按计划稳步运行，CPU 温度常年很安全",
          "scores": {
            "P": 1.0,
            "S": 0.5
          }
        },
        {
          "text": "平时开着十几个网页标签页到处漫游，一到关键时刻全速渲染",
          "scores": {
            "R": 1.0,
            "C": 0.5
          }
        },
        {
          "text": "平时处于低功耗休眠模式，只有临近截止时才会 100% 满载运转",
          "scores": {
            "R": 0.5,
            "WAIT": 1.5,
            "ZZZZ": 1.0
          }
        },
        {
          "text": "白天看起来平平无奇，一旦切进深夜专注模式，算力深不可测",
          "scores": {
            "R": 0.5,
            "L": 0.5
          }
        }
      ]
    }
  ],
  "base": {
    "LSIP": [
      1,
      1,
      1,
      1
    ],
    "LCOR": [
      1,
      -1,
      -1,
      -1
    ],
    "GCOR": [
      -1,
      -1,
      -1,
      -1
    ],
    "GSOP": [
      -1,
      1,
      -1,
      1
    ],
    "GCIP": [
      -1,
      -1,
      1,
      1
    ],
    "LSIR": [
      1,
      1,
      1,
      -1
    ]
  },
  "people": {
    "LSIP": {
      "name": "守夜人",
      "description": "深夜实验室常驻嘉宾。",
      "keywords": [
        "绝对专注",
        "论文先行"
      ]
    },
    "LCOR": {
      "name": "学术冲浪者",
      "description": "探索派但拖延。",
      "keywords": [
        "脑洞大开",
        "DDL",
        "多线程CPU"
      ]
    },
    "GCOR": {
      "name": "旷野造风者",
      "description": "永远在策划下一次校园快闪、晚会视效或社团活动，把南燕的朝气拉满。",
      "keywords": [
        "审美在线",
        "活动主理",
        "氛围担当",
        "创意无限"
      ]
    },
    "GSOP": {
      "name": "领航实干家",
      "description": "学生工作、志愿服务与日常规划安排得井井有条，是大家最信赖的“大管家”。",
      "keywords": [
        "执行利落",
        "靠谱担当",
        "组织核心",
        "情绪稳定"
      ]
    },
    "GCIP": {
      "name": "湖畔独行诗人",
      "description": "喜欢戴着耳机在大学城或西丽湖边散步，随时记录灵感或做独立创作。",
      "keywords": [
        "情绪丰沛",
        "审美自洽",
        "浪漫主义",
        "精神富足"
      ]
    },
    "LSIR": {
      "name": "灵感压哨客",
      "description": "平时波澜不惊慢慢打磨理论，一到汇报或比赛前夕瞬间爆发出惊人战斗力。",
      "keywords": [
        "厚积薄发",
        "极限操作",
        "闭门造车"
      ]
    },
    "ZZZZ": {
      "name": "离线待机者",
      "description": "忙了一圈，还是自己的床最懂你。你擅长在学业间隙迅速补觉，把电量留给真正重要的事。",
      "keywords": [
        "极低能耗",
        "快速补眠",
        "离线自洽"
      ]
    },
    "AHHH": {
      "name": "乐天解压派",
      "description": "任务再棘手，也可以先笑一下。你习惯用幽默缓解压力，很快就能调整心态继续做事。",
      "keywords": [
        "自嘲化解",
        "乐天心态",
        "快速翻篇"
      ]
    },
    "WAIT": {
      "name": "极限制退家",
      "description": "离截止时间越近，注意力越集中。你总能在倒计时里找到状态，抓住最后一刻完成任务。",
      "keywords": [
        "压哨推进",
        "临门一脚",
        "极限爆发"
      ]
    },
    "YUMM": {
      "name": "探味巡护官",
      "description": "你的校园地图按好吃的地方来画。食堂新菜、周边老店和下次聚餐的去处，你都有主意。",
      "keywords": [
        "美食雷达",
        "精准探店",
        "胃口先行"
      ]
    },
    "CALM": {
      "name": "顺水行舟者",
      "description": "顺利就继续，不顺利就改改。你按自己的节奏把事情做完，忙起来也能保持平常心。",
      "keywords": [
        "情绪恒温",
        "顺其自然",
        "精神自洽"
      ]
    },
    "MEOW": {
      "name": "驻校猫护卫",
      "description": "走在校园里，你总会先留意树荫下的小猫。你记得它们常待的地方，也愿意为科学救助出一份力。",
      "keywords": [
        "口袋猫条",
        "科学救助",
        "治愈雷达"
      ]
    }
  },
  "frames": [
    {
      "id": "red1",
      "asset": "red1",
      "name": "北大红 1",
      "group": "北大红"
    },
    {
      "id": "red2",
      "asset": "red2",
      "name": "北大红 2",
      "group": "北大红"
    },
    {
      "id": "red3",
      "asset": "red3",
      "name": "北大红 3",
      "group": "北大红"
    },
    {
      "id": "red4",
      "asset": "red4",
      "name": "北大红 4",
      "group": "北大红"
    },
    {
      "id": "ink1",
      "asset": "ink1",
      "name": "国风 1",
      "group": "国风"
    },
    {
      "id": "ink2",
      "asset": "ink2",
      "name": "国风 2",
      "group": "国风"
    },
    {
      "id": "ink3",
      "asset": "ink3",
      "name": "国风 3",
      "group": "国风"
    },
    {
      "id": "color1",
      "asset": "color1",
      "name": "彩色 1",
      "group": "彩色"
    },
    {
      "id": "color2",
      "asset": "color2",
      "name": "彩色 2",
      "group": "彩色"
    },
    {
      "id": "shenzhen1",
      "asset": "shenzhen1",
      "name": "深圳 1",
      "group": "深圳"
    },
    {
      "id": "shenzhen2",
      "asset": "shenzhen2",
      "name": "深圳 2",
      "group": "深圳"
    },
    {
      "id": "shenzhen3",
      "asset": "shenzhen3",
      "name": "深圳 3",
      "group": "深圳"
    },
    {
      "id": "shenzhen4",
      "asset": "shenzhen4",
      "name": "深圳 4",
      "group": "深圳"
    },
    {
      "id": "building1",
      "asset": "building1",
      "name": "校园建筑 1",
      "group": "校园建筑"
    },
    {
      "id": "building2",
      "asset": "building2",
      "name": "校园建筑 2",
      "group": "校园建筑"
    },
    {
      "id": "building3",
      "asset": "building3",
      "name": "校园建筑 3",
      "group": "校园建筑"
    },
    {
      "id": "building4",
      "asset": "building4",
      "name": "校园建筑 4",
      "group": "校园建筑"
    },
    {
      "id": "building5",
      "asset": "building5",
      "name": "校园建筑 5",
      "group": "校园建筑"
    },
    {
      "id": "building6",
      "asset": "building6",
      "name": "校园建筑 6",
      "group": "校园建筑"
    },
    {
      "id": "lsip-bear",
      "asset": "lsip-bear",
      "name": "小熊款",
      "group": "专属头像框",
      "person": "LSIP"
    },
    {
      "id": "lcor-bear",
      "asset": "lcor-bear",
      "name": "小熊款",
      "group": "专属头像框",
      "person": "LCOR"
    },
    {
      "id": "gcor-bear",
      "asset": "gcor-bear",
      "name": "小熊款",
      "group": "专属头像框",
      "person": "GCOR"
    },
    {
      "id": "gsop-bear",
      "asset": "gsop-bear",
      "name": "小熊款",
      "group": "专属头像框",
      "person": "GSOP"
    },
    {
      "id": "gcip-bear",
      "asset": "gcip-bear",
      "name": "小熊款",
      "group": "专属头像框",
      "person": "GCIP"
    },
    {
      "id": "lsir-bear",
      "asset": "lsir-bear",
      "name": "小熊款",
      "group": "专属头像框",
      "person": "LSIR"
    },
    {
      "id": "lsip-dragon",
      "asset": "lsip-dragon",
      "name": "奶龙款",
      "group": "专属头像框",
      "person": "LSIP"
    },
    {
      "id": "lcor-dragon",
      "asset": "lcor-dragon",
      "name": "奶龙款",
      "group": "专属头像框",
      "person": "LCOR"
    },
    {
      "id": "gcor-dragon",
      "asset": "gcor-dragon",
      "name": "奶龙款",
      "group": "专属头像框",
      "person": "GCOR"
    },
    {
      "id": "gsop-dragon",
      "asset": "gsop-dragon",
      "name": "奶龙款",
      "group": "专属头像框",
      "person": "GSOP"
    },
    {
      "id": "gcip-dragon",
      "asset": "gcip-dragon",
      "name": "奶龙款",
      "group": "专属头像框",
      "person": "GCIP"
    },
    {
      "id": "lsir-dragon",
      "asset": "lsir-dragon",
      "name": "奶龙款",
      "group": "专属头像框",
      "person": "LSIR"
    },
    {
      "id": "yumm-1",
      "asset": "yumm-1",
      "name": "彩蛋款 1",
      "group": "专属头像框",
      "person": "YUMM"
    },
    {
      "id": "meow-1",
      "asset": "meow-1",
      "name": "彩蛋款 1",
      "group": "专属头像框",
      "person": "MEOW"
    },
    {
      "id": "ahhh-1",
      "asset": "ahhh-1",
      "name": "彩蛋款 1",
      "group": "专属头像框",
      "person": "AHHH"
    },
    {
      "id": "wait-1",
      "asset": "wait-1",
      "name": "彩蛋款 1",
      "group": "专属头像框",
      "person": "WAIT"
    },
    {
      "id": "zzzz-1",
      "asset": "zzzz-1",
      "name": "彩蛋款 1",
      "group": "专属头像框",
      "person": "ZZZZ"
    },
    {
      "id": "calm-1",
      "asset": "calm-1",
      "name": "彩蛋款 1",
      "group": "专属头像框",
      "person": "CALM"
    },
    {
      "id": "wait-2",
      "asset": "wait-2",
      "name": "彩蛋款 2",
      "group": "专属头像框",
      "person": "WAIT"
    },
    {
      "id": "calm-2",
      "asset": "calm-2",
      "name": "彩蛋款 2",
      "group": "专属头像框",
      "person": "CALM"
    },
    {
      "id": "meow-2",
      "asset": "meow-2",
      "name": "彩蛋款 2",
      "group": "专属头像框",
      "person": "MEOW"
    },
    {
      "id": "zzzz-2",
      "asset": "zzzz-2",
      "name": "彩蛋款 2",
      "group": "专属头像框",
      "person": "ZZZZ"
    },
    {
      "id": "ahhh-2",
      "asset": "ahhh-2",
      "name": "彩蛋款 2",
      "group": "专属头像框",
      "person": "AHHH"
    },
    {
      "id": "yumm-2",
      "asset": "yumm-2",
      "name": "彩蛋款 2",
      "group": "专属头像框",
      "person": "YUMM"
    }
  ],
  "easterEgg": {
    "threshold": 2.5,
    "tieQuestions": [
      8,
      7,
      6,
      3,
      4,
      1
    ],
    "codes": [
      "ZZZZ",
      "AHHH",
      "WAIT",
      "YUMM",
      "CALM",
      "MEOW"
    ]
  }
};
