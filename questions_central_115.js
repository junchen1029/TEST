window.CENTRAL_115_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "計算機結構｜位址匯流排與記憶體空間",
    question: "若某電腦系統具有 36 條位址匯流排，且採用 byte-addressable（每一個位址對應 1 byte），則其 CPU 最大可定址的記憶體空間約為多少？",
    options: { A: "4 GB", B: "32 GB", C: "64 GB", D: "128 GB" },
    answer: "C",
    explanation: "36 條位址線可定址 `2³⁶ Bytes = 2⁶ × 2³⁰ Bytes = 64 GB`。（此題在 115 北市與 115 中區聯盟同時出現！）",
    keyPoint: "2³⁶ Bytes = 64 GB。"
  },
  {
    id: 2, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資訊安全｜釣魚攻擊",
    question: "下列哪一個攻擊手法最符合「偽造登入頁面誘騙使用者輸入密碼」？",
    options: { A: "釣魚攻擊", B: "資料壓縮", C: "分散式運算", D: "快取置換" },
    answer: "A",
    explanation: "架設幾可亂真的假登入網頁誘騙使用者輸入帳密，即標準的釣魚攻擊（Phishing Attack）。",
    keyPoint: "偽造登入頁騙取帳密 → 釣魚攻擊。"
  },
  {
    id: 3, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資訊倫理｜著作權保護標的",
    question: "「著作權 (Copyright)」保護的是？",
    options: {
      A: "創意的想法本身",
      B: "商品品牌名稱",
      C: "具體表達的創作內容 (如文字、圖像、音樂)",
      D: "發明的功能方法"
    },
    answer: "C",
    explanation: "著作權遵循「思想與表達二分原則」：僅保護「具體表達的創作內容」（不保護抽象想法）；品牌名稱受商標權保護，技術發明方法受專利權保護。",
    keyPoint: "著作權保護「具體表達」，不保護抽象點子；技術發明屬專利、品牌屬商標。"
  },
  {
    id: 4, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "作業系統｜死結與飢餓比較",
    question: "關於作業系統中的死結 (Deadlock) 與飢餓 (Starvation)，下列何者最正確？",
    options: {
      A: "死結是行程無限等待資源，飢餓是行程永遠不會被建立",
      B: "死結是行程互相等待而停滯，飢餓是長期無法取得資源",
      C: "死結只會發生在單工系統，飢餓只會發生在網路系統",
      D: "死結可由增加記憶體解決，飢餓可由提高螢幕解析度解決"
    },
    answer: "B",
    explanation: "死結是指多個行程互相持有並等待對方資源而永久停滯；飢餓是指某低優先權行程長期被高優先權插隊而遲遲無法取得 CPU 或資源。",
    keyPoint: "死結＝互相卡死停滯；飢餓＝長期排不到資源。"
  },
  {
    id: 5, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "演算法｜二元搜尋前提",
    question: "二元搜尋法最適合用於下列哪一種資料？",
    options: { A: "未排序串列", B: "已排序資料", C: "影像像素矩陣", D: "聲音波形" },
    answer: "B",
    explanation: "二元搜尋法要求資料必須「已排序」，才能每次砍半排除一半區間。",
    keyPoint: "二元搜尋法適用於已排序資料。"
  },
  {
    id: 6, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "運算思維｜模式識別",
    question: "在分析大量地震數據時，學生使用程式繪製「散佈圖」以尋找震級與深度的關係，這屬於計算思維中的？",
    options: { A: "演算法設計", B: "抽象化", C: "問題拆解", D: "模式識別" },
    answer: "D",
    explanation: "從大量數據圖表中尋找資料之間的規律、趨勢或關聯性，正是運算思維中的「模式識別／樣式辨識（Pattern Recognition）」。",
    keyPoint: "從數據或圖形中找出規律與關聯性 → 模式識別（Pattern Recognition）。"
  },
  {
    id: 7, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資訊教育｜Vibe Coding 與抽象化",
    question: "在 Vibe Coding 的模式下，「運算思維」中的「抽象化 (Abstraction)」應如何重新解讀？",
    options: {
      A: "忽略具體語法實作，專注於系統架構、資料流向與高階邏輯設計",
      B: "專注於語法細節的正確性，如括號與分號的對應",
      C: "學習如何背誦更複雜的 API 參數",
      D: "將程式碼轉換為二進位碼的過程"
    },
    answer: "A",
    explanation: "Vibe Coding（以自然語言引導 AI 協助撰寫程式碼的開發模式）將底層語法細節交由 AI 實作，人類開發者的「抽象化」核心轉向聚焦於高階系統架構、需求定義、資料流向與邏輯驗證。",
    keyPoint: "AI 時代 Vibe Coding 抽象化：忽略底層語法細節，聚焦系統架構與高階邏輯。"
  },
  {
    id: 8, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "作業系統｜固定分割內部碎片計算",
    question: "某多重程式作業系統將 60 MB 記憶體分成四個固定分割區：10 MB、12 MB、18 MB、20 MB，現有四個程式分別需要 17 MB、8 MB、10.5 MB、20 MB。若「實際使用量」指程式所需總和、「浪費空間」指內部碎片，則下列何者正確？",
    options: {
      A: "實際使用量為 55.5 MB；浪費空間為 4.5 MB",
      B: "實際使用量為 60 MB；浪費空間為 0 MB",
      C: "實際使用量為 55.5 MB；浪費空間為 0 MB",
      D: "實際使用量為 60 MB；浪費空間為 4.5 MB"
    },
    answer: "A",
    explanation: "四程式分別配置進 18、10、12、20 MB 分割區：實際使用量 `17 + 8 + 10.5 + 20 = 55.5 MB`；各分割區內部碎片總和 `(18−17) + (10−8) + (12−10.5) + (20−20) = 1 + 2 + 1.5 + 0 = 4.5 MB`。",
    keyPoint: "實際使用 55.5 MB；固定分割內部碎片＝60 − 55.5 = 4.5 MB。"
  },
  {
    id: 9, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "作業系統｜行程五狀態轉換",
    question: "若某 Process「正在使用 CPU」，以及「正在從鍵盤讀入資料」，則其狀態依序應為下列何者？",
    options: {
      A: "就緒狀態 Ready；執行狀態 Running",
      B: "執行狀態 Running；等待狀態 Waiting",
      C: "等待狀態 Waiting；就緒狀態 Ready",
      D: "終止狀態 Terminated；執行狀態 Running"
    },
    answer: "B",
    explanation: "正在佔用 CPU 執行指令為 **Running**；等待 I/O 裝置（如鍵盤輸入、磁碟讀取）完成為 **Waiting（Blocked）**。",
    keyPoint: "使用 CPU＝Running；等待 I/O＝Waiting（Blocked）；排隊等 CPU＝Ready。"
  },
  {
    id: 10, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "作業系統｜Paging 與 Demand Paging",
    question: "關於分頁法 (Paging) 與需求分頁法 (Demand Paging) 的比較，下列何者最正確？",
    options: {
      A: "分頁法必須一次載入整個程式，需求分頁法完全不需主記憶體",
      B: "分頁法以固定大小頁面管理，需求分頁法只在需要時載入頁面",
      C: "分頁法只適用於磁帶系統，需求分頁法只適用於雲端系統",
      D: "分頁法以變動大小區塊管理，需求分頁法不能產生缺頁中斷"
    },
    answer: "B",
    explanation: "分頁法將記憶體切成固定大小頁面管理；需求分頁（Demand Paging）則結合虛擬記憶體，只在程式存取到尚未在記憶體中的頁面時（觸發 Page Fault 缺頁中斷）才將該頁從硬碟載入主記憶體。",
    keyPoint: "Demand Paging＝按需載入（用到才從硬碟載入 RAM）。"
  },
  {
    id: 11, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "人工智慧｜RAG 檢索增強生成",
    question: "關於 RAG (Retrieval-Augmented Generation) 的敘述，下列何者正確？",
    options: {
      A: "它的目的之一是降低憑空捏造資訊的風險",
      B: "它一定會取代所有資料庫",
      C: "它完全不需要文字向量化或檢索",
      D: "它只能用在圖片生成"
    },
    answer: "A",
    explanation: "RAG 先檢索外部可信知識庫再交給 LLM 生成回覆，核心目的之一就是大幅降低 AI 憑空捏造資訊（幻覺）的風險並提供最新知識。",
    keyPoint: "RAG 核心價值＝結合外部檢索、降低 AI 幻覺（捏造資訊）。"
  },
  {
    id: 12, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "人工智慧｜聊天 AI vs AI Agent",
    question: "下列何者最能說明一般聊天式生成 AI 與 AI Agent 的差別？",
    options: {
      A: "前者只能輸出英文，後者只能輸出中文",
      B: "前者通常偏重單次回應，後者更重視任務流程與外部工具串接",
      C: "兩者完全不同，沒有任何重疊",
      D: "AI Agent 不需要大語言模型"
    },
    answer: "B",
    explanation: "一般聊天機器人偏重單次問答文字生成；**AI Agent（人工智慧代理人）**以 LLM 為大腦，具備目標拆解規劃、多步驟執行流程、記憶管理，並能自主呼叫外部工具／API（如搜尋、寫程式、操作資料庫）完成複雜任務。",
    keyPoint: "AI Agent＝LLM ＋ 任務規劃 ＋ 記憶 ＋ 外部工具自主串接執行。"
  },
  {
    id: 13, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "新興科技｜AR 與 VR 差異",
    question: "「擴增實境 (AR)」與「虛擬實境 (VR)」的主要差異是？",
    options: {
      A: "AR 完全取代現實環境，VR 不改變現實",
      B: "AR 在現實環境疊加虛擬資訊，VR 創造完全沉浸的虛擬世界",
      C: "兩者完全相同",
      D: "AR 只能用於遊戲，VR 只能用於教育"
    },
    answer: "B",
    explanation: "AR（Augmented Reality）以真實世界為底，疊加數位虛擬物件（如 Pokémon GO）；VR（Virtual Reality）則透過頭戴裝置隔絕現實，打造完全沉浸式的虛擬空間。",
    keyPoint: "AR＝現實＋虛擬疊加；VR＝全沉浸虛擬世界。"
  },
  {
    id: 14, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "數位邏輯｜十六進位轉八進位",
    question: "將十六進位數 F49A₁₆ 轉換為八進位，下列何者正確？",
    options: { A: "172230₈", B: "171232₈", C: "172232₈", D: "76472₈" },
    answer: "C",
    explanation: "`F49A₁₆` 逐碼轉 4 位二進位：`1111 0100 1001 1010₂`。由右每 3 位分組補前導 0：`001 | 111 | 010 | 010 | 011 | 010` = **`172232₈`**。",
    keyPoint: "F49A₁₆ = 001 111 010 010 011 010₂ = 172232₈。"
  },
  {
    id: 15, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "數位邏輯｜6 位元帶號整數表示範圍",
    question: "若使用 6 位元表示帶號整數，則「最高位元表示法」、「1 的補數表示法」、「2 的補數表示法」可表示的整數範圍依序為何？",
    options: {
      A: "-32～31；-31～31；-31～31",
      B: "-31～32；-31～32；-32～31",
      C: "-31～31；-32～31；-32～31",
      D: "-31～31；-31～31；-32～31"
    },
    answer: "D",
    explanation: "n = 6 時 `2⁵ = 32`：符號大小表示法與 1 補數因有 +0 與 -0，範圍皆為 `-(2⁵−1) ~ +(2⁵−1) = -31 ~ 31`；2 補數只有一個 0，範圍為 `-2⁵ ~ +(2⁵−1) = -32 ~ 31`。故選 (D)。",
    keyPoint: "6 位元帶號數：符號大小與 1 補數皆 −31～31；2 補數為 −32～31。"
  },
  {
    id: 16, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "多媒體｜全彩相片儲存空間計算",
    question: "有一張解析度為 2048 × 1024 的數位相片，若以「全彩」24-bit RGB 格式儲存，且不考慮壓縮與檔案標頭，則約需多少儲存空間？",
    options: { A: "2 MB", B: "3 MB", C: "6 MB", D: "24 MB" },
    answer: "C",
    explanation: "`24 bits = 3 Bytes`。總像素 `2048 × 1024 = 2 × 1024 × 1024 = 2M` 像素，乘以每像素 3 Bytes = **`6 MB`**。",
    keyPoint: "2048×1024 = 2M 像素；24-bit = 3 Bytes/像素 → 2M × 3 = 6 MB。"
  },
  {
    id: 17, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "數位邏輯｜運算優先序與位元運算",
    question: "依一般運算優先順序，下列 ①②③ 三個運算式的結果依序為何？\n① -2^2 < (-2)^2\n② 1011 AND NOT(1100) OR NOT(1011) AND 1100\n③ 10111010 XOR 00101011 AND 10111111",
    options: {
      A: "True；0111；10010001",
      B: "False；0111；10010001",
      C: "True；0011；10010001",
      D: "True；0111；10110001"
    },
    answer: "A",
    explanation: "① 次方優先於負號：`-2² = -4 < (-2)² = 4` → **True**。\n② `NOT` > `AND` > `OR`：`(1011 & 0011) | (0100 & 1100) = 0011 | 0100 = 0111`。\n③ `AND` 優先於 `XOR`：`00101011 & 10111111 = 00101011`；再計算 `10111010 ^ 00101011 = 10010001`。\n故選 (A)。",
    keyPoint: "優先順序：NOT > AND > XOR > OR；次方優先於一元負號。"
  },
  {
    id: 18, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "計算機結構｜IEEE 754 倍精度浮點數",
    question: "在 IEEE 754 浮點數表示法中，倍精度 double precision 採用 Excess System 表示指數。其指數欄位大小與偏移值 bias 分別為何？",
    options: { A: "8 位元；127", B: "10 位元；511", C: "11 位元；1023", D: "15 位元；16383" },
    answer: "C",
    explanation: "IEEE 754 標準：單精度（32-bit float）為 `1 符號 + 8 指數（Bias 127）+ 23 尾數`；**倍精度（64-bit double）**為 `1 符號 + 11 指數（Bias 2¹⁰−1 = 1023）+ 52 尾數`。",
    keyPoint: "IEEE 754：Single＝8 位元 / Bias 127；Double＝11 位元 / Bias 1023。"
  },
  {
    id: 19, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜Python 資料分析套件 pandas",
    question: "若要將班級成績資料以「欄位-紀錄」方式整理後分析，最適合使用哪一類 Python 套件？",
    options: { A: "pandas", B: "turtle", C: "pygame", D: "tkinter" },
    answer: "A",
    explanation: "`pandas` 提供強大的 `DataFrame` 表格結構，是 Python 處理結構化「欄位－紀錄」資料與統計分析的核心套件。（turtle 繪圖、pygame 遊戲、tkinter 視窗 GUI。）",
    keyPoint: "Python 表格資料整理分析＝pandas（DataFrame）。"
  },
  {
    id: 20, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "新興科技｜區塊鏈核心特性",
    question: "「區塊鏈 (Blockchain)」技術的核心特性不包含？",
    options: { A: "去中心化", B: "資料不易竄改", C: "交易記錄透明可追溯", D: "需要中央伺服器管理" },
    answer: "D",
    explanation: "區塊鏈的核心精神就是「去中心化」，由分散式節點共同維護帳本，不需要中央伺服器集中管理。",
    keyPoint: "區塊鏈＝去中心化（不需中央伺服器）、不可竄改、透明可追溯。"
  },
  {
    id: 21, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資料庫｜RDBMS 與 NoSQL 比較",
    question: "關於關聯式資料庫與 NoSQL 資料庫的比較，下列何者最正確？",
    options: {
      A: "關聯式資料庫通常強調結構化資料與表格關聯",
      B: "NoSQL 資料庫必須使用 SQL 作為唯一查詢語言",
      C: "關聯式資料庫無法設定主鍵與外鍵約束",
      D: "NoSQL 資料庫一定不支援分散式資料儲存"
    },
    answer: "A",
    explanation: "關聯式資料庫（RDBMS）強調嚴謹的結構化資料表、主外鍵關聯與 ACID；NoSQL（如 MongoDB、Redis）則擅長彈性綱要（Schema-less）與水平分散式擴充。",
    keyPoint: "RDBMS＝結構化表格關聯＋ACID；NoSQL＝彈性結構＋易水平分散擴充。"
  },
  {
    id: 22, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜Python 條件判斷",
    question: "執行下列 Python 程式後，輸出為何？",
    codeLang: "python",
    code: `x=5
if x%2==0:
    print("A")
else:
    print("B")`,
    options: { A: "A", B: "B", C: "5", D: "0" },
    answer: "B",
    explanation: "`5 % 2 = 1 != 0`，條件為假進入 `else`，印出 `B`。",
    keyPoint: "5 為奇數，進入 else 印出 B。"
  },
  {
    id: 23, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資料庫｜正規化目的",
    question: "「正規化 (Normalization)」在資料庫設計中的主要目的是？",
    options: {
      A: "加速所有查詢的速度",
      B: "將所有資料存入單一巨大的資料表",
      C: "增加資料表數量使查詢更複雜",
      D: "減少資料重複、避免更新異常，達到資料一致性"
    },
    answer: "D",
    explanation: "正規化藉由拆表消除資料重複冗餘，避免新增、刪除、修改異常，維持資料高度一致性。",
    keyPoint: "正規化目的＝減少重複、避免更新異常、維護資料一致性。"
  },
  {
    id: 24, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "雲端運算｜IaaS vs PaaS 情境判斷",
    question: "甲方案需自行安裝作業系統、Web Server、資料庫與應用程式；乙方案只需上傳應用程式並設定環境變數，平台會自動提供執行環境與擴展機制。下列判斷何者最合理？",
    options: {
      A: "甲較接近 IaaS，乙較接近 PaaS",
      B: "甲較接近 SaaS，乙較接近 IaaS",
      C: "甲與乙皆為 SaaS",
      D: "甲與乙皆為 On-premises"
    },
    answer: "A",
    explanation: "自行管理 OS 到應用程式層為 **IaaS**（如 EC2）；只需專注上傳應用程式程式碼、由平台代管執行環境與自動擴展為 **PaaS**（如 Cloud Run / App Engine）。",
    keyPoint: "自己裝 OS＝IaaS；只上傳程式碼＝PaaS。"
  },
  {
    id: 25, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜Python 字串切片",
    question: "若 `msg = \"Agent\"`，則 `msg[1:4]` 的結果為何？",
    options: { A: "Age", B: "gen", C: "ent", D: "Agen" },
    answer: "B",
    explanation: "索引 0='A', 1='g', 2='e', 3='n', 4='t'。切片 `[1:4]` 取索引 1, 2, 3 → `\"gen\"`。",
    keyPoint: "msg[1:4] 含頭不含尾，取索引 1~3 → gen。"
  },
  {
    id: 26, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "大數據｜Big Data 3V 特性",
    question: "「大數據 (Big Data)」的 3V 特性不包含？",
    options: { A: "Volume (量大)", B: "Velocity (速度快)", C: "Variety (多樣化)", D: "Validity (有效性)" },
    answer: "D",
    explanation: "Gartner 最初定義的大數據經典 3V 為：Volume（資料量大）、Velocity（產生與處理速度快）、Variety（資料型態多樣化）。（後來擴充為 5V 時加入 Veracity 真實性與 Value 價值性，非 Validity。）",
    keyPoint: "大數據 3V＝Volume、Velocity、Variety（5V 再加 Veracity、Value）。"
  },
  {
    id: 27, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資訊安全｜混合式加密實務",
    question: "關於 RSA 在實務上的使用，下列敘述何者最正確？",
    options: {
      A: "RSA 通常直接用來加密大量檔案資料，因為它比對稱式加密更快",
      B: "RSA 的公開金鑰必須保密，私密金鑰可以公開",
      C: "實務上常使用 RSA 加密對稱式金鑰，再用對稱式加密演算法加密大量資料",
      D: "RSA 不需要 padding，直接使用 textbook RSA 即具備語義安全性"
    },
    answer: "C",
    explanation: "結合兩者優勢的「混合式加密（Hybrid Encryption，如 TLS/HTTPS）」：先用非對稱 RSA 安全交換一把短的對稱會議金鑰（Session Key），再用高速對稱加密（如 AES）加密大量傳輸資料。",
    keyPoint: "實務標準＝RSA 傳遞對稱金鑰 ＋ AES 加密大量資料。"
  },
  {
    id: 28, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜Python input() 回傳型態",
    question: "某生撰寫 `score = input(\"請輸入分數：\")` 後直接判斷 `if score >= 60:`，此程式最可能出錯的原因為何？",
    options: {
      A: "input 回傳字串，應先轉成整數再比較",
      B: "print 不能輸出中文",
      C: "if 不能搭配 input",
      D: "60 不能作為比較值"
    },
    answer: "A",
    explanation: "Python 3 的 `input()` 一律回傳字串（`str`），字串直接與整數 `60` 進行 `>=` 比較會觸發 `TypeError`，必須先用 `int(input(...))` 轉型。",
    keyPoint: "Python input() 永遠回傳 str，數值運算前必先 int() 或 float() 轉型。"
  },
  {
    id: 29, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資訊安全｜PKI 與數位憑證",
    question: "「公開金鑰基礎設施 (PKI)」中，數位憑證 (Digital Certificate) 的作用是？",
    options: {
      A: "加速網路傳輸速度",
      B: "由可信任的憑證機構 (CA) 簽署，將公開金鑰與實體身份綁定，讓通訊方可驗證對方身份",
      C: "儲存加密過的私有金鑰",
      D: "取代密碼登入，讓使用者免除記憶密碼"
    },
    answer: "B",
    explanation: "數位憑證如同網路身分證，由公正第三方憑證機構（CA）數位簽章背書，證明「某把公開金鑰確實屬於某網站或實體」，防止中間人偽造公鑰。",
    keyPoint: "數位憑證核心作用＝由 CA 簽署背書，將「公鑰」與「實體身分」安全綁定。"
  },
  {
    id: 30, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "演算法｜三大基礎排序首回合追蹤",
    question: "原始資料為 `15, 6, 23, 35, 11, 4`，以遞增排序執行第一回合外圈迴圈後：泡沫排序（最輕往上浮）、選擇排序、插入排序的結果分別為何？",
    options: {
      A: "泡沫：4, 15, 6, 23, 35, 11｜選擇：4, 6, 23, 35, 11, 15｜插入：6, 15, 23, 35, 11, 4",
      B: "泡沫：4, 6, 23, 35, 11, 15｜選擇：6, 15, 23, 35, 11, 4｜插入：6, 15, 23, 11, 35, 4",
      C: "泡沫：6, 15, 23, 35, 11, 4｜選擇：4, 15, 23, 35, 11, 6｜插入：15, 6, 23, 11, 35, 4",
      D: "泡沫：6, 15, 23, 11, 35, 4｜選擇：6, 15, 23, 35, 11, 4｜插入：4, 6, 15, 23, 35, 11"
    },
    answer: "A",
    explanation: "第一回合逐一驗證：\n- 泡沫（最輕從右往左浮上來）：`4` 一路向左交換到第 1 格 → `4, 15, 6, 23, 35, 11`\n- 選擇：找到最小值 `4` 與第 1 格 `15` 互換 → `4, 6, 23, 35, 11, 15`\n- 插入：取第 2 格 `6` 插入 `15` 之前 → `6, 15, 23, 35, 11, 4`。\n完全吻合 (A)！",
    keyPoint: "區分三者首回合：泡沫（最小浮頂、其餘右移一格）、選擇（最小與首位直接互換）、插入（僅排前兩數）。"
  },
  {
    id: 31, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜Python for 迭代串列",
    question: "若要用 Python 逐一處理 `scores = [70, 80, 90]` 的元素，下列哪一種寫法最適當？",
    options: {
      A: "for s in scores: print(s)",
      B: "if scores: print(s)",
      C: "while scores == s: print(scores)",
      D: "print(for scores)"
    },
    answer: "A",
    explanation: "Python 逐一走訪串列元素最標準簡潔的寫法是 `for s in scores:`。",
    keyPoint: "Python 迭代序列標準語法：for 元素 in 序列:。"
  },
  {
    id: 32, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "演算法｜Quick Sort 避免最壞情況",
    question: "「快速排序 (Quick Sort)」平均效率為 O(n log n)，最壞情況為 O(n²)。下列哪個策略最能有效避免最壞情況？",
    options: {
      A: "每次都選第一個元素作為 pivot",
      B: "改用插入排序 (Insertion Sort)",
      C: "使用隨機選取 pivot 或三數中值法",
      D: "增加記憶體以儲存中間結果"
    },
    answer: "C",
    explanation: "採用「隨機選取（Randomized Pivot）」或「三數中值法（Median-of-three：取首、中、尾三數之中位數）」可有效避免在已排序資料上每次選到極端值而退化成 O(n²)。",
    keyPoint: "避免 Quick Sort 退化 O(n²) → 隨機選 Pivot 或三數中值法。"
  },
  {
    id: 33, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "演算法｜歐幾里得遞迴 gcd 呼叫次數",
    question: "執行遞迴函式 `gcd(48, 18)`（輾轉相除法，終止條件為 b == 0 回傳 a）時，該函式總共會被呼叫幾次（包含第一次呼叫）？",
    options: { A: "2 次", B: "3 次", C: "4 次", D: "5 次" },
    answer: "C",
    explanation: "逐次展開：`gcd(48, 18)` (第 1 次) → `gcd(18, 12)` (第 2 次) → `gcd(12, 6)` (第 3 次) → `gcd(6, 0)` (第 4 次，終止回傳 6)。共 **4 次**。",
    keyPoint: "(48,18) → (18,12) → (12,6) → (6,0)，共呼叫 4 次。"
  },
  {
    id: 34, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資料結構｜AVL Tree 最少節點數",
    question: "若 AVL Tree 的高度定義為「葉節點高度為 0」，則一棵高度為 4 的 AVL Tree 至少需要幾個節點？",
    options: { A: "8", B: "10", C: "12", D: "15" },
    answer: "C",
    explanation: "AVL Tree 高度為 h 的最少節點數遞迴式為 `N(h) = N(h−1) + N(h−2) + 1`（類似費氏數列）：\n- `N(0) = 1`（單一葉節點）\n- `N(1) = 2`\n- `N(2) = 2 + 1 + 1 = 4`\n- `N(3) = 4 + 2 + 1 = 7`\n- `N(4) = 7 + 4 + 1 = 12`！",
    keyPoint: "AVL 最少節點數（葉高 0）：h=0→1, h=1→2, h=2→4, h=3→7, h=4→12。"
  },
  {
    id: 35, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "演算法｜霍夫曼樹總加權路徑長 WPL",
    question: "字元 A~F 出現次數為 5, 7, 10, 15, 20, 45，建立霍夫曼樹後，總加權路徑長度（WPL）為多少位元？",
    options: { A: "218", B: "228", C: "238", D: "248" },
    answer: "B",
    explanation: "速算公式：**霍夫曼樹總加權路徑長 WPL ＝ 所有內部合併節點的權重總和**！\n每次合併最小兩值：`5+7=12`、`10+12=22`、`15+20=35`、`22+35=57`、`45+57=102`。\n加總：`12 + 22 + 35 + 57 + 102 = 228` 位元！",
    keyPoint: "WPL 速算法＝所有合併產生的新節點總和：12 + 22 + 35 + 57 + 102 = 228。"
  },
  {
    id: 36, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資料結構｜前中序還原後序",
    question: "某二元樹 Preorder 為 `F B A D C E G I H`，Inorder 為 `A B C D E F G H I`，則「後序」(Post-order) 走訪為何？",
    options: {
      A: "A C E D B H I G F",
      B: "A B C D E H I G F",
      C: "A C E D B G H I F",
      D: "F B A D C E G I H"
    },
    answer: "A",
    explanation: "根為 `F`，左子樹中序 `A B C D E`（前序 `B A D C E` → 根 B、左 A、右 D(C,E) → 後序 `A C E D B`）；右子樹中序 `G H I`（前序 `G I H` → 根 G、右 I(左 H) → 後序 `H I G`）。合併得 `A C E D B H I G F`。",
    keyPoint: "左後序 A C E D B ＋ 右後序 H I G ＋ 根 F ＝ A C E D B H I G F。"
  },
  {
    id: 37, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "資料結構｜陣列與串列比較",
    question: "「陣列 (Array)」與「串列 (Linked List)」的主要差異為何？",
    options: {
      A: "陣列在記憶體中是不連續的，而串列是連續排列的空間",
      B: "串列佔用記憶體較少",
      C: "陣列支援隨機存取 (Random Access)，串列在執行中間位置的插入與刪除較具效率",
      D: "陣列的大小可以在執行期間自由伸縮，串列的大小則必須在宣告時固定"
    },
    answer: "C",
    explanation: "陣列連續配置支援 O(1) 隨機存取；鏈結串列分散配置且需額外存指標（佔較多記憶體），但在中間插入與刪除時不需搬移元素，效率較佳。",
    keyPoint: "Array 強在隨機存取 O(1)；Linked List 強在動態大小與中間增刪免搬移。"
  },
  {
    id: 38, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "人工智慧｜監督式分類方法",
    question: "下列何者最能代表一種人工智慧中的監督式分類方法？",
    options: {
      A: "使用 K-means 將未標記資料分群",
      B: "使用決策樹依特徵判斷資料類別",
      C: "使用主成分分析降低資料維度",
      D: "使用資料壓縮減少檔案大小"
    },
    answer: "B",
    explanation: "決策樹（Decision Tree）屬於監督式分類方法；K-means（分群）與主成分分析 PCA（降維）皆屬於非監督式學習。",
    keyPoint: "監督式分類＝決策樹、SVM、KNN、邏輯迴歸；非監督＝K-means、PCA。"
  },
  {
    id: 39, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "人工智慧｜過擬合意義與解法",
    question: "「過擬合 (Overfitting)」在機器學習中的意義與解決方式為何？",
    options: {
      A: "模型訓練誤差和測試誤差都很高，解法是增加資料",
      B: "模型對訓練資料表現極好但對新資料泛化差，解法包括正規化、Dropout、增加訓練資料",
      C: "模型訓練速度太慢，解法是換更快的 GPU",
      D: "模型權重為負值，解法是重新初始化"
    },
    answer: "B",
    explanation: "過擬合代表訓練表現極佳但泛化差，經典解法包含：L1/L2 正規化（Regularization）、Dropout、提早停止（Early Stopping）、資料擴增與增加訓練樣本、降低模型複雜度。",
    keyPoint: "解決 Overfitting：正規化（L1/L2）、Dropout、Early Stopping、增加訓練資料。"
  },
  {
    id: 40, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "電腦網路｜無線基地台 MAC 過濾",
    question: "在區域網路中，某管理者希望限制只有特定網路卡裝置能連上無線基地台。若以裝置硬體識別為依據，最可能使用下列何者？",
    options: { A: "MAC 位址", B: "DNS 名稱", C: "HTTP 標頭", D: "SMTP 埠號" },
    answer: "A",
    explanation: "每張網路卡皆有唯一實體硬體位址（MAC Address），基地台可透過 MAC Filtering（白名單）限制僅允許指定裝置連線。",
    keyPoint: "網路卡硬體識別管控 → MAC 位址過濾。"
  },
  {
    id: 41, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "新興科技｜數位孿生 Digital Twin",
    question: "關於「數位孿生」(Digital Twin) 的定義，下列敘述何者正確？",
    options: {
      A: "將物理實體進行高解析度的 3D 建模與存檔",
      B: "僅在設計階段對產品進行的電腦輔助設計 (CAD)",
      C: "透過虛擬實境 (VR) 技術進行遠端遙控操作",
      D: "物理實體在虛擬空間中的實時映射與模擬"
    },
    answer: "D",
    explanation: "數位孿生不只是靜態 3D 模型，而是透過物聯網感測器持續同步真實世界實體的即時數據，在虛擬空間建立動態「實時映射、監控與模擬預測」的數位分身。",
    keyPoint: "Digital Twin＝真實物理實體在虛擬空間的「即時資料同步映射與動態模擬」。"
  },
  {
    id: 42, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "電腦網路｜故障排查 DNS 問題",
    question: "使用者可取得 IP、`ping 8.8.8.8` 成功、輸入 IP 可連網站，但 `ping www.google.com` 與輸入網域名稱皆失敗。最可能出現問題的是？",
    options: {
      A: "應用層的 DNS 解析服務",
      B: "網路層的 IP 路由轉送",
      C: "資料鏈結層的 MAC 定址",
      D: "實體層的訊號傳輸品質"
    },
    answer: "A",
    explanation: "IP 層連線完全正常（ping IP 與直接連 IP 皆通），唯有「網域名稱」無法連線，100% 是應用層的 **DNS 網域名稱解析服務**故障或設定錯誤。",
    keyPoint: "ping IP 通、ping 網域不通 → DNS 解析異常。"
  },
  {
    id: 43, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "電腦網路｜傳輸層協定 TCP",
    question: "下列哪種通訊協定屬於傳輸層 (Transport Layer)？",
    options: { A: "HTTP", B: "IP", C: "TCP", D: "MAC" },
    answer: "C",
    explanation: "TCP 與 UDP 屬於傳輸層；HTTP 屬應用層；IP 屬網路層；MAC 屬資料連結層。",
    keyPoint: "傳輸層協定＝TCP、UDP。"
  },
  {
    id: 44, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "電腦網路｜子網路遮罩功能",
    question: "關於網路遮罩 (Subnet Mask) 的功能，下列何者最正確？",
    options: {
      A: "用來判斷 IP 位址中的網路部分與主機部分",
      B: "用來將 HTTP 封包轉換為 HTTPS 加密封包",
      C: "用來自動壓縮影像與聲音資料的檔案大小",
      D: "用來決定 CPU 的時脈頻率與快取容量大小"
    },
    answer: "A",
    explanation: "子網路遮罩與 IP 位址進行 AND 運算，用來劃分網路位址（Network ID）與主機位址（Host ID）。",
    keyPoint: "Subnet Mask＝區分 IP 的網路部分與主機部分。"
  },
  {
    id: 45, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜賦值運算子",
    question: "哪一個符號代表「賦值」（指定變數數值）？",
    options: { A: "==", B: "+", C: "=", D: "!" },
    answer: "C",
    explanation: "單等號 `=` 代表賦值（Assignment），雙等號 `==` 代表相等比較（Equality comparison）。",
    keyPoint: "= 賦值；== 比較相等。"
  },
  {
    id: 46, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜Scratch 迴圈與模數追蹤",
    question: "以下 Scratch 積木程式執行後，角色最後會說出哪一個值？",
    codeLang: "text",
    code: `當綠旗被點擊
設 [x] 為 0；設 [y] 為 0
重複 4 次：
    將 [x] 改變 1
    如果 (x mod 2 = 0) 那麼
        將 [y] 改變 x
    否則
        將 [y] 改變 (-1)
說出 y`,
    options: { A: "2", B: "3", C: "4", D: "6" },
    answer: "C",
    explanation: "逐輪追蹤 `(x, y)`：\n- 第 1 次：x=1（奇）→ y = 0 − 1 = `-1`\n- 第 2 次：x=2（偶）→ y = −1 + 2 = `1`\n- 第 3 次：x=3（奇）→ y = 1 − 1 = `0`\n- 第 4 次：x=4（偶）→ y = 0 + 4 = **`4`**。\n故最後說出 `4`。",
    keyPoint: "y 變化：0 → -1 → 1 → 0 → 4。"
  },
  {
    id: 47, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "程式設計｜虛擬碼陣列迴圈追蹤",
    question: "閱讀下列虛擬碼，判斷程式執行後，請問最後輸出的 sum 為多少？",
    codeLang: "text",
    code: `A ← [3, 1, 4, 1, 5]
sum ← 0
FOR i ← 0 TO 4 DO
    IF A[i] > i THEN
        sum ← sum + A[i]
    ELSE
        sum ← sum - i
    END IF
END FOR
PRINT sum`,
    options: { A: "7", B: "8", C: "9", D: "10" },
    answer: "B",
    explanation: "逐輪追蹤：\n- `i=0`：A[0]=3 > 0 → `sum = 0 + 3 = 3`\n- `i=1`：A[1]=1 > 1（假）→ `sum = 3 − 1 = 2`\n- `i=2`：A[2]=4 > 2 → `sum = 2 + 4 = 6`\n- `i=3`：A[3]=1 > 3（假）→ `sum = 6 − 3 = 3`\n- `i=4`：A[4]=5 > 4 → `sum = 3 + 5 = 8`。\n故輸出 `8`。",
    keyPoint: "sum 變化：0 → +3(3) → -1(2) → +4(6) → -3(3) → +5(8)。"
  },
  {
    id: 48, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "物件導向｜OOP 四大核心概念",
    question: "下列何者是物件導向程式設計 (OOP) 的四大核心概念？",
    options: {
      A: "迴圈、條件、函數、陣列",
      B: "封裝、繼承、多型、抽象",
      C: "輸入、輸出、運算、儲存",
      D: "編譯、連結、執行、除錯"
    },
    answer: "B",
    explanation: "物件導向四大核心支柱：封裝（Encapsulation）、繼承（Inheritance）、多型（Polymorphism）、抽象（Abstraction）。",
    keyPoint: "OOP 四大核心：封裝、繼承、多型、抽象。"
  },
  {
    id: 49, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "嵌入式實作｜感測器控制邏輯除錯",
    question: "小明的「自動感應窗簾」出現「天色變暗時窗簾反而打開」的問題。若要修正成「光線強 (數值大) 時打開窗簾，光線弱 (數值小) 時關閉窗簾」，應如何修改程式？",
    options: {
      A: "將 val > 600 改為 val == 600",
      B: "將 write(0) 與 write(180) 的數值對調",
      C: "將 delay(1000) 改為 delay(10)",
      D: "將 myServo.attach(9) 改為 myServo.attach(A0)"
    },
    answer: "B",
    explanation: "開關動作與亮度條件剛好相反，只需將伺服馬達的開窗角度與關窗角度（`write(0)` 與 `write(180)`）對調，或將比較運算子反轉即可修正。",
    keyPoint: "動作完全相反 → 對調伺服馬達開／關角度 write(0) 與 write(180)。"
  },
  {
    id: 50, section: "cs", sectionName: "中區聯盟資訊科技科", points: 2,
    topic: "嵌入式實作｜遲滯區間 Hysteresis 防抖動",
    question: "小明的窗簾在傍晚出現「頻繁抖動」問題，因光線亮度在 601、599、600 之間反覆跳動。下列哪種程式修改方式最能有效解決？",
    options: {
      A: "更換一顆扭力更大的伺服馬達",
      B: "將門檻值 600 改成 1000，讓窗簾更難被觸發",
      C: "增加 delay 的時間到 60 秒，讓系統反應變慢",
      D: "設定「遲滯區間 (緩衝區)」，例如：大於 650 才開，小於 550 才關"
    },
    answer: "D",
    explanation: "感測器數值在單一臨界點上下微幅雜訊跳動時，標準工程解法是引入「遲滯控制（Hysteresis / 雙門檻緩衝區）」，例如高於 650 才開、低於 550 才關，徹底消除臨界點頻繁抖動。",
    keyPoint: "解決感測器臨界點抖動最佳解＝設定「遲滯區間（Hysteresis）」雙門檻。"
  }
];
