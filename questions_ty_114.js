// 114 學年度 桃園市國民中學新進教師聯合甄選：資訊科技科（50 題，原題號 51–100，每題 2 分，共 100 分）
// 題目來源：阿摩線上測驗（試卷 #127897）公開題目；標準答案與詳解由系統逐題推導驗證
window.TY_114_QUESTIONS = [
  {
    id: 51,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "物件導向三大特性",
    question: "下列哪一個不屬於物件導向程式設計的特性？",
    options: { A: "繼承", B: "多型", C: "編譯", D: "封裝" },
    answer: "C",
    explanation: "物件導向程式設計（OOP）的核心特性包含封裝（Encapsulation）、繼承（Inheritance）、多型（Polymorphism）與抽象化；「編譯」是將原始碼轉為機器碼的程序，非 OOP 特性。",
    keyPoint: "OOP 三大核心特性：封裝、繼承、多型。"
  },
  {
    id: 52,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "顯示器解析度",
    question: "以下哪一種顯示器的解析度最高？",
    options: { A: "4K", B: "QHD", C: "Full HD", D: "HD" },
    answer: "A",
    explanation: "常見解析度由高至低：4K UHD（3840×2160）> QHD/2K（2560×1440）> Full HD（1920×1080）> HD（1280×720）。",
    keyPoint: "4K (2160p) > QHD (1440p) > Full HD (1080p) > HD (720p)。"
  },
  {
    id: 53,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "網路協定 DNS",
    question: "以下哪一個協議用於將域名轉換為 IP 地址？",
    options: { A: "FTP", B: "DHCP", C: "DNS", D: "HTTP" },
    answer: "C",
    explanation: "DNS（Domain Name System，網域名稱系統）負責將易記的網域名稱解析為對應的 IP 位址。",
    keyPoint: "DNS＝網域轉 IP；DHCP＝自動配發 IP；FTP＝檔案傳輸；HTTP＝網頁傳輸。"
  },
  {
    id: 54,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "二進位轉十六進位",
    question: "將 2 進位表示法 1001100011.1110 轉換為 16 進位表示法，其結果為何？",
    options: { A: "263.E", B: "1A5.E", C: "2B3.D", D: "133.E" },
    answer: "A",
    explanation: "以小數點為界，每 4 位一組補零：整數部分 0010(2) 0110(6) 0011(3) = 263；小數部分 1110(14) = E。合併為 263.E。",
    keyPoint: "二轉十六以小數點向兩側每 4 位分組：0010=2、0110=6、0011=3、1110=E。"
  },
  {
    id: 55,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "OSI 與 MAC 位址",
    question: "在區域網路中，MAC 位址主要運作於哪一層？",
    options: { A: "實體層", B: "傳輸層", C: "網路層", D: "資料連結層" },
    answer: "D",
    explanation: "MAC 位址（48-bit 實體網卡位址）運作於 OSI 第二層「資料連結層（Data Link Layer）」，負責區域網路內部的訊框傳遞與設備識別。",
    keyPoint: "MAC 位址＝Layer 2 資料連結層。"
  },
  {
    id: 56,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "編譯器階段",
    question: "下列何者並非是編譯器的工作內容？",
    options: { A: "字義分析", B: "物件化", C: "語法分析", D: "最佳化" },
    answer: "B",
    explanation: "編譯器的標準工作流程包含：詞法分析、語法分析、語意／字義分析、中間碼產生、程式碼最佳化與目標碼產生；「物件化」並非編譯器的編譯階段。",
    keyPoint: "編譯器核心階段：詞法 → 語法 → 語意 → 中間碼 → 最佳化 → 目標碼。"
  },
  {
    id: 57,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "物聯網邊緣裝置",
    question: "物聯網(IoT)中的邊緣裝置(Edge Device)定義為？",
    options: {
      A: "雲端虛擬主機",
      B: "中央資料儲存伺服器",
      C: "負責感測或處理資料的端裝置",
      D: "協議轉換器"
    },
    answer: "C",
    explanation: "邊緣裝置位於網路邊緣靠近實體環境與資料來源處，負責感測資料擷取與就近即時運算處理，以減少回傳雲端的延遲與頻寬負荷。",
    keyPoint: "Edge Device＝靠近資料源頭、負責感測與即時就近處理的終端設備。"
  },
  {
    id: 58,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "HTTP 狀態碼",
    question: "在 HTTP 協定中，狀態碼 403 表示什麼意義？",
    options: { A: "找不到請求的資源", B: "請求被伺服器拒絕", C: "請求超時", D: "請求有誤" },
    answer: "B",
    explanation: "403 Forbidden 代表伺服器理解請求但拒絕授權存取。(A) 404 Not Found、(C) 408 Request Timeout、(D) 400 Bad Request。",
    keyPoint: "400 請求有誤、401 未驗證、403 拒絕存取、404 找不到資源。"
  },
  {
    id: 59,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "零信任資安架構",
    question: "零信任(Zero Trust)架構的核心原則是？",
    options: {
      A: "預設所有設備皆可信",
      B: "僅開放內部存取權限",
      C: "持續驗證、最小權限授權",
      D: "所有資料均加密備份"
    },
    answer: "C",
    explanation: "零信任架構的核心精神為「永不信任，一律驗證（Never Trust, Always Verify）」，對內外部所有存取皆執行持續身分驗證與最小權限授權（Least Privilege）。",
    keyPoint: "Zero Trust：永不預設信任、持續驗證、最小權限原則。"
  },
  {
    id: 60,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "GPU 與 CPU 架構比較",
    question: "GPU 相較於 CPU 擁有什麼關鍵優勢？",
    options: {
      A: "更高的晶體管數量",
      B: "更多的核心數量",
      C: "更強的平行運算能力",
      D: "更大的快取記憶體"
    },
    answer: "C",
    explanation: "GPU 設計了數千個精簡運算核心，專精於同時處理大量同質矩陣與向量運算，因此在深度學習與圖形渲染上具備遠勝 CPU 的大規模平行運算能力（B 僅為硬體特徵，C 為關鍵運算優勢）。",
    keyPoint: "CPU 擅長複雜邏輯與低延遲序列控制；GPU 擅長大規模平行運算。"
  },
  {
    id: 61,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "二元樹高度",
    question: "具有 n 個節點的二元樹，高度最高為何？",
    options: { A: "n-1", B: "log n", C: "log n + 1", D: "1" },
    answer: "A",
    explanation: "當二元樹退化為斜曲樹（Skewed Tree，每個節點皆只有單一子節點）時高度最大；以邊數定義樹高（根節點高度為 0）時，n 個節點最大高度為 n - 1。",
    keyPoint: "斜曲二元樹（退化為鏈結串列）高度最大，依邊數計為 n - 1。"
  },
  {
    id: 62,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "後序運算式求值",
    question: "以下後序表示式(Postfix form)的值為何？ `5 7 * 3 10 + + 4 /`",
    options: { A: "8", B: "12", C: "20", D: "36" },
    answer: "B",
    explanation: "逐步計算：5 7 * = 35；3 10 + = 13；35 13 + = 48；48 4 / = 12。",
    keyPoint: "後序表示式由左向右掃描，遇運算子即取出前兩個數計算後推回堆疊。"
  },
  {
    id: 63,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "時間複雜度分析",
    question: "以下演算法區塊之時間複雜度為何？",
    codeLang: "c",
    code: "int result = 1;\nfor (int i = 1; i <= n; i++)\n    for (int j = 1; j <= i; j++)\n        result = result * j;",
    options: { A: "O(n²)", B: "O(1)", C: "O(n)", D: "O(log n)" },
    answer: "A",
    explanation: "內層迴圈總執行次數為 1 + 2 + ... + n = n(n + 1)/2，最高次項為 n²，故時間複雜度為 O(n²)。",
    keyPoint: "雙層相依迴圈 1+2+...+n = n(n+1)/2 → O(n²)。"
  },
  {
    id: 64,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "Python 遞迴追蹤",
    question: "下列 Python 程式之輸出結果為何？",
    codeLang: "python",
    code: "def func(x):\n    if x == 0:\n        return 0\n    else:\n        return x + func(x // 2)\n\nprint(func(9))",
    options: { A: "20", B: "18", C: "15", D: "16" },
    answer: "D",
    explanation: "逐步展開（// 為整數除法）：func(9) = 9 + func(4) = 9 + 4 + func(2) = 9 + 4 + 2 + func(1) = 9 + 4 + 2 + 1 + func(0) = 16。",
    keyPoint: "9 + 4 + 2 + 1 + 0 = 16。"
  },
  {
    id: 65,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "人工智慧倫理",
    question: "關於人工智慧倫理，下列何者為真？",
    options: {
      A: "模型判斷結果無需說明",
      B: "訓練數據可任意擷取",
      C: "AI 應避免偏見與歧視",
      D: "使用 AI 生成內容不必揭露"
    },
    answer: "C",
    explanation: "AI 倫理強調公平性（避免資料與演算法偏見歧視）、透明可解釋性（A 錯）、合法合規取得訓練資料與隱私保護（B 錯），以及適當揭露 AI 生成內容（D 錯）。",
    keyPoint: "AI 倫理四大支柱：公平無歧視、透明可解釋、隱私合規、當責與揭露。"
  },
  {
    id: 66,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "資訊安全 CIA 三要素",
    question: "當資訊系統因遭攻擊而導致服務中斷時，最直接影響的 CIA 安全屬性是？",
    options: {
      A: "機密性(Confidentiality)",
      B: "完整性(Integrity)",
      C: "可用性(Availability)",
      D: "身分認證(Authentication)"
    },
    answer: "C",
    explanation: "可用性（Availability）確保授權使用者在需要時能正常存取系統與服務；系統遭 DDoS 或攻擊中斷服務即直接破壞可用性。",
    keyPoint: "CIA：機密性防外洩、完整性防竄改、可用性防服務中斷。"
  },
  {
    id: 67,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "雜湊演算法特性",
    question: "雜湊演算法(如 SHA-256)具備下列哪項特性？",
    options: {
      A: "可逆運算",
      B: "同一輸入可能產生不同結果",
      C: "確保資料未被竄改",
      D: "適用於資料壓縮"
    },
    answer: "C",
    explanation: "雜湊函數具單向不可逆（A 錯）、確定性（相同輸入必得相同輸出，B 錯）與雪崩效應（改動 1 bit 輸出劇變），最適合驗證資料完整性以確保未被竄改（C 對）。",
    keyPoint: "SHA-256 核心用途：驗證資料完整性（是否被竄改）。"
  },
  {
    id: 68,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "惡意程式與殭屍網路",
    question: "資訊設備受到病毒感染後，可能會在學校不知情的情況下控制網路與設備，此類攻擊手法為何？",
    options: { A: "網路釣魚", B: "殭屍網路", C: "勒索網路", D: "網路漏洞" },
    answer: "B",
    explanation: "殭屍網路（Botnet）由大量遭惡意程式感染且在受害者不知情下受駭客遠端操控（C&C）的設備組成，常被用來發動 DDoS 攻擊或散播垃圾郵件。",
    keyPoint: "受害設備被秘密遠端納管控制＝殭屍網路（Botnet）。"
  },
  {
    id: 69,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "作業系統分時系統",
    question: "在作業系統的設計理念中，以下哪一種是允許多個使用者同時共享一台電腦資源，而讓每個使用者感覺自己是擁有該專屬電腦？",
    options: {
      A: "Multi-tasking system",
      B: "Distributed system",
      C: "Multi-processor system",
      D: "Time-sharing system"
    },
    answer: "D",
    explanation: "分時系統（Time-sharing System）將 CPU 時間切成極短時間片段（Time Quantum）快速輪流分配給多個線上使用者，讓每位使用者感覺像獨佔整台主機。",
    keyPoint: "多人同時共享主機、快速輪流切換創造獨佔錯覺＝分時系統（Time-sharing）。"
  },
  {
    id: 70,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "網路釣魚 Phishing",
    question: "駭客若架設仿冒的購物網站，進而騙取使用者帳號密碼，此行為稱之為何？",
    options: { A: "SQL 注入式攻擊", B: "阻斷服務攻擊", C: "網路釣魚", D: "瀏覽器綁架攻擊" },
    answer: "C",
    explanation: "架設假冒官方或購物網站誘騙使用者輸入帳號密碼、信用卡等機密資料，屬於典型的網路釣魚（Phishing）攻擊。",
    keyPoint: "偽造網站／信件騙取個資與帳密＝網路釣魚（Phishing）。"
  },
  {
    id: 71,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "二元搜尋次數",
    question: "賓果遊戲盒有 128 張有連續序號(A001~A128)的賓果卡，學生告知想要的賓果卡號，老師即可利用二元搜尋法快速的找到該賓果卡。對於前 10 位學生，每一位學生要的賓果卡號，老師最多需看過幾張賓果卡即可找到？",
    options: { A: "7 張", B: "9 張", C: "64 張", D: "127 張" },
    answer: "A",
    explanation: "128 = 2⁷，每次二元搜尋將搜尋範圍折半（128 → 64 → 32 → 16 → 8 → 4 → 2 → 1），經 log₂(128) = 7 次比較即可鎖定唯一目標卡片（前 10 位學生抽完剩 119 張仍介於 2⁶ 與 2⁷ 之間，故最多 7 張）。",
    keyPoint: "2⁷ = 128，二元搜尋每次折半，7 次即可從 128 張中鎖定目標。"
  },
  {
    id: 72,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "排序演算法效率",
    question: "若有一萬多張不同號碼的卡片，若要以手動方式將卡片依號碼排序，請問該採取哪一種排序法才能儘快排序好所有卡片？",
    options: { A: "合併排序法", B: "插入排序法", C: "選擇排序法", D: "泡沫排序法" },
    answer: "A",
    explanation: "當 n ≈ 10,000 時，O(n log n) 的合併排序法約需 1.3 × 10⁵ 次操作；而插入、選擇、泡沫排序皆為 O(n²)，約需 10⁸ 次操作，差距近千倍，故合併排序最快。",
    keyPoint: "大筆資料排序必選 O(n log n) 演算法（Merge Sort / Quick Sort / Heap Sort）。"
  },
  {
    id: 73,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "運算思維抽象化",
    question: "在以程式解決問題時，分析出整個問題的核心並規劃出所需變數。這是實踐運算思維的哪一個面向？",
    options: {
      A: "演算法思考(Algorithmic Thinking)",
      B: "抽象化(Abstraction)",
      C: "規律辨識(Pattern Recognition)",
      D: "問題分解(Decomposition)"
    },
    answer: "B",
    explanation: "抽象化（Abstraction）係指忽略次要細節、萃取問題的核心本質，並將關鍵資訊抽象定義為變數、資料模型或參數。",
    keyPoint: "萃取核心、忽略細節並定義關鍵變數＝抽象化（Abstraction）。"
  },
  {
    id: 74,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "關聯式資料庫結構",
    question: "在關聯式資料庫表格中若有 20 名學生的姓名、班級、學號，最有可能的資料表格為何？",
    options: {
      A: "20 個資料列、3 個資料行",
      B: "3 個資料列、20 個資料行",
      C: "20 個資料行、3 個儲存格",
      D: "20 個資料列、3 個儲存格"
    },
    answer: "A",
    explanation: "在關聯式資料表中，每一筆紀錄（每位學生）為一個資料列（Row / Tuple），每個屬性欄位（姓名、班級、學號）為一個資料行（Column / Attribute），故為 20 列、3 行。",
    keyPoint: "資料列（Row）＝紀錄筆數（20 人）；資料行（Column）＝屬性欄位數（3 欄）。"
  },
  {
    id: 75,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "排序過程辨識",
    question: "以特定排序演算法由小到大排序過程如下：16, 27, 20, 13, 11, 25, 40 → 11, 27, 20, 13, 16, 25, 40 → 11, 13, 20, 27, 16, 25, 40 → 11, 13, 16, 27, 20, 25, 40 → 11, 13, 16, 20, 27, 25, 40 → 11, 13, 16, 20, 25, 27, 40。請問此為何排序演算法？",
    options: {
      A: "氣泡排序法(Bubble sort)",
      B: "插入排序法(Insertion sort)",
      C: "選擇排序法(Selection sort)",
      D: "快速排序法(Quick sort)"
    },
    answer: "C",
    explanation: "觀察每一步驟：第 1 輪將全域最小值 11 與首位 16 交換；第 2 輪將剩餘最小值 13 與第 2 位 27 交換；第 3 輪將 16 與第 3 位 20 交換……每輪挑選未排序區最小值直接交換定位，正是選擇排序法。",
    keyPoint: "每輪找最小值並直接與未排序首位交換＝選擇排序法（Selection Sort）。"
  },
  {
    id: 76,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "無號整數範圍",
    question: "若以 16 位元來表示 unsigned integer，則其所能表示的整數範圍為何？",
    options: {
      A: "[-32768, 32767]",
      B: "[-32767, 32767]",
      C: "[0, 65534]",
      D: "[0, 65535]"
    },
    answer: "D",
    explanation: "16 位元無號整數（unsigned integer）全數表示非負整數，範圍為 0 至 2¹⁶ - 1 = 65535。",
    keyPoint: "n-bit 無號整數範圍：[0, 2ⁿ - 1]；16-bit 為 [0, 65535]。"
  },
  {
    id: 77,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "子網路廣播位址",
    question: "給定網域 192.168.0.0 的遮罩(Netmask)為 255.255.48.192，請問該網段的廣播位址為何？",
    options: {
      A: "192.168.0.0",
      B: "192.168.48.254",
      C: "192.168.12.64",
      D: "192.168.15.63"
    },
    answer: "D",
    explanation: "將遮罩後兩組轉為二進位：48 = 00110000₂（低 4 位為 0，對應主機位元全填 1 得 00001111₂ = 15）、192 = 11000000₂（低 6 位為 0，對應主機位元全填 1 得 00111111₂ = 63）。合併網域 192.168.0.0 得廣播位址 192.168.15.63（註：原題 48 應係 240 之筆誤，依題目選項對應為 D）。",
    keyPoint: "將遮罩末段尾隨的 0 位元全改為 1：低 4 位 = 15、低 6 位 = 63 → 192.168.15.63。"
  },
  {
    id: 78,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "卷積神經網路 CNN",
    question: "卷積神經網路 CNN(Convolutional Neural Network) 最常應用於？",
    options: { A: "影像辨識", B: "語音辨識", C: "文字生成", D: "天氣預測" },
    answer: "A",
    explanation: "CNN 透過卷積層（Convolution）與池化層（Pooling）有效擷取二維空間中的局部特徵（邊緣、紋理、形狀），最廣泛應用於電腦視覺與影像辨識。",
    keyPoint: "CNN＝影像與視覺特徵擷取首選；RNN/Transformer＝序列與文字生成。"
  },
  {
    id: 79,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    isBonus: true,
    topic: "巢狀迴圈追蹤（官方送分題）",
    question: "【官方刪除／一律給分】以下虛擬程式碼執行後第 16 行輸出為何？",
    codeLang: "c",
    code: "int i, j;\nfor j = 1 to 9 do\n    for i = 1 to j do\n        print(i, \"x\", j, \"=\", j * i);",
    options: { A: "i x j = j*i", B: "1 x 1 = 1", C: "1 x 9 = 9", D: "9 x 9 = 81" },
    answer: "A",
    explanation: "各輪輸出行數：j=1（1行）、j=2（2行，累計3）、j=3（3行，累計6）、j=4（4行，累計10）、j=5（5行，累計15）；因此第 16 行落在 j=6, i=1，正確輸出應為「1 x 6 = 6」。因四個選項均無正確答案，桃園市試題疑義已公告本題刪除、一律給分（系統作答任選皆計分）。",
    keyPoint: "1+2+3+4+5 = 15，第 16 行對應 j=6, i=1 → 1 x 6 = 6（原題無正解故送分）。"
  },
  {
    id: 80,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "C 語言巢狀迴圈反推",
    question: "給定以下 C 語言函式，若 loop(n) 的回傳值應為 90，則 n 應該為何？",
    codeLang: "c",
    code: "int loop(int n) {\n    int i, j, x = n;\n    for (i = 1; i <= n; i++)\n        for (j = 1; j <= i; j++)\n            x++;\n    return x;\n}",
    options: { A: "11", B: "10", C: "8", D: "12" },
    answer: "D",
    explanation: "x 初值為 n，雙層迴圈共執行 1 + 2 + ... + n = n(n+1)/2 次 x++，故回傳值為 n + n(n+1)/2 = 90。代入 n = 12：12 + (12 × 13)/2 = 12 + 78 = 90。",
    keyPoint: "列式 n + n(n+1)/2 = 90 → n = 12。"
  },
  {
    id: 81,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "狀態轉換與奇偶推理",
    question: "桌上共有 5 個杯子，四個杯子朝上，一個杯子朝下。若每回合一定要翻轉任 3 個不同杯子，請問最少要翻轉幾回合才能讓所有杯口都朝上？",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "B",
    explanation: "每次翻 3 個杯子必改變朝下杯數的奇偶性（初始 1 個朝下為奇數，目標 0 個為偶數，故回合數必為奇數）。第 1 回合（初始 1 下 4 上）：無法變 0 下，改翻 1 下 2 上 → 變成 2 下 3 上；第 2 回合：翻 1 下 2 上 → 變成 3 下 2 上；第 3 回合：將 3 個朝下全翻正 → 0 下 5 上。最少 3 回合。",
    keyPoint: "奇偶性先刪去偶數選項，再以 1下 → 2下 → 3下 → 0下（3 回合）完成構造。"
  },
  {
    id: 82,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "排列置換循環與最少交換次數",
    question: "衣架上有 9 件 T-shirt（尺寸 S,M,L × 顏色 R,G,B），由左至右依序為 MB, LB, LR, SG, SB, SR, MG, LG, MR。機器人要將其重新排序成 SR, MR, LR, SG, MG, LG, SB, MB, LB，每回合挑兩件交換位置，請問最少要執行幾回合才能排序完成？",
    options: { A: "4 次", B: "5 次", C: "6 次", D: "8 次" },
    answer: "A",
    explanation: "最少任意兩兩交換次數 = 元素數 n - 不相交循環數 c。比對現有位置與目標位置（0～8）：LR(2→2)、SG(3→3) 已就位（各為長 1 循環）；LB↔MR（1↔8，長 2 循環，需 1 次）；SB↔MG（4↔6，長 2 循環，需 1 次）；MB(0→7)、LG(7→5)、SR(5→0)（長 3 循環，需 2 次）。共 5 個循環，最少交換 9 - 5 = 4 次。",
    keyPoint: "任意兩元素交換完成排序的最少次數 = n - 循環個數（長度 k 的循環需 k-1 次交換）。"
  },
  {
    id: 83,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "Python 語言特性",
    question: "以下關於 Python 語言之敘述，何者是正確的？",
    options: {
      A: "必須先編譯才能執行",
      B: "使用大括號{}來表示程式區塊",
      C: "程式撰寫的縮排會影響執行結果",
      D: "不支援物件導向的程式開發"
    },
    answer: "C",
    explanation: "Python 為直譯式高階語言（A 錯），支援物件導向（D 錯），不使用大括號而強制使用「縮排（Indentation）」定義程式區塊，縮排錯誤會直接改變邏輯或觸發 IndentationError（C 對）。",
    keyPoint: "Python 以縮排決定程式區塊結構，直譯執行且支援 OOP。"
  },
  {
    id: 84,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "Python 串列 List 特性",
    question: "在 Python 語言中，以下關於串列(List)之敘述，何者不正確？",
    options: {
      A: "串列中的元素是有順序的",
      B: "串列中的元素必須屬於同一型別",
      C: "串列中的元素可以移除",
      D: "串列的尾端可以增加新的元素"
    },
    answer: "B",
    explanation: "Python 的串列（List）是有序且可變（Mutable）的容器，允許混合存放不同資料型別的元素（如 [1, \"hello\", 3.14, True]），故 (B) 不正確。",
    keyPoint: "Python List 可混放不同型別、有序、可增刪修改。"
  },
  {
    id: 85,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "完全圖邊數公式",
    question: "對於一個有 m 個點(Node)的完全圖(Complete Graph)而言，邊(Edge)的數量為多少？",
    options: { A: "2 × m", B: "m × (m - 1) / 2", C: "m²", D: "2ᵐ" },
    answer: "B",
    explanation: "無向完全圖中任兩頂點皆有一條邊相連，邊數等於從 m 個點任選 2 點的組合數 C(m, 2) = m(m - 1) / 2。",
    keyPoint: "m 個頂點的無向完全圖邊數 = C(m, 2) = m(m-1)/2。"
  },
  {
    id: 86,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "C 語言指標與陣列",
    question: "在 C 語言中，若宣告了一個四個元素的陣列 `int Arr[4] = {1, 3, 5, 7};`，請問除了以下哪一項的值之外，其他三項的值一定相同？",
    options: { A: "Arr[1]", B: "*Arr + 2", C: "*(Arr + 1)", D: "&Arr[0] + 2" },
    answer: "D",
    explanation: "(A) Arr[1] = 3；(B) *Arr + 2 = Arr[0] + 2 = 1 + 2 = 3；(C) *(Arr + 1) = Arr[1] = 3；(D) &Arr[0] + 2 為指向 Arr[2] 的記憶體位址（指標），與前三者（整數值 3）不同。",
    keyPoint: "*(Arr + i) 等同 Arr[i]（取值）；&Arr[0] + i 為位址指標（未解參考）。"
  },
  {
    id: 87,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "函式呼叫堆疊",
    question: "程式中的函式在被連續呼叫時，主要是以下列哪一種資料結構來記錄返回的位址？",
    options: { A: "Stack", B: "Queue", C: "Tree", D: "Linked list" },
    answer: "A",
    explanation: "函式呼叫遵循「後呼叫先返回」的後進先出原則，系統利用呼叫堆疊（Call Stack）儲存返回位址、區域變數與參數。",
    keyPoint: "函式呼叫與遞迴返回位址皆由 Stack（堆疊）管理。"
  },
  {
    id: 88,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "電子郵件協定 IMAP vs POP3",
    question: "以下哪一種協定是用來在郵件伺服器上讀取和管理電子郵件？",
    options: { A: "HTTP", B: "SMTP", C: "POP3", D: "IMAP" },
    answer: "D",
    explanation: "IMAP（Internet Message Access Protocol）允許用戶端直接在郵件伺服器上讀取、分類資料夾與同步管理郵件（跨裝置同步）；POP3 主要是將郵件下載到單一本機；SMTP 用於寄信。",
    keyPoint: "SMTP 寄信；POP3 下載收信；IMAP 在伺服器端同步讀取與管理郵件。"
  },
  {
    id: 89,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "虛擬記憶體目的",
    question: "計算機中使用虛擬記憶體(Virtual Memory)的主要目的是？",
    options: {
      A: "提高 CPU 的工作頻率",
      B: "增加實體記憶體 RAM 的大小",
      C: "使用硬碟來模擬可使用的 RAM 空間",
      D: "儲存作業系統中重要的核心程式"
    },
    answer: "C",
    explanation: "虛擬記憶體透過分頁置換機制，將部分硬碟空間（Swap / Pagefile）模擬為延伸的主記憶體空間，使系統能執行超過實體 RAM 容量的程式。",
    keyPoint: "虛擬記憶體＝以硬碟輔助儲存空間模擬延伸 RAM。"
  },
  {
    id: 90,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "搜尋演算法適用條件",
    question: "以下哪一種搜尋演算法僅適合已排序的陣列？",
    options: {
      A: "BFS (Breadth First Search)",
      B: "DFS (Depth First Search)",
      C: "Binary search",
      D: "Linear search"
    },
    answer: "C",
    explanation: "二元搜尋（Binary Search）必須依賴資料已排序的單調性來折半縮小範圍，無法直接用於未排序陣列。",
    keyPoint: "Binary Search 必須資料已排序；Linear Search 不限。"
  },
  {
    id: 91,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "完整二元樹節點性質",
    question: "若 T 是一個完整二元樹(full binary tree)且有 13 個節點，下列敘述何者正確？",
    options: {
      A: "T 有 6 個非葉節點、7 個葉節點",
      B: "T 有 7 個非葉節點、6 個葉節點",
      C: "T 的左子樹與右子樹各有 6 個節點",
      D: "T 不可能有 13 個節點"
    },
    answer: "A",
    explanation: "在嚴格／完整二元樹（Full Binary Tree，每個節點有 0 或 2 個子節點）中，葉節點數 n₀ = 內部非葉節點數 n₂ + 1。已知 n₀ + n₂ = 13，解得 n₂ = 6（非葉節點）、n₀ = 7（葉節點）。",
    keyPoint: "Full Binary Tree 必滿足：葉節點數 = 內部節點數 + 1；總節點數為奇數 2k+1。"
  },
  {
    id: 92,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "對稱式加密",
    question: "對稱式加密(Symmetric Encryption)是一種加密技術，以下關於其加密與解密所用的金鑰之敘述，何者是正確的？",
    options: {
      A: "使用相同的金鑰",
      B: "不需要使用金鑰",
      C: "使用不同的兩把金鑰",
      D: "分別使用一把公鑰與一把私鑰"
    },
    answer: "A",
    explanation: "對稱式加密（如 AES、DES）在加密與解密時皆使用同一把秘密金鑰。",
    keyPoint: "對稱式＝同一把金鑰；非對稱式＝公鑰與私鑰成對使用。"
  },
  {
    id: 93,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "DHCP 協定功能",
    question: "網路協定 DHCP 的主要功能是什麼？",
    options: {
      A: "提供手動設定 IP 位址的介面",
      B: "自動分配 IP 位址及設定參數給網路上的裝置",
      C: "將網域名稱轉換成對應的 IP 位址",
      D: "加密網路傳輸資料，確保資料安全"
    },
    answer: "B",
    explanation: "DHCP（動態主機設定協定）可自動為連網裝置配發 IP 位址、子網路遮罩、預設閘道與 DNS 伺服器等網路參數。",
    keyPoint: "DHCP＝自動動態配發 IP 與網路組態參數。"
  },
  {
    id: 94,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "數位政府 MyData 平台",
    question: "行政院數位發展部推動 MyData 平台的主要目的為何？",
    options: {
      A: "提供政府預算開支透明化",
      B: "協助企業蒐集民眾資料",
      C: "提供線上報稅之單一入口",
      D: "提供個人化資料下載及服務申辦"
    },
    answer: "D",
    explanation: "MyData（個人化資料自主運用平臺）讓民眾經身分驗證與自主同意後，可安全下載存於各政府機關的個人資料（如戶籍、財稅、勞保等），或直接將資料運用於各項線上服務申辦。",
    keyPoint: "MyData 核心精神：民眾自主同意、個人化資料下載與便民線上申辦。"
  },
  {
    id: 95,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "智慧財產權分類",
    question: "以下哪一種智慧財產權類型是用來保護創新發明？",
    options: { A: "著作權", B: "專利權", C: "商標權", D: "營業機密" },
    answer: "B",
    explanation: "專利權（Patent，含發明、新型、設計專利）專門保護具備新穎性、進步性與產業利用性的技術創新發明；著作權保護表達創作、商標權保護品牌識別。",
    keyPoint: "保護技術創新發明＝專利權；保護文章／程式表達＝著作權。"
  },
  {
    id: 96,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "積木程式除錯（設為 vs 值加）",
    question: "學校數位課程平台有 128 門課程（index = 1..128），編號存於 Code[index]、觀看次數存於 View[index]（皆不相同）。請問下列兩個積木程式，哪個可以印出觀看次數最多的課程編號？",
    codeLang: "text",
    code: "【第一個程式】\n將 變數 [index] 設為 [128]\n將 變數 [i] 設為 [128]\n重複 當 [i > 1] 執行:\n    如果 [View[index] < View[i-1]] 執行:\n        將 變數 [index] 設為 [i-1]\n    將 變數 [i] 的值加 [i-1]      <-- 注意：是「值加」而非「設為」！\n輸出 [Code[index]]\n\n【第二個程式】\n將 變數 [index] 設為 [1]\n將 變數 [i] 設為 [1]\n重複 當 [i < 128] 執行:\n    如果 [View[index] < View[i+1]] 執行:\n        將 變數 [index] 設為 [i+1]\n    將 變數 [i] 的值加 [i+1]      <-- 注意：是「值加」而非「設為」！\n輸出 [Code[index]]",
    options: {
      A: "第一個程式",
      B: "第二個程式",
      C: "兩個程式都可以",
      D: "兩個程式都不可以"
    },
    answer: "D",
    explanation: "兩個程式皆誤用「將變數 i 的值加 [i±1]」（累加）取代了「將變數 i 設為 [i±1]」（或值加 ±1）：第一個程式 i 會由 128 暴增至 255、509…陷入無窮迴圈並超出陣列邊界；第二個程式 i 會跳躍為 1→3→7→15→31→63→127→255，漏掉絕大多數課程！因此兩個程式都不正確。",
    keyPoint: "積木題常見陷阱：看清楚是「設為（=）」還是「值加（+=）」。"
  },
  {
    id: 97,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "社交工程攻擊",
    question: "社交工程(Social Engineering)指的是哪一種網路攻擊模式？",
    options: {
      A: "發送大量請求癱瘓伺服器",
      B: "攔截通訊雙方的傳輸資料",
      C: "利用人性弱點取得機密資訊",
      D: "利用硬體漏洞進行攻擊"
    },
    answer: "C",
    explanation: "社交工程不靠破解密碼或系統漏洞，而是利用信任、恐懼、貪婪、緊急感等人性心理弱點，誘使受害者自行洩露帳密或點擊惡意連結。",
    keyPoint: "社交工程核心＝利用人性弱點騙取機密資訊或誘發不安全操作。"
  },
  {
    id: 98,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "關聯式資料庫特性",
    question: "以下關於關聯式資料庫(Relational Database)之敘述，何者不正確？",
    options: {
      A: "以表格(Table)形式儲存資料",
      B: "支援 SQL 查詢語言",
      C: "唯一識別資料列的欄位稱為主鍵(Primary Key)",
      D: "資料表彼此之間並無關聯性存在"
    },
    answer: "D",
    explanation: "關聯式資料庫的核心優勢正是透過主鍵（Primary Key）與外鍵（Foreign Key）在不同資料表之間建立關聯性（JOIN 查詢與參照完整性），故 (D) 不正確。",
    keyPoint: "關聯式資料庫透過主鍵（PK）與外鍵（FK）連結各資料表。"
  },
  {
    id: 99,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "佇列 Queue 原則",
    question: "資料結構中 Queue 內的資料遵循什麼進出原則？",
    options: { A: "先進先出", B: "後進先出", C: "先進後出", D: "任意進出" },
    answer: "A",
    explanation: "佇列（Queue）如同排隊，最先加入的元素最先被取出，遵循先進先出（FIFO, First-In-First-Out）原則。",
    keyPoint: "Queue＝FIFO（先進先出）；Stack＝LIFO（後進先出）。"
  },
  {
    id: 100,
    section: "cs",
    sectionName: "桃園 114 資訊科技",
    points: 2,
    topic: "伺服器作業系統",
    question: "以下哪一種作業系統最不適合作為伺服器(Server)之用？",
    options: { A: "Linux", B: "Windows 11", C: "CentOS", D: "Ubuntu" },
    answer: "B",
    explanation: "Windows 11 屬個人桌上型用戶端（Client）作業系統，有連線數與授權限制；伺服器應用應選用 Windows Server 或 Linux 系列（如 CentOS、Ubuntu Server、RHEL）。",
    keyPoint: "伺服器系統選 Linux（Ubuntu/CentOS/RHEL）或 Windows Server，非桌機版 Windows 11。"
  }
];
