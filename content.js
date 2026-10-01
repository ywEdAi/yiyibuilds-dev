/* ------------------------------------------------------------------
   yiyi-builds.dev — content model
   Every human-readable string is {en, zh}. Product names stay as-is.

   The zh is WRITTEN, not translated. It is allowed to be shorter,
   blunter, and differently structured than the en — if a zh string
   reads like a rendering of the English sentence next to it, it is
   wrong. Two habits to keep out: the em-dash clause (—— …), and
   abstract nouns where a verb would do.

   Factual claims are compressed from atlas/index.html node data.
   Do not add claims that are not already true there.
------------------------------------------------------------------ */
window.YI = {

  /* ---------- static chrome, keyed for [data-i18n] ---------- */
  ui: {
    en: {
      brandSub: "PERSONAL STUDIO",
      benchKind: "EXPERIMENT",
      navWork: "Work",
      navAtlas: "Atlas",
      navElsewhere: "Elsewhere",
      navAbout: "About",
      skip: "Skip to the content",

      heroKicker: "HI, I'M YI ✦",
      heroLine1: "I build things",
      heroLine2: "to understand how",
      heroLine3: "people",
      heroMark: "learn.",
      heroSub: "Nine years of production ML at a tech company, and a doctorate in education. I am putting the two together: making learning science something an AI system can actually run.",
      heroScroll: "SEE ALL THE WORK",

      benchTitle: "Eight things on the table.",
      benchHint: "DRAG TWO TOGETHER TO SEE WHAT THEY SHARE",
      benchHintTouch: "TAP ANYTHING TO OPEN IT",
      benchFound: "THROUGH-LINES",
      benchAll: "That is all four. They were one question the whole time.",
      benchLineEyebrow: "SAME THROUGH-LINE",
      labelLines: "IT SITS ON THESE LINES",

      threadsEyebrow: "CURRENTLY EXPLORING",
      threadsTitle: "The questions on my desk.",
      threadsNote: "Not conclusions — but not only questions either. Each one has an answer I am willing to defend today, and the part I have not solved.",
      labelPursuit: "WHAT I'M AFTER",
      labelStance: "WHERE I'VE GOT TO",
      labelOpen: "STILL OPEN",
      labelTested: "TESTED IN",

      doorsEyebrow: "THREE DOORS",
      doorsTitle: "Same work, three ways in.",
      doorsNote: "One body of work. Pick the way you would rather read it.",
      doorWorkEyebrow: "THE BUILDS THEMSELVES",
      doorAtlasEyebrow: "THE WHOLE THING AT ONCE",
      doorElsewhereEyebrow: "WHERE IT GETS PUBLISHED",
      statBuilds: "BUILDS",
      statExperiments: "EXPERIMENTS",
      statSystems: "SYSTEMS",
      statObjects: "OBJECTS",
      statLines: "THROUGH-LINES",
      statChannels: "CHANNELS",
      statStages: "STAGES",
      doorWorkTitle: "Work",
      doorWorkCopy: "The builds themselves — what I was trying to figure out, what I made, what it taught me.",
      doorWorkCta: "See the builds",
      doorAtlasTitle: "Practice Atlas",
      doorAtlasCopy: "The same work as a map — how the questions, experiments, and systems connect.",
      doorAtlasCta: "Enter the map",
      doorElsewhereTitle: "Elsewhere",
      doorElsewhereCopy: "Where the thinking gets published — open source, writing, audio, and talks.",
      doorElsewhereCta: "Follow the work",

      workEyebrow: "WORK",
      workTitle: "Each one started as a question.",
      workNote: "Not a feature list. What I was trying to figure out, what I made, and what it taught me.",

      languageProductsEyebrow: "LIVE LANGUAGE PRODUCTS",
      languageProductsTitle: "English practice, tied to a reason to use it.",
      languageProductsNote: "VideoSensei is one of the selected builds above. These four are live too — each starts from a real language task.",
      visitSite: "Visit site",

      smallEyebrow: "SMALL THINGS I'VE MADE",
      smallTitle: "Made to see a question.",
      smallNote: "Not products. Things built quickly because I wanted to look at something.",

      systemsEyebrow: "SYSTEMS",
      systemsTitle: "The parts other people can use.",
      systemsNote: "When something turns out to be reusable, it stops being mine and goes open source.",

      elsewhereEyebrow: "ELSEWHERE",
      elsewhereTitle: "Same curiosity, different doors.",
      elsewhereNote: "The work does not stay in the repo. This is where it gets published, argued about, and tested on people who push back.",
      channelsEyebrow: "CHANNELS",
      talksEyebrow: "TALKS AND TEACHING",
      talksTitle: "Tested in front of people.",
      talksNote: "Teaching used as a way to test the practice in front of people who will push back.",

      footEabEyebrow: "THE OPEN STACK",
      footEabTitle: "Edu AI Builders",
      footEabCopy: "An open-source stack for building pedagogical AI. Started by me, not only mine.",
      footEabCta: "Open the stack",
      stackLabel: "IN THE STACK SO FAR",
      footNavLabel: "GO TO",
      footNote: "Question → experiment → artifact → learning",

      aboutEyebrow: "ABOUT YI WANG",
      aboutTitle: "Product builder.<br>Human learning,<br>all the way down.",
      aboutP1: "I turn abstract questions into things people can play with, inspect, and use — across learning science, AI systems, product design, and interfaces.",
      aboutP2: "I have built at 0→1, 1→100, and 100→10B+ scale. Now I am working on how learning science can become part of the systems we build with AI.",

      close: "CLOSE ×",
      back: "BACK ×",
      openObject: "OPEN +",
      labelFriction: "The friction",
      labelBuilt: "What I built",
      labelLearned: "What I learned",
      labelThread: "OPEN THREAD ↗",
      permalink: "Link to this build",
      stateLive: "LIVE",
      statePreview: "PREVIEW",
      stateSource: "SOURCE",
      stateBuilding: "IN DEVELOPMENT",
      stateNotpublic: "NOT PUBLIC YET",
      viewSource: "View source",
      soon: "LINK COMING SOON",
      langLabel: "中文"
    },

    zh: {
      brandSub: "个人工作室",
      benchKind: "实验",
      navWork: "作品",
      navAtlas: "图谱",
      navElsewhere: "在别处",
      navAbout: "关于",
      skip: "跳到正文",

      heroKicker: "你好，我是 Yi ✦",
      heroLine1: "我做东西，",
      heroLine2: "是为了搞清楚",
      heroLine3: "人是怎么",
      heroMark: "学会的。",
      heroSub: "在科技公司做了九年生产环境的机器学习，也读完了教育学博士。现在想解决的问题是：怎么让学习科学真的能写进 AI 系统里，而不是停在论文里。",
      heroScroll: "看全部作品",

      benchTitle: "桌上摊着八样东西。",
      benchHint: "把两个拖到一起，看它们共享什么",
      benchHintTouch: "点一下打开",
      benchFound: "共同的线",
      benchAll: "四条都找到了。其实从头到尾就是同一个问题。",
      benchLineEyebrow: "同一条线",
      labelLines: "它在这几条线上",

      threadsEyebrow: "正在探索",
      threadsTitle: "还摊在桌上的问题。",
      threadsNote: "不是结论，但也不只是问题。每一条我都写了今天愿意为它辩护的答案，以及还没解决的那块。",
      labelPursuit: "我在追什么",
      labelStance: "目前走到哪",
      labelOpen: "还没解决的",
      labelTested: "在哪些东西上试过",

      doorsEyebrow: "三个入口",
      doorsTitle: "同样的东西，三种进法。",
      doorsNote: "同一批东西，你想怎么看，挑一个入口。",
      doorWorkEyebrow: "东西本身",
      doorAtlasEyebrow: "一次全摊开",
      doorElsewhereEyebrow: "发出去的地方",
      statBuilds: "个作品",
      statExperiments: "个小实验",
      statSystems: "个系统",
      statObjects: "样东西",
      statLines: "条线索",
      statChannels: "个渠道",
      statStages: "个讲台",
      doorWorkTitle: "作品",
      doorWorkCopy: "作品本身。当时想搞清楚什么，做了什么，最后学到了什么。",
      doorWorkCta: "去看作品",
      doorAtlasTitle: "实践图谱",
      doorAtlasCopy: "同样的东西换成一张图，看问题、实验和系统之间怎么连起来。",
      doorAtlasCta: "打开图谱",
      doorElsewhereTitle: "在别处",
      doorElsewhereCopy: "这些想法发出去的地方：开源、写作、播客、讲座。",
      doorElsewhereCta: "去关注",

      workEyebrow: "作品",
      workTitle: "每一个都是从一个问题开始的。",
      workNote: "这里不列功能。只讲当时想搞清楚什么，做了什么，最后学到了什么。",

      languageProductsEyebrow: "已经上线的英语产品",
      languageProductsTitle: "从真的想说、想懂、想写开始练英语。",
      languageProductsNote: "VideoSensei 在上面完整展开；下面四个也都已经上线，每一个都从一个真实的语言问题开始。",
      visitSite: "打开网站",

      smallEyebrow: "做过的小东西",
      smallTitle: "只是为了看清一个问题。",
      smallNote: "不是产品。就是想看看某个东西到底长什么样，很快做出来的。",

      systemsEyebrow: "系统",
      systemsTitle: "别人也能拿去用的那部分。",
      systemsNote: "一样东西如果别人也能用，我就把它开源出去。",

      elsewhereEyebrow: "在别处",
      elsewhereTitle: "同样的好奇心，换几个地方讲。",
      elsewhereNote: "东西做完了不能只躺在仓库里。这些是它被发出去、被人挑毛病、被真正检验的地方。",
      channelsEyebrow: "渠道",
      talksEyebrow: "讲座与教学",
      talksTitle: "站到人面前讲过。",
      talksNote: "讲课是我检验这套做法的方式：台下坐的人会当场反驳。",

      footEabEyebrow: "开源的那部分",
      footEabTitle: "Edu AI Builders",
      footEabCopy: "一套开源的教学型 AI 工具栈。我起的头，但不是我一个人的。",
      footEabCta: "去 GitHub 看",
      stackLabel: "目前栈里有什么",
      footNavLabel: "去哪里",
      footNote: "问题 → 实验 → 作品 → 学到的东西",

      aboutEyebrow: "关于 Yi Wang",
      aboutTitle: "做产品的人。<br>只认真做一件事：<br>人是怎么学会的。",
      aboutP1: "我的工作是把抽象的问题做成能上手玩、能看清内部、也能真的拿来用的东西。学习科学、AI 系统、产品设计、交互界面，这几件事我都做。",
      aboutP2: "0→1、1→100、100→100 亿+，这三种尺度我都做过。现在想解决的问题是：让学习科学真的能写进我们用 AI 做的系统里。",

      close: "关闭 ×",
      back: "返回 ×",
      openObject: "展开 +",
      labelFriction: "卡在哪里",
      labelBuilt: "我做了什么",
      labelLearned: "学到了什么",
      labelThread: "展开 ↗",
      permalink: "复制这个作品的链接",
      stateLive: "已上线",
      statePreview: "预览版",
      stateSource: "源码",
      stateBuilding: "开发中",
      stateNotpublic: "还没公开",
      viewSource: "看源码",
      soon: "链接稍后补上",
      langLabel: "EN"
    }
  },

  /* ---------- the three facts under the hero, from the Atlas 'me' node ---------- */
  facts: [
    { en: "EdD · Johns Hopkins", zh: "JHU 教育学博士" },
    { en: "Production ML · 10B+ events/day", zh: "生产环境 ML · 100 亿+ 事件/天" },
    { en: "30+ independent experiments", zh: "30+ 个独立实验" }
  ],

  /* ---------- through-lines ------------------------------------------
     What the workbench is for. Drag two objects together and the line
     they share surfaces for a moment, then fades. This is deliberately
     NOT the Atlas: transient, two at a time, discovered rather than
     displayed. Every line is traceable to copy already written below.
     Members are ids drawn from builds + smallThings.
  ------------------------------------------------------------------- */
  lines: [
    {
      id: "confirm", tone: "moss", members: ["verso", "omniverse", "coach"],
      label: { en: "AI proposes. A person confirms.", zh: "AI 提议，人点头才算数" },
      note: {
        en: "Nothing actually changes until someone with judgment says yes. In all three, the preview step is not a safety feature bolted on — it is the product.",
        zh: "在有判断力的人点头之前，什么都不会真的改。这三个里面，那个预览步骤都不是后加的保险，它本身就是产品。"
      }
    },
    {
      id: "artifact", tone: "peach", members: ["tako", "omniverse", "paper-intervention"],
      label: { en: "Thinking has to leave the chat window.", zh: "想法得从聊天框里走出来" },
      note: {
        en: "A conversation is not a deliverable. Each of these turns thinking into an object you can edit, hand to someone else, and come back to next week.",
        zh: "对话不是交付物。这几个做的是同一件事：把思考变成一个能改、能交给别人、下周还能翻回来的东西。"
      }
    },
    {
      id: "handle", tone: "butter", members: ["sensei", "history-timeline", "pedagogy-map"],
      label: { en: "Material you can get your hands on.", zh: "让材料变成能上手的东西" },
      note: {
        en: "Video, time, teaching methods. Normally you sit and receive all three. Each of these takes one and makes it something a learner can move.",
        zh: "影片、时间、教学法，平常都是你坐着接收的东西。这几个各自挑了一样，把它变成学习者能动手拨的东西。"
      }
    },
    {
      id: "method", tone: "lilac", members: ["coach", "tako", "pedagogy-map"],
      label: { en: "The method is the reusable part.", zh: "能复用的是方法，不是答案" },
      note: {
        en: "The advice, the answer, the one good session — none of it travels. What travels is the method underneath, once it is written down in a form a system can run.",
        zh: "那句建议、那个答案、那一次很好的会谈，都带不走。真正能带走的是底下那套方法，前提是它被写成系统跑得动的样子。"
      }
    }
  ],

  /* ---------- builds: the showcase ---------- */
  builds: [
    {
      id: "verso", index: "01", tone: "moss", artifact: "manuscript", title: "Verso",
      kind: { en: "DEEP WRITING", zh: "深度写作" },
      question: {
        en: "How can AI support deep writing without taking authorship away?",
        zh: "AI 能帮你把东西写深，又不让这篇变成它写的吗？"
      },
      friction: {
        en: "Most writing assistants replace the sentence and move on. The author loses the thread of their own argument, and there is no way to see what changed or why.",
        zh: "大部分写作助手直接把你的句子换掉就结束了。你会丢掉自己论证的那根线，也看不出它到底改了什么、为什么这么改。"
      },
      built: {
        en: "A writing workspace that keeps context around the article, its structure, and past decisions. Article Map, Thinking Graph, history and search sit alongside the draft; brainstorming works by text or voice; every AI edit — full document or selection — is previewed and confirmed by the author.",
        zh: "一个写作工作台。文章本身、它的结构、你之前做过的判断，都一直留在旁边。Article Map、Thinking Graph、历史记录和检索就贴着草稿放；构思可以打字，也可以直接说。AI 每一次改动，不管是全文还是选中的一段，都要先给你看预览，你确认了才算数。"
      },
      learned: {
        en: "Authorship survives when change is visible and reversible. Bounded context plus a preview step turns out to matter more than a better generation.",
        zh: "只要改动看得见、能撤回，这篇东西就还是你的。把上下文划出边界，再加一个预览步骤，比把生成能力做得更强更管用。"
      },
      tags: [{ en: "writing", zh: "写作" }, { en: "article memory", zh: "文章记忆" }, { en: "authorship", zh: "作者是谁" }],
      links: [{ label: { en: "Open Verso", zh: "打开 Verso" }, href: "https://www.writewithverso.com/dashboard", state: "live" }]
    },

    {
      id: "coach", index: "02", tone: "lilac", artifact: "throughline", title: "Coach Presence",
      kind: { en: "REFLECTIVE COACHING", zh: "反思型教练" },
      question: {
        en: "How can AI support reflection without replacing a coach's judgment?",
        zh: "AI 能帮人做反思，又不越过教练自己的判断吗？"
      },
      friction: {
        en: "Coaching happens in the hour-long session. The other six days — where the plan is actually kept or dropped — the coach is not there and the method disappears with them.",
        zh: "教练只在那一小时里。剩下六天才是计划真正被坚持或者被扔掉的时候，可那时候教练不在，他那套方法也跟着不见了。"
      },
      built: {
        en: "A workspace in two halves — Coach Studio and Mentee Companion — carrying a coach's profile, teaching examples, and style forward through the week. A suggested plan becomes a confirmed commitment, then a reminder, then a reflection, with a connection code linking the two sides.",
        zh: "工作台分成两半：Coach Studio 和 Mentee Companion。教练的档案、教学案例、说话的方式，被一路带进这一周。一个建议先变成学员确认过的承诺，再变成提醒，最后变成一次反思。两边靠一个连接码对上。"
      },
      learned: {
        en: "The reusable thing is not the advice, it is the method. Continuity between sessions does more for a person than a smarter answer inside one.",
        zh: "能复用的不是那句建议，是那套方法。会谈和会谈之间接得上，比单次会谈里答得更聪明有用得多。"
      },
      tags: [{ en: "reflection", zh: "反思" }, { en: "continuity", zh: "连续性" }, { en: "human judgment", zh: "人来判断" }],
      links: [{ label: { en: "Open Coach Presence", zh: "打开 Coach Presence" }, href: "https://coach-presence-rebuild.vercel.app/", state: "live" }]
    },

    {
      id: "omniverse", index: "03", tone: "blue", artifact: "textgraph", title: "Omniverse Studio",
      kind: { en: "RESEARCH SENSEMAKING", zh: "研究理解" },
      question: {
        en: "How can text, structure, and evidence stay connected?",
        zh: "文字、结构和证据，能不能一直对得上？"
      },
      friction: {
        en: "Research thinking splits in two: the prose lives in a document, the structure lives in a diagram, and the moment either changes they stop agreeing with each other.",
        zh: "做研究的时候思路会裂成两半：文字在文档里，结构在图里。任何一边一改，两边就对不上了。"
      },
      built: {
        en: "A research workspace where interviews, readings, and thinking exist as both article and graph in a 1×2 / 2×2 text-and-canvas layout. Text → graph and graph → text both work, each with an AI preview, and every node stays traceable back to its evidence. A Research Assistant handles summary, graph generation, and reflection.",
        zh: "一个研究工作台。访谈、阅读和思考同时以文章和图谱两种形态存在，用 1×2 / 2×2 的文本加画布布局。文字生成图、图反过来改文字，两个方向都走得通，各自都有 AI 预览；每个节点都能翻回它的原始证据。Research Assistant 负责做摘要、生成图谱、整理反思。"
      },
      learned: {
        en: "Two representations of one idea only help if edits flow both ways. Otherwise the diagram quietly becomes a lie about the document.",
        zh: "一个想法的两种呈现，只有在改动能双向传过去时才有用。否则那张图迟早会变成对文档的谎言。"
      },
      tags: [{ en: "research", zh: "研究" }, { en: "text ↔ graph", zh: "文本 ↔ 图谱" }, { en: "evidence", zh: "证据" }],
      links: [{ label: { en: "Open Omniverse Studio", zh: "打开 Omniverse Studio" }, href: "https://omniverse-git-codex-knowledge-workspace-v1-yipossibles-projects.vercel.app/studio", state: "preview" }]
    },

    {
      id: "tako", index: "04", tone: "peach", artifact: "artifactcard", title: "Tako",
      kind: { en: "ARTIFACT THINKING", zh: "作品化思考" },
      question: {
        en: "What happens when a conversation stops being ephemeral?",
        zh: "一场对话如果不再随手关掉，会发生什么？"
      },
      friction: {
        en: "A good teaching conversation with AI produces real reasoning — and then the window closes. Nothing can be revised, nothing can be handed to someone else, nothing comes back as data.",
        zh: "和 AI 聊一次好的教学对话，中间是有真东西的。然后窗口一关，什么都没剩下：改不了，给不了别人，也回不来变成数据。"
      },
      built: {
        en: "A guided interface that turns dialogue into an editable artifact, and then into a shareable learning product that can collect real usage. Pedagogy becomes a reusable template across subjects, so the loop runs dialogue → artifact → edit → share → collect.",
        zh: "一个引导式的界面，把对话变成一个能改的作品，再变成能发出去、能收回真实使用数据的学习产品。教学法在这里变成可以跨学科套用的模板，跑通一个闭环：对话 → 作品 → 修改 → 发出去 → 收数据。"
      },
      learned: {
        en: "AI becomes more useful when reasoning can leave the chat window and become an object people can inspect, revise, share, and keep working with.",
        zh: "当推理能从聊天框里走出来，变成一个能看、能改、能传、能接着做下去的东西，AI 才真正开始有用。"
      },
      tags: [{ en: "guided dialogue", zh: "引导式对话" }, { en: "artifacts", zh: "作品" }, { en: "teaching templates", zh: "教学模板" }],
      links: [{ label: null, href: null, state: "notpublic" }]
    },

    {
      id: "sensei", index: "05", tone: "butter", artifact: "filmstrip", title: "VideoSensei",
      kind: { en: "VIDEO-BASED ENGLISH", zh: "视频英语" },
      question: {
        en: "How can a YouTube video someone wants to watch become material they can learn English with?",
        zh: "一支真想看的 YouTube 视频，怎么变成能用来学英语的材料？"
      },
      friction: {
        en: "A video can be interesting, but its language is still hard to hold onto. Captions alone do not turn a moment of curiosity into something a learner can revisit and use.",
        zh: "视频可以很好看，但里面的英语还是很难留下来。只有字幕，没法把一时的好奇心变成能反复回来看、拿来用的东西。"
      },
      built: {
        en: "A way to learn from YouTube videos through bilingual subtitles, contextual notes, and expression practice — learning the subject and the English together.",
        zh: "从感兴趣的 YouTube 视频出发，结合双语字幕、语境笔记和表达练习，一边学知识，一边学英语。"
      },
      learned: {
        en: "Interesting input becomes useful when a learner has a way to return to it, notice its language, and try it in their own words.",
        zh: "感兴趣的输入，得能回来看、看见里面的语言、再用自己的话试一次，才真的有用。"
      },
      tags: [{ en: "context", zh: "情境" }, { en: "retrieval", zh: "提取练习" }, { en: "scaffolds", zh: "脚手架" }],
      links: [{ label: { en: "Open VideoSensei", zh: "打开 VideoSensei" }, href: "https://videosensei.space", state: "live" }]
    }
  ],

  /* ---------- live language products --------------------------------
     VideoSensei is one of the five selected builds above. The four
     sibling sites are intentionally a compact portfolio grid: each is
     a public product, not a second long case study.
  ------------------------------------------------------------------- */
  languageProducts: [
    {
      id: "readtrace", tone: "moss", artifact: "manuscript", title: "ReadTrace",
      note: {
        en: "English reading: start with a wrong answer, return to the passage for evidence, see why it went wrong, then try another question.",
        zh: "英语阅读：从阅读错题出发，回到原文找依据，弄懂为什么读错，再换一道题练练。"
      },
      href: "https://readtrace.space"
    },
    {
      id: "own-words", tone: "coral", artifact: "throughline", title: "Own Words",
      note: {
        en: "Workplace English: turn the things you want to say but cannot yet say at work into small exercises, then practise expressing them in your own words.",
        zh: "职场英语：把工作中“想说却说不出来”的话变成小练习，试着在下次遇到类似场景时，用自己的话表达。"
      },
      href: "https://ownwords.space"
    },
    {
      id: "essaystep", tone: "peach", artifact: "artifactcard", title: "EssayStep",
      note: {
        en: "An English writing coach: first clarify an idea in a familiar language, then write it in English. Feedback and revision help bring the point into focus.",
        zh: "英语作文教练：先用熟悉的语言理清想法，再写成英文，通过反馈和修改，一步步把自己的观点写清楚。"
      },
      href: "https://essaystep.space"
    },
    {
      id: "ai-english-shift", tone: "blue", artifact: "textgraph", title: "AI English Shift",
      note: {
        en: "Learn AI and English together: use bilingual reading and expression practice to understand an AI concept, then explain it to someone else in English.",
        zh: "学 AI，也学英语：通过双语阅读和表达练习，理解 AI 概念，再试着用英语向别人讲明白。"
      },
      href: "https://ai-english-shift.space"
    }
  ],

  /* ---------- small things: quick builds, no case-study framing ---------- */
  smallThings: [
    {
      id: "pedagogy-map", artifact: "tiles", tone: "coral",
      title: { en: "Pedagogy Map", zh: "教学法地图" },
      note: {
        en: "Make teaching methods visible next to each other, so they can be compared instead of recited.",
        zh: "把各种教学方法并排摆出来，让它们能被比较，而不是被背下来。"
      }
    },
    {
      id: "paper-intervention", artifact: "pagesteps", tone: "moss",
      title: { en: "Paper → Intervention", zh: "论文 → 教学方案" },
      note: {
        en: "Take a research paper and come out the other side with an intervention someone could actually run.",
        zh: "一头进去是一篇研究论文，另一头出来是一个真能拿去执行的教学方案。"
      }
    },
    {
      id: "history-timeline", artifact: "timeline", tone: "lilac",
      title: { en: "History Timeline", zh: "历史时间轴" },
      note: {
        en: "Make time something a learner can move through and manipulate, rather than a list of dates.",
        zh: "让时间变成能走进去、能拨动的东西，而不是一串年份。"
      },
      href: "https://github.com/ywEdAi/history_timeline_visualization"
    }
  ],

  /* ---------- systems: reusable, open source, linked out ---------- */
  systems: [
    {
      id: "radar",
      title: "EduOS Radar",
      note: {
        en: "A bilingual, human-readable directory of public education technology — what is worth opening, saving, adapting, or studying.",
        zh: "一个双语的、给人看的公开教育科技目录。什么值得打开，什么值得收藏，什么值得改造，什么值得研究。"
      },
      href: "https://eduos-github-radar.vercel.app", state: "live"
    },
    {
      id: "eduos",
      title: "EduOS",
      note: {
        en: "A local-first AI environment built around access: capable workflows without VPNs, closed models, or expensive cloud infrastructure.",
        zh: "一个 local-first 的 AI 环境，出发点是能不能用得上：没有 VPN、没有闭源模型、没有贵的云，也要跑得动像样的工作流。"
      },
      href: null, state: "building"
    },
    {
      id: "praxis",
      title: "Praxis Loom",
      note: {
        en: "Decompose papers, repos, products, and practice into design knowledge and constraints — then recombine them into new product ideas.",
        zh: "把论文、代码库、产品和实践拆成设计知识和约束条件，再重新拼成新的产品想法。"
      },
      href: null, state: "building"
    }
  ],

  /* ---------- the three doors -------------------------------------
     Rendered rather than hard-coded, so the counts under each door
     are computed from the data on this page and cannot drift.
  ------------------------------------------------------------------ */
  doors: [
    { id: "work", page: "work", tone: "peach", index: "01", art: "stack",
      eyebrowKey: "doorWorkEyebrow", titleKey: "doorWorkTitle",
      copyKey: "doorWorkCopy", ctaKey: "doorWorkCta",
      stat: ["builds", "small", "systems"] },
    { id: "atlas", page: "atlas", tone: "blue", index: "02", art: "constellation",
      eyebrowKey: "doorAtlasEyebrow", titleKey: "doorAtlasTitle",
      copyKey: "doorAtlasCopy", ctaKey: "doorAtlasCta",
      stat: ["objects", "lines"] },
    { id: "elsewhere", page: "elsewhere", tone: "lilac", index: "03", art: "broadcast",
      eyebrowKey: "doorElsewhereEyebrow", titleKey: "doorElsewhereTitle",
      copyKey: "doorElsewhereCopy", ctaKey: "doorElsewhereCta",
      stat: ["channels", "stages"] }
  ],

  /* ---------- currently exploring -----------------------------------
     A thread that only asks questions is a thread nobody can argue
     with. Each one carries a `stance` — the answer I would defend
     today — a `take` under every question, and the builds it was
     actually tested on. Every take is compressed from copy already
     written above; the one place I have nothing is marked as such.
  ------------------------------------------------------------------ */
  threads: [
    {
      id: "teaching", number: "01", tone: "coral",
      short: { en: "Teaching AI<br>to teach", zh: "教 AI<br>怎么教" },
      title: { en: "Answers are not the same thing as teaching.", zh: "把答案给出来，和教会一个人，是两回事。" },
      copy: {
        en: "I am exploring what an AI system needs in order to notice difficulty, choose a scaffold, and help someone do the cognitive work — not merely produce more explanation.",
        zh: "我在琢磨：一个 AI 系统要具备什么，才能看出对方卡在哪、挑一个合适的脚手架，然后帮他自己把那部分脑力活干完，而不是再讲一遍。"
      },
      stance: {
        en: "The smallest useful move is almost never more explanation.",
        zh: "最有用的那一下，几乎从来不是再讲一遍。"
      },
      stanceCopy: {
        en: "Every time I have made a system explain harder, it helped less than making the learner do one small piece of the work themselves. That is the pattern I keep testing, and so far it has held.",
        zh: "每次我把系统讲得更细，效果都不如让学习者自己动手做一小块。这个规律我一直在反复试，到目前为止还没被推翻。"
      },
      questions: [
        {
          en: "What evidence of understanding is available?",
          zh: "有哪些证据能看出他是不是真懂了？",
          take: {
            en: "What the learner asks for, and what they can still retrieve later without help. VideoSensei treats the learner's own question as the primary signal, not a quiz score.",
            zh: "他主动问什么，以及过一阵子还能不能自己想起来。VideoSensei 把学习者自己提的问题当成最主要的信号，而不是测验分数。"
          }
        },
        {
          en: "Which intervention is smallest but useful?",
          zh: "最小但还有用的介入是哪一个？",
          take: {
            en: "A retrieval prompt, not a fuller explanation. Pulling one expression back across several videos did more for retention than teaching it twice inside one.",
            zh: "让他自己回想一下，而不是讲得更全。同一个表达在几支影片里被反复提取，比在一支影片里讲两遍记得牢。"
          }
        },
        {
          en: "When should the system wait?",
          zh: "系统什么时候应该忍住不动？",
          take: {
            en: "While the person is still working. In Coach Presence a suggested plan stays a suggestion until the mentee confirms it — the system never gets to decide that something happened.",
            zh: "在人还在做的时候。Coach Presence 里，建议在学员确认之前一直只是建议，系统没资格替他认定这件事发生了。"
          }
        }
      ],
      evidence: ["sensei", "coach"]
    },
    {
      id: "models", number: "02", tone: "blue",
      short: { en: "Executable<br>pedagogy", zh: "跑得起来的<br>教学法" },
      title: { en: "Can a teaching idea become something a system can run?", zh: "一个教学想法，能不能变成系统真的跑得起来的东西？" },
      copy: {
        en: "Learning science often lives in papers and prose. I am interested in the representations that make a pedagogical model inspectable, configurable, and reusable inside a product.",
        zh: "学习科学大多只活在论文和文字里。我关心的是：什么样的表达方式，能让一个教学模型在产品里变得看得见、调得动、也能被别人拿去用。"
      },
      stance: {
        en: "A method only travels once it is written as something a system can run.",
        zh: "一套方法，只有被写成系统跑得动的样子，才带得走。"
      },
      stanceCopy: {
        en: "Not a paper and not a prompt. A structure a person can read and edit, that a product can then execute the same way twice — with the subject matter filled in each time.",
        zh: "不是一篇论文，也不是一段提示词。是一个人看得懂、改得动的结构，产品拿去跑两次结果一致，具体是什么内容每次现填。"
      },
      questions: [
        {
          en: "What must stay human-readable?",
          zh: "哪些部分必须让人看得懂？",
          take: {
            en: "The method itself. In Coach Studio the coach's profile, teaching examples, and style are things a person writes down and can read back — not weights, not a hidden prompt.",
            zh: "方法本身。Coach Studio 里，教练的档案、教学案例、说话的方式，都是人写下来、还能翻回去看的东西，不是权重，也不是藏起来的提示词。"
          }
        },
        {
          en: "What becomes a template?",
          zh: "哪些部分应该做成模板？",
          take: {
            en: "The structure, never the content. Tako turns pedagogy into a template that carries across subjects; what subject it is gets filled in each time it runs.",
            zh: "结构可以做成模板，内容不行。Tako 把教学法做成能跨学科套用的模板，是什么学科，每跑一次现填。"
          }
        },
        {
          en: "How do we keep context without making the model rigid?",
          zh: "怎么保住上下文，又不让模型变死？",
          take: {
            en: "Bound it. Verso holds context around one article — its structure and the decisions already made — rather than around everything. Bounded context turned out to beat more context.",
            zh: "把它圈住。Verso 只围着一篇文章保上下文：它的结构，还有你已经做过的判断。划出边界，比什么都记要管用。"
          }
        }
      ],
      evidence: ["coach", "tako", "verso"]
    },
    {
      id: "reliability", number: "03", tone: "moss",
      short: { en: "AI that knows<br>when to pause", zh: "知道什么时候<br>该停手的 AI" },
      title: { en: "Powerful AI is useful only when people can trust it.", zh: "AI 再强，人信不过就没用。" },
      copy: {
        en: "In high-judgment contexts, reliability is not just whether an answer is correct. It includes visibility, reversibility, boundaries, and leaving space for human judgment.",
        zh: "在需要人做判断的场景里，可靠不只是答案对不对。还要看：改了什么看不看得见、这一步能不能撤回、边界划在哪，以及有没有给人的判断留位置。"
      },
      stance: {
        en: "Reliability is mostly a question of what a person can see and undo.",
        zh: "可靠这件事，大部分要看人能不能看见、能不能撤回。"
      },
      stanceCopy: {
        en: "Being right matters, but it is not what makes someone willing to keep using a system on work that counts. Visibility and reversibility are — and they are cheaper to build than a better model.",
        zh: "答对当然重要，但让人敢在要紧的活上一直用下去的不是答对，是看得见和撤得回。而且这两样比换个更强的模型便宜得多。"
      },
      questions: [
        {
          en: "Can the user inspect what changed?",
          zh: "用户看得清到底改了什么吗？",
          take: {
            en: "In Verso, yes by construction: every AI edit — whole document or selection — is previewed before it lands. The preview is not a safety feature bolted on, it is the product.",
            zh: "Verso 里是设计成这样的：AI 每一次改动，全文也好、选中的一段也好，落地之前先给你看。那个预览不是后加的保险，它本身就是产品。"
          }
        },
        {
          en: "Can they reverse the action?",
          zh: "这一步能撤回吗？",
          take: {
            en: "This is the load-bearing one. Authorship survives when change is visible and reversible, and that mattered more than any improvement to the generation itself.",
            zh: "这条才是真正承重的。只要改动看得见、能撤回，这篇东西就还是你的。这比把生成本身做得更强更管用。"
          }
        },
        {
          en: "Does the system know when not to intervene?",
          zh: "系统知道什么时候不该插手吗？",
          open: true,
          take: {
            en: "Not yet — this is the part I have not solved. All of these systems know how to propose. None of them decides on its own to stay quiet; that judgment is still mine, sitting outside the system.",
            zh: "还不知道。这块是我没解决的。这几个系统都会提议，但没有一个能自己决定闭嘴。那个判断现在还在我身上，在系统外面。"
          }
        }
      ],
      evidence: ["verso", "omniverse"]
    }
  ],

  /* ---------- elsewhere ---------------------------------------------
     Same treatment as the doors: an index, a preview of the thing
     itself, and a line saying what medium and language it is in —
     which is the question a reader actually has when looking across
     several channels. href:null still renders as a non-link.
  ------------------------------------------------------------------ */
  elsewhere: [
    {
      id: "github", index: "01", tone: "moss", art: "repo",
      channel: { en: "GITHUB / OPEN SOURCE", zh: "GITHUB / 开源" },
      label: { en: "edu-ai-builders", zh: "edu-ai-builders" },
      stat: { en: "CODE \u00b7 ENGLISH", zh: "\u4ee3\u7801 \u00b7 \u82f1\u6587" },
      meta: { en: "Explore the code", zh: "看代码" },
      href: "https://github.com/edu-ai-builders"
    },
    {
      id: "xhs", size: "tall", signal: "~10K", index: "02", tone: "coral", art: "notes",
      channel: { en: "XIAOHONGSHU / 小红书", zh: "小红书" },
      label: { en: "AI × learning,<br>in Chinese.", zh: "用中文聊<br>AI 和学习" },
      stat: { en: "FOLLOWERS \u00b7 CHINESE", zh: "\u5173\u6ce8 \u00b7 \u4e2d\u6587" },
      meta: { en: "Read", zh: "去看看" },
      href: "https://www.xiaohongshu.com/user/profile/5e4b2dec0000000001006a5"
    },
    {
      id: "substack", index: "03", tone: "butter", art: "letter",
      channel: { en: "SUBSTACK / WRITING", zh: "SUBSTACK / 写作" },
      label: { en: "Mindful EdAI", zh: "Mindful EdAI" },
      stat: { en: "ESSAYS \u00b7 ENGLISH", zh: "\u957f\u6587 \u00b7 \u82f1\u6587" },
      meta: { en: "Read", zh: "去读" },
      href: "https://mindfuledai.substack.com/"
    },
    {
      id: "podcast", index: "04", tone: "lilac", art: "wave",
      channel: { en: "XIAOYUZHOU / PODCAST", zh: "小宇宙 / 播客" },
      label: { en: "Conversations about<br>AI and learning", zh: "关于 AI 和学习<br>的对话" },
      stat: { en: "PODCAST \u00b7 CHINESE", zh: "播客 \u00b7 中文" },
      meta: { en: "Listen", zh: "去听" },
      href: "https://www.xiaoyuzhoufm.com/podcast/65ea9ade2d96b6aa8081ecca"
    },
    {
      id: "github-personal", index: "05", tone: "moss", art: "repo",
      channel: { en: "GITHUB / PERSONAL", zh: "GITHUB / 个人" },
      label: { en: "ywEdAi", zh: "ywEdAi" },
      stat: { en: "PERSONAL PROJECTS \u00b7 OPEN", zh: "个人项目 \u00b7 开源" },
      meta: { en: "View profile", zh: "看主页" },
      href: "https://github.com/ywEdAi"
    },
    {
      id: "x", index: "06", tone: "butter", art: "x",
      channel: { en: "X / BUILT IN PUBLIC", zh: "X / 公开构建" },
      label: { en: "@yiyibuilds", zh: "@yiyibuilds" },
      stat: { en: "UPDATES \u00b7 ENGLISH", zh: "动态 \u00b7 英文" },
      meta: { en: "Follow", zh: "关注" },
      href: "https://x.com/yiyibuilds"
    }
  ],

  /* ---------- talks: sourced from the Practice Atlas ("Columbia, Penn, JHU" / "EMBA lecture") ---------- */
  talks: [
    {
      id: "universities",
      venue: "Columbia · Penn · Johns Hopkins",
      note: {
        en: "Invited talks on AI and learning, given to people who work on education for a living.",
        zh: "关于 AI 和学习的受邀讲座，台下坐的是靠教育吃饭的人。"
      }
    },
    {
      id: "emba",
      venue: { en: "EMBA lecture", zh: "EMBA 讲座" },
      note: {
        en: "The same practice put in front of operators, where the first question is always what it costs and whether it holds.",
        zh: "同一套东西放到经营者面前。那里第一个问题永远是：要花多少代价，以及它到底站不站得住。"
      }
    }
  ],

  /* ---------- Edu AI Builders: the outbound door ---------- */
  eduAiBuildersUrl: null   /* Yi is sending this — fill in and it goes live */
};
