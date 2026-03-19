# 附录C 名词解释

本附录收录本书中出现的核心术语，按字母顺序排列。

---

### Chunk（文本块）
将长文档按固定大小切分后得到的文本片段。LightRAG 默认的 chunk 大小为 1200 tokens，相邻 chunk 之间有 100 tokens 的重叠区域以保持上下文连续性。

### Community（社区）
图谱中通过社区检测算法（如 Leiden 算法）识别出的密集连接子图。社区代表一组紧密相关的实体和关系，是 Global 查询模式的核心检索单元。

### Embedding（嵌入向量）
将文本转换为固定维度的数值向量，使语义相似的文本在向量空间中距离较近。LightRAG 使用 Embedding 实现对实体、关系和文本块的语义检索。

### Entity（实体）
知识图谱中的节点，代表现实世界中可唯一标识的对象，如人物、组织、技术概念、项目等。LightRAG 通过 LLM 从文本中自动抽取实体。

### Entity Extraction（实体抽取）
从非结构化文本中自动识别和提取实体的过程。LightRAG 使用 LLM + 精心设计的 Prompt 完成此任务。

### Exponential Backoff（指数退避）
一种重试策略，每次重试的等待时间呈指数增长（如 1s → 2s → 4s → 8s），常用于处理 API 限流场景。

### Faithfulness（忠实度）
RAG 评估指标之一，衡量生成的回答是否忠实于检索到的上下文，而非"编造"内容。

### Global Query（全局查询）
LightRAG 的查询模式之一。通过社区摘要提供全局视角，适合回答概括性、总结性问题。

### Graph Storage（图存储）
用于持久化知识图谱（节点和边）的存储后端。LightRAG 支持 NetworkX（内存）、Neo4j、ArangoDB 等后端。

### HNSW（Hierarchical Navigable Small World）
一种高效的近似最近邻搜索算法，被 Milvus、Qdrant、ChromaDB 等向量数据库广泛采用。查询时间复杂度为 O(log n)。

### Hybrid Query（混合查询）
LightRAG 的查询模式之一。同时执行 Local 和 Global 检索，合并两者的上下文后交给 LLM 生成答案。通常提供最全面的结果。

### Knowledge Graph（知识图谱）
由实体（节点）和关系（边）构成的图结构数据模型。LightRAG 从文档中自动构建知识图谱，并利用图的结构信息增强检索。

### Leiden Algorithm（Leiden 算法）
一种高效的社区检测算法，是 Louvain 算法的改进版。LightRAG 使用 Leiden 算法将知识图谱划分为多个社区。

### Local Query（局部查询）
LightRAG 的查询模式之一。从查询中识别实体，找到对应的图谱节点，扩展其局部子图作为上下文。适合回答实体关系相关的问题。

### LLM（Large Language Model，大语言模型）
基于 Transformer 架构训练的大规模语言模型，如 GPT-4、Claude 等。LightRAG 使用 LLM 完成实体抽取、关系抽取和答案生成等任务。

### MRR（Mean Reciprocal Rank，平均倒数排名）
信息检索评估指标，计算第一个正确结果排名位置的倒数的平均值。MRR = 1 表示第一个结果总是正确的。

### Naive Query（朴素查询）
LightRAG 的查询模式之一。仅使用向量相似度检索，不利用知识图谱。等价于传统 RAG 的检索方式。

### NDCG（Normalized Discounted Cumulative Gain，归一化折损累积增益）
信息检索评估指标，同时考虑检索结果的相关性和排序质量。排名越靠前的相关文档贡献越大。

### NanoVectorDB
LightRAG 内置的轻量级向量数据库实现，使用暴力搜索。适合小规模数据集和快速原型开发。

### Prompt Engineering（提示工程）
设计和优化 LLM 输入提示（Prompt）的技术。LightRAG 的实体抽取和关系抽取质量高度依赖 Prompt 的设计。

### QueryParam
LightRAG 中用于配置查询参数的类，包含查询模式（mode）、top_k、上下文 token 限制等设置。

### RAG（Retrieval-Augmented Generation，检索增强生成）
一种将外部知识检索与 LLM 生成相结合的技术范式。先检索相关文档，再将其作为上下文输入 LLM 生成答案。

### RAGAS（Retrieval Augmented Generation Assessment）
一个开源的 RAG 评估框架，提供 Faithfulness、Answer Relevancy、Context Precision、Context Recall 等自动化评估指标。

### Rate Limiting（速率限制）
API 服务对客户端请求频率的限制。当超过限制时，API 返回 429 状态码。LightRAG 通过信号量和指数退避来应对。

### Relation / Relationship（关系）
知识图谱中连接两个实体的有向边，表示实体间的某种关联。例如"张三 —[技术负责人]→ Project Alpha"。

### Semaphore（信号量）
一种并发控制原语，用于限制同时执行的异步操作数量。LightRAG 使用 `asyncio.Semaphore` 控制 LLM API 的并发调用数。

### Top-K
检索阶段返回的候选结果数量。K 值越大，召回率越高但上下文越长；K 值越小，精确度越高但可能遗漏相关信息。

### Upsert
"Update or Insert"的缩写，表示如果记录已存在则更新，否则插入新记录。LightRAG 在图存储和向量存储中广泛使用 upsert 操作以支持增量更新。

### Vector Storage（向量存储）
用于持久化和检索向量嵌入的存储后端。LightRAG 支持 NanoVectorDB、Milvus、Qdrant、ChromaDB 等后端。
