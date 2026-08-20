window.YI_BUILDS = {
  rooms: {
    home: { label: "THE FOYER", x: 1, y: 1 },
    now: { label: "THE QUESTION ROOM", x: 1, y: 0 },
    make: { label: "THE WORKSHOP", x: 0, y: 1 },
    think: { label: "THE THINKING ROOM", x: 2, y: 1 },
    share: { label: "THE SIGNAL ROOM", x: 1, y: 2 }
  },
  builds: [
    {
      id: "sensei",
      index: "BUILD / 01",
      title: "YouTube Sensei",
      type: "LANGUAGE LEARNING",
      question: "How can authentic video become material a learner can actually work with?",
      description: "A question-driven language tutor that turns clips and transcripts into context, retrieval practice, and a next learning action.",
      tags: ["context", "retrieval", "scaffolds"],
      link: "https://github.com/ywEdAi/AI-Youtube-sensei",
      cta: "View source",
      color: "blue"
    },
    {
      id: "tako",
      index: "BUILD / 02",
      title: "Tako",
      type: "ARTIFACT THINKING",
      question: "What happens when dialogue becomes an editable artifact?",
      description: "A guided interface that turns conversation into something a person can inspect, revise, share, and continue working with.",
      tags: ["guided dialogue", "artifacts", "templates"],
      link: "https://github.com/ywEdAi/tako",
      cta: "View source",
      color: "orange"
    },
    {
      id: "verso",
      index: "BUILD / 03",
      title: "Verso",
      type: "DEEP WRITING",
      question: "How can AI support deep writing without taking authorship away?",
      description: "A writing workspace built around bounded context, visible structure, and AI changes that remain reviewable by the author.",
      tags: ["writing", "context", "authorship"],
      link: "https://www.writewithverso.com/dashboard",
      cta: "Open Verso",
      color: "mint"
    },
    {
      id: "coach",
      index: "BUILD / 04",
      title: "Coach Presence",
      type: "REFLECTIVE COACHING",
      question: "How can AI support reflection without replacing a coach’s judgment?",
      description: "A workspace that carries a human coach’s methods into plans, check-ins, and reflection between live sessions.",
      tags: ["reflection", "continuity", "judgment"],
      link: "https://coach-presence-rebuild.vercel.app/",
      cta: "Open preview",
      color: "lilac"
    },
    {
      id: "omniverse",
      index: "BUILD / 05",
      title: "Omniverse Studio",
      type: "RESEARCH SENSEMAKING",
      question: "How can text, structure, and evidence remain connected?",
      description: "A research workspace where articles, visual structure, evidence, and reflection can remain mutually editable.",
      tags: ["research", "text ↔ graph", "evidence"],
      link: "https://omniverse-git-codex-knowledge-workspace-v1-yipossibles-projects.vercel.app/studio",
      cta: "Open preview",
      color: "yellow"
    }
  ],
  threads: {
    teaching: {
      number: "THREAD 01 / TEACHING AI TO TEACH",
      title: "Answers are not the same thing as teaching.",
      copy: "I am exploring what an AI system needs in order to notice difficulty, choose a scaffold, and help someone do the cognitive work—not merely produce more explanation.",
      questions: ["What evidence of understanding is available?", "Which intervention is smallest but useful?", "When should the system wait?"]
    },
    models: {
      number: "THREAD 02 / EXECUTABLE PEDAGOGY",
      title: "Can a teaching idea become something a system can run?",
      copy: "Learning science often lives in papers and prose. I am interested in the representations that make a pedagogical model inspectable, configurable, and reusable in a product.",
      questions: ["What must stay human-readable?", "What becomes a template?", "How do we keep context without making the model rigid?"]
    },
    reliability: {
      number: "THREAD 03 / RELIABILITY",
      title: "Powerful AI is useful only when people can trust it.",
      copy: "In high-judgment contexts, reliability is not just whether an answer is correct. It includes visibility, reversibility, boundaries, and space for human judgment.",
      questions: ["Can the user inspect what changed?", "Can they reverse the action?", "Does the system know when not to intervene?"]
    }
  }
};
