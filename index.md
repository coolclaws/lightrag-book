---
layout: home

hero:
  name: LightRAG 源码解析
  text: 简单快速的图谱增强检索生成
  tagline: EMNLP 2025 最佳论文系统实现深度剖析
  image:
    src: /logo.png
    alt: LightRAG
  actions:
    - theme: brand
      text: 开始阅读
      link: /chapters/01
    - theme: alt
      text: GitHub
      link: https://github.com/HKUDS/LightRAG

features:
  - icon:
      src: /icons/graph.svg
    title: 图谱增强
    details: 将知识图谱融入 RAG 流程，通过实体和关系构建结构化知识表示，显著提升检索精度与上下文质量。
  - icon:
      src: /icons/search.svg
    title: 多查询模式
    details: 支持 Naive、Local、Global、Hybrid 四种查询模式，覆盖从简单语义匹配到全局图谱推理的完整检索光谱。
  - icon:
      src: /icons/lightning.svg
    title: 轻量高效
    details: 轻量级设计，无需重量级基础设施即可运行。增量更新机制避免重复计算，大幅降低索引构建成本。
  - icon:
      src: /icons/llm.svg
    title: LLM 无关
    details: 统一的模型接口抽象层支持 OpenAI、Ollama 等多种后端，让你自由选择最适合的语言模型。
---
