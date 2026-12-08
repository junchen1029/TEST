// 113 學年度 教育部受託辦理公立高級中等學校教師甄選：資訊科技科、資料處理科（37 題選擇題：單選 1–34 題、複選 35–37 題）
// 題目來源：阿摩線上測驗（試卷 #119676）公開選擇題；標準答案與詳解由系統逐題推導驗證
window.MOE_HS_113_QUESTIONS = [
  {
    id: 1,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "數位色彩模型",
    question: "關於色彩模型的敘述，下列何者正確？",
    options: {
      A: "在 RGB 色彩表示法中，(255,255,255) 為黑色",
      B: "在 RGB 色彩表示法中，需要 32 bits 來表達色彩",
      C: "CMYK 混合其他色的方法稱為加法混色 (additive color mixing)",
      D: "在 HSB 模型中，H 表示色相 (Hue)，S 表示飽和度 (Saturation)，B 表示亮度 (Brightness)"
    },
    answer: "D",
    explanation: "(A) RGB(255,255,255) 為白色，(0,0,0) 才是黑色；(B) 標準 RGB 全彩為 24 bits（各通道 8 bits）；(C) CMYK 為印刷用減法混色；僅 (D) 正確。",
    keyPoint: "RGB＝24-bit 加法混色（全滿為白）；CMYK＝減法混色；HSB＝色相／飽和度／亮度。"
  },
  {
    id: 2,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "網路協定功能辨析",
    question: "下列敘述何者錯誤？",
    options: {
      A: "ARP 協定可將網域名稱與 IP 位址互轉",
      B: "DHCP 可以動態的分配 IP 位址",
      C: "Telnet 可提供遠端連線功能，如登入 BBS",
      D: "NAT 技術提供虛擬 IP 與合法 IP 的轉換"
    },
    answer: "A",
    explanation: "網域名稱與 IP 位址互轉是 DNS 協定的功能；ARP（Address Resolution Protocol）是將 IP 位址解析為實體 MAC 位址，故 (A) 錯誤。",
    keyPoint: "DNS＝網域⇄IP；ARP＝IP→MAC。"
  },
  {
    id: 3,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "氣泡排序比較次數",
    question: "將 53、78、29、87、12、36 數列，利用「氣泡排序法」做遞減排序，需比較幾次？",
    options: { A: "10", B: "12", C: "14", D: "15" },
    answer: "D",
    explanation: "標準氣泡排序法對 n 筆資料需進行 (n-1) 輪掃描，總比較次數固定為 n(n - 1) / 2。n = 6 時為 5 + 4 + 3 + 2 + 1 = 15 次。（註：若採含提早結束旗標之改良式氣泡排序，第 4 輪無交換即停為 5+4+3+2 = 14 次；一般未註明改良版時以標準公式 15 次計）。",
    keyPoint: "標準氣泡排序比較次數公式：n(n - 1) / 2；n = 6 時為 15 次。"
  },
  {
    id: 4,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "Unix/Linux 目錄權限",
    question: "Unix 作業系統中，若有一目錄的權限為 drwx--x--x，請問下列敘述何者正確？",
    options: {
      A: "代表此目錄所有帳號都可以進入目錄新增、修改檔案",
      B: "目錄擁有者帳號可以讀取目錄內檔案",
      C: "所有帳號都可以讀取此目錄的檔案列表",
      D: "目錄擁有者帳號無法寫入權限"
    },
    answer: "B",
    explanation: "權限拆解：d（目錄）｜rwx（擁有者可讀、寫、進入執行）｜--x（群組僅可進入，不可列目錄或新增）｜--x（其他人僅可進入）。故僅 (B) 正確。",
    keyPoint: "drwx--x--x：擁有者具完整 rwx，群組與其他人僅有進入權（x），無 r（列出）與 w（寫入）。"
  },
  {
    id: 5,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "全關聯式快取記憶體",
    question: "下列有關全關聯式快取記憶體 (fully associative cache) 的敘述，何者正確？",
    options: {
      A: "適用在較大的快取記憶體容量時",
      B: "存取時，每一個快取區塊不需每次執行 cache hit 的檢驗",
      C: "每個主記憶體位址都可能對應到快取記憶體中的任一位址",
      D: "全關聯式快取記憶體是快取記憶體對應到主記憶體唯一的機制"
    },
    answer: "C",
    explanation: "全關聯式快取允許主記憶體的任意區塊放入快取中的任一槽位（C 正確），彈性最高但搜尋時需平行比對所有 Tag，硬體成本高僅適用小容量快取（A、B 錯）；另有直接映射與組關聯映射（D 錯）。",
    keyPoint: "全關聯快取：主記憶體任一區塊可放快取任意位置，命中率高但硬體比對成本昂貴。"
  },
  {
    id: 6,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "電腦開機啟動流程",
    question: "請重組電腦開機啟動 (booting) 時各項運作的正確順序：①執行作業系統 ②CPU 啟動後執行位於 ROM 中預設位置之指令亦即開機載入程式 (bootstrap) ③將作業系統核心載入主記憶體 ④執行輸出入及各種硬體裝置之檢查。",
    options: { A: "②①③④", B: "②③④①", C: "②④③①", D: "②③①④" },
    answer: "C",
    explanation: "標準開機流程：② 執行 ROM/BIOS 開機程式 → ④ POST 開機自我檢測硬體裝置 → ③ 載入作業系統核心至主記憶體 → ① 移交控制權執行作業系統，順序為 ②④③①。",
    keyPoint: "開機順序：ROM Bootstrap → 硬體 POST 檢查 → 載入 OS 核心 → 執行 OS。"
  },
  {
    id: 7,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "布林代數與笛摩根定理",
    question: "下列哪個布林代數運算有誤？",
    options: {
      A: "A(B+C) = AB+AC",
      B: "A+A' = 1",
      C: "(A+B)' = A'+B'",
      D: "A+BC = (A+B)(A+C)"
    },
    answer: "C",
    explanation: "依據笛摩根定理（De Morgan's Law），(A + B)' = A' · B'（或取補變且），而非 A' + B'，故 (C) 有誤。",
    keyPoint: "笛摩根定理：(A + B)' = A'B'；(AB)' = A' + B'。"
  },
  {
    id: 8,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "無線網路標準",
    question: "下列有關無線網路的技術與應用，何者錯誤？",
    options: {
      A: "WiFi 無線傳輸是使用 IEEE 802.16 協定",
      B: "藍牙是一種短距離，不受方向限制、可一對多傳輸的技術",
      C: "目前 5G 行動通訊是採用 NR 的技術",
      D: "IrDA 使用紅外線傳送資料，常用於無線鍵盤或遙控"
    },
    answer: "A",
    explanation: "Wi-Fi 無線區域網路使用 IEEE 802.11 系列協定；IEEE 802.16 為 WiMAX 都會網路標準，故 (A) 錯誤。",
    keyPoint: "802.3 有線乙太網、802.11 Wi-Fi、802.15 藍牙/ZigBee、802.16 WiMAX。"
  },
  {
    id: 9,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "資料庫正規化目的",
    question: "下列哪一個選項非資料庫正規化的目的？",
    options: {
      A: "將資料不分類別集中處理",
      B: "確定資料的相依關係",
      C: "可以不重複的資料表儲存資料",
      D: "刪掉重複的資料"
    },
    answer: "A",
    explanation: "資料庫正規化正是要依功能相依性將不同實體與類別的資料「拆分為多個關聯資料表」以減少重複與更新異常，而非將資料不分類別全塞在同一張表集中處理，故 (A) 非正規化目的。",
    keyPoint: "正規化＝依主題與功能相依拆表、消除冗餘與異常。"
  },
  {
    id: 10,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "網路上傳時間計算",
    question: "阿任家中申請的 ADSL 速度為 6Mbps/2Mbps，他想從家裡電腦傳送 30MB 資料到雲端硬碟，請問他至少需花多少時間才能完成？",
    options: { A: "15 秒", B: "120 秒", C: "40 秒", D: "5 秒" },
    answer: "B",
    explanation: "傳送資料到雲端硬碟屬於「上傳」，速率為 2 Mbps。30 MB = 30 × 8 = 240 Mb，所需時間 = 240 Mb ÷ 2 Mbps = 120 秒。",
    keyPoint: "上傳看後者速率（2Mbps），檔案 Byte 乘 8 轉 bit：30×8 ÷ 2 = 120 秒。"
  },
  {
    id: 11,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "字元編碼 ASCII 與 Unicode",
    question: "有關資料表示的方式，下列敘述何者正確？",
    options: {
      A: "使用 Unicode 表示「母親節快到了」，會佔用 6 Bytes 的空間",
      B: "在電腦中若要表示負整數，只能使用 2 的補數來表示",
      C: "若要存放 2000 種資料，使用 1 Byte 就足夠儲存",
      D: "若英文字母 A 的 ASCII 編碼十進位為 65，則英文字母 K 的 ASCII 編碼十六進位為 4B"
    },
    answer: "D",
    explanation: "(A) 6 個中文字在 Unicode(UTF-16) 佔 12 Bytes（UTF-8 佔 18 Bytes）；(B) 亦可採符號大小法或一的補數；(C) 1 Byte 僅能表示 256 種，2000 種至少需 11 bits（2 Bytes）；(D) K 為第 11 個字母，65 + 10 = 75₁₀ = 4×16 + 11 = 4B₁₆，正確。",
    keyPoint: "'A' = 65₁₀ = 41₁₆；'K' = 65 + 10 = 75₁₀ = 4B₁₆。"
  },
  {
    id: 12,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "網路設備與層級",
    question: "下列有關網路設備的敘述何者正確？",
    options: {
      A: "Hub 可連結多個裝置，資料傳送效率優於 Switch",
      B: "Router 內建路由表，可依據 MAC 位址挑選最佳路徑進行封包傳輸",
      C: "Switch 可連結區域網路中多部電腦設備，屬於資料連結層設備",
      D: "Gateway 可連結使用相同通訊協定的多個網路"
    },
    answer: "C",
    explanation: "(A) Switch 具獨立碰撞域，效率遠優於廣播式 Hub；(B) Router 依據 IP 位址（網路層）選路；(D) Gateway（閘道器）用於連接「不同」通訊協定的異質網路；僅 (C) 正確。",
    keyPoint: "Hub（L1 實體層）、Switch（L2 資料連結層）、Router（L3 網路層）、Gateway（跨協定轉譯）。"
  },
  {
    id: 13,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "網際網路預設埠號",
    question: "下列有關網際網路相關描述何者錯誤？",
    options: {
      A: "192.168.1.50 是虛擬 IP 位址，需透過 NAT 才能連線至網際網路",
      B: "210.119.240.22 為合法 IPv4 位址，其預設網路子遮罩為 255.255.255.0",
      C: "HTTPS 預設埠為 443、DNS 預設埠為 53、SMTP 預設埠為 21",
      D: "在 OSI 網路模型中，HTTP 是屬於應用層"
    },
    answer: "C",
    explanation: "SMTP（寄送電子郵件協定）的預設埠號為 25（Port 21 是 FTP 控制埠），故 (C) 錯誤。",
    keyPoint: "SMTP＝25、FTP＝21、SSH＝22、DNS＝53、HTTP＝80、HTTPS＝443。"
  },
  {
    id: 14,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "CSS 語法屬性",
    question: "有關 CSS 語法下列何者錯誤？",
    options: {
      A: "font-family 可設定字型",
      B: "text-align 可設定文字對齊方式",
      C: "padding 可設定內距",
      D: "font-weight 可設定文字的大小"
    },
    answer: "D",
    explanation: "CSS 中 `font-weight` 用於設定文字的「粗細」（如 bold、700），設定文字大小應使用 `font-size`，故 (D) 錯誤。",
    keyPoint: "font-weight＝字體粗細；font-size＝字體大小。"
  },
  {
    id: 15,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "網格運算 Grid Computing",
    question: "集結全球電腦運算能力，將可用之運算力用來解決大規模的問題，請問上述描述指的是？",
    options: {
      A: "Edge Computing",
      B: "Grid Computing",
      C: "Cloud Computing",
      D: "Bio Computing"
    },
    answer: "B",
    explanation: "網格運算（Grid Computing）將分散在全球各地的異質電腦閒置運算資源透過網路串聯成超級虛擬電腦，共同解決大規模科學計算問題（如 Folding@home、SETI@home）。",
    keyPoint: "集結全球分散電腦閒置算力解大問題＝Grid Computing（網格運算）。"
  },
  {
    id: 16,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "堆疊操作追蹤",
    question: "現有一空堆疊 S，依序執行 PUSH(8)、PUSH(5)、PUSH(8)、PUSH(5)、POP()、POP()、PUSH(4)、PUSH(3)、PUSH(8)、PUSH(5)、POP()、POP() 等指令後，堆疊 S 的頂端內容為何？",
    options: { A: "8", B: "5", C: "3", D: "4" },
    answer: "C",
    explanation: "追蹤堆疊（左底右頂）：PUSH 8,5,8,5 → [8,5,8,5]；POP 兩次 → [8,5]；PUSH 4,3,8,5 → [8,5,4,3,8,5]；POP 兩次 → [8,5,4,3]。最終頂端元素為 3。",
    keyPoint: "後兩次 PUSH(8)、PUSH(5) 隨即被兩次 POP() 抵銷，頂端停在 3。"
  },
  {
    id: 17,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "CPU 排程與飢餓現象",
    question: "以下四種排程演算法中，有哪幾項演算法會造成 starvation（飢餓）？ ①FCFS ②SJF ③Priority ④RR",
    options: { A: "①②", B: "②③", C: "①②③", D: "①③④" },
    answer: "B",
    explanation: "② SJF（最短工作優先）若不斷有短行程進入，長行程可能永遠排不到；③ Priority（優先權排程）若持續有高優先權行程插隊，低優先權行程會飢餓。① FCFS 與 ④ RR 皆具公平輪轉特性，不會發生飢餓。",
    keyPoint: "會造成 Starvation：SJF、SRTF、Priority（可搭配 Aging 老化機制解決）。"
  },
  {
    id: 18,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "雜湊演算法辨析",
    question: "雜湊演算法可以用來保護資料或是錯誤校正等許多應用，請問下列何者非雜湊演算法？",
    options: { A: "MD5", B: "RIPEMD", C: "SHA-256", D: "Clustering" },
    answer: "D",
    explanation: "MD5、RIPEMD 與 SHA-256 皆為密碼學雜湊演算法；Clustering（分群）屬於非監督式機器學習方法，非雜湊演算法。",
    keyPoint: "常見雜湊函數：MD5、SHA-1、SHA-256、SHA-3、RIPEMD。"
  },
  {
    id: 19,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "中序轉後序運算式",
    question: "現有一中序式「1*2-3/4+5*6/8」，若將其轉為後序式結果為何？",
    options: {
      A: "12*34/-56*8/+",
      B: "12*34/-56*/8+",
      C: "12*/34-56*/8+",
      D: "12*34/-+56*/8"
    },
    answer: "A",
    explanation: "依先乘除後加減、同級由左而右加括號：(((1*2) - (3/4)) + ((5*6)/8))。逐層轉後序：(12*) (34/) - → 12*34/-；((56*) 8 /) → 56*8/；兩者相加得 12*34/-56*8/+。",
    keyPoint: "5*6/8 同優先權由左而右結合為 ((5*6)/8) → 56*8/。"
  },
  {
    id: 20,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "常見應用軟體分類",
    question: "下列有關應用軟體描述何者正確？",
    options: {
      A: "可使用 Writer 或 Impress 處理長文件",
      B: "Keynote 是專門為財務報表而開發",
      C: "Calc 及 Numbers 為電子試算表軟體",
      D: "Visio 可用來開發應用程式"
    },
    answer: "C",
    explanation: "(A) Impress 為簡報軟體；(B) Keynote 為 Apple 簡報軟體；(D) Visio 為流程圖／商業圖表繪製軟體；(C) LibreOffice Calc 與 Apple Numbers 皆為電子試算表軟體，正確。",
    keyPoint: "試算表家族：Excel（微軟）、Calc（LibreOffice）、Numbers（Apple）、Google Sheets。"
  },
  {
    id: 21,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "Excel RANK 函數與絕對參照",
    question: "小宏想利用下表 EXCEL 表格（I2:I7 為 6 位同學平均分數）在 J2 儲存格算出排名（分數最高為第 1 名），並能往下填滿複製至 J7，請問 J2 應輸入哪一個函數公式？",
    customGraphic: "moe113_q21",
    options: {
      A: "=RANK(I2,I2:I7,0)",
      B: "=RANK(I2,I2:I7,1)",
      C: "=RANK(I2,$I$2:$I$7,0)",
      D: "=RANK(I2,$I$2:$I$7,1)"
    },
    answer: "C",
    explanation: "RANK(數值, 範圍, 排序方式) 中：第 3 參數為 0（或省略）代表遞減排序（高分排第 1 名，1 則為低分排第 1 名）；且為避免公式往下複製時參照範圍偏移，範圍須以絕對參照鎖定為 `$I$2:$I$7`。故為 `=RANK(I2,$I$2:$I$7,0)`。",
    keyPoint: "Excel RANK：範圍加 $ 絕對參照、第 3 參數 0＝高分第 1 名。"
  },
  {
    id: 22,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "資訊科技縮寫辨析",
    question: "下列有關資訊科技應用的敘述，何者錯誤？",
    options: {
      A: "GIS 是一套搜尋及分析地理區位特性的資訊系統",
      B: "NFC 技術是由免接觸式射頻識別 (RFID) 以及互連技術的整合演變而來",
      C: "QR Code 是二維條碼，外表成正方形，角落會有類似「回」字的圖案",
      D: "CAI 是一種透過視覺及觸覺模擬真實環境的應用"
    },
    answer: "D",
    explanation: "透過視覺及觸覺模擬真實環境的是 VR（虛擬實境，Virtual Reality）；CAI 為電腦輔助教學（Computer-Assisted Instruction），故 (D) 錯誤。",
    keyPoint: "CAI＝電腦輔助教學；VR＝虛擬實境；GIS＝地理資訊系統。"
  },
  {
    id: 23,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "網路拓樸 Topology",
    question: "下列有關網路拓樸 (Topology) 的敘述，何者錯誤？",
    options: {
      A: "匯流排拓樸 (Bus) 以一條主幹線路連接全部節點，線路尾端以終端電阻結束",
      B: "網狀拓樸 (Mesh) 每個節點之間均有兩個以上的傳輸路徑可選擇",
      C: "樹狀拓樸 (Tree) 資料傳送過程中需要使用記號 (Token) 決定網路傳輸使用權",
      D: "星狀拓樸 (Star) 所有設備都連接在 Hub (集線器) 或 Switch (交換器) 上集中管理"
    },
    answer: "C",
    explanation: "透過傳遞記號（Token）決定網路傳輸權的是「環狀拓樸（Token Ring）」，而非樹狀拓樸，故 (C) 錯誤。",
    keyPoint: "使用 Token 記號傳遞控制權＝環狀拓樸（Token Ring）。"
  },
  {
    id: 24,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "電腦硬體與儲存裝置",
    question: "下列有關電腦硬體的敘述，何者錯誤？",
    options: {
      A: "位址匯流排 (Bus) 的排線數決定可定址的最大記憶體空間",
      B: "旗標暫存器 (Flag Register) 可反應微處理機運算狀態或改變操作模式",
      C: "固態硬碟 (SSD) 使用揮發性記憶體來保存與存取資料",
      D: "SRAM 的製作元件為正反器屬靜態記憶體"
    },
    answer: "C",
    explanation: "固態硬碟（SSD）使用 NAND Flash（快閃記憶體），屬於「非揮發性記憶體（Non-volatile Memory）」，斷電後資料仍可永久保存，故 (C) 錯誤。",
    keyPoint: "RAM（SRAM/DRAM）為揮發性；SSD/ROM/Flash 為非揮發性。"
  },
  {
    id: 25,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "漢明距離計算",
    question: "請問 11100110 和 01101011 的漢明 (Hamming) 距離為：",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "C",
    explanation: "漢明距離為兩等長二進位字串對應位置上「不同位元的個數」（即 XOR 結果中 1 的個數）：11100110 XOR 01101011 = 10001101，共有 4 個 1，故漢明距離為 4。",
    keyPoint: "Hamming Distance ＝ 兩字串 XOR 後 1 的總數。"
  },
  {
    id: 26,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "資訊安全與加密分類",
    question: "下列有關資訊安全的敘述，何者錯誤？",
    options: {
      A: "防火牆可檢查 IP 位址來過濾封包",
      B: "雜湊函數 (Hash Function) 可用以儲存密碼檔案，避免系統管理人員窺視密碼",
      C: "RSA 是一種對稱加密演算法 (Symmetric Encryption Algorithm)",
      D: "將網路公用檔案設定成「唯讀」是一種系統安全措施"
    },
    answer: "C",
    explanation: "RSA 採用公鑰與私鑰成對加解密，屬於「非對稱式加密演算法（Asymmetric Encryption）」，故 (C) 錯誤。",
    keyPoint: "RSA＝非對稱式加密；AES/DES＝對稱式加密。"
  },
  {
    id: 27,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "快取記憶體技術",
    question: "下列有關快取記憶體 (Cache Memory) 的敘述，何者錯誤？",
    options: {
      A: "分為 L1、L2 與 L3 快取記憶體，存取速度 L1 ＞ L2 ＞ L3",
      B: "L1、L2 位在 CPU 內部，容量 L3 ＞ L2 ＞ L1",
      C: "快取記憶體主要是彌補 CPU 與主記憶體間存取速度的差距",
      D: "可增進整體執行速度，使用昂貴但較快速的 DRAM 技術"
    },
    answer: "D",
    explanation: "快取記憶體使用昂貴、高速、以正反器構成且不需週期性充電更新的「SRAM（靜態隨機存取記憶體）」，而非主記憶體所使用的 DRAM，故 (D) 錯誤。",
    keyPoint: "Cache 用 SRAM（快、貴、免更新）；主記憶體用 DRAM（電容式、需更新）。"
  },
  {
    id: 28,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "CPU 暫存器功能",
    question: "有關暫存器的敘述，何者錯誤？",
    options: {
      A: "程序計數器 (PC) 用於追蹤目前正在提取和執行的指令的記憶體位址",
      B: "指令暫存器 (IR) 是中央處理單元中控制單元用來儲存執行中指令的暫存器",
      C: "累加器 (ACC) 用於算術和邏輯運算，在計算過程中儲存中間結果",
      D: "位址暫存器 (AR) 用來保存當前 CPU 所訪問記憶體單元的位址"
    },
    answer: "A",
    explanation: "程序計數器（PC, Program Counter）儲存的是「下一個」即將被擷取執行之指令的記憶體位址（當指令擷取後 PC 即立刻遞增指向下一道指令），而非正在執行中的指令位址，故 (A) 錯誤。",
    keyPoint: "PC 指向「下一個」待執行的指令位址；IR 存放「目前」正在解碼執行的指令本身。"
  },
  {
    id: 29,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "影像檔案格式與壓縮",
    question: "下列有關影像檔案的敘述，何者錯誤？",
    options: {
      A: "JPG 採用非破壞性壓縮，具有極高壓縮率能維持完整影像品質",
      B: "PNG 可以製作透明背景圖片且可支援 RGB 全彩",
      C: "TIFF 可支援各種色彩模式，影像品質良好適用印刷輸出",
      D: "GIF 最多只能使用 256 色應用於網頁動畫顯示"
    },
    answer: "A",
    explanation: "JPG（JPEG）採用「破壞性（失真，Lossy）」壓縮，透過捨棄人眼較不敏感的高頻細節換取高壓縮率，並非非破壞性壓縮，故 (A) 錯誤。",
    keyPoint: "JPG＝破壞性壓縮（照片）；PNG＝無損壓縮且支援全彩與半透明。"
  },
  {
    id: 30,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "數字系統進位轉換",
    question: "有關數字系統表示與轉換，下列何者正確？",
    options: {
      A: "(100000.101)₂ = 40.875",
      B: "(11010.101)₂ = (32.5)₈",
      C: "(16C)₁₆ = 356",
      D: "(172)₈ = 132"
    },
    answer: "B",
    explanation: "逐項驗證：(A) 32 + 0.5 + 0.125 = 32.625；(B) 011(3) 010(2) . 101(5) = (32.5)₈，正確；(C) 1×256 + 6×16 + 12 = 364；(D) 1×64 + 7×8 + 2 = 122。",
    keyPoint: "二進位轉八進位：以小數點向兩側每 3 位分組。"
  },
  {
    id: 31,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "數位簽章原理",
    question: "下列有關數位簽章 (Digital Signature) 的敘述，何者錯誤？",
    options: {
      A: "數位簽章可防止雙方契約抵賴",
      B: "數位簽章功能主要在於保護訊息傳輸完整",
      C: "數位簽章是以接收者的私鑰進行加密",
      D: "數位簽章成立重點之一是憑證期限和範圍要有效，不能超過使用範圍"
    },
    answer: "C",
    explanation: "數位簽章是由「發送者（簽署者）」使用自己的私鑰對訊息摘要加密產生簽章，接收者再以發送者的公鑰驗證，並非用接收者的私鑰加密，故 (C) 錯誤。",
    keyPoint: "數位簽章＝發送者私鑰簽署、發送者公鑰驗證。"
  },
  {
    id: 32,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "音訊檔案格式與大小比較",
    question: "下列有關聲音輸出格式的敘述，何者錯誤？",
    options: {
      A: "WAV 屬於無壓縮聲音格式，在 Windows 平台受到廣泛的支援",
      B: "AAC 屬於有損音訊壓縮，可提供多聲道的立體聲環繞音效",
      C: "AIFF 格式由蘋果開發，可保留所有原始音效",
      D: "聲音檔案大小：WAV ＞ MP3 ＞ AAC ＞ AIFF"
    },
    answer: "D",
    explanation: "AIFF 與 WAV 皆為未壓縮 PCM 原始音訊格式，兩者檔案大小相近且遠大於有損壓縮的 MP3 與 AAC（應為 WAV ≈ AIFF ≫ MP3 > AAC），故 (D) 錯誤。",
    keyPoint: "未壓縮大檔：WAV、AIFF；有損壓縮中小檔：MP3、AAC。"
  },
  {
    id: 33,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "程式語言發展史",
    question: "下列有關程式語言的描述何者錯誤？",
    options: {
      A: "Python 可支持圖形使用者介面開發",
      B: "Google 創建 GO 作為 API 和線上應用的程式語言",
      C: "JavaScript 是 IBM 公司所推出的物件導向程式語言",
      D: "瀏覽器如 Chrome、Firefox 等都是使用 C/C++ 寫的"
    },
    answer: "C",
    explanation: "JavaScript 是 1995 年由網景公司（Netscape）工程師 Brendan Eich 所設計推出，並非 IBM 公司，故 (C) 錯誤。",
    keyPoint: "JavaScript 誕生於 Netscape（網景），與 Java 分屬不同語言。"
  },
  {
    id: 34,
    section: "cs",
    sectionName: "全國高中 113 資訊科技",
    points: 2,
    topic: "無線基地台 Thin AP vs Fat AP",
    question: "下列敘述，何者錯誤？",
    options: {
      A: "Big data 具有 5V 特性，分別為 Volume、Velocity、Variety、Veracity、Value",
      B: "AIoT 具備從外部數據資料中學習、做出預測性分析與判斷決策的能力，透過數據累積不斷進化，提供個人化服務的最佳體驗",
      C: "「無障礙網站」需要讓網站的使用性達到一定的標準，分為 A、AA 與 AAA 三個等級",
      D: "Thin AP (TAP) 指獨立運作且具備完整功能的無線存取點，需要每一顆 AP 進行設定，不需要其他裝置干預，成本低廉"
    },
    answer: "D",
    explanation: "獨立運作、具備完整功能且須逐台單獨設定的是「Fat AP（胖 AP / 獨立型 AP）」；Thin AP（瘦 AP）則將管理與路由功能集中至無線控制器（WLC / AC）統一控管，適用大型校園或企業部署，故 (D) 錯誤。",
    keyPoint: "Fat AP＝單機獨立設定；Thin AP＝由無線控制器（WLC）集中派發設定與管理。"
  },
  {
    id: 35,
    section: "cs",
    sectionName: "全國高中 113 資訊科技（複選）",
    points: 4,
    multiSelect: true,
    topic: "OSI 七層功能（複選）",
    question: "【複選題】下列有關 OSI 七層敘述，何者正確？",
    options: {
      A: "實體層負責將資料轉換成傳輸媒介傳遞的訊號",
      B: "網路層負責確保封包能正確送達目的地位址",
      C: "會議層建立雙方的連線並協調以雙工或半雙工方式交換資料",
      D: "表達(描述)層規劃各網路資源的使用者介面"
    },
    answer: "ABC",
    explanation: "(A) 實體層位元訊號轉換正確；(B) 網路層邏輯定址與路由轉送正確；(C) 會議層建立管理對話與協調半雙工／全雙工交換正確；(D) 規劃網路應用服務的使用者介面屬於「應用層」，表達層負責編碼轉換、壓縮與加解密。故正確為 (A)(B)(C)。",
    keyPoint: "實體層（訊號）、網路層（路由送達）、會議層（會話與雙工協調）、表達層（格式／加解密／壓縮）。"
  },
  {
    id: 36,
    section: "cs",
    sectionName: "全國高中 113 資訊科技（複選）",
    points: 4,
    multiSelect: true,
    topic: "死結四必要條件（複選）",
    question: "【複選題】死結 (Deadlock) 是指作業系統中存在一組 Process 進入互相等待對方所擁有的資源的情況。下列何者為造成死結的充要條件？",
    options: {
      A: "Hold and wait",
      B: "Circular waiting",
      C: "No preemption",
      D: "Mutual exclusion"
    },
    answer: "ABCD",
    explanation: "Coffman 提出的死結四大必要條件（同時成立時會發生死結）：(A) 持有且等待（Hold and Wait）、(B) 循環等待（Circular Waiting）、(C) 不可搶占（No Preemption）與 (D) 互斥（Mutual Exclusion），四個選項全對。",
    keyPoint: "死結四條件全選：Mutual Exclusion、Hold and Wait、No Preemption、Circular Waiting。"
  },
  {
    id: 37,
    section: "cs",
    sectionName: "全國高中 113 資訊科技（複選）",
    points: 4,
    multiSelect: true,
    topic: "作業系統主要資源管理（複選）",
    question: "【複選題】下列何者為作業系統的主要資源管理？",
    options: {
      A: "函式庫管理 (Library Management)",
      B: "記憶體管理 (Memory Management)",
      C: "設備管理 (Device Management)",
      D: "程序管理 (Process Management)"
    },
    answer: "BCD",
    explanation: "作業系統四大核心資源管理模組為：程序／處理器管理（Process Management）、記憶體管理（Memory Management）、設備／I/O 管理（Device Management）與檔案管理（File Management）。函式庫管理屬程式開發與套件管理工具範疇，故選 (B)(C)(D)。",
    keyPoint: "作業系統四大資源管理：程序、記憶體、設備（I/O）、檔案。"
  }
];
