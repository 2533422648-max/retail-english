export const topics = [
  {
    "id": "intro",
    "name": "认识一下",
    "blurb": "名字、年龄、住在哪"
  },
  {
    "id": "plans",
    "name": "约时间",
    "blurb": "邀请、改期、定几点"
  },
  {
    "id": "food",
    "name": "吃饭喝咖啡",
    "blurb": "点单、口味、打包"
  },
  {
    "id": "pay",
    "name": "付钱道别",
    "blurb": "买单、请客、下次见"
  },
  {
    "id": "way",
    "name": "地铁问路",
    "blurb": "坐车、方向、借过"
  },
  {
    "id": "late",
    "name": "迟到改口",
    "blurb": "快到了、委婉拒绝"
  },
  {
    "id": "chat",
    "name": "日常闲聊",
    "blurb": "天气、近况、没听清"
  },
  {
    "id": "speak",
    "name": "练口语",
    "blurb": "每天练、目标、累了也说"
  }
];

export const items = [
  {
    "id": "intro-name",
    "topic": "intro",
    "prompt": "别人问你叫什么。你叫 Gao。",
    "answers": [
      "I'm Gao.",
      "My name is Gao."
    ],
    "hint": "I'm / My name"
  },
  {
    "id": "intro-nice",
    "topic": "intro",
    "prompt": "第一次见面，说很高兴认识你。",
    "answers": [
      "Nice to meet you."
    ],
    "hint": "Nice to"
  },
  {
    "id": "intro-ask",
    "topic": "intro",
    "prompt": "问对方叫什么名字。",
    "answers": [
      "What's your name?"
    ],
    "hint": "What's your"
  },
  {
    "id": "intro-age",
    "topic": "intro",
    "prompt": "说说你的年龄。",
    "answers": [
      "I'm twenty-four years old."
    ],
    "hint": "twenty-four"
  },
  {
    "id": "intro-shanghai",
    "topic": "intro",
    "prompt": "说说你住在哪里。",
    "answers": [
      "I live in Shanghai."
    ],
    "hint": "I live in"
  },
  {
    "id": "intro-from",
    "topic": "intro",
    "prompt": "别人问你从哪来，你说来自上海。",
    "answers": [
      "I'm from Shanghai."
    ],
    "hint": "I'm from"
  },
  {
    "id": "intro-tiktok",
    "topic": "intro",
    "prompt": "说说你做什么视频。",
    "answers": [
      "I make TikTok Shop videos."
    ],
    "hint": "TikTok Shop"
  },
  {
    "id": "intro-games",
    "topic": "intro",
    "prompt": "说说你喜欢打电脑游戏。",
    "answers": [
      "I like playing computer games."
    ],
    "hint": "playing"
  },
  {
    "id": "intro-working",
    "topic": "intro",
    "prompt": "朋友问你在干嘛，你说在忙工作。",
    "answers": [
      "I'm working.",
      "Just working."
    ],
    "hint": "working"
  },
  {
    "id": "intro-here",
    "topic": "intro",
    "prompt": "说明你今天也是来练英语口语的。",
    "answers": [
      "Today I'm also here to practice speaking English."
    ],
    "hint": "also here"
  },
  {
    "id": "intro-morning",
    "topic": "intro",
    "prompt": "早上见面，打个招呼。",
    "answers": [
      "Good morning.",
      "Morning!"
    ],
    "hint": "Good"
  },
  {
    "id": "intro-evening",
    "topic": "intro",
    "prompt": "晚上见面，打个招呼。",
    "answers": [
      "Good evening."
    ],
    "hint": "evening"
  },
  {
    "id": "intro-how",
    "topic": "intro",
    "prompt": "问对方最近怎么样。",
    "answers": [
      "How are you?",
      "How's it going?"
    ],
    "hint": "How"
  },
  {
    "id": "intro-good",
    "topic": "intro",
    "prompt": "回答对方：我挺好的，你呢？",
    "answers": [
      "I'm good, thanks. How about you?"
    ],
    "hint": "I'm good"
  },
  {
    "id": "intro-long",
    "topic": "intro",
    "prompt": "很久没见，跟朋友说。",
    "answers": [
      "Long time no see!"
    ],
    "hint": "Long time"
  },
  {
    "id": "intro-weekends",
    "topic": "intro",
    "prompt": "说说你周末通常和朋友一起吃饭。",
    "answers": [
      "I usually eat with friends on weekends."
    ],
    "hint": "on weekends"
  },
  {
    "id": "intro-night",
    "topic": "intro",
    "prompt": "睡前跟对方说晚安。",
    "answers": [
      "Good night.",
      "Sleep well."
    ],
    "hint": "night"
  },
  {
    "id": "intro-later",
    "topic": "intro",
    "prompt": "先分开一下，说一会见。",
    "answers": [
      "See you later."
    ],
    "hint": "later"
  },
  {
    "id": "plans-games-food",
    "topic": "plans",
    "prompt": "说说你想打电脑游戏，还想吃点好的。",
    "answers": [
      "I'd like to play computer games and eat good food."
    ],
    "hint": "I'd like to"
  },
  {
    "id": "plans-meal",
    "topic": "plans",
    "prompt": "约对方这周末一起吃个饭。",
    "answers": [
      "Do you want to grab a meal with me this weekend?",
      "Want to grab a meal with me this weekend?"
    ],
    "hint": "grab a meal",
    "note": "grab a meal = 去吃一顿"
  },
  {
    "id": "plans-coffee",
    "topic": "plans",
    "prompt": "约对方一起去喝杯咖啡。",
    "answers": [
      "Would you like to grab a coffee with me?",
      "Want to get coffee with me?"
    ],
    "hint": "grab a coffee",
    "note": "grab a coffee = 去喝杯咖啡"
  },
  {
    "id": "plans-movie",
    "topic": "plans",
    "prompt": "约对方一起看电影。",
    "answers": [
      "Would you like to watch a movie with me?"
    ],
    "hint": "watch a movie"
  },
  {
    "id": "plans-dinner",
    "topic": "plans",
    "prompt": "约对方一起吃晚饭。",
    "answers": [
      "Would you like to grab dinner with me?"
    ],
    "hint": "grab dinner",
    "note": "grab dinner = 去吃晚饭"
  },
  {
    "id": "plans-seven",
    "topic": "plans",
    "prompt": "提议定在晚上七点。",
    "answers": [
      "How about 7 pm?"
    ],
    "hint": "7 pm"
  },
  {
    "id": "plans-six",
    "topic": "plans",
    "prompt": "提议定在晚上六点。",
    "answers": [
      "How about 6 pm?"
    ],
    "hint": "6 pm"
  },
  {
    "id": "plans-free",
    "topic": "plans",
    "prompt": "朋友问你这周末有没有空，你说有。",
    "answers": [
      "I'm free.",
      "I'm free this weekend."
    ],
    "hint": "free"
  },
  {
    "id": "plans-busy",
    "topic": "plans",
    "prompt": "这周末你没空，跟对方说下次吧。",
    "answers": [
      "Sorry, I'm not free this weekend. Maybe next time?"
    ],
    "hint": "not free"
  },
  {
    "id": "plans-check",
    "topic": "plans",
    "prompt": "你要先看一下时间，回头再回复。",
    "answers": [
      "Sorry, let me check and get back to you."
    ],
    "hint": "get back to you",
    "note": "get back to you = 回头回复你"
  },
  {
    "id": "plans-unsure",
    "topic": "plans",
    "prompt": "你还不确定自己什么时候有空。",
    "answers": [
      "I'm not sure when I'm free yet.",
      "I'm not sure yet — I'll let you know."
    ],
    "hint": "not sure",
    "note": "I'll let you know = 我再告诉你"
  },
  {
    "id": "plans-next",
    "topic": "plans",
    "prompt": "没关系，改到对方有空的下周。",
    "answers": [
      "No worries. How about next week when you're free?",
      "No worries. How about next week?"
    ],
    "hint": "No worries",
    "note": "No worries = 没事"
  },
  {
    "id": "plans-either",
    "topic": "plans",
    "prompt": "只有两个选择，你说都可以，让对方定。",
    "answers": [
      "Either is fine. You decide.",
      "I'm fine with either — you decide."
    ],
    "hint": "either",
    "note": "either = 两者都行"
  },
  {
    "id": "plans-any",
    "topic": "plans",
    "prompt": "对方给了三个或更多选择，你说都行，让对方定。",
    "answers": [
      "Any is fine. You decide.",
      "I'm fine with any of them."
    ],
    "hint": "any",
    "note": "any = 哪个都行"
  },
  {
    "id": "plans-closer",
    "topic": "plans",
    "prompt": "这家咖啡店有点远，提议换一家更近的。",
    "answers": [
      "How about a closer coffee shop?",
      "Let's go to a nearer one."
    ],
    "hint": "closer"
  },
  {
    "id": "plans-arrive",
    "topic": "plans",
    "prompt": "问对方几点到。",
    "answers": [
      "What time will you get here?",
      "When will you arrive?"
    ],
    "hint": "What time"
  },
  {
    "id": "plans-walk",
    "topic": "plans",
    "prompt": "约对方出去走走。",
    "answers": [
      "Want to go for a walk?",
      "Do you want to go for a walk?"
    ],
    "hint": "a walk"
  },
  {
    "id": "plans-come",
    "topic": "plans",
    "prompt": "约对方来你家坐坐。",
    "answers": [
      "Do you want to come over?"
    ],
    "hint": "come over",
    "note": "come over = 过来坐坐"
  },
  {
    "id": "plans-tonight",
    "topic": "plans",
    "prompt": "问对方今晚有没有空。",
    "answers": [
      "Are you free tonight?"
    ],
    "hint": "tonight"
  },
  {
    "id": "plans-hang",
    "topic": "plans",
    "prompt": "提议这周末出来聚一聚。",
    "answers": [
      "Let's hang out this weekend."
    ],
    "hint": "hang out",
    "note": "hang out = 出来聚聚"
  },
  {
    "id": "plans-station",
    "topic": "plans",
    "prompt": "约在地铁站见。",
    "answers": [
      "Let's meet at the station."
    ],
    "hint": "the station"
  },
  {
    "id": "plans-text",
    "topic": "plans",
    "prompt": "你说自己出发时会发消息。",
    "answers": [
      "I'll text you when I leave."
    ],
    "hint": "text you"
  },
  {
    "id": "plans-bit-later",
    "topic": "plans",
    "prompt": "提议见面时间再晚一点。",
    "answers": [
      "Can we meet a bit later?"
    ],
    "hint": "a bit later"
  },
  {
    "id": "plans-noon",
    "topic": "plans",
    "prompt": "提议中午前后见。",
    "answers": [
      "Let's meet around noon."
    ],
    "hint": "around noon"
  },
  {
    "id": "plans-boba",
    "topic": "plans",
    "prompt": "约对方去喝奶茶。",
    "answers": [
      "Want to grab some bubble tea?"
    ],
    "hint": "bubble tea",
    "note": "bubble tea = 奶茶"
  },
  {
    "id": "food-americano",
    "topic": "food",
    "prompt": "跟店员点一杯美式，少冰。",
    "answers": [
      "I'd like an Americano, less ice, please."
    ],
    "hint": "Americano"
  },
  {
    "id": "food-togo",
    "topic": "food",
    "prompt": "告诉店员要打包带走。",
    "answers": [
      "To go, please.",
      "For takeaway, please."
    ],
    "hint": "to go",
    "note": "to go = 打包带走",
    "forbid": [
      "Go away.",
      "Go away, please.",
      "to go away"
    ],
    "forbidNote": "go away 是「走开」。打包要说 To go, please."
  },
  {
    "id": "food-card",
    "topic": "food",
    "prompt": "问店员能不能刷卡。",
    "answers": [
      "Can I pay by card?",
      "Do you take cards?"
    ],
    "hint": "by card"
  },
  {
    "id": "food-hungry",
    "topic": "food",
    "prompt": "跟朋友说你饿了。",
    "answers": [
      "I'm hungry."
    ],
    "hint": "hungry"
  },
  {
    "id": "food-what",
    "topic": "food",
    "prompt": "问对方想吃什么。",
    "answers": [
      "What do you want to eat?"
    ],
    "hint": "to eat"
  },
  {
    "id": "food-anything",
    "topic": "food",
    "prompt": "你说吃什么都行。",
    "answers": [
      "I'm fine with anything.",
      "Anything is fine."
    ],
    "hint": "anything"
  },
  {
    "id": "food-takeout",
    "topic": "food",
    "prompt": "提议叫外卖。",
    "answers": [
      "Let's order takeout."
    ],
    "hint": "takeout",
    "note": "takeout = 外卖"
  },
  {
    "id": "food-tasty",
    "topic": "food",
    "prompt": "夸这顿很好吃。",
    "answers": [
      "This is really good."
    ],
    "hint": "really good"
  },
  {
    "id": "food-full",
    "topic": "food",
    "prompt": "说你吃饱了。",
    "answers": [
      "I'm full."
    ],
    "hint": "full"
  },
  {
    "id": "food-menu",
    "topic": "food",
    "prompt": "跟店员要菜单。",
    "answers": [
      "Can I see the menu?"
    ],
    "hint": "menu"
  },
  {
    "id": "food-this",
    "topic": "food",
    "prompt": "看着菜单说就要这个。",
    "answers": [
      "I'd like this one, please."
    ],
    "hint": "this one"
  },
  {
    "id": "food-spicy",
    "topic": "food",
    "prompt": "说不要太辣。",
    "answers": [
      "Not too spicy, please."
    ],
    "hint": "spicy"
  },
  {
    "id": "food-two",
    "topic": "food",
    "prompt": "进店时说你们两位。",
    "answers": [
      "A table for two, please."
    ],
    "hint": "for two"
  },
  {
    "id": "food-same",
    "topic": "food",
    "prompt": "说你要和对方一样的。",
    "answers": [
      "I'll have the same."
    ],
    "hint": "the same"
  },
  {
    "id": "food-recommend",
    "topic": "food",
    "prompt": "问店员有什么推荐。",
    "answers": [
      "What do you recommend?"
    ],
    "hint": "recommend"
  },
  {
    "id": "food-latte",
    "topic": "food",
    "prompt": "点一杯拿铁。",
    "answers": [
      "A latte, please.",
      "I'd like a latte, please."
    ],
    "hint": "latte"
  },
  {
    "id": "food-here",
    "topic": "food",
    "prompt": "说在店里喝，不打包。",
    "answers": [
      "For here, please."
    ],
    "hint": "for here"
  },
  {
    "id": "food-water",
    "topic": "food",
    "prompt": "再要一杯水。",
    "answers": [
      "Can I get a glass of water, please?"
    ],
    "hint": "water"
  },
  {
    "id": "food-iced",
    "topic": "food",
    "prompt": "说饮料要冰的。",
    "answers": [
      "Iced, please."
    ],
    "hint": "iced"
  },
  {
    "id": "food-noice",
    "topic": "food",
    "prompt": "说饮料不要冰。",
    "answers": [
      "No ice, please."
    ],
    "hint": "ice"
  },
  {
    "id": "pay-treat",
    "topic": "pay",
    "prompt": "谢谢对方请客。",
    "answers": [
      "Thank you so much for treating me.",
      "Thanks for treating me!"
    ],
    "hint": "treating me",
    "note": "treating me = 请客"
  },
  {
    "id": "pay-onme",
    "topic": "pay",
    "prompt": "说这顿你来付。",
    "answers": [
      "Let me pay for it.",
      "Let me get this.",
      "It's on me."
    ],
    "hint": "on me",
    "note": "It's on me = 我来付"
  },
  {
    "id": "pay-next",
    "topic": "pay",
    "prompt": "道别，并说下次再聚。",
    "answers": [
      "See you next time!",
      "Let's hang out again soon."
    ],
    "hint": "next time"
  },
  {
    "id": "pay-drop",
    "topic": "pay",
    "prompt": "谢谢对方把你送到，并说下次见。",
    "answers": [
      "Thanks for dropping me off. See you next time!"
    ],
    "hint": "dropping me off",
    "note": "dropping me off = 顺路把我送到"
  },
  {
    "id": "pay-thanks",
    "topic": "pay",
    "prompt": "很认真地说一声谢谢。",
    "answers": [
      "Thank you so much.",
      "Thanks."
    ],
    "hint": "可以很长，也可以很短"
  },
  {
    "id": "pay-bill",
    "topic": "pay",
    "prompt": "跟店员说要买单。",
    "answers": [
      "Can I get the bill, please?",
      "Check, please."
    ],
    "hint": "the bill",
    "note": "the bill = 账单"
  },
  {
    "id": "pay-split",
    "topic": "pay",
    "prompt": "提议各付各的。",
    "answers": [
      "Could we split the bill?"
    ],
    "hint": "split",
    "note": "split the bill = 分开付"
  },
  {
    "id": "pay-receipt",
    "topic": "pay",
    "prompt": "跟店员要一张小票。",
    "answers": [
      "Can I get a receipt, please?"
    ],
    "hint": "receipt",
    "note": "receipt = 小票"
  },
  {
    "id": "pay-phone",
    "topic": "pay",
    "prompt": "问能不能用手机付款。",
    "answers": [
      "Can I pay by phone?"
    ],
    "hint": "by phone"
  },
  {
    "id": "pay-change",
    "topic": "pay",
    "prompt": "说零钱不用找了。",
    "answers": [
      "Keep the change."
    ],
    "hint": "change",
    "note": "keep the change = 零钱不用找"
  },
  {
    "id": "pay-nexttreat",
    "topic": "pay",
    "prompt": "说下次你来请客。",
    "answers": [
      "I'll treat you next time."
    ],
    "hint": "treat you",
    "note": "treat you = 请你"
  },
  {
    "id": "pay-mytreat",
    "topic": "pay",
    "prompt": "说这次算你的。",
    "answers": [
      "This one's on me.",
      "It's my treat."
    ],
    "hint": "my treat"
  },
  {
    "id": "pay-bye",
    "topic": "pay",
    "prompt": "说再见，让对方路上小心。",
    "answers": [
      "Bye! Take care."
    ],
    "hint": "Take care",
    "note": "take care = 慢走、保重"
  },
  {
    "id": "pay-cardhand",
    "topic": "pay",
    "prompt": "把卡递给店员。",
    "answers": [
      "Here's my card."
    ],
    "hint": "my card"
  },
  {
    "id": "pay-cash",
    "topic": "pay",
    "prompt": "问能不能付现金。",
    "answers": [
      "Can I pay in cash?"
    ],
    "hint": "cash"
  },
  {
    "id": "way-subway",
    "topic": "way",
    "prompt": "说你坐地铁过去。",
    "answers": [
      "I'm taking the subway.",
      "I'll take the metro."
    ],
    "hint": "subway",
    "note": "metro = 地铁"
  },
  {
    "id": "way-excuse",
    "topic": "way",
    "prompt": "人多，你要挤过去，说一声借过。",
    "answers": [
      "Excuse me.",
      "Excuse me, can I get through?"
    ],
    "hint": "Excuse",
    "note": "Excuse me = 劳驾、借过"
  },
  {
    "id": "way-station",
    "topic": "way",
    "prompt": "问路：地铁站怎么走。",
    "answers": [
      "Excuse me, how do I get to the subway station?"
    ],
    "hint": "how do I get"
  },
  {
    "id": "way-this",
    "topic": "way",
    "prompt": "确认方向是不是这边。",
    "answers": [
      "Is it this way?",
      "This way?"
    ],
    "hint": "Is it"
  },
  {
    "id": "way-line",
    "topic": "way",
    "prompt": "问该坐哪条线。",
    "answers": [
      "Which line should I take?"
    ],
    "hint": "which line"
  },
  {
    "id": "way-stops",
    "topic": "way",
    "prompt": "问要坐几站。",
    "answers": [
      "How many stops is it?"
    ],
    "hint": "stops"
  },
  {
    "id": "way-train",
    "topic": "way",
    "prompt": "上车前确认是不是这班。",
    "answers": [
      "Is this the right train?"
    ],
    "hint": "right train"
  },
  {
    "id": "way-transfer",
    "topic": "way",
    "prompt": "问在哪里换乘。",
    "answers": [
      "Where do I transfer?"
    ],
    "hint": "transfer",
    "note": "transfer = 换乘"
  },
  {
    "id": "way-two",
    "topic": "way",
    "prompt": "告诉对方从这里算还有两站。",
    "answers": [
      "It's two stops from here."
    ],
    "hint": "two stops"
  },
  {
    "id": "way-left",
    "topic": "way",
    "prompt": "告诉对方到路口往左。",
    "answers": [
      "Turn left at the corner."
    ],
    "hint": "turn left"
  },
  {
    "id": "way-straight",
    "topic": "way",
    "prompt": "告诉对方一直走，再右转。",
    "answers": [
      "Go straight, then turn right."
    ],
    "hint": "straight"
  },
  {
    "id": "way-across",
    "topic": "way",
    "prompt": "说地方就在马路对面。",
    "answers": [
      "It's across the street."
    ],
    "hint": "across",
    "note": "across the street = 马路对面"
  },
  {
    "id": "way-lost",
    "topic": "way",
    "prompt": "你迷路了，请对方帮忙。",
    "answers": [
      "I'm lost. Can you help me?"
    ],
    "hint": "lost"
  },
  {
    "id": "way-far",
    "topic": "way",
    "prompt": "问还有多远。",
    "answers": [
      "How far is it?"
    ],
    "hint": "how far"
  },
  {
    "id": "way-exit",
    "topic": "way",
    "prompt": "问该从哪个口出。",
    "answers": [
      "Which exit should I use?"
    ],
    "hint": "exit"
  },
  {
    "id": "way-rightway",
    "topic": "way",
    "prompt": "问自己走的方向对不对。",
    "answers": [
      "Am I going the right way?"
    ],
    "hint": "right way"
  },
  {
    "id": "late-soon",
    "topic": "late",
    "prompt": "你要迟到了，跟对方说马上到。",
    "answers": [
      "Sorry, I'll be there soon.",
      "Sorry I'm late — almost there."
    ],
    "hint": "soon",
    "note": "almost there = 快到了"
  },
  {
    "id": "late-taketime",
    "topic": "late",
    "prompt": "对方说还要一会儿，你让对方别着急。",
    "answers": [
      "No worries — take your time."
    ],
    "hint": "take your time",
    "note": "No worries = 没事"
  },
  {
    "id": "late-gothere",
    "topic": "late",
    "prompt": "对方为迟到道歉，你说你也是刚到。",
    "answers": [
      "No worries. I just got here too."
    ],
    "hint": "just got here",
    "note": "No worries = 没事"
  },
  {
    "id": "late-tired",
    "topic": "late",
    "prompt": "朋友太累了，不想吃饭。你说没关系，下次吧。",
    "answers": [
      "No worries. Maybe next time."
    ],
    "hint": "next time",
    "note": "No worries = 没事"
  },
  {
    "id": "late-sorry",
    "topic": "late",
    "prompt": "见面时先说不好意思，你迟到了。",
    "answers": [
      "Sorry I'm late."
    ],
    "hint": "late"
  },
  {
    "id": "late-delay",
    "topic": "late",
    "prompt": "解释因为地铁晚点了。",
    "answers": [
      "The subway was delayed."
    ],
    "hint": "delayed",
    "note": "delayed = 晚点了"
  },
  {
    "id": "late-fifteen",
    "topic": "late",
    "prompt": "说你大概还要十五分钟。",
    "answers": [
      "I'll be about fifteen minutes late."
    ],
    "hint": "fifteen"
  },
  {
    "id": "late-onway",
    "topic": "late",
    "prompt": "说你已经在路上了。",
    "answers": [
      "I'm on my way."
    ],
    "hint": "on my way",
    "note": "on my way = 在路上了"
  },
  {
    "id": "late-almost",
    "topic": "late",
    "prompt": "说你快到了。",
    "answers": [
      "Almost there."
    ],
    "hint": "Almost"
  },
  {
    "id": "late-missed",
    "topic": "late",
    "prompt": "说你不小心坐过站了。",
    "answers": [
      "I missed my stop."
    ],
    "hint": "my stop",
    "note": "missed my stop = 坐过站"
  },
  {
    "id": "late-another",
    "topic": "late",
    "prompt": "这次去不了，说改天吧。",
    "answers": [
      "Maybe another time."
    ],
    "hint": "another time"
  },
  {
    "id": "late-plans",
    "topic": "late",
    "prompt": "你已经有别的安排了，去不了。",
    "answers": [
      "Sorry, I already have plans."
    ],
    "hint": "plans"
  },
  {
    "id": "late-loveto",
    "topic": "late",
    "prompt": "你很想去，但今天不行。",
    "answers": [
      "I'd love to, but I can't today."
    ],
    "hint": "I'd love to"
  },
  {
    "id": "late-okay",
    "topic": "late",
    "prompt": "别人又给你夹菜，你礼貌说不用了。",
    "answers": [
      "Thanks, but I'm okay.",
      "No thanks, I'm good."
    ],
    "hint": "I'm good"
  },
  {
    "id": "late-traffic",
    "topic": "late",
    "prompt": "解释路上有点堵。",
    "answers": [
      "Traffic was bad."
    ],
    "hint": "traffic"
  },
  {
    "id": "chat-weather",
    "topic": "chat",
    "prompt": "说今天天气不错。",
    "answers": [
      "The weather is nice today."
    ],
    "hint": "weather"
  },
  {
    "id": "chat-hot",
    "topic": "chat",
    "prompt": "说今天太热了。",
    "answers": [
      "It's so hot today."
    ],
    "hint": "hot"
  },
  {
    "id": "chat-rain",
    "topic": "chat",
    "prompt": "提醒对方在下雨，带把伞。",
    "answers": [
      "It's raining. Bring an umbrella."
    ],
    "hint": "umbrella"
  },
  {
    "id": "chat-weekend",
    "topic": "chat",
    "prompt": "问对方周末过得怎么样。",
    "answers": [
      "How was your weekend?"
    ],
    "hint": "weekend"
  },
  {
    "id": "chat-relax",
    "topic": "chat",
    "prompt": "说周末过得挺松快的。",
    "answers": [
      "It was pretty relaxing."
    ],
    "hint": "relaxing"
  },
  {
    "id": "chat-stayed",
    "topic": "chat",
    "prompt": "说你昨晚睡太晚了。",
    "answers": [
      "I stayed up too late."
    ],
    "hint": "stayed up",
    "note": "stayed up = 熬夜"
  },
  {
    "id": "chat-woke",
    "topic": "chat",
    "prompt": "说你刚醒。",
    "answers": [
      "I just woke up."
    ],
    "hint": "woke up"
  },
  {
    "id": "chat-home",
    "topic": "chat",
    "prompt": "说你刚到家。",
    "answers": [
      "I just got home."
    ],
    "hint": "got home"
  },
  {
    "id": "chat-sounds",
    "topic": "chat",
    "prompt": "对方的提议你觉得行。",
    "answers": [
      "Sounds good."
    ],
    "hint": "Sounds"
  },
  {
    "id": "chat-works",
    "topic": "chat",
    "prompt": "这个时间你没问题。",
    "answers": [
      "That works for me."
    ],
    "hint": "works",
    "note": "that works = 这个可以"
  },
  {
    "id": "chat-upto",
    "topic": "chat",
    "prompt": "你说随对方决定。",
    "answers": [
      "Up to you."
    ],
    "hint": "Up to",
    "note": "up to you = 你来定"
  },
  {
    "id": "chat-again",
    "topic": "chat",
    "prompt": "没听清，请对方再说一遍。",
    "answers": [
      "Can you say that again?"
    ],
    "hint": "again"
  },
  {
    "id": "chat-slower",
    "topic": "chat",
    "prompt": "请对方说慢一点。",
    "answers": [
      "Could you speak a little slower?"
    ],
    "hint": "slower"
  },
  {
    "id": "chat-catch",
    "topic": "chat",
    "prompt": "你没听清刚才那句。",
    "answers": [
      "I didn't catch that."
    ],
    "hint": "catch",
    "note": "I didn't catch that = 我没听清"
  },
  {
    "id": "chat-mean",
    "topic": "chat",
    "prompt": "问这句话是什么意思。",
    "answers": [
      "What does that mean?"
    ],
    "hint": "mean"
  },
  {
    "id": "chat-think",
    "topic": "chat",
    "prompt": "你要先想一下。",
    "answers": [
      "Let me think."
    ],
    "hint": "think"
  },
  {
    "id": "chat-where",
    "topic": "chat",
    "prompt": "问对方现在在哪。",
    "answers": [
      "Where are you?"
    ],
    "hint": "Where"
  },
  {
    "id": "chat-uptoq",
    "topic": "chat",
    "prompt": "问对方在忙什么。",
    "answers": [
      "What are you up to?"
    ],
    "hint": "up to",
    "note": "what are you up to = 你在忙什么"
  },
  {
    "id": "speak-forty",
    "topic": "speak",
    "prompt": "说你今天想练大约四十分钟英语。",
    "answers": [
      "I want to practice English for about forty minutes today."
    ],
    "hint": "forty minutes"
  },
  {
    "id": "speak-tired",
    "topic": "speak",
    "prompt": "你很累，但还是想练。",
    "answers": [
      "I'm tired, but I still want to practice."
    ],
    "hint": "still want"
  },
  {
    "id": "speak-goal",
    "topic": "speak",
    "prompt": "说说你的目标：今年年底把英语说流利。",
    "answers": [
      "My goal is to speak English fluently by the end of this year."
    ],
    "hint": "fluently",
    "note": "fluently = 流利地"
  },
  {
    "id": "speak-daily",
    "topic": "speak",
    "prompt": "说你每天至少练二十五分钟。",
    "answers": [
      "I practice English for at least twenty-five minutes every day."
    ],
    "hint": "twenty-five"
  },
  {
    "id": "speak-weekends",
    "topic": "speak",
    "prompt": "说你周末想多练口语。",
    "answers": [
      "On weekends, I want to practice speaking more."
    ],
    "hint": "speaking more"
  },
  {
    "id": "speak-confidence",
    "topic": "speak",
    "prompt": "你说话还不太有信心，但会慢慢练。",
    "answers": [
      "I'm not very confident speaking yet, but I'll practice slowly."
    ],
    "hint": "slowly"
  },
  {
    "id": "speak-notinterview",
    "topic": "speak",
    "prompt": "说今天练日常英语，不练面试英语。",
    "answers": [
      "Today I'll practice daily English, not interview English."
    ],
    "hint": "daily English"
  },
  {
    "id": "speak-tomorrow",
    "topic": "speak",
    "prompt": "说明天再继续，你累了。",
    "answers": [
      "Let's continue tomorrow. I'm tired."
    ],
    "hint": "tomorrow"
  },
  {
    "id": "speak-well",
    "topic": "speak",
    "prompt": "说今天练得不错，明天见。",
    "answers": [
      "I practiced well today. See you tomorrow."
    ],
    "hint": "well today"
  },
  {
    "id": "speak-more",
    "topic": "speak",
    "prompt": "说你再练十分钟。",
    "answers": [
      "Let me practice for ten more minutes."
    ],
    "hint": "ten more"
  },
  {
    "id": "speak-one",
    "topic": "speak",
    "prompt": "说再来一句。",
    "answers": [
      "Let me try one more sentence."
    ],
    "hint": "one more"
  },
  {
    "id": "speak-repeat",
    "topic": "speak",
    "prompt": "说你想把这句再说一遍。",
    "answers": [
      "Let me say that again."
    ],
    "hint": "say that"
  },
  {
    "id": "speak-aloud",
    "topic": "speak",
    "prompt": "说你想出声练，不只是看。",
    "answers": [
      "I want to practice out loud."
    ],
    "hint": "out loud",
    "note": "out loud = 出声"
  },
  {
    "id": "speak-natural",
    "topic": "speak",
    "prompt": "说你想把英语说得更自然。",
    "answers": [
      "I want to sound more natural."
    ],
    "hint": "natural"
  },
  {
    "id": "speak-enough",
    "topic": "speak",
    "prompt": "说今天先到这里。",
    "answers": [
      "That's enough for today."
    ],
    "hint": "enough"
  }
];
