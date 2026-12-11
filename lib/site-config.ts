export const siteConfig = {
  name: "我的博客",
  tagline: "记录技术与生活",
  description: "一个安静的个人博客，记录技术实践、阅读思考与生活片段。",
  authorBio: "你好，我是这个博客的主人，喜欢写代码，也喜欢把想法认真写下来。",
  about: [
    "欢迎来到「我的博客」。这里是我记录技术实践、阅读思考和日常片段的地方。",
    "写博客对我来说是一种整理思路的方式。把零散的经验写清楚，既能帮到偶然路过的你，也能让未来的自己少走一点弯路。",
    "如果你对这里的内容感兴趣，欢迎通过下面的方式联系我。",
  ],
  contacts: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "邮箱", href: "mailto:hello@example.com" },
  ],
};

export type SiteConfig = typeof siteConfig;
