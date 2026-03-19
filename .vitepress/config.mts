import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'LightRAG 源码解析',
  description: '简单快速的图谱增强检索生成——EMNLP 2025 最佳论文系统实现深度剖析',
  lang: 'zh-CN',
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', href: '/logo.png' }],
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'LightRAG 源码解析',

    nav: [
      { text: '首页', link: '/' },
      { text: '目录', link: '/contents' },
      { text: '开始阅读', link: '/chapters/01' },
      { text: '附录', link: '/chapters/appendix-a' },
    ],

    sidebar: [
      {
        text: '正文',
        items: [
          { text: '第1章 项目概览：为什么 RAG 需要图谱', link: '/chapters/01' },
          { text: '第2章 Repo 结构与系统架构', link: '/chapters/02' },
          { text: '第3章 核心概念：实体、关系、图谱', link: '/chapters/03' },
          { text: '第4章 文档插入 Pipeline', link: '/chapters/04' },
          { text: '第5章 实体抽取', link: '/chapters/05' },
          { text: '第6章 关系抽取与图谱构建', link: '/chapters/06' },
          { text: '第7章 知识图谱存储', link: '/chapters/07' },
          { text: '第8章 向量存储集成', link: '/chapters/08' },
          { text: '第9章 查询模式总览', link: '/chapters/09' },
          { text: '第10章 Local 检索', link: '/chapters/10' },
          { text: '第11章 Global 检索', link: '/chapters/11' },
          { text: '第12章 Hybrid 检索', link: '/chapters/12' },
          { text: '第13章 LLM 接口抽象', link: '/chapters/13' },
          { text: '第14章 增量更新机制', link: '/chapters/14' },
          { text: '第15章 缓存策略', link: '/chapters/15' },
          { text: '第16章 异步处理架构', link: '/chapters/16' },
          { text: '第17章 REST API 服务', link: '/chapters/17' },
          { text: '第18章 性能优化', link: '/chapters/18' },
          { text: '第19章 评估框架', link: '/chapters/19' },
          { text: '第20章 与主流框架集成', link: '/chapters/20' },
        ],
      },
      {
        text: '附录',
        items: [
          { text: '附录A 推荐阅读路径', link: '/chapters/appendix-a' },
          { text: '附录B 查询模式对比速查', link: '/chapters/appendix-b' },
          { text: '附录C 名词解释', link: '/chapters/appendix-c' },
        ],
      },
    ],

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一章',
      next: '下一章',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/HKUDS/LightRAG' },
    ],

    footer: {
      message: '基于 LightRAG 开源项目的源码解析',
      copyright: 'Copyright © 2025',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '未找到结果',
            resetButtonTitle: '清除搜索',
            footer: { selectText: '选择', navigateText: '导航', closeText: '关闭' },
          },
        },
      },
    },
  },
})
