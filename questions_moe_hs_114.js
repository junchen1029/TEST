// 114 學年度 教育部受託辦理公立高級中等學校教師甄選：資訊科技科（41 題選擇題）
// 題目來源：阿摩線上測驗（試卷 #126944）公開選擇題；標準答案與詳解由系統逐題推導驗證
window.MOE_HS_114_QUESTIONS = [
  {
    id: 1,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "CPU 時脈與 MIPS 計算",
    question: "有一電腦主機搭載 Intel 頻率為 5GHz 的雙核心 CPU，執行速度為 500MIPS，與 1TB、7200RPM 之硬碟，有關這台電腦下列敘述何者正確？",
    options: {
      A: "CPU 每個核心都有自己的插槽，可以獨立運行",
      B: "CPU 執行一個指令需要 10 個時脈週期",
      C: "CPU 的時脈週期時間為 0.02 奈秒",
      D: "CPU 執行一個指令需要 1ms 的時間"
    },
    answer: "B",
    explanation: "時脈頻率 5 GHz = 5000 MHz，單一時脈週期 = 1 / 5GHz = 0.2 ns（C 錯）；速度 500 MIPS 代表執行一個指令耗時 1 / 500M = 2 ns（D 錯）；每指令所需時脈週期數 CPI = 5000 MHz ÷ 500 MIPS = 10 個時脈週期（B 正確）。雙核心封裝於同一 CPU 插槽（A 錯）。",
    keyPoint: "CPI = 時脈頻率(MHz) ÷ MIPS = 5000 ÷ 500 = 10；週期 = 1 / 5GHz = 0.2 ns。"
  },
  {
    id: 2,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "計算機結構 RISC/CISC 與費林分類",
    question: "有關計算機結構之敘述，何者錯誤？",
    options: {
      A: "RISC(Reduced Instruction Set Computer)架構的處理器使用簡單的指令集，每條指令通常只執行一個簡單的操作",
      B: "MIMD(Multiple Instruction, Multiple Data)是一種計算機體系結構，可利用多個指令流對多個數據流進行操作",
      C: "CISC(Complete Instruction Set Computer)代表完整指令集計算機，它具有大量指令集",
      D: "SIMD(Single Instruction, Multiple Data)代表單指令流、多數據流"
    },
    answer: "C",
    explanation: "CISC 的全名為「Complex Instruction Set Computer（複雜指令集計算機）」，並非 Complete Instruction Set Computer，故 (C) 錯誤。",
    keyPoint: "RISC＝Reduced（精簡）；CISC＝Complex（複雜），非 Complete。"
  },
  {
    id: 3,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "OSI 七層模型與協定",
    question: "OSI 七層模型是網路通信的重要參考模型。下列關於 OSI 模型中各層功能的敘述，何者錯誤？",
    options: {
      A: "應用層是 OSI 模型的最上層，負責與使用者的應用程式進行直接的互動，規範各項網路服務的使用者介面的通訊協定",
      B: "實體層負責將資料轉換為電子信號並在物理媒介上傳輸，它是 OSI 模型的最底層，與硬體設備如網卡、網路線等直接相關",
      C: "網路層主要負責網路路由及定址功能，HTTP、ARP 及 FTP 均屬於網路層的協定",
      D: "傳輸層負責兩個端點之間的資料傳輸控制，包括流量控制和錯誤檢測，TCP、UDP 屬於傳輸層的協定"
    },
    answer: "C",
    explanation: "HTTP 與 FTP 皆屬於「應用層（Layer 7）」協定，並非網路層協定，故 (C) 錯誤。",
    keyPoint: "HTTP、FTP、SMTP、DNS 屬於應用層；IP、ICMP 屬於網路層。"
  },
  {
    id: 4,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "創用 CC 授權代碼",
    question: "某設計資源的使用條件為：需標示原作者，不得作商業用途，允許改作，但修改後作品須使用相同授權條款分享。請問其授權代碼為何？",
    options: { A: "CC BY", B: "CC BY-NC", C: "CC BY-ND-SA", D: "CC BY-NC-SA" },
    answer: "D",
    explanation: "標示原作者（BY）＋不得商業用途（NC）＋改作須採相同授權分享（SA）＝ CC BY-NC-SA。（註：ND 與 SA 互斥，故 C 本身即不合法）。",
    keyPoint: "BY（姓名標示）+ NC（非商業）+ SA（相同方式分享）= CC BY-NC-SA。"
  },
  {
    id: 5,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "TCP/IP 協定功能",
    question: "有關 TCP/IP 通訊協定，下列敘述何者正確？",
    options: {
      A: "FTP 通訊協定用於模擬遠端主機操作、提供命令列存取功能",
      B: "ICMP 通訊協定用於回報網路傳輸異常情形，協助檢查網路連線狀態與節點可達性",
      C: "IMAP 通訊協定用於下載遠端伺服器檔案至本地電腦",
      D: "ARP 通訊協定是根據目的地的 MAC 位址查詢其對應的 IP 位址"
    },
    answer: "B",
    explanation: "(A) 遠端命令列存取為 Telnet/SSH，FTP 為檔案傳輸；(C) IMAP 為電子郵件讀取管理協定；(D) ARP 是由 IP 查詢 MAC 位址（由 MAC 查 IP 為 RARP）；僅 (B) ICMP 敘述正確。",
    keyPoint: "ICMP 負責錯誤回報與 ping 連通測試；ARP＝IP→MAC。"
  },
  {
    id: 6,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "二補數表示法特性",
    question: "下列關於 2 的補數表示法(2's complement)的敘述，何者錯誤？",
    options: {
      A: "最小的負數無法用正整數表示，因為超出範圍會造成 overflow",
      B: "-1 通常表示為全為 1 的位元值，例如在 8 位元中為 11111111",
      C: "0 與 -0 是不同的表示方式，但值相等",
      D: "若使用 n 位元表示法，其整數表示範圍為 -2^(n-1) 到 2^(n-1)-1"
    },
    answer: "C",
    explanation: "二的補數最大優點之一是「0 只有唯一一種表示法（全為 0）」，不存在 +0 與 -0 兩種編碼（符號大小法與一的補數才會有 +0、-0），故 (C) 錯誤。",
    keyPoint: "2's complement 僅有唯一 0，故負數可多表示一個值（-2^(n-1)）。"
  },
  {
    id: 7,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "位元邏輯運算",
    question: "10101011₂ XOR NOT(3B₁₆) 等於多少 16 進位？",
    options: { A: "6F₁₆", B: "F6₁₆", C: "BC₁₆", D: "C7₁₆" },
    answer: "A",
    explanation: "先將 3B₁₆ 轉為二進位 0011 1011₂，取 NOT 得 1100 0100₂。再計算 1010 1011₂ XOR 1100 0100₂：高 4 位 1010 XOR 1100 = 0110 (6)；低 4 位 1011 XOR 0100 = 1111 (F)，結果為 6F₁₆。",
    keyPoint: "NOT(3B₁₆) = C4₁₆；AB₁₆ XOR C4₁₆ = 6F₁₆。"
  },
  {
    id: 8,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "物聯網架構",
    question: "物聯網(IoT)的技術與發展說明，下列何者錯誤？",
    options: {
      A: "根據 ETSI(歐洲電信標準協會)的定義將其架構分成三層分別為硬體層、網路層、應用層",
      B: "路由器是屬於網路層之設備",
      C: "較常使用的無線通訊技術包括 LPWAN、5G NR",
      D: "車聯網的應用較適用廣域無線技術"
    },
    answer: "A",
    explanation: "物聯網標準三層架構為「感知層（Perception Layer）、網路層（Network Layer）、應用層（Application Layer）」（ETSI M2M 亦分為裝置／閘道域、網路域、應用域），並非「硬體層」，故 (A) 錯誤。",
    keyPoint: "物聯網標準三層：感知層、網路層、應用層。"
  },
  {
    id: 9,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "IPv4 與 IPv6 規格",
    question: "IPv4 位址已耗盡，取而代之的定址方式為 IPv6，請問下列關於 IPv4 與 IPv6 的敘述何者正確？",
    options: {
      A: "IPv6 位址長度是 IPv4 的八倍",
      B: "2001:0db8:85a3::1 為一正確的 IPv6 地址表示",
      C: "IPv6 地址以六組十六進制數字表示，每組用冒號分隔",
      D: "IPv6 與 IPv4 位址配置方式皆可手動設定"
    },
    answer: "B",
    explanation: "(A) 錯，IPv6 為 128 位元，是 IPv4（32 位元）的 4 倍；(C) 錯，IPv6 以 8 組 16 位元十六進位表示；(B) 2001:0db8:85a3::1 僅使用一次 :: 省略連續 4 組 0000，為標準合法之 IPv6 壓縮表示法（註：實務上 IPv4 與 IPv6 亦可手動靜態設定，本題命題核心在測驗 IPv6 合法格式）。",
    keyPoint: "IPv6＝128-bit（8 組 16 進位），雙冒號 :: 最多只能出現一次。"
  },
  {
    id: 10,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "非對稱式秘密通訊",
    question: "在公開金鑰密碼系統中，小明若要在網路上進行「秘密通訊」傳遞一封情書給小華，下列步驟何者正確？",
    options: {
      A: "以小華的公鑰加密，再以小華的私鑰解密",
      B: "以小華的私鑰加密，再以小華的公鑰解密",
      C: "以小明的公鑰加密，再以小明的私鑰解密",
      D: "以小華的公鑰加密，再以小明的私鑰解密"
    },
    answer: "A",
    explanation: "秘密通訊（確保只有接收者小華能看到內容）須使用「接收者小華的公鑰」加密，如此只有擁有對應私鑰的小華能用「小華的私鑰」解密閱讀。",
    keyPoint: "秘密通訊＝接收方公鑰加密、接收方私鑰解密；數位簽章＝發送方私鑰簽署、發送方公鑰驗證。"
  },
  {
    id: 11,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "網頁 3D 技術 VRML",
    question: "下列哪一種技術或語言可以將 2D 平面影像改為 3D 立體形式呈現於網頁中，讓瀏覽者有身歷其境的感覺？",
    options: { A: "HTML5", B: "VRML", C: "JavaScript", D: "CSS3" },
    answer: "B",
    explanation: "VRML（Virtual Reality Modeling Language，虛擬實境建模語言）是專為全球資訊網設計的標準檔案格式與語言，用來描述與呈現互動式 3D 立體虛擬場景。",
    keyPoint: "網頁 3D 虛擬實境建模語言＝VRML（後續演進為 X3D / WebGL）。"
  },
  {
    id: 12,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "CSMA/CD 存取機制",
    question: "關於 CSMA/CD(載波偵測多重存取/碰撞偵測)機制，下列敘述何者正確？",
    options: {
      A: "主要應用於星狀拓樸網路中處理資料遺失的規則",
      B: "是一種避免記號封包遺失的機制",
      C: "可降低匯流排拓樸網路中資料碰撞的機率",
      D: "適用於所有網路拓樸以提升傳輸效率"
    },
    answer: "C",
    explanation: "CSMA/CD 應用於傳統共享媒體之匯流排（Bus）拓樸乙太網路（IEEE 802.3），傳送前先監聽載波是否空閒以降低碰撞機率，發生碰撞時則停止發送並採二進位指數退避重傳。",
    keyPoint: "CSMA/CD 對應匯流排拓樸有線乙太網；記號（Token）則屬 Token Ring。"
  },
  {
    id: 13,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "CPU 管線化技術 Pipeline",
    question: "一個指令的處理可分為擷取(fetch)、解碼(decode)、執行(execute)、寫回(writeback)四個步驟。為提升 CPU 執行效率，於第一個指令進入解碼步驟時，同時執行下一個指令的擷取步驟，此種技術為何？",
    options: {
      A: "Virtualization Technology",
      B: "Speedstep",
      C: "Pipeline",
      D: "Hyper-Threading"
    },
    answer: "C",
    explanation: "管線化（Pipeline）將指令執行拆分為多個階段，讓不同指令在不同階段重疊並行處理（如同工廠組裝線），大幅提高指令吞吐量（Throughput）。",
    keyPoint: "不同指令分階段重疊執行＝Pipeline（管線化）。"
  },
  {
    id: 14,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "SSL/TLS 保護範圍",
    question: "SSL/TLS 協定是目前常見的網路安全通訊機制，下列何者不屬於其保護範圍？",
    options: {
      A: "防止資料在傳輸過程中遭到窺視",
      B: "防止資料在傳輸過程中遭到竄改",
      C: "驗證網站之身分",
      D: "驗證網站用戶之身分"
    },
    answer: "D",
    explanation: "一般網頁使用的單向 SSL/TLS 憑證機制提供傳輸加密（防窺視）、MAC/完整性驗證（防竄改）及驗證網站伺服器身分；確認網站用戶身分則需靠登入帳密、MFA 或額外的用戶端憑證（mTLS），不屬一般 SSL/TLS 預設保護範圍。",
    keyPoint: "一般 SSL/TLS 驗證「網站伺服器」身分並加密傳輸，不驗證一般用戶身分。"
  },
  {
    id: 15,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "演算法五大特性",
    question: "演算法是解決問題的一系列步驟，下列何者不是演算法的特性？",
    options: { A: "明確性", B: "可用性", C: "有限性", D: "有效性" },
    answer: "B",
    explanation: "Knuth 定義演算法的五大特性為：輸入（Input）、輸出（Output）、明確性（Definiteness）、有限性（Finiteness）與有效性（Effectiveness）；「可用性」屬於資安 CIA 或軟體品質屬性，非演算法特性。",
    keyPoint: "演算法五大特性：輸入、輸出、明確性、有限性、有效性。"
  },
  {
    id: 16,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "作業系統輾轉現象 Thrashing",
    question: "當記憶體中執行的程序數目愈多，而 CPU 的使用率卻不增反降，通常是發生了下列何種現象？",
    options: {
      A: "需求分頁(demand paging)",
      B: "碎片化(fragmentation)",
      C: "分頁錯誤(page fault)",
      D: "輾轉現象(thrashing)"
    },
    answer: "D",
    explanation: "當多元程式度過高導致實體記憶體頁框嚴重不足時，系統頻繁發生分頁置換（Page Fault），CPU 時間大量耗費在磁碟換頁 I/O 而非有效運算，導致使用率驟降，稱為輾轉現象（Thrashing）。",
    keyPoint: "程序愈多 CPU 使用率反降、瘋狂換頁＝輾轉現象（Thrashing）。"
  },
  {
    id: 17,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "基本資料結構應用",
    question: "在計算機組織中堆疊(Stack)、佇列(Queue)和鏈結串列(Linked List)是三種基本的資料結構，其應用與技術說明何者錯誤？",
    options: {
      A: "堆疊是一種後進先出(LIFO)的資料結構，Push 表示將一個元素推入堆疊",
      B: "佇列是一種先進先出(FIFO)的資料結構，Dequeue 表示從佇列的前端移除並返回最前面的元素",
      C: "網路請求或客戶服務中心用於管理請求的處理順序適用堆疊方式處理",
      D: "鏈結串列可用於管理記憶體區塊的分配和釋放"
    },
    answer: "C",
    explanation: "網路請求排隊與客戶服務中心皆須遵守先到先服務（FIFO）公平原則，應使用「佇列（Queue）」而非堆疊（Stack），故 (C) 錯誤。",
    keyPoint: "排隊請求管理＝Queue（FIFO），絕非 Stack（LIFO）。"
  },
  {
    id: 18,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "二元搜尋前提檢驗",
    question: "下列哪一序列資料，無法直接使用二元搜尋(Binary Search)來尋找資料？",
    options: {
      A: "100, 98, 30, 17, 8, 6, 1, 2, 0",
      B: "1, 5, 6, 8, 9, 12, 15, 20, 30, 53",
      C: "-2, 0, 1, 3, 5, 8, 11, 40, 42, 44",
      D: "1, 12, 15, 40, 50, 55, 101, 121, 140"
    },
    answer: "A",
    explanation: "二元搜尋要求序列必須完全有序（遞增或遞減皆可）。觀察 (A) 結尾處「1, 2, 0」破壞了遞減順序（1 < 2），故無法直接使用二元搜尋；(B)(C)(D) 皆為嚴格遞增序列。",
    keyPoint: "二元搜尋檢查每一對相鄰元素是否單調：(A) 的 1, 2, 0 順序錯亂。"
  },
  {
    id: 19,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "邊緣運算 Edge Computing",
    question: "下列何者為符合邊緣運算(Edge Computing)的主要特性？",
    options: {
      A: "是一種集中式計算架構",
      B: "此架構能夠實現低延遲及即時反應",
      C: "旨在將數據處理和分析移至雲端伺服器設備上進行",
      D: "能降低資料儲存成本"
    },
    answer: "B",
    explanation: "邊緣運算屬於分散式計算架構（A 錯），將資料運算從雲端下放至靠近資料來源的端點設備進行（C 錯），核心優勢在於大幅降低傳輸延遲並實現即時反應（B 對）。",
    keyPoint: "Edge Computing 核心特性：分散式、就近運算、低延遲與即時反應。"
  },
  {
    id: 20,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "統計與資料分析語言",
    question: "下列哪種人工智慧語言專為統計分析，擁有強大的資料處理能力並常用於資料分析和機器學習？",
    options: { A: "Julia", B: "R", C: "Prolog", D: "Lisp" },
    answer: "B",
    explanation: "R 語言專為統計計算、資料視覺化與數據分析而設計，內建豐富統計模型與機器學習套件；Prolog 與 Lisp 為傳統符號 AI 語言；Julia 專長高效能科學數值計算。",
    keyPoint: "專為統計分析與繪圖設計的語言＝R 語言。"
  },
  {
    id: 21,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "機器學習演算法辨析",
    question: "人工智慧中有多種機器學習演算法，下列何者錯誤？",
    options: { A: "ANOVA", B: "Hierarchical Clustering", C: "Q-Learning", D: "SVM" },
    answer: "A",
    explanation: "ANOVA（變異數分析，Analysis of Variance）是傳統推論統計學中用來檢定多組樣本平均數是否有顯著差異的假設檢定方法，並非機器學習演算法；(B) 階層式分群（非監督）、(C) 強化學習、(D) 支援向量機（監督）皆屬機器學習演算法。",
    keyPoint: "ANOVA 為統計檢定方法；Hierarchical Clustering、Q-Learning、SVM 皆為 ML 演算法。"
  },
  {
    id: 22,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "人工智慧與機器學習概念",
    question: "有關人工智慧(AI)的敘述，下列何者錯誤？",
    options: {
      A: "專家系統又稱知識庫系統，其中的知識庫為此系統的核心",
      B: "自然語言為人類所使用的語言，而研究自然語言必須將語音辨識一併列入考慮",
      C: "類神經網路是模仿生物的神經網路的結構和功能，適合用來解決圖像辨識的問題",
      D: "機器學習是讓機器透過寫入大量規則來模擬人類的推理與決策能力"
    },
    answer: "D",
    explanation: "「人工撰寫大量明確規則（if-then）」屬於傳統規則式系統／專家系統；機器學習（Machine Learning）的核心精神是讓機器「從大量資料中自動學習規律與參數」，而非由人類硬寫規則，故 (D) 錯誤。",
    keyPoint: "規則式系統＝人類寫規則；機器學習＝從資料自動學習模型與規律。"
  },
  {
    id: 23,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "類神經網路激勵函數",
    question: "類神經網路中，下列哪一個選項主要負責引入非線性能力，使網路能夠學習複雜的模式？",
    options: {
      A: "權重(Weights)",
      B: "偏差(Bias)",
      C: "激勵函數(Activation Function)",
      D: "損失函數(Loss Function)"
    },
    answer: "C",
    explanation: "若神經網路沒有非線性激勵函數（如 ReLU、Sigmoid、Tanh、GELU），多層線性加權疊加仍等價於單層線性轉換；激勵函數正是引入非線性轉換、讓深度網路能擬合任意複雜函數的關鍵。",
    keyPoint: "引入非線性表達能力的核心元件＝激勵函數（Activation Function）。"
  },
  {
    id: 24,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "RLHF 獎勵模型訓練資料",
    question: "ChatGPT 中用於訓練 reward model 的人類回饋資料屬於哪一類型？",
    options: { A: "分類標籤", B: "連續數值評分", C: "排序資料", D: "開放式評論" },
    answer: "C",
    explanation: "在 InstructGPT / ChatGPT 的 RLHF（人類回饋強化學習）流程中，人類標註者針對同一個提示詞產生的多個模型回覆進行偏好排序（Comparison / Ranking Data，由最佳排到最差），因其跨標註者一致性遠高於直接打絕對分數，再以此排序資料訓練獎勵模型（Reward Model）。",
    keyPoint: "RLHF Reward Model 訓練資料＝人類對多個回覆的「偏好排序資料（Ranking）」。"
  },
  {
    id: 25,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "資料庫三層架構",
    question: "網路資料庫系統常見的三層架構(3-Tier)包含下列哪三個部分？",
    options: {
      A: "網頁伺服器、資料庫管理系統、資料庫",
      B: "前端設計、後端程式、資料庫",
      C: "用戶端、應用程式、資料庫",
      D: "瀏覽器、網路、伺服器"
    },
    answer: "C",
    explanation: "標準三層式系統架構（3-Tier Architecture）分為：展示層（用戶端 Client）、邏輯層（應用程式伺服器 Application Tier）與資料層（資料庫伺服器 Database Tier）。",
    keyPoint: "3-Tier 架構：用戶端（Presentation）→ 應用程式（Logic）→ 資料庫（Data）。"
  },
  {
    id: 26,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "關聯式代數運算",
    question: "在關聯式資料庫中，從一個資料表(關係)中，挑選出特定的欄位(屬性)，去掉不需要的欄位，形成新的資料表。應使用下列哪一種運算？",
    options: {
      A: "投影運算(PROJECT)",
      B: "選擇運算(SELECT)",
      C: "關聯運算(JOIN)",
      D: "聯集運算(UNION)"
    },
    answer: "A",
    explanation: "關聯代數中，投影運算（PROJECT, π）用於垂直挑選特定欄位（屬性）；選擇運算（SELECT, σ）用於水平篩選符合條件的資料列（值組）。",
    keyPoint: "PROJECT（投影）挑「直行欄位」；SELECT（選擇）篩「橫列紀錄」。"
  },
  {
    id: 27,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "資料探勘技術",
    question: "下列哪一項資料探勘(data mining)的技術，可以用來找出習慣借實體書的讀者與習慣借電子書的讀者之間的差異？",
    options: {
      A: "類別描述(Class Description)",
      B: "類別鑑別(Class Discrimination)",
      C: "集群分析(Cluster Analysis)",
      D: "關聯分析(Association Analysis)"
    },
    answer: "B",
    explanation: "類別鑑別／區別分析（Class Discrimination / Comparison）專門用來比較目標類別（如實體書讀者）與對照類別（如電子書讀者）之間的一般特徵差異。",
    keyPoint: "比較兩個已知群體間的特徵差異＝類別鑑別（Class Discrimination）。"
  },
  {
    id: 28,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "作業系統時間切片",
    question: "請問作業系統中時間切片(time slice)指的是下列何者敘述？",
    options: {
      A: "作業系統執行其資源分配任務所需的時間量",
      B: "作業系統分配給程式執行其資源處理任務的時間量",
      C: "程式為了回應來自使用者的請求而執行的時間量",
      D: "在作業系統中，程式使用 CPU 在被作業系統中斷之前可以運行的時間量"
    },
    answer: "D",
    explanation: "在分時／循環排程（Round-Robin）作業系統中，時間切片（Time Slice / Time Quantum）是指每個行程單次獲配 CPU 後，在被時脈中斷搶占並切換給下一個行程之前，最多可連續執行的時間長度。",
    keyPoint: "Time Slice（Time Quantum）＝單次被中斷切換前可連續使用 CPU 的時間配額。"
  },
  {
    id: 29,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "Linux 排程工具",
    question: "在 Linux 系統中如果要設置工作排程器，與下列哪一個工具有關？",
    options: { A: "crontab", B: "last", C: "task scheduler", D: "time" },
    answer: "A",
    explanation: "Linux 中使用 cron 服務與 crontab 指令設定週期性自動化排程任務；Task Scheduler 為 Windows 工作排程器；last 用於查詢登入紀錄。",
    keyPoint: "Linux 定時排程＝crontab（分 時 日 月 週 指令）。"
  },
  {
    id: 30,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "死結四必要條件",
    question: "下列何者不是作業系統發生死結(Deadlock)的必要條件？",
    options: {
      A: "有些執行緒已經擁有部分資源，但是仍在等待其他需要的資源",
      B: "有多個執行緒形成一個環狀結構，每個執行緒在等待下一個執行緒釋放資源",
      C: "資源可以共享，能同時被多個執行緒使用",
      D: "資源一旦分配給某個執行緒，就只能等待持有者自行釋放，不會被強制回收"
    },
    answer: "C",
    explanation: "死結四條件為：(A) 持有且等待、(B) 循環等待、(D) 不可搶占，以及「互斥（資源不可共享）」。若資源可同時共享（C），則不會因搶奪該資源而產生死結。",
    keyPoint: "死結必要條件為「互斥（不可共享）」，資源可共享反而不會死結。"
  },
  {
    id: 31,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "Linux 檔案權限 chmod",
    question: "在 Linux 系統中，要將檔案 main.py 僅讓擁有者可以修改（讀寫），而群組和其他人只能讀取，但不可寫入及執行，要執行什麼指令？",
    options: {
      A: "chmod 444 main.py",
      B: "chmod 777 main.py",
      C: "chmod 644 main.py",
      D: "chmod 744 main.py"
    },
    answer: "C",
    explanation: "r=4、w=2、x=1。擁有者可讀寫（rw-）= 4+2 = 6；群組唯讀（r--）= 4；其他人唯讀（r--）= 4，合為 chmod 644 main.py。",
    keyPoint: "rw-r--r-- ＝ 644（擁有者讀寫 6、群組唯讀 4、其他唯讀 4）。"
  },
  {
    id: 32,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "多媒體與電子書檔案格式",
    question: "下列哪一組檔案格式的選擇與其應用情境的匹配度最高？",
    options: {
      A: "高解析度照片：JPEG；專業音訊：MP3(通用性強)；嵌入式影片：MPEG-4(廣泛支援)；跨平台電子書：AZW",
      B: "高解析度照片：PNG(支援無損壓縮)；專業音訊：FLAC(無損壓縮)；嵌入式影片：FLV(YouTube主要支援)；跨平台電子書：EPUB(開放標準)",
      C: "高解析度照片：TIF(可選無損壓縮，適用印刷)；專業音訊：AIFF(蘋果專用，通常未壓縮)；嵌入式影片：MP4(廣泛支援)；跨平台電子書：PDF(通用性強，格式固定)",
      D: "高解析度照片：GIF(支援動畫)；專業音訊：WMA(微軟專用)；嵌入式影片：WMV(微軟專用)；跨平台電子書：TXT(純文字)"
    },
    answer: "C",
    explanation: "(A) 專業音訊不宜用有損 MP3、AZW 為 Amazon Kindle 專有格式非跨平台；(B) FLV（Flash Video）早已淘汰且非 YouTube 主流；(D) GIF 僅 256 色不適合高解析度照片且 WMA/WMV 封閉；(C) TIF（印刷無損）、AIFF（無損音訊）、MP4（通用影片）、PDF（跨平台固定版面）整體匹配度最高。",
    keyPoint: "排除法：MP3 非專業無損、AZW 非跨平台、FLV 已淘汰、GIF 僅 256 色 → 選 (C)。"
  },
  {
    id: 33,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "入侵偵測系統 IDS",
    question: "入侵偵測系統(IDS)在網路安全中扮演著重要的監控角色。關於其偵測方式，下列敘述何者正確？",
    options: {
      A: "IDS 主要依賴網管人員手動輸入最新的病毒碼進行偵測",
      B: "異常偵測透過分析網路流量或系統行為是否偏離常態來發現潛在的威脅",
      C: "特徵偵測是透過建立大量正常網路行為的模型，藉此判斷是否有異常活動發生",
      D: "IDS 的主要功能是阻斷惡意的網路連線，類似於防火牆的作用"
    },
    answer: "B",
    explanation: "(A) 特徵庫多為自動更新；(C) 建立正常行為基線模型為「異常偵測」，「特徵偵測」是比對已知攻擊特徵碼；(D) 主動阻斷連線為 IPS（入侵防禦系統），IDS 以被動監控告警為主；僅 (B) 正確。",
    keyPoint: "IDS＝偵測告警（分特徵偵測與異常偵測）；IPS＝主動偵測並阻斷。"
  },
  {
    id: 34,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "網路資料交換技術",
    question: "下列哪一種資料傳輸技術，是在資料傳輸時先將資料分割成許多個特定大小的封包，在網路裝置之間獨立傳送，在目的地重新組合還原成原本的資料？",
    options: { A: "電路交換", B: "訊息交換", C: "位址交換", D: "分封交換" },
    answer: "D",
    explanation: "分封交換（Packet Switching）將資料切割為多個小封包，各封包可獨立選擇路由傳遞並在接收端重組，是網際網路（IP）的核心傳輸方式。",
    keyPoint: "切割封包、獨立路由、目的地重組＝分封交換（Packet Switching）。"
  },
  {
    id: 35,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "網路診斷指令",
    question: "下列有關網路的指令何者錯誤？",
    options: {
      A: "arp：顯示本地端的 IP 與 MAC 位址對應快取表",
      B: "netstat：檢查目前系統開啟的 port 及連線狀態",
      C: "nslookup：查詢 DNS 記錄與解析網域名稱",
      D: "ping：檢測封包經過的節點與延遲時間"
    },
    answer: "D",
    explanation: "ping 僅測試與目標主機之間的連通性與往返延遲（RTT），無法顯示沿途經過的各個路由節點；檢測封包經過的所有節點與各跳延遲的指令為 tracert（Windows）或 traceroute（Linux/macOS），故 (D) 錯誤。",
    keyPoint: "ping 測端對端連通與 RTT；tracert / traceroute 才顯示沿途經過的節點。"
  },
  {
    id: 36,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "區塊鏈應用與迷思",
    question: "關於區塊鏈(Blockchain)技術的應用與特性，下列敘述何者正確？",
    options: {
      A: "區塊鏈的不可竄改特性完全消除了交易雙方遭受詐騙或資料被偽造的風險",
      B: "區塊鏈上的每筆交易都能被公開查詢，且所有交易資料一律對所有人開放",
      C: "由於區塊鏈採用共識機制與加密技術，常被應用於分散式帳本與智慧合約等場域",
      D: "目前所有行動支付平台(如 Apple Pay、LINE Pay)均已採用區塊鏈架構以強化安全性與透明度"
    },
    answer: "C",
    explanation: "(A) 不可竄改不代表上鏈前資料不會造假或防範社交詐騙；(B) 私有鏈／聯盟鏈具備存取權限控管，並非一律對所有人公開；(D) Apple Pay、LINE Pay 屬傳統中心化支付架構；僅 (C) 正確。",
    keyPoint: "區塊鏈核心：共識機制＋密碼學雜湊 → 分散式帳本與智慧合約；但無法消除上鏈前詐騙。"
  },
  {
    id: 37,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "量子密碼 QKD 與 PQC",
    question: "關於量子密鑰分發(QKD)與後量子密碼學(PQC)，下列敘述何者錯誤？",
    options: {
      A: "QKD 利用量子物理原理進行金鑰的安全分發",
      B: "PQC 是設計在傳統電腦與網路上可執行、能抵抗量子電腦攻擊的加密技術",
      C: "QKD 使用現代密碼學方法來加密資料",
      D: "PQC 使用數學問題如格理論或雜湊函數等作為安全基礎"
    },
    answer: "C",
    explanation: "QKD（Quantum Key Distribution）利用量子力學特性（如量子不可複製定理、測不準原理）安全分發對稱金鑰（偵測竊聽），並非「使用現代密碼學方法來加密資料」，故 (C) 錯誤。",
    keyPoint: "QKD 靠「量子物理」分發金鑰；PQC 靠「數學難題（晶格/雜湊）」在傳統電腦抗量子攻擊。"
  },
  {
    id: 38,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "雲端服務模式 IaaS",
    question: "下列哪種服務或單位屬於雲端資源架構中的 IaaS？",
    options: {
      A: "Oracle ERP Cloud",
      B: "Google Map",
      C: "Microsoft Azure Virtual Machines",
      D: "Google App Engine"
    },
    answer: "C",
    explanation: "Microsoft Azure Virtual Machines（與 AWS EC2、GCP Compute Engine）提供虛擬機器、運算與儲存等底層基礎設施，屬於 IaaS。(A)(B) 屬 SaaS、(D) Google App Engine 屬 PaaS。",
    keyPoint: "IaaS（虛擬機：Azure VM / EC2）、PaaS（App Engine）、SaaS（ERP / Maps）。"
  },
  {
    id: 39,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "全球資訊網演進 Web 3.0",
    question: "下列哪一項最能正確對應全球資訊網概念中的去中心化理念？",
    options: { A: "Web 1.0", B: "Web 2.0", C: "Web 3.0", D: "Web 4.0" },
    answer: "C",
    explanation: "Web 1.0 為靜態唯讀網頁；Web 2.0 為社群互動與平台中心化；Web 3.0 主打區塊鏈、去中心化（Decentralization）與使用者掌握自身數位資產與資料所有權。",
    keyPoint: "Web 1.0 唯讀 → Web 2.0 讀寫互動 → Web 3.0 去中心化與自主所有權。"
  },
  {
    id: 40,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "布林邏輯運算式",
    question: "假設 a、b、c 為布林變數，且 a=TRUE、b=TRUE、c=FALSE。請問布林運算式 A = !a || (b && c)、B = a && !(b || c)，則 A、B 的值依序為何？",
    options: {
      A: "TRUE、TRUE",
      B: "TRUE、FALSE",
      C: "FALSE、TRUE",
      D: "FALSE、FALSE"
    },
    answer: "D",
    explanation: "代入計算：A = !TRUE || (TRUE && FALSE) = FALSE || FALSE = FALSE；B = TRUE && !(TRUE || FALSE) = TRUE && !TRUE = TRUE && FALSE = FALSE。故依序為 FALSE、FALSE。",
    keyPoint: "先算括號內，再算 NOT (!)，再算 AND (&&)，最後算 OR (||)。"
  },
  {
    id: 41,
    section: "cs",
    sectionName: "全國高中 114 資訊科技",
    points: 2,
    topic: "常見網路服務預設 Port",
    question: "以下常用的服務預設埠號碼（port number）何者錯誤？\n(A) domain：53　(B) telnet：23　(C) ssh：21　(D) pop3：110　(E) https：443　(F) smtp：35　(G) dns：51",
    options: { A: "BDE", B: "ADF", C: "AEF", D: "CFG" },
    answer: "D",
    explanation: "逐項檢查：(A) domain(DNS) 53 正確；(B) telnet 23 正確；(C) ssh 應為 22（21 為 FTP 控制埠），錯誤；(D) pop3 110 正確；(E) https 443 正確；(F) smtp 應為 25，錯誤；(G) dns 應為 53，錯誤。故錯誤者為 CFG。",
    keyPoint: "必背 Port：FTP 20/21、SSH 22、Telnet 23、SMTP 25、DNS 53、HTTP 80、POP3 110、IMAP 143、HTTPS 443。"
  }
];
