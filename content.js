/* ------------------------------------------------------------------
   yiyibuilds.dev — content model
   Every human-readable string is {en, zh}. Product names stay as-is.
   Factual claims are compressed from yi-portfolio-site (Practice Atlas)
   node data. Do not add claims that are not already true there.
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

      heroKicker: "HI, I'M YI \u2726",
      heroLine1: "I build things",
      heroLine2: "to understand how",
      heroLine3: "people",
      heroMark: "learn.",
      heroSub: "Products, experiments, and systems for learning with AI. Pick something up.",
      heroHint: "DRAG THE OBJECTS \u00b7 CLICK TO OPEN",
      heroScroll: "SEE ALL THE WORK",

      threadsEyebrow: "CURRENTLY EXPLORING",
      threadsTitle: "The questions on my desk.",
      threadsNote: "Not conclusions. The loose threads I am pulling right now.",

      doorsEyebrow: "THREE DOORS",
      doorsTitle: "Same work, three ways in.",
      doorWorkTitle: "Work",
      doorWorkCopy: "The builds themselves \u2014 what I was trying to figure out, what I made, what it taught me.",
      doorWorkCta: "See the builds",
      doorAtlasTitle: "Practice Atlas",
      doorAtlasCopy: "The same work as a map \u2014 how the questions, experiments, and systems connect.",
      doorAtlasCta: "Enter the map",
      doorElsewhereTitle: "Elsewhere",
      doorElsewhereCopy: "Where the thinking gets published \u2014 open source, writing, audio, and talks.",
      doorElsewhereCta: "Follow the work",

      workEyebrow: "WORK",
      workTitle: "Each one started as a question.",
      workNote: "Not a feature list. What I was trying to figure out, what I made, and what it taught me.",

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
      footNavLabel: "GO TO",
      footNote: "Question \u2192 experiment \u2192 artifact \u2192 learning",

      aboutEyebrow: "ABOUT YI WANG",
      aboutTitle: "Product builder.<br>Human learning,<br>all the way down.",
      aboutP1: "I turn abstract questions into things people can play with, inspect, and use \u2014 across learning science, AI systems, product design, and interfaces.",
      aboutP2: "I have built at 0\u21921, 1\u2192100, and 100\u219210B+ scale. Now I am working on how learning science can become part of the systems we build with AI.",

      close: "CLOSE \u00d7",
      back: "BACK \u00d7",
      openObject: "OPEN +",
      labelFriction: "The friction",
      labelBuilt: "What I built",
      labelLearned: "What I learned",
      labelThread: "OPEN THREAD \u2197",
      permalink: "Link to this build",
      stateLive: "LIVE",
      statePreview: "PREVIEW",
      stateSource: "SOURCE",
      stateBuilding: "IN DEVELOPMENT",
      stateNotpublic: "NOT PUBLIC YET",
      viewSource: "View source",
      soon: "LINK COMING SOON",
      langLabel: "\u4e2d\u6587"
    },

    zh: {
      brandSub: "\u4e2a\u4eba\u5de5\u4f5c\u5ba4",
      benchKind: "\u5b9e\u9a8c",
      navWork: "\u4f5c\u54c1",
      navAtlas: "\u56fe\u8c31",
      navElsewhere: "\u5728\u522b\u5904",
      navAbout: "\u5173\u4e8e",
      skip: "\u8df3\u5230\u6b63\u6587",

      heroKicker: "\u4f60\u597d\uff0c\u6211\u662f Yi \u2726",
      heroLine1: "\u6211\u505a\u4e1c\u897f\uff0c",
      heroLine2: "\u662f\u4e3a\u4e86\u7406\u89e3",
      heroLine3: "\u4eba\u5982\u4f55",
      heroMark: "\u5b66\u4e60\u3002",
      heroSub: "\u5173\u4e8e AI \u4e0e\u5b66\u4e60\u7684\u4ea7\u54c1\u3001\u5b9e\u9a8c\u548c\u7cfb\u7edf\u3002\u968f\u4fbf\u62ff\u8d77\u4e00\u4e2a\u770b\u770b\u3002",
      heroHint: "\u62d6\u52a8\u8fd9\u4e9b\u7269\u4ef6 \u00b7 \u70b9\u51fb\u5c55\u5f00",
      heroScroll: "\u770b\u5168\u90e8\u4f5c\u54c1",

      threadsEyebrow: "\u6b63\u5728\u63a2\u7d22",
      threadsTitle: "\u684c\u4e0a\u8fd8\u6ca1\u6536\u8d77\u6765\u7684\u95ee\u9898\u3002",
      threadsNote: "\u4e0d\u662f\u7ed3\u8bba\u3002\u662f\u6211\u6b64\u523b\u6b63\u5728\u62c9\u7684\u51e0\u6839\u7ebf\u5934\u3002",

      doorsEyebrow: "\u4e09\u6249\u95e8",
      doorsTitle: "\u540c\u4e00\u6279\u5de5\u4f5c\uff0c\u4e09\u79cd\u8fdb\u53bb\u7684\u65b9\u5f0f\u3002",
      doorWorkTitle: "\u4f5c\u54c1",
      doorWorkCopy: "\u4f5c\u54c1\u672c\u8eab \u2014\u2014 \u6211\u5f53\u65f6\u60f3\u5f04\u660e\u767d\u4ec0\u4e48\u3001\u505a\u4e86\u4ec0\u4e48\u3001\u5b83\u6559\u4f1a\u4e86\u6211\u4ec0\u4e48\u3002",
      doorWorkCta: "\u770b\u8fd9\u4e9b\u4f5c\u54c1",
      doorAtlasTitle: "\u5b9e\u8df5\u56fe\u8c31",
      doorAtlasCopy: "\u540c\u6837\u7684\u5de5\u4f5c\uff0c\u6362\u6210\u4e00\u5f20\u5730\u56fe \u2014\u2014 \u95ee\u9898\u3001\u5b9e\u9a8c\u4e0e\u7cfb\u7edf\u4e4b\u95f4\u5982\u4f55\u76f8\u8fde\u3002",
      doorAtlasCta: "\u8fdb\u5165\u5730\u56fe",
      doorElsewhereTitle: "\u5728\u522b\u5904",
      doorElsewhereCopy: "\u601d\u8003\u88ab\u53d1\u5e03\u51fa\u53bb\u7684\u5730\u65b9 \u2014\u2014 \u5f00\u6e90\u3001\u5199\u4f5c\u3001\u97f3\u9891\u4e0e\u8bb2\u5ea7\u3002",
      doorElsewhereCta: "\u8ddf\u7740\u770b\u4e0b\u53bb",

      workEyebrow: "\u4f5c\u54c1",
      workTitle: "\u6bcf\u4e00\u4e2a\u90fd\u59cb\u4e8e\u4e00\u4e2a\u95ee\u9898\u3002",
      workNote: "\u4e0d\u662f\u529f\u80fd\u6e05\u5355\u3002\u662f\u6211\u5f53\u65f6\u60f3\u5f04\u660e\u767d\u4ec0\u4e48\u3001\u505a\u4e86\u4ec0\u4e48\u3001\u4ee5\u53ca\u5b83\u6559\u4f1a\u4e86\u6211\u4ec0\u4e48\u3002",

      smallEyebrow: "\u505a\u8fc7\u7684\u5c0f\u4e1c\u897f",
      smallTitle: "\u4e3a\u4e86\u770b\u6e05\u4e00\u4e2a\u95ee\u9898\u800c\u505a\u3002",
      smallNote: "\u4e0d\u662f\u4ea7\u54c1\u3002\u53ea\u662f\u56e0\u4e3a\u60f3\u770b\u89c1\u67d0\u6837\u4e1c\u897f\uff0c\u6240\u4ee5\u5f88\u5feb\u505a\u4e86\u51fa\u6765\u3002",

      systemsEyebrow: "\u7cfb\u7edf",
      systemsTitle: "\u522b\u4eba\u4e5f\u80fd\u7528\u7684\u90a3\u90e8\u5206\u3002",
      systemsNote: "\u5f53\u67d0\u6837\u4e1c\u897f\u88ab\u8bc1\u660e\u53ef\u4ee5\u590d\u7528\uff0c\u5b83\u5c31\u4e0d\u518d\u5c5e\u4e8e\u6211\uff0c\u800c\u662f\u8fdb\u5165\u5f00\u6e90\u3002",

      elsewhereEyebrow: "\u5728\u522b\u5904",
      elsewhereTitle: "\u540c\u4e00\u79cd\u597d\u5947\uff0c\u4e0d\u540c\u7684\u95e8\u3002",
      elsewhereNote: "\u5de5\u4f5c\u4e0d\u4f1a\u505c\u5728\u4ed3\u5e93\u91cc\u3002\u8fd9\u91cc\u662f\u5b83\u88ab\u53d1\u5e03\u3001\u88ab\u4e89\u8bba\u3001\u5e76\u88ab\u4f1a\u53cd\u9a73\u7684\u4eba\u68c0\u9a8c\u7684\u5730\u65b9\u3002",
      channelsEyebrow: "\u6e20\u9053",
      talksEyebrow: "\u8bb2\u5ea7\u4e0e\u6559\u5b66",
      talksTitle: "\u5728\u4eba\u9762\u524d\u88ab\u68c0\u9a8c\u8fc7\u3002",
      talksNote: "\u628a\u6559\u5b66\u5f53\u4f5c\u4e00\u79cd\u65b9\u6cd5\uff0c\u5728\u4f1a\u53cd\u9a73\u6211\u7684\u4eba\u9762\u524d\u68c0\u9a8c\u8fd9\u5957\u5b9e\u8df5\u3002",

      footEabEyebrow: "\u5f00\u6e90\u7684\u90a3\u90e8\u5206",
      footEabTitle: "Edu AI Builders",
      footEabCopy: "\u4e00\u5957\u5f00\u6e90\u7684\u6559\u5b66\u578b AI \u6784\u5efa\u6808\u3002\u7531\u6211\u53d1\u8d77\uff0c\u4f46\u4e0d\u53ea\u5c5e\u4e8e\u6211\u3002",
      footEabCta: "\u6253\u5f00\u8fd9\u5957\u6808",
      footNavLabel: "\u53bb\u54ea\u91cc",
      footNote: "\u95ee\u9898 \u2192 \u5b9e\u9a8c \u2192 \u4f5c\u54c1 \u2192 \u5b66\u5230\u7684\u4e1c\u897f",

      aboutEyebrow: "\u5173\u4e8e Yi Wang",
      aboutTitle: "\u4ea7\u54c1\u6784\u5efa\u8005\u3002<br>\u5173\u4e8e\u4eba\u5982\u4f55\u5b66\u4e60\uff0c<br>\u4e00\u8def\u505a\u5230\u5e95\u3002",
      aboutP1: "\u6211\u628a\u62bd\u8c61\u7684\u95ee\u9898\u53d8\u6210\u4eba\u4eec\u53ef\u4ee5\u73a9\u3001\u53ef\u4ee5\u68c0\u89c6\u3001\u53ef\u4ee5\u771f\u6b63\u4f7f\u7528\u7684\u4e1c\u897f \u2014\u2014 \u6a2a\u8de8\u5b66\u4e60\u79d1\u5b66\u3001AI \u7cfb\u7edf\u3001\u4ea7\u54c1\u8bbe\u8ba1\u4e0e\u4ea4\u4e92\u754c\u9762\u3002",
      aboutP2: "\u6211\u5728 0\u21921\u30011\u2192100 \u548c 100\u219210B+ \u7684\u5c3a\u5ea6\u4e0a\u90fd\u6784\u5efa\u8fc7\u3002\u73b0\u5728\u6211\u5728\u505a\u7684\uff0c\u662f\u8ba9\u5b66\u4e60\u79d1\u5b66\u771f\u6b63\u8fdb\u5165\u6211\u4eec\u7528 AI \u6784\u5efa\u7684\u7cfb\u7edf\u91cc\u3002",

      close: "\u5173\u95ed \u00d7",
      back: "\u8fd4\u56de \u00d7",
      openObject: "\u5c55\u5f00 +",
      labelFriction: "\u963b\u529b\u5728\u54ea",
      labelBuilt: "\u6211\u505a\u4e86\u4ec0\u4e48",
      labelLearned: "\u5b83\u6559\u4f1a\u6211\u7684",
      labelThread: "\u6253\u5f00\u8fd9\u6839\u7ebf \u2197",
      permalink: "\u590d\u5236\u8fd9\u4e2a\u4f5c\u54c1\u7684\u94fe\u63a5",
      stateLive: "\u5df2\u4e0a\u7ebf",
      statePreview: "\u9884\u89c8\u7248",
      stateSource: "\u6e90\u7801",
      stateBuilding: "\u5f00\u53d1\u4e2d",
      stateNotpublic: "\u5c1a\u672a\u516c\u5f00",
      viewSource: "\u67e5\u770b\u6e90\u7801",
      soon: "\u94fe\u63a5\u7a0d\u540e\u8865\u4e0a",
      langLabel: "EN"
    }
  },

  /* ---------- builds: the showcase ---------- */
  builds: [
    {
      id: "verso", index: "01", tone: "moss", artifact: "manuscript", title: "Verso",
      kind: { en: "DEEP WRITING", zh: "深度写作" },
      question: {
        en: "How can AI support deep writing without taking authorship away?",
        zh: "AI 如何支持深度写作，又不把作者身份拿走？"
      },
      friction: {
        en: "Most writing assistants replace the sentence and move on. The author loses the thread of their own argument, and there is no way to see what changed or why.",
        zh: "大多数写作助手直接替你把句子换掉就结束了。作者因此丢失了自己论证的线索，也没有办法看清到底改了什么、为什么改。"
      },
      built: {
        en: "A writing workspace that keeps context around the article, its structure, and past decisions. Article Map, Thinking Graph, history and search sit alongside the draft; brainstorming works by text or voice; every AI edit — full document or selection — is previewed and confirmed by the author.",
        zh: "一个写作工作空间，持续保有文章本身、它的结构以及过往决定的上下文。Article Map、Thinking Graph、历史与检索就在草稿旁边；可以用文字或语音展开构思；每一次 AI 修改 —— 无论全文还是选段 —— 都必须先预览，再由作者确认。"
      },
      learned: {
        en: "Authorship survives when change is visible and reversible. Bounded context plus a preview step turns out to matter more than a better generation.",
        zh: "只要改动是可见且可撤回的，作者身份就不会被夺走。有边界的上下文加上一个预览步骤，比更强的生成能力更重要。"
      },
      tags: [{ en: "writing", zh: "写作" }, { en: "article memory", zh: "文章记忆" }, { en: "authorship", zh: "作者身份" }],
      links: [{ label: { en: "Open Verso", zh: "打开 Verso" }, href: "https://www.writewithverso.com/dashboard", state: "live" }]
    },

    {
      id: "coach", index: "02", tone: "lilac", artifact: "throughline", title: "Coach Presence",
      kind: { en: "REFLECTIVE COACHING", zh: "反思型教练" },
      question: {
        en: "How can AI support reflection without replacing a coach's judgment?",
        zh: "AI 如何支持反思，又不取代教练本人的判断？"
      },
      friction: {
        en: "Coaching happens in the hour-long session. The other six days — where the plan is actually kept or dropped — the coach is not there and the method disappears with them.",
        zh: "教练发生在那一小时的会谈里。而真正决定计划被坚持还是被放弃的其余六天，教练不在场，方法也随之消失。"
      },
      built: {
        en: "A workspace in two halves — Coach Studio and Mentee Companion — carrying a coach's profile, teaching examples, and style forward through the week. A suggested plan becomes a confirmed commitment, then a reminder, then a reflection, with a connection code linking the two sides.",
        zh: "一个分成两半的工作空间 —— Coach Studio 与 Mentee Companion —— 把教练的档案、教学示例与风格延续到整周。建议的计划先变成被确认的承诺，再变成提醒，最后变成反思；两端由一个连接码相连。"
      },
      learned: {
        en: "The reusable thing is not the advice, it is the method. Continuity between sessions does more for a person than a smarter answer inside one.",
        zh: "可复用的不是建议，而是方法。会谈之间的连续性，对一个人的作用大过单次会谈里更聪明的回答。"
      },
      tags: [{ en: "reflection", zh: "反思" }, { en: "continuity", zh: "连续性" }, { en: "human judgment", zh: "人的判断" }],
      links: [{ label: { en: "Open Coach Presence", zh: "打开 Coach Presence" }, href: "https://coach-presence-rebuild.vercel.app/", state: "live" }]
    },

    {
      id: "omniverse", index: "03", tone: "blue", artifact: "textgraph", title: "Omniverse Studio",
      kind: { en: "RESEARCH SENSEMAKING", zh: "研究理解" },
      question: {
        en: "How can text, structure, and evidence stay connected?",
        zh: "文本、结构与证据，如何保持彼此相连？"
      },
      friction: {
        en: "Research thinking splits in two: the prose lives in a document, the structure lives in a diagram, and the moment either changes they stop agreeing with each other.",
        zh: "研究中的思考会一分为二：文字在文档里，结构在图里，只要任何一边一改，两者就不再一致了。"
      },
      built: {
        en: "A research workspace where interviews, readings, and thinking exist as both article and graph in a 1×2 / 2×2 text-and-canvas layout. Text → graph and graph → text both work, each with an AI preview, and every node stays traceable back to its evidence. A Research Assistant handles summary, graph generation, and reflection.",
        zh: "一个研究工作空间，访谈、阅读与思考同时以文章和图谱两种形态存在，采用 1×2 / 2×2 的文本 + 画布布局。文本 → 图谱与图谱 → 文本双向可用，各自都有 AI 预览，每个节点都可以追溯回它的证据。Research Assistant 负责摘要、图谱生成与反思。"
      },
      learned: {
        en: "Two representations of one idea only help if edits flow both ways. Otherwise the diagram quietly becomes a lie about the document.",
        zh: "同一个想法的两种表征，只有在编辑可以双向流动时才有帮助。否则那张图就会悄悄变成对文档的谎言。"
      },
      tags: [{ en: "research", zh: "研究" }, { en: "text ↔ graph", zh: "文本 ↔ 图谱" }, { en: "evidence", zh: "证据" }],
      links: [{ label: { en: "Open Omniverse Studio", zh: "打开 Omniverse Studio" }, href: "https://omniverse-git-codex-knowledge-workspace-v1-yipossibles-projects.vercel.app/studio", state: "preview" }]
    },

    {
      id: "tako", index: "04", tone: "peach", artifact: "artifactcard", title: "Tako",
      kind: { en: "ARTIFACT THINKING", zh: "作品化思考" },
      question: {
        en: "What happens when a conversation stops being ephemeral?",
        zh: "当一场对话不再转瞬即逝，会发生什么？"
      },
      friction: {
        en: "A good teaching conversation with AI produces real reasoning — and then the window closes. Nothing can be revised, nothing can be handed to someone else, nothing comes back as data.",
        zh: "和 AI 进行一场好的教学对话，会产生真实的推理 —— 然后窗口一关就没了。没有东西可以被修改，没有东西可以交给别人，也没有东西作为数据回流。"
      },
      built: {
        en: "A guided interface that turns dialogue into an editable artifact, and then into a shareable learning product that can collect real usage. Pedagogy becomes a reusable template across subjects, so the loop runs dialogue → artifact → edit → share → collect.",
        zh: "一个引导式界面，把对话变成一个可编辑的作品，再变成可以分发、能收集真实使用数据的学习产品。教学法在这里成为可跨学科复用的模板，于是形成一个闭环：对话 → 作品 → 修改 → 分发 → 回收数据。"
      },
      learned: {
        en: "AI becomes more useful when reasoning can leave the chat window and become an object people can inspect, revise, share, and keep working with.",
        zh: "当推理能够离开聊天窗口，成为一个人们可以检视、修改、分发并继续加工的对象时，AI 才真正变得更有用。"
      },
      tags: [{ en: "guided dialogue", zh: "引导式对话" }, { en: "artifacts", zh: "作品" }, { en: "teaching templates", zh: "教学模板" }],
      links: [{ label: null, href: null, state: "notpublic" }]
    },

    {
      id: "sensei", index: "05", tone: "butter", artifact: "filmstrip", title: "YouTube Sensei",
      kind: { en: "LANGUAGE LEARNING", zh: "语言学习" },
      question: {
        en: "How can authentic video become material a learner can actually work with?",
        zh: "真实的影片，如何变成学习者真正能用来练习的材料？"
      },
      friction: {
        en: "Authentic video is the best language material there is, and the least usable. A learner has a question, and no way to get from that question to the thirty seconds of footage that answers it.",
        zh: "真实影片是最好的语言材料，也是最难用的材料。学习者心里有一个问题，却没有办法从这个问题走到那真正回答它的三十秒画面。"
      },
      built: {
        en: "A tutor that starts from the learner's question, finds high-value clips, then uses the transcript, contextual explanation, a task, and cross-video recall to teach the expression. A global Sensei searches, locates subtitles, and remembers what has already been seen.",
        zh: "一个从学习者的问题出发的导师：先找到高价值的片段，再用字幕、情境化解释、任务，以及跨影片的回忆来教会那个表达。全局的 Sensei 负责检索、定位字幕，并记住之前已经看过什么。"
      },
      learned: {
        en: "Question first, content second. Retrieval across videos does more for retention than more explanation inside one.",
        zh: "先有问题，再有内容。跨影片的提取练习对记忆的作用，超过在单支影片里讲得更多。"
      },
      tags: [{ en: "context", zh: "情境" }, { en: "retrieval", zh: "提取练习" }, { en: "scaffolds", zh: "脚手架" }],
      links: [{ label: { en: "View source", zh: "查看源码" }, href: "https://github.com/edu-ai-builders/youtube-sensei-learn-extension", state: "source" }]
    }
  ],

  /* ---------- small things: quick builds, no case-study framing ---------- */
  smallThings: [
    {
      id: "pedagogy-map", artifact: "tiles", tone: "coral",
      title: { en: "Pedagogy Map", zh: "教学法地图" },
      note: {
        en: "Make teaching methods visible next to each other, so they can be compared instead of recited.",
        zh: "把教学方法并排放到可见的位置上，让它们可以被比较，而不只是被背诵。"
      }
    },
    {
      id: "paper-intervention", artifact: "pagesteps", tone: "moss",
      title: { en: "Paper → Intervention", zh: "论文 → 教学介入" },
      note: {
        en: "Take a research paper and come out the other side with an intervention someone could actually run.",
        zh: "从一篇研究论文进去，另一端出来的是一个真的可以被执行的教学介入。"
      }
    },
    {
      id: "history-timeline", artifact: "timeline", tone: "lilac",
      title: { en: "History Timeline", zh: "历史时间轴" },
      note: {
        en: "Make time something a learner can move through and manipulate, rather than a list of dates.",
        zh: "让时间变成学习者可以穿行、可以拨动的东西，而不是一串日期。"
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
        zh: "一个双语的、给人读的公开教育科技目录 —— 什么值得打开、收藏、改造或研究。"
      },
      href: "https://eduos-github-radar.vercel.app", state: "live"
    },
    {
      id: "eduos",
      title: "EduOS",
      note: {
        en: "A local-first AI environment built around access: capable workflows without VPNs, closed models, or expensive cloud infrastructure.",
        zh: "一个以「可及性」为出发点的 local-first AI 环境：没有 VPN、闭源模型或昂贵云基础设施时，依然能用上有能力的工作流。"
      },
      href: null, state: "building"
    },
    {
      id: "praxis",
      title: "Praxis Loom",
      note: {
        en: "Decompose papers, repos, products, and practice into design knowledge and constraints — then recombine them into new product ideas.",
        zh: "把论文、代码库、产品与实践拆解成设计知识与约束条件，再重新组合成新的产品想法。"
      },
      href: null, state: "building"
    }
  ],

  /* ---------- currently exploring ---------- */
  threads: [
    {
      id: "teaching", number: "01",
      short: { en: "Teaching AI<br>to teach", zh: "教 AI<br>怎么教" },
      title: { en: "Answers are not the same thing as teaching.", zh: "给出答案，和教学，不是一回事。" },
      copy: {
        en: "I am exploring what an AI system needs in order to notice difficulty, choose a scaffold, and help someone do the cognitive work — not merely produce more explanation.",
        zh: "我在探索：一个 AI 系统需要具备什么，才能察觉困难、选择合适的脚手架，并帮助一个人真正完成认知上的工作 —— 而不只是产出更多解释。"
      },
      questions: [
        { en: "What evidence of understanding is available?", zh: "有哪些关于理解的证据是可获得的？" },
        { en: "Which intervention is smallest but useful?", zh: "哪一个介入是最小但仍然有用的？" },
        { en: "When should the system wait?", zh: "系统什么时候应该按住不动？" }
      ]
    },
    {
      id: "models", number: "02",
      short: { en: "Executable<br>pedagogy", zh: "可执行的<br>教学法" },
      title: { en: "Can a teaching idea become something a system can run?", zh: "一个教学想法，能不能变成系统可以运行的东西？" },
      copy: {
        en: "Learning science often lives in papers and prose. I am interested in the representations that make a pedagogical model inspectable, configurable, and reusable inside a product.",
        zh: "学习科学常常只存在于论文和文字里。我关心的是：什么样的表征，能让一个教学模型在产品里变得可检视、可配置、可复用。"
      },
      questions: [
        { en: "What must stay human-readable?", zh: "哪些部分必须保持人可读？" },
        { en: "What becomes a template?", zh: "哪些部分应该变成模板？" },
        { en: "How do we keep context without making the model rigid?", zh: "如何保有上下文，又不让模型变得僵硬？" }
      ]
    },
    {
      id: "reliability", number: "03",
      short: { en: "AI that knows<br>when to pause", zh: "知道何时<br>该停下的 AI" },
      title: { en: "Powerful AI is useful only when people can trust it.", zh: "强大的 AI，只有在人能信任它时才是有用的。" },
      copy: {
        en: "In high-judgment contexts, reliability is not just whether an answer is correct. It includes visibility, reversibility, boundaries, and leaving space for human judgment.",
        zh: "在高判断力的场景里，可靠性不只是答案对不对。它还包含可见性、可撤回性、边界，以及为人的判断留出的空间。"
      },
      questions: [
        { en: "Can the user inspect what changed?", zh: "用户能不能看清到底改了什么？" },
        { en: "Can they reverse the action?", zh: "他们能不能把这个动作撤回？" },
        { en: "Does the system know when not to intervene?", zh: "系统知不知道什么时候不该介入？" }
      ]
    }
  ],

  /* ---------- elsewhere: href:null renders as a non-link ---------- */
  elsewhere: [
    {
      id: "github", size: "wide",
      channel: { en: "GITHUB / OPEN SOURCE", zh: "GITHUB / 开源" },
      label: { en: "edu-ai-builders", zh: "edu-ai-builders" },
      meta: { en: "Explore the code", zh: "看代码" },
      href: "https://github.com/edu-ai-builders"
    },
    {
      id: "xhs", size: "tall", signal: "~10K",
      channel: { en: "小红书 / VISUAL NOTES", zh: "小红书 / 图文笔记" },
      label: { en: "AI × learning,<br>in Chinese.", zh: "用中文讲<br>AI 与学习。" },
      meta: { en: "Read", zh: "去看看" },
      href: null
    },
    {
      id: "substack",
      channel: { en: "SUBSTACK / WRITING", zh: "SUBSTACK / 写作" },
      label: { en: "Mindful EdAI", zh: "Mindful EdAI" },
      meta: { en: "Read", zh: "去读" },
      href: "https://mindfuledai.substack.com/"
    },
    {
      id: "podcast",
      channel: { en: "中文播客 / AUDIO", zh: "中文播客 / 音频" },
      label: { en: "Conversations about<br>AI and learning", zh: "关于 AI 与学习<br>的对话" },
      meta: { en: "Listen", zh: "去听" },
      href: null
    },
    {
      id: "linkedin",
      channel: { en: "LINKEDIN / BACKGROUND", zh: "LINKEDIN / 履历" },
      label: { en: "Work and conversation", zh: "工作与交流" },
      meta: { en: "Connect", zh: "联系" },
      href: "https://linkedin.com/in/thisisyiwang"
    }
  ],

  /* ---------- talks: sourced from the Practice Atlas ("Columbia, Penn, JHU" / "EMBA lecture") ---------- */
  talks: [
    {
      id: "universities",
      venue: "Columbia \u00b7 Penn \u00b7 Johns Hopkins",
      note: {
        en: "Invited talks on AI and learning, given to people who work on education for a living.",
        zh: "\u5173\u4e8e AI \u4e0e\u5b66\u4e60\u7684\u53d7\u9080\u8bb2\u5ea7\uff0c\u542c\u4f17\u662f\u4ee5\u6559\u80b2\u4e3a\u4e1a\u7684\u4eba\u3002"
      }
    },
    {
      id: "emba",
      venue: { en: "EMBA lecture", zh: "EMBA \u8bb2\u5ea7" },
      note: {
        en: "The same practice put in front of operators, where the first question is always what it costs and whether it holds.",
        zh: "\u540c\u4e00\u5957\u5b9e\u8df5\u653e\u5230\u7ecf\u8425\u8005\u9762\u524d\uff0c\u90a3\u91cc\u7684\u7b2c\u4e00\u4e2a\u95ee\u9898\u6c38\u8fdc\u662f\uff1a\u5b83\u7684\u4ee3\u4ef7\u662f\u4ec0\u4e48\uff0c\u4ee5\u53ca\u5b83\u7ad9\u4e0d\u7ad9\u5f97\u4f4f\u3002"
      }
    }
  ],

  /* ---------- Edu AI Builders: the outbound door ---------- */
  eduAiBuildersUrl: null   /* Yi is sending this — fill in and it goes live */
};
