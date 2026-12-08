// 113 學年度 新北市公立高級中等學校教師聯合甄選：資訊科技科（40 題，每題 2.5 分，共 100 分）
// 題目來源：阿摩線上測驗（試卷 #119750）公開題目；標準答案與詳解由系統逐題推導驗證
window.NTPC_HS_113_QUESTIONS = [
  {
    id: 1,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "前端網頁語言",
    question: "下列哪個不是一個常用在前端網頁設計的語言？",
    options: { A: "CSS", B: "HTML", C: "SQL", D: "JavaScript" },
    answer: "C",
    explanation: "HTML（結構）、CSS（樣式）與 JavaScript（互動）為前端網頁開發三大核心技術；SQL 為後端關聯式資料庫查詢語言，非前端網頁語言。",
    keyPoint: "前端三巨頭：HTML、CSS、JavaScript；SQL 用於後端資料庫查詢。"
  },
  {
    id: 2,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    isBonus: true,
    topic: "AIoT 邊緣運算（官方送分題）",
    question: "【官方刪除／送分】在 AIoT 中，「edge computing」的概念是什麼？",
    options: {
      A: "在物聯網設備上執行數據處理和分析",
      B: "在網路連接點執行數據處理和分析",
      C: "在網路線執行數據處理和分析",
      D: "在雲端中心執行數據處理和分析"
    },
    answer: "A",
    explanation: "邊緣運算（Edge Computing）涵蓋靠近資料來源的終端物聯網設備（A）與網路邊緣閘道／連接點（B）執行就近即時運算分析。因 (A)(B) 皆屬廣義邊緣運算範疇，官方已公告本題刪除送分（系統作答任選皆計分）。",
    keyPoint: "Edge Computing 泛指在終端設備或鄰近網路邊緣節點即時處理資料（本題官方送分）。"
  },
  {
    id: 3,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "無線網路安全標準",
    question: "下列何者為 Wi-Fi 通訊的安全標準？",
    options: { A: "WPA", B: "TLS", C: "SSL", D: "HTTPS" },
    answer: "A",
    explanation: "WPA / WPA2 / WPA3（Wi-Fi Protected Access）是專為 Wi-Fi（IEEE 802.11）無線網路設計的安全加密認證標準；SSL/TLS 與 HTTPS 屬傳輸／應用層安全協定。",
    keyPoint: "Wi-Fi 安全演進：WEP → WPA → WPA2（AES）→ WPA3。"
  },
  {
    id: 4,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "線性與非線性資料結構",
    question: "下列何者不是線性資料結構？",
    options: { A: "Queue", B: "Stack", C: "Tree", D: "Singly Linked List" },
    answer: "C",
    explanation: "樹（Tree）與圖（Graph）屬於階層式或網狀的「非線性資料結構」；陣列、Queue、Stack 與 Linked List 皆為元素一對一排列的線性資料結構。",
    keyPoint: "非線性資料結構代表：Tree（樹）、Graph（圖）。"
  },
  {
    id: 5,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "NoSQL 資料庫",
    question: "請問資料庫理論中，下列何者是 NoSQL 的縮寫？",
    options: {
      A: "Not only SQL",
      B: "Non-sequential Query Language",
      C: "No Sequel",
      D: "Non-standard Query Language"
    },
    answer: "A",
    explanation: "NoSQL 代表「Not Only SQL（不僅僅是 SQL）」，泛指非關聯式、具高擴充性與彈性綱要的資料庫（如文件型 MongoDB、鍵值型 Redis、圖形型 Neo4j）。",
    keyPoint: "NoSQL ＝ Not Only SQL。"
  },
  {
    id: 6,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "資訊倫理與隱私權",
    question: "在資訊倫理中，下列何者是隱私權的核心概念？",
    options: { A: "資料安全性", B: "資料擁有權", C: "資料授權", D: "資料共用" },
    answer: "B",
    explanation: "資訊倫理中，隱私權（Privacy）的核心在於個人對自身資料的自主擁有與控制權（資料擁有權，決定何時、如何及向誰揭露個人資訊），而非單純的系統防駭（安全性）或資料共享。",
    keyPoint: "隱私權核心＝個人對自身資料的自主擁有與控制權。"
  },
  {
    id: 7,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "C++ 物件導向語法",
    question: "在 C++ 中，下列何者是用於建立類別的指令？",
    options: { A: "new", B: "class", C: "object", D: "struct" },
    answer: "B",
    explanation: "C++ 中使用關鍵字 `class` 定義物件導向類別（預設成員為 private）；`new` 用於動態配置記憶體配置物件實體。",
    keyPoint: "C++ 定義類別關鍵字：`class`。"
  },
  {
    id: 8,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "資料完整性保護技術",
    question: "下列何者是用於確保資料完整性的技術？",
    options: { A: "防火牆", B: "防病毒軟件", C: "虛擬私人網路", D: "加密函數" },
    answer: "D",
    explanation: "密碼學中的加密雜湊函數（Cryptographic Hash Function，如 SHA-256）與數位簽章／MAC 驗證碼是確保資料在傳輸或儲存中未被竄改（完整性）的核心技術。",
    keyPoint: "確保資料完整性核心技術：密碼學雜湊／加密驗證函數與數位簽章。"
  },
  {
    id: 9,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "運算思維目的",
    question: "下列何者是運算思維的主要目的之一？",
    options: { A: "解決問題", B: "學習程式語言", C: "學習運算之知識", D: "分析數據" },
    answer: "A",
    explanation: "運算思維（Computational Thinking）的核心目標是運用問題分解、規律辨識、抽象化與演算法設計，將複雜問題轉化為可被電腦或系統化步驟「解決問題」的方案，學習程式語言僅為實踐工具之一。",
    keyPoint: "運算思維的終極目標＝系統化地「解決問題」。"
  },
  {
    id: 10,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "資料庫交易 ACID",
    question: "關聯式資料庫交易的四大特性是 ACID，其中下列何者為不正確之描述？",
    options: {
      A: "A 為原子性（Atomicity）",
      B: "C 為一致性（Consistency）",
      C: "I 為隔離性（Isolation）",
      D: "D 為揭露性（Disclose）"
    },
    answer: "D",
    explanation: "ACID 中的 D 代表「持久性（Durability）」，確保交易一旦提交（Commit），其變更即永久寫入資料庫不因當機而遺失，並非揭露性（Disclose）。",
    keyPoint: "ACID：Atomicity（原子性）、Consistency（一致性）、Isolation（隔離性）、Durability（持久性）。"
  },
  {
    id: 11,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "關聯式代數原始運算",
    question: "下列何者是關聯式代數的原始運算 (Primitive Operation)？",
    options: {
      A: "交集運算 (Intersection Operation)",
      B: "合併運算 (Join Operation)",
      C: "除法運算 (Division Operation)",
      D: "差集運算 (Difference Operation)"
    },
    answer: "D",
    explanation: "關聯式代數的五個基本原始運算（Primitive Operations）為：選擇（σ）、投影（π）、聯集（∪）、差集（−）與卡氏積（×）。交集（R − (R − S)）、合併（Join）與除法（Division）皆可由這五種原始運算組合推導而出。",
    keyPoint: "關聯代數五大原始運算：選擇、投影、聯集、差集、卡氏積。"
  },
  {
    id: 12,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "資料結構搜尋複雜度",
    question: "下列何者在資料結構中找尋資料之操作時間複雜度平均情況為 O(1) 可完成？",
    options: { A: "Heap", B: "Linked List", C: "Hash Table", D: "Ordered Binary Tree" },
    answer: "C",
    explanation: "雜湊表（Hash Table）透過雜湊函數直接將鍵值映射至陣列索引位置，平均搜尋、插入與刪除時間複雜度皆為 O(1)。",
    keyPoint: "平均搜尋 O(1)＝Hash Table；平衡二元搜尋樹＝O(log n)；鏈結串列＝O(n)。"
  },
  {
    id: 13,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "Python 圖形深度優先搜尋",
    question: "下列 Python 程式碼片段產生什麼結果？",
    codeLang: "python",
    code: "def dfs(graph, start, visited=None):\n    if visited is None:\n        visited = set()\n    visited.add(start)\n    for neighbor in graph[start]:\n        if neighbor not in visited:\n            dfs(graph, neighbor, visited)\n    return visited\n\nprint(dfs(graph, 'A'))",
    options: {
      A: "節點 'A' 的所有鄰居",
      B: "節點 'A' 可以到達的所有節點",
      C: "圖中所有的節點",
      D: "節點 'A' 及其直接鄰居"
    },
    answer: "B",
    explanation: "此函式從起點 'A' 出發執行遞迴深度優先搜尋（DFS），將沿途可到達的每個節點加入 visited 集合並回傳。若圖形非連通（有孤立元件），不會包含無法從 'A' 抵達的節點，故最精確的描述為 (B) 節點 'A' 可以到達的所有節點。",
    keyPoint: "從單一起點執行 DFS/BFS，回傳的是該起點「可達（Reachable）」的所有節點集合。"
  },
  {
    id: 14,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "排序演算法穩定性",
    question: "下列何者不是穩定的排序演算法？",
    options: { A: "Insertion Sort", B: "Merge Sort", C: "Bubble Sort", D: "Quick Sort" },
    answer: "D",
    explanation: "快速排序（Quick Sort）在 Partition 分區交換元素時可能跨過相同鍵值元素，破壞原本的相對次序，屬於非穩定排序；插入、合併與氣泡排序皆為穩定排序。",
    keyPoint: "非穩定排序：Quick Sort、Selection Sort、Heap Sort、Shell Sort。"
  },
  {
    id: 15,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "BFS 時間複雜度",
    question: "下列何者是廣度優先搜尋 (Breadth-first search) 演算法的平均時間複雜度？（其中 |V| 是圖形的節點數，|E| 是圖形的邊數）",
    options: { A: "O(|V|)", B: "O(|V|²)", C: "O(|V| + |E|)", D: "O(|V| log|E|)" },
    answer: "C",
    explanation: "使用相鄰串列（Adjacency List）表示圖形時，BFS（與 DFS）每個節點最多進出佇列一次、每條邊最多檢查一次（無向圖兩次），故時間複雜度為 O(|V| + |E|)。",
    keyPoint: "相鄰串列下 BFS 與 DFS 時間複雜度皆為 O(|V| + |E|)。"
  },
  {
    id: 16,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "生成對抗網路 GAN",
    question: "生成式對抗網絡（GAN）是一種生成式人工智慧模型，它由下列哪兩部分組成？",
    options: {
      A: "Encoder 和 Decoder",
      B: "Discriminator 和 Generator",
      C: "Reinforcement Agent 和 Environment",
      D: "Supervisor 和 Learner"
    },
    answer: "B",
    explanation: "GAN 由生成器（Generator，負責偽造逼真樣本）與判別器（Discriminator，負責分辨真偽）兩者相互對抗博弈訓練而成。",
    keyPoint: "GAN 兩大網路：Generator（生成器）vs. Discriminator（判別器）。"
  },
  {
    id: 17,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "ChatGPT 模型架構",
    question: "ChatGPT 使用了下列何者的神經網絡結構？",
    options: {
      A: "卷積神經網絡（CNN）",
      B: "遞歸神經網絡（RNN）",
      C: "長短期記憶網絡（LSTM）",
      D: "轉換器（Transformer）"
    },
    answer: "D",
    explanation: "ChatGPT 基於 GPT（Generative Pre-trained Transformer）系列大型語言模型，核心採用 Transformer 架構與自注意力機制（Self-Attention）。",
    keyPoint: "GPT 的 T 即為 Transformer（轉換器）。"
  },
  {
    id: 18,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "AI 情感分析教育應用",
    question: "下列何者為人工智慧的情感分析技術應用在教育中主要的目的？",
    options: {
      A: "評估教學效果",
      B: "提高學生學習動機",
      C: "識別學生情緒",
      D: "監控學生社交互動情況"
    },
    answer: "C",
    explanation: "情感分析（Sentiment / Emotion Analysis）技術透過分析學生的文字回饋、語音語調或臉部表情，最直接的核心目的即為識別學生的學習情緒與正向／負向態度（如困惑、挫敗、投入），以利教師適時介入輔導。",
    keyPoint: "情感分析（Sentiment Analysis）的核心任務＝識別情緒與情感極性。"
  },
  {
    id: 19,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "位址解析協定 ARP",
    question: "下列何者通訊協議在網路管理中用於在網路上定位特定 IP 地址的實體位置 (Physical Address) 轉換？",
    options: {
      A: "ARP (Address Resolution Protocol)",
      B: "IP (Internet Protocol)",
      C: "DNS (Domain Name System)",
      D: "DHCP (Dynamic Host Configuration Protocol)"
    },
    answer: "A",
    explanation: "ARP（位址解析協定）透過區域網路廣播查詢指定 IPv4 位址所對應的硬體實體位址（MAC Address）。",
    keyPoint: "ARP＝將 IP 位址解析為實體 MAC 位址。"
  },
  {
    id: 20,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "作業系統死結與飢餓",
    question: "在作業系統中，飢餓和死結都是資源管理問題。請問以下哪一個描述正確區分了飢餓和死結？",
    options: {
      A: "飢餓是指系統中所有的進程都無法獲得必要的資源來進行，而死結是指至少有一個進程獲得了所需資源",
      B: "死結是指一個或多個進程在等待彼此釋放資源，從而無法繼續執行；而飢餓則可能因為資源分配不公而導致某些進程長時間得不到資源",
      C: "飢餓是由於進程優先級配置錯誤導致的，而死結是因為進程之間的相互依賴",
      D: "死結是指進程無法獲得運行所需的任何資源，而飢餓是指所有進程都能獲得部分但不是全部的所需資源"
    },
    answer: "B",
    explanation: "死結（Deadlock）是循環互等造成永久卡死；飢餓（Starvation）是排程策略或資源分配不公（如低優先權行程長期被高優先權插隊）導致特定行程無限期延遲（可透過老化 Aging 機制解決）。故 (B) 最正確。",
    keyPoint: "死結＝互相等待永久停擺；飢餓＝分配不公長期拿不到資源（可用 Aging 解決）。"
  },
  {
    id: 21,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "機器學習演算法分類",
    question: "下列何者不屬於監督式學習演算法？",
    options: {
      A: "支援向量機(SVM)",
      B: "K-最近鄰居法(KNN)",
      C: "階層分群法(Hierarchical clustering)",
      D: "決策樹(Decision tree)"
    },
    answer: "C",
    explanation: "階層分群法（Hierarchical Clustering）與 K-means 同屬「非監督式學習」，不須預先標註標籤即可依相似度分群；SVM、KNN 與決策樹皆屬監督式學習。",
    keyPoint: "分群（Clustering：K-means、階層分群）＝非監督式學習。"
  },
  {
    id: 22,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "霍夫曼編碼建樹",
    question: "以「霍夫曼編碼」依據下表字母頻率（A:17, B:12, C:12, D:27, E:32）產生每個字母的二進位碼（依標準慣例：權重較小置左編 0、較大置右編 1），以下各項敘述何者正確？",
    customGraphic: "ntpc_hs113_q22",
    options: {
      A: "字母 A 編碼為 11",
      B: "字母 B 編碼為 010",
      C: "字母 C 編碼為 10",
      D: "字母 E 編碼為 00"
    },
    answer: "B",
    explanation: "依權重小左(0)、大右(1)逐步合併：(1) B(12)+C(12)=BC(24)；(2) A(17)+BC(24)=A_BC(41)；(3) D(27)+E(32)=DE(59)；(4) A_BC(41)+DE(59)=100。讀出各碼：A=00、B=010、C=011、D=10、E=11。故僅 (B) 正確。",
    keyPoint: "標準霍夫曼建樹（小左 0、大右 1）：A=00, B=010, C=011, D=10, E=11。"
  },
  {
    id: 23,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "二元樹走訪還原",
    question: "有一個二元樹，若其「後序」(postorder) 遍歷結果為 EFCHGDBA，「中序」(inorder) 遍歷結果為 EFCABHDG，則「前序」(preorder) 遍歷結果是什麼？",
    options: { A: "ABCDEFGH", B: "ABHDEFGC", C: "ACFEBHDG", D: "ACFEBDHG" },
    answer: "D",
    explanation: "後序最末為根 A；中序切分為左子樹 EFC（後序 EFC → 根 C → 左子 F → 左子 E，前序為 CFE）與右子樹 BHDG（後序 HGDB → 根 B → 右子樹 HDG、後序 HGD → 根 D、左 H 右 G，前序為 BDHG）。合併根＋左＋右得前序 ACFEBDHG。",
    keyPoint: "後序最末找根、中序分左右：A + (CFE) + (BDHG) = ACFEBDHG。"
  },
  {
    id: 24,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "選擇排序法追蹤（由大到小）",
    question: "若要以「選擇排序法」，將數列資料 22、35、62、15、47 由大到小依序排列，請問在第二次循環結束後 (Pass 2)，數列排列的狀況為何？",
    options: {
      A: "62、47、22、35、15",
      B: "62、47、35、22、15",
      C: "62、47、22、15、35",
      D: "15、62、22、47、35"
    },
    answer: "C",
    explanation: "原始：22, 35, 62, 15, 47。Pass 1：找最大值 62 與第 1 位 22 交換 → 62, 35, 22, 15, 47。Pass 2：於剩餘 [35, 22, 15, 47] 找最大值 47 與第 2 位 35 交換 → 62, 47, 22, 15, 35。",
    keyPoint: "由大到小選擇排序：每輪找剩餘最大值與當前首位交換。"
  },
  {
    id: 25,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "排序演算法原理",
    question: "有一從小排到大的排序演算法：從「未排序」數列最前方取出一個元素，與「已排序」數列由後往前比較，將較大的元素往後移一格空出適當位置插入。這是哪一種排序法？",
    options: { A: "插入排序法", B: "合併排序法", C: "快速排序法", D: "氣泡排序法" },
    answer: "A",
    explanation: "如同整理撲克牌，每次取一張新牌並將已排序手牌中較大者右移後插入正確位置，正是插入排序法（Insertion Sort）。",
    keyPoint: "取未排序首位、於已排序區往後挪位插入＝插入排序法（Insertion Sort）。"
  },
  {
    id: 26,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "位元邏輯運算",
    question: "如果要將 10111101 變成 11110000，請問應該跟 01001101 進行哪一種邏輯運算？",
    options: { A: "AND", B: "OR", C: "NOT", D: "XOR" },
    answer: "D",
    explanation: "逐位檢驗 XOR（相同為 0、相異為 1）：10111101 XOR 01001101 = 11110000，完全吻合。",
    keyPoint: "XOR 特性：與 1 做 XOR 會反轉位元、與 0 做 XOR 保持不變。"
  },
  {
    id: 27,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "快速排序法第一階段追蹤",
    question: "將陣列 10 筆資料 26, 5, 37, 1, 61, 11, 59, 15, 48, 19 以「快速排序法」(Quick Sort) 由小排到大，並以第一筆 (26) 為比較基準 (Pivot)，則第一階段排序 (Partition) 的結果為下列何者？",
    options: {
      A: "26,5,19,1,15,11,59,61,48,37",
      B: "26,5,19,1,15,11,59,37,48,61",
      C: "26,5,19,1,15,11,37,48,59,61",
      D: "11,5,19,1,15,26,59,61,48,37"
    },
    answer: "D",
    explanation: "依經典雙指標快速排序（Pivot=26）：(1) 左找 >26 得 37、右找 <26 得 19，交換 → 26, 5, 19, 1, 61, 11, 59, 15, 48, 37；(2) 左找得 61、右找得 15，交換 → 26, 5, 19, 1, 15, 11, 59, 61, 48, 37；(3) 左找得 59(idx 6)、右找得 11(idx 5)，指標交錯，將 Pivot 26 與右指標 11 交換 → 11, 5, 19, 1, 15, 26, 59, 61, 48, 37。",
    keyPoint: "快速排序第一輪結束時，基準值 26 必歸位至中間（左側皆 <26、右側皆 >26）。"
  },
  {
    id: 28,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "資料庫正規化與反正規化",
    question: "有關反正規化與正規化的關係，下列敘述何者正確？",
    options: {
      A: "反正規化是執行運算 SELECT",
      B: "反正規化是執行運算 JOIN",
      C: "正規化是執行運算 SELECT",
      D: "正規化是執行運算 JOIN"
    },
    answer: "B",
    explanation: "正規化是將大表透過投影（PROJECT）拆分為多個小表以降低冗餘；反正規化（Denormalization）則是為了提升查詢效能，將拆分的資料表重新執行合併運算（JOIN）合回較少資料表。",
    keyPoint: "正規化＝拆表（PROJECT）；反正規化＝合表（JOIN）以空間換取查詢速度。"
  },
  {
    id: 29,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "CIDR 子網路判別",
    question: "假設有一個 IP 位址為 192.168.10.80/29，請問以下哪個 IP 位址不在同一個子網路中？",
    options: {
      A: "192.168.10.92",
      B: "192.168.10.87",
      C: "192.168.10.85",
      D: "192.168.10.82"
    },
    answer: "A",
    explanation: "/29 的主機位元為 32 - 29 = 3 bits，每個子網段包含 2³ = 8 個 IP。從 192.168.10.80 開始的網段範圍為 .80 ~ .87（.80 為網路位址、.87 為廣播位址），故 192.168.10.92 不在此子網路內。",
    keyPoint: "/29 區塊大小 = 8，.80/29 網段為 .80 ~ .87。"
  },
  {
    id: 30,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "do-while 迴圈追蹤",
    question: "以下虛擬碼代表一個 do-while 迴圈，請問 statement 被執行幾次？迴圈離開時 i 的值為何？",
    codeLang: "c",
    code: "i = 1;\nsum = 0;\ndo {\n    statement;\n    sum = sum + i;\n    i = i + 1;\n} while (i <= 5);",
    options: {
      A: "statement 被執行 5 次，迴圈離開時 i 的值為 5",
      B: "statement 被執行 5 次，迴圈離開時 i 的值為 6",
      C: "statement 被執行 4 次，迴圈離開時 i 的值為 5",
      D: "statement 被執行 4 次，迴圈離開時 i 的值為 6"
    },
    answer: "B",
    explanation: "i 依序為 1, 2, 3, 4, 5 時各執行一次 statement（共 5 次）；當第 5 次執行完後 i = i + 1 變為 6，檢查 while (6 <= 5) 不成立而離開迴圈，此時 i = 6。",
    keyPoint: "i=1..5 執行 5 次，離開迴圈時因已執行最後一次 i=i+1，故 i = 6。"
  },
  {
    id: 31,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "八進位轉十六進位",
    question: "將八進位數字 436.7 轉換成十六進位後應為下列何者？",
    options: { A: "286.875", B: "FF.F", C: "11E.7", D: "11E.E" },
    answer: "D",
    explanation: "先轉二進位（每位八進位 3 bits）：4(100) 3(011) 6(110) . 7(111) = 100011110.111₂。以小數點向兩側每 4 位分組補零：0001(1) 0001(1) 1110(E) . 1110(E) = 11E.E₁₆。",
    keyPoint: "八轉十六透過二進位橋接（3-bit 展開 → 4-bit 分組）；小數 .7₈ = .1110₂ = .E₁₆。"
  },
  {
    id: 32,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "作業系統程序狀態",
    question: "正在從鍵盤讀入資料，表示 Process 處於什麼狀態？",
    options: {
      A: "就緒狀態（Ready）",
      B: "運行狀態（Running）",
      C: "等待狀態（Waiting）",
      D: "新建狀態（New）"
    },
    answer: "C",
    explanation: "鍵盤輸入屬於慢速 I/O 操作，行程在等待使用者按鍵輸入完成前無法繼續占用 CPU，會進入等待／阻塞狀態（Waiting / Blocked）。",
    keyPoint: "等待鍵盤、磁碟或網路 I/O 完成＝等待狀態（Waiting / Blocked）。"
  },
  {
    id: 33,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "創用 CC 授權標章",
    question: "下列何者為創用 CC 之「禁止改作 (ND)」標章？",
    customGraphic: "ntpc_hs113_q33",
    options: {
      A: "人形圖示（姓名標示 BY）",
      B: "斜線金錢符號（非商業性 NC）",
      C: "等號圖示（禁止改作 ND）",
      D: "逆時針圓形箭頭（相同方式分享 SA）"
    },
    answer: "C",
    explanation: "創用 CC 四大核心圖示：(A) 人形為 BY（姓名標示）；(B) 劃掉的 $ 為 NC（非商業性）；(C) 等號「＝」象徵作品必須保持原樣不得更改，即為 ND（禁止改作）；(D) 循環箭頭為 SA（相同方式分享）。",
    keyPoint: "等號「＝」＝保持原樣不可更改＝ND（禁止改作）。"
  },
  {
    id: 34,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "C 語言迴圈次數追蹤",
    question: "請問以下重複結構，「statement;」這段將會被執行了幾次？",
    codeLang: "c",
    code: "for (int A = 5; A < 10; A++) {\n    statement;\n    A = A + 1;\n}",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "B",
    explanation: "迴圈內 A = A + 1 搭配步進 A++，每輪 A 實際增加 2：A=5（第 1 次，變 6→7）、A=7（第 2 次，變 8→9）、A=9（第 3 次，變 10→11，結束）。共執行 3 次。",
    keyPoint: "迴圈體內又對迴圈變數 +1，加上 for 的 A++ 等於每輪 +2：5, 7, 9 共 3 次。"
  },
  {
    id: 35,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "Python 遞迴階乘",
    question: "給定以下程式，請問當 n = 5 時，這個函數返回的值是什麼？",
    codeLang: "python",
    code: "def afunction(n):\n    if n == 0 or n == 1:\n        return 1\n    else:\n        return n * afunction(n - 1)",
    options: { A: "25", B: "120", C: "1", D: "5" },
    answer: "B",
    explanation: "此遞迴函式計算階乘 n!：afunction(5) = 5 × 4 × 3 × 2 × 1 = 120。",
    keyPoint: "5! = 5 × 4 × 3 × 2 × 1 = 120。"
  },
  {
    id: 36,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "AI 技術與定義對應",
    question: "下列哪一項描述正確關聯了技術與其定義？",
    options: {
      A: "監督式學習：一種根據資料的相似性對其進行分群組的演算法",
      B: "類神經網路(ANN)：一種使用分層結構中的互連節點的深度學習方法",
      C: "非監督式學習：使用帶有標籤的訓練數據來訓練模型",
      D: "卷積神經網路(CNN)：池化層在 CNN 中最重要的用途是提取特徵，有點像是電腦的眼睛，並尋找重要的特徵"
    },
    answer: "B",
    explanation: "(A) 依相似性分群為非監督式學習；(C) 帶標籤訓練為監督式學習；(D) CNN 中提取特徵的是「卷積層（Convolution Layer）」，池化層負責降維與減少參數量；僅 (B) 正確。",
    keyPoint: "CNN 卷積層＝提取特徵；池化層＝降維壓縮空間尺寸。"
  },
  {
    id: 37,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "瀏覽器端儲存 sessionStorage",
    question: "在撰寫網頁程式碼時，為了避免切換網頁時變數值消失，可以使用以下何種網頁技術將變數存在瀏覽器端？（資料在頁面刷新後仍然可用，但在關閉瀏覽器標籤或視窗後會消失）",
    options: { A: "sessionStorage", B: "saveTo", C: "getElementById", D: "以上皆可" },
    answer: "A",
    explanation: "Web Storage API 中，`sessionStorage` 儲存於單一瀏覽器分頁（Tab）的生命週期內，重新整理頁面仍保留資料，關閉分頁或視窗後自動清除；`localStorage` 則會跨視窗永久保留。",
    keyPoint: "sessionStorage＝關閉分頁即清除；localStorage＝關閉瀏覽器仍永久保存。"
  },
  {
    id: 38,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "二補數溢位運算",
    question: "以 8 個位元表示有號整數，以二的補數表示負數，將二進位 01111111 和二進位 00000011 相加之後發生溢位，系統會輸出哪一個錯誤的結果（請轉換為十進位）？",
    options: { A: "0", B: "130", C: "-126", D: "4" },
    answer: "C",
    explanation: "01111111₂ (+127) + 00000011₂ (+3) = 10000010₂。因最高位元為 1，依 8-bit 二補數解讀其值為 -128 + 2 = -126（或對 10000010₂ 取二補數得 01111110₂ = 126，故為 -126）。",
    keyPoint: "8-bit 二補數 10000010₂ = -128 + 2 = -126。"
  },
  {
    id: 39,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "IEEE 754 單精度浮點數",
    question: "請問 Excess System（偏移表示法）中「單精度」浮點表示法的「指數大小」(Exponent) 是幾位元？",
    options: { A: "7", B: "8", C: "10", D: "11" },
    answer: "B",
    explanation: "IEEE 754 單精度（32-bit）浮點數格式為：1-bit 符號 + 8-bit 指數（Excess-127）+ 23-bit 尾數；雙精度（64-bit）指數為 11-bit（Excess-1023）。",
    keyPoint: "單精度指數 8 bits（Excess-127）；雙精度指數 11 bits（Excess-1023）。"
  },
  {
    id: 40,
    section: "cs",
    sectionName: "新北高中 113 資訊科技",
    points: 2.5,
    topic: "精簡電腦機器指令解碼",
    question: "根據下表精簡電腦指令列表（0=HALT、1=LOAD R_D←M_S、2=STORE M_D←R_S、3=ADDI R_D←R_S1+R_S2），請問 (1040)₁₆（即 d₁=1、d₂=0、d₃=4、d₄=0）這個指令會做什麼動作？",
    customGraphic: "ntpc_hs113_q40",
    options: {
      A: "STORE M₄₂←R₂",
      B: "LOAD R₁←M₄₁",
      C: "ADDI R₂←R₀+R₁",
      D: "LOAD R₀←M₄₀"
    },
    answer: "D",
    explanation: "對照指令表：運算碼 d₁ = 1 對應 LOAD 指令，格式為 R_D ← M_S；目標暫存器 d₂ = 0 即 R₀；來源記憶體位址 d₃d₄ = 40 即 M₄₀。故 (1040)₁₆ 解碼為 LOAD R₀ ← M₄₀。",
    keyPoint: "機器指令拆解：d₁(1=LOAD)｜d₂(0=R₀)｜d₃d₄(40=M₄₀) → LOAD R₀←M₄₀。"
  }
];
