// 115 學年度 教育部受託辦理公立高級中等學校教師甄選：資訊科技科（36 題選擇題：單選 1–32 題、多選 33–36 題）
// 題目來源：阿摩線上測驗（試卷 #139592）公開選擇題；標準答案與詳解由系統逐題推導驗證
window.MOE_HS_115_QUESTIONS = [
  {
    id: 1,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "記憶體定址計算",
    question: "某一電腦其記憶體位址由十六進制的 2000 到 DFFF 總共佔多少個位址？",
    options: { A: "16K", B: "32K", C: "48K", D: "64K" },
    answer: "C",
    explanation: "位址總數 = (DFFF₁₆ - 2000₁₆) + 1 = C000₁₆ = 12 × 16³ = 12 × 4096 = 48 × 1024 = 48K 個位址。",
    keyPoint: "起訖位址個數 = 終止位址 - 起始位址 + 1；1000₁₆ = 4K，C000₁₆ = 12 × 4K = 48K。"
  },
  {
    id: 2,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "HTTP 狀態碼",
    question: "小鹿同學在瀏覽器中輸入網址，結果卻回傳了一個「403 Forbidden」的訊息，這是 HTTP 回應狀態代碼中的哪種類別？",
    options: { A: "伺服器錯誤回應", B: "用戶端錯誤回應", C: "重新導向訊息", D: "資訊回應" },
    answer: "B",
    explanation: "HTTP 狀態碼分類：1xx 資訊回應、2xx 成功回應、3xx 重新導向、4xx 用戶端錯誤（如 403 禁止存取、404 找不到資源）、5xx 伺服器錯誤。",
    keyPoint: "4xx＝用戶端錯誤（403 Forbidden 表示無權限存取）。"
  },
  {
    id: 3,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "數位色彩模型",
    question: "下列有關 RGB、CMYK 及 HSB 的敘述何者錯誤？",
    options: {
      A: "RGB(255,255,0)表示黃色",
      B: "RGB 混色方式稱為加色法",
      C: "CMYK 分別表示青色、洋紅色、黃色及黑色，其數值都介於 0%到 100%",
      D: "HSB 數值都介於 0%到 100%"
    },
    answer: "D",
    explanation: "HSB（色相 Hue、飽和度 Saturation、明度 Brightness）中，色相 H 是以色環角度 0°～360° 表示，僅 S 與 B 介於 0%～100%，故 (D) 錯誤。",
    keyPoint: "HSB：H 為 0°–360°、S 與 B 為 0%–100%。"
  },
  {
    id: 4,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "OSI 七層模型",
    question: "在 OSI 七層模型中，關於各層的功能敘述，何者正確？",
    options: {
      A: "資料連結層(Data Link Layer)負責跨路由器的路徑選擇，並以封包(Packet)作為其資料傳輸單位",
      B: "傳輸層(Transport Layer)將資料切分為區段(Segment)，並提供 TCP 與 UDP 等傳輸模式",
      C: "網路層(Network Layer)主要負責將資料封裝成框架(Frame)，並加上實體位址(MAC Address)，以確保資料能準確送達區域網路內的特定設備",
      D: "會議層(Session Layer)主要負責資料的加密、壓縮與格式轉換，以確保不同系統間的資料呈現一致"
    },
    answer: "B",
    explanation: "(A) 跨路由路徑選擇與封包屬網路層；(C) 訊框與 MAC 位址屬資料連結層；(D) 加密壓縮格式轉換屬表達層；僅 (B) 傳輸層功能敘述正確。",
    keyPoint: "傳輸層 PDU＝Segment（TCP/UDP）；網路層＝Packet（IP）；資料連結層＝Frame（MAC）。"
  },
  {
    id: 5,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "無線網路標準 802.11",
    question: "在下列 IEEE 802.11x 的無線通訊協定，依理論上的傳輸速度，由快到慢排序，何者正確？ ①802.11a ②802.11ac ③802.11ad ④802.11b",
    options: { A: "③②④①", B: "④①②③", C: "①②③④", D: "③②①④" },
    answer: "D",
    explanation: "各標準理論速率：③802.11ad（60GHz，約 7 Gbps）> ②802.11ac（5GHz，最高約 6.9 Gbps / 常見 1.3–3.5 Gbps）> ①802.11a（5GHz，54 Mbps）> ④802.11b（2.4GHz，11 Mbps），故由快到慢為 ③②①④。",
    keyPoint: "速率排序：802.11ad > 802.11ac > 802.11a (54Mbps) > 802.11b (11Mbps)。"
  },
  {
    id: 6,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "二補數表示範圍",
    question: "有一系統使用 8 位元 2 的補數來表示一個整數，則整數可表示的範圍為多少？",
    options: { A: "-128 到 +127", B: "-128 到 +128", C: "-127 到 +127", D: "-127 到 +128" },
    answer: "A",
    explanation: "n 位元二的補數範圍為 -2^(n-1) 至 2^(n-1) - 1。n = 8 時為 -128 至 +127。",
    keyPoint: "n-bit 二補數範圍：[-2^(n-1), 2^(n-1) - 1]。"
  },
  {
    id: 7,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "子網路可用 IP 數",
    question: "一個 IP 網段使用子網路遮罩 255.255.255.192，在此網段實際上可以使用的 IP 個數是多少？",
    options: { A: "30", B: "32", C: "62", D: "64" },
    answer: "C",
    explanation: "遮罩 255.255.255.192 即 /26，主機位元為 32 - 26 = 6 bits，總位址 2⁶ = 64 個，扣除網路位址與廣播位址後，可用主機 IP 為 64 - 2 = 62 個。",
    keyPoint: "可用主機數 = 2^(主機位元數) - 2。"
  },
  {
    id: 8,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "網路傳輸速率換算",
    question: "大明從雲端硬碟檔案中，下載了一個約 400MB 的檔案，總共花費了 20 秒，請問大明所使用的網路下載速度為何？",
    options: { A: "20Mbps", B: "40Mbps", C: "80Mbps", D: "160Mbps" },
    answer: "D",
    explanation: "每秒下載位元組數 = 400 MB ÷ 20 秒 = 20 MB/s；換算為位元（1 Byte = 8 bits）得 20 × 8 = 160 Mbps。",
    keyPoint: "檔案大小用 Byte（大寫 B），網速用 bit（小寫 b），換算須乘 8。"
  },
  {
    id: 9,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "TCP/IP 與 OSI 協定",
    question: "有關 TCP/IP 及 OSI 通訊協定的說明，下列何者錯誤？",
    options: {
      A: "表達層負責對傳送的資料進行壓縮、解壓縮或是加解密",
      B: "傳輸層的通訊協定主要有 TCP 及 UDP，TCP 會確認資料是否正確送達接收端",
      C: "ICMP 是應用層的協定，負責傳輸錯誤訊息",
      D: "172.27.172.16 屬於 Class B 等級的私有 IP(Private IP)，要透過 NAT 技術才能連上 Internet"
    },
    answer: "C",
    explanation: "ICMP（網際網路控制訊息協定，如 ping 與錯誤回報）屬於「網路層（網際網路層）」，並非應用層，故 (C) 錯誤。(D) 172.16.0.0–172.31.255.255 確實為 Class B 私有 IP。",
    keyPoint: "ICMP、ARP、IP 皆屬於網路層（Layer 3）協定。"
  },
  {
    id: 10,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "電子商務安全機制",
    question: "有關「電子商務安全機制」的敘述，下列何者正確？",
    options: {
      A: "使用安全資料傳輸層 SSL(Secure Socket Layer)機制來傳輸交易資料，只需商家申請憑證，程序簡便，也能防止消費者盜刷的行為",
      B: "在進行網路銀行或信用卡線上交易時，銀行端經常會採用一次性密碼 OTP(One-Time Password)來提升交易安全",
      C: "SSL 與 SET 都可確保資料傳輸的隱密性與完整性、不可否認性，且 SSL 的安全性比 SET 高",
      D: "傳輸層保全 TLS(Transport Layer Security)與 3D-Secure 相同，都是 SSL 的改良版本，可應用於 E-mail 的安全防護"
    },
    answer: "B",
    explanation: "(A) SSL 無法驗證持卡人本人，不能防盜刷；(C) SET 需雙方與銀行三方憑證，安全性高於 SSL；(D) 3D-Secure 為信用卡線上交易驗證協定，非 SSL 改良版亦非郵件防護；僅 (B) 正確。",
    keyPoint: "OTP 一次性動態密碼可大幅降低密碼外洩與信用卡盜刷風險。"
  },
  {
    id: 11,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "CPU 時脈與 MIPS 計算",
    question: "學校某部八核心電腦的資料匯流排有 8 Bytes、位址匯流排有 32 位元、控制匯流排有 8 bits，執行一個指令需要 16 個時脈週期，一個時脈週期為 0.25ns，下列敘述何者正確？",
    options: {
      A: "CPU 內頻為 2.5 GHz",
      B: "若要傳送 CPU 讀取硬碟的訊號可由位址匯流排負責，其最大定址空間為 4GB",
      C: "八核心 CPU 表示有八個處理器，可利用平行運算提高效率",
      D: "CPU 處理速度為 250 MIPS"
    },
    answer: "D",
    explanation: "時脈頻率 = 1 / 0.25ns = 4 GHz = 4000 MHz（故 A 錯）；讀寫控制訊號由控制匯流排負責，非位址匯流排（B 錯）；八核心係指單一處理器內含八個運算核心，非八個獨立處理器（C 錯）；單一指令耗時 16 × 0.25ns = 4ns，處理速度 = 1 / 4ns = 250 × 10⁶ 指令/秒 = 250 MIPS（D 正確）。",
    keyPoint: "MIPS = 時脈頻率(MHz) ÷ CPI = 4000 ÷ 16 = 250 MIPS。"
  },
  {
    id: 12,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "軟體開發工具",
    question: "有關軟體開發程式的敘述，下列何者正確？",
    options: {
      A: "React Native 是由 Meta 公司推出，主要用來開發 Windows 環境下的軟體",
      B: "App Inventor 目前由 MIT 維護，不須安裝，透過瀏覽器就可在線上使用",
      C: "Xcode 是適合在 Windows 環境下撰寫不同程式語言，如 C++、JAVA 等",
      D: "Eclipse 主要用來開發 VB 應用程式"
    },
    answer: "B",
    explanation: "(A) React Native 主要開發跨平台行動 App（iOS/Android）；(C) Xcode 為 Apple 專供 macOS 開發 iOS/macOS 軟體之 IDE；(D) Eclipse 主力為 Java；僅 (B) MIT App Inventor 敘述正確。",
    keyPoint: "MIT App Inventor 為雲端積木式行動應用開發環境，開瀏覽器即可使用。"
  },
  {
    id: 13,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "Office 文書與試算表",
    question: "下列關於 Office 的敘述何者錯誤？",
    options: {
      A: "Word 中選取整個表格再按 Del 鍵，只能刪除表格內容，無法刪除整個表格",
      B: "在 Excel 中，有一儲存格中的內容為「國文、英文、數學」，如要以『、』為分隔符號，將「國文」「英文」「數學」分散到三個儲存格，可使用「資料剖析」功能",
      C: "在 Word 中可在頁尾插入圖片；但 PowerPoint 不行",
      D: "在 Excel 中，若儲存格的內容為文字且長度超過儲存格寬度，會以 #### 顯示"
    },
    answer: "D",
    explanation: "Excel 中僅有「數值或日期」寬度不足時會顯示 ####；若為「文字」超過欄寬，右側空白時會溢位顯示、右側有資料時則會截斷顯示，不會顯示 ####。",
    keyPoint: "Excel 顯示 #### 發生於「數值／日期寬度不足」或負日期，文字不會顯示 ####。"
  },
  {
    id: 14,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "Office Word 與 Excel",
    question: "下列關於 Office 的敘述何者錯誤？",
    options: {
      A: "在 Word 中，樣式功能可以定義一套文字色彩、大小、段落間距…等格式的規則，以便於快速使文件擁有統一的格式",
      B: "在 Word 中，更新表格內運算公式的值，需要按下快速鍵 F9",
      C: "在 Excel 儲存格中輸入 '123.56，則預設對齊方式為靠左對齊",
      D: "將文件的某一段分成二等欄，結果會自動產生「······ 分欄符號 ······」符號"
    },
    answer: "D",
    explanation: "在 Word 中僅針對「某一段」設定分欄時，前後會自動產生「分節符號(接續本頁)」，而非「分欄符號」（分欄符號需手動插入以強制換欄），故 (D) 錯誤。",
    keyPoint: "局部段落分欄會自動產生「分節符號(接續本頁)」；Excel 前置單引號 ' 視為文字預設靠左。"
  },
  {
    id: 15,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "MAC、IP 與 NAT 對應",
    question: "關於 MAC 位址、IP 位址與網域名稱，下列敘述何者正確？",
    options: {
      A: "每張網路卡只有 1 個 MAC 位址，一台電腦僅能插 1 張網路卡",
      B: "1 個公有 IP 僅可對應 1 個虛擬 IP",
      C: "每個網域名稱僅能對應 1 個公有 IP 位址",
      D: "每個 MAC 位址可對應多個虛擬 IP 位址，而多個虛擬 IP 位址能對應 1 個公有 IP 位址"
    },
    answer: "D",
    explanation: "(A) 一台電腦可安裝多張網卡；(B) 透過 NAT，1 個公有 IP 可對應多個私有/虛擬 IP；(C) 透過 DNS 負載平衡，1 個網域名稱可對應多個公有 IP；(D) 一張網卡可綁定多個虛擬/次要 IP，且多個內部私有 IP 可經 NAT 共用 1 個公有 IP，正確。",
    keyPoint: "NAT（NAPT）允許多個私有 IP 共用同一個公有 IP 連網。"
  },
  {
    id: 16,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "公有與特殊 IP 判別",
    question: "下列何者是合法的 Public IP 位址，可通過防火牆(Firewall)管制，直接在 Internet 上流通？",
    options: { A: "8.9.10.11", B: "100.254.255.256", C: "255.255.255.0", D: "127.0.0.1" },
    answer: "A",
    explanation: "(B) 末段 256 超過合法上限 255；(C) 255.255.255.0 為保留/遮罩位址；(D) 127.0.0.1 為本機迴路位址（Loopback）；僅 (A) 8.9.10.11 為合法公有 IP。",
    keyPoint: "IPv4 每組數字為 0–255；127.x.x.x 為 Loopback，10/172.16–31/192.168 為私有 IP。"
  },
  {
    id: 17,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "數位簽章運作流程",
    question: "在數位簽章(Digital Signature)的標準運作流程中，發送方與接收方需結合雜湊函數與非對稱加密技術。下列關於此流程的敘述，何者正確？",
    options: {
      A: "發送方先對原始訊息進行雜湊運算以產製訊息摘要，再使用發送方的私鑰對該摘要進行加密，此加密後的結果即為數位簽章",
      B: "接收方於驗證簽章時，需使用接收方本人的公鑰將簽章解密，並與原始訊息經雜湊運算後的結果進行比對",
      C: "雜湊函數的主要作用是將任意長度的訊息轉換為固定長度的訊息摘要，且接收方可透過摘要逆向還原出原始訊息內容",
      D: "數位簽章雖然能提供身分鑑別與不可否認性，但由於未對原始訊息進行加密，因此無法確保資料的完整性"
    },
    answer: "A",
    explanation: "(B) 應使用「發送方」的公鑰解密簽章；(C) 雜湊函數具單向不可逆性，無法還原原文；(D) 透過比對摘要即可確保資料完整性；僅 (A) 正確。",
    keyPoint: "數位簽章：發送方私鑰簽署摘要、接收方用發送方公鑰驗章，具完整性、鑑別與不可否認性。"
  },
  {
    id: 18,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "CPU 指令週期",
    question: "下列關於 CPU 指令週期(Instruction Cycle)的敘述，何者錯誤？",
    options: {
      A: "CPU 執行指令的循環順序為：擷取→解碼→執行→儲存",
      B: "擷取階段是由控制單元根據指令暫存器的位址，將指令從記憶體讀入程式計數器中",
      C: "指令擷取後，程式計數器會自動加 1(或增加一個指令長度)，以指向下一個等待執行的指令位址",
      D: "在執行階段，主要由算術邏輯單元(ALU)負責運算，並將結果存入累加器或暫存器中"
    },
    answer: "B",
    explanation: "擷取（Fetch）階段是根據「程式計數器（PC）」所存的位址，從記憶體讀取指令並載入「指令暫存器（IR）」，(B) 將 PC 與 IR 角色顛倒，故錯誤。",
    keyPoint: "Fetch：依 PC 位址讀出指令存入 IR，隨後 PC 自動遞增。"
  },
  {
    id: 19,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "堆疊與佇列特性",
    question: "關於堆疊(Stack)與佇列(Queue)之特性、運作邏輯與應用，下列敘述何者正確？",
    options: {
      A: "堆疊遵循先進先出(FIFO)原則，適合應用於印表機的文件排程",
      B: "佇列遵循後進先出(LIFO)原則，瀏覽器中的回上一頁功能之紀錄即具有佇列特色",
      C: "在程式實作上，佇列通常從後端(Rear)新增資料並從前端(Front)移除；而堆疊的插入與刪除則固定在同一端(Top)進行",
      D: "若對一初始為空的堆疊依序執行 Push(A)、Push(B)、Pop()、Push(C)、Pop()，最終留在堆疊中的元素為 C"
    },
    answer: "C",
    explanation: "(A)(B) 將 Stack(LIFO) 與 Queue(FIFO) 特性顛倒；(D) Push(A)→[A]、Push(B)→[A,B]、Pop()→[A]、Push(C)→[A,C]、Pop()→[A]，最終留下 A 而非 C；僅 (C) 正確。",
    keyPoint: "Queue：Rear 進、Front 出（FIFO）；Stack：Top 進、Top 出（LIFO）。"
  },
  {
    id: 20,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "時間複雜度比較",
    question: "將下列時間複雜度依優劣的情況（由佳至差）排序，何者正確？ ①O(n) ②O(log₂ n) ③O(1) ④O(n!) ⑤O(n²) ⑥O(n log₂ n)",
    options: { A: "③②⑥①④⑤", B: "③②⑥①⑤④", C: "③②①⑥⑤④", D: "③②①⑥④⑤" },
    answer: "C",
    explanation: "增長速率由慢（最優）至快（最差）依序為：③O(1) < ②O(log₂ n) < ①O(n) < ⑥O(n log₂ n) < ⑤O(n²) < ④O(n!)，對應 ③②①⑥⑤④。",
    keyPoint: "常見複雜度排序：O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)。"
  },
  {
    id: 21,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "排序穩定性",
    question: "下列排序演算法中，哪些屬於非穩定的排序(Unstable Sort)？ ①氣泡排序法 ②選擇排序法 ③合併排序法 ④快速排序法",
    options: { A: "②④", B: "③④", C: "②③", D: "①③" },
    answer: "A",
    explanation: "選擇排序（長距離交換）與快速排序（分區交換）可能改變相同鍵值元素的原始相對順序，屬非穩定排序（②④）；氣泡排序、插入排序與合併排序則為穩定排序。",
    keyPoint: "非穩定排序口訣「快選希堆」：快速、選擇、希爾、堆積排序。"
  },
  {
    id: 22,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "圖形走訪 BFS",
    question: "在圖形的追蹤(Graph Traversal)中，對圖形做廣度優先搜尋(BFS)時，通常會使用到何種資料結構？",
    options: { A: "樹(Tree)", B: "堆積(Heap)", C: "堆疊(Stack)", D: "佇列(Queue)" },
    answer: "D",
    explanation: "廣度優先搜尋（BFS）依距離起點的層級由近而遠逐層擴展，需使用先進先出的佇列（Queue）記錄待走訪節點；DFS 則使用堆疊（Stack）或遞迴。",
    keyPoint: "BFS → Queue（佇列）；DFS → Stack（堆疊）。"
  },
  {
    id: 23,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "Linux 常用指令",
    question: "在 Linux 作業系統中，欲顯示某一文字檔的內容，可以使用下列哪一個指令？",
    options: { A: "cat", B: "type", C: "ls", D: "edit" },
    answer: "A",
    explanation: "Linux 中 cat（concatenate）指令用來串接並顯示文字檔內容；type 為 Windows 命令提示字元指令；ls 為列出目錄清單。",
    keyPoint: "Linux 檢視檔案內容：cat、less、more、head、tail。"
  },
  {
    id: 24,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "作業系統程序狀態",
    question: "程序(Process)是作業系統正在處理中的程式，它具有多種狀態，下列關於程序的敘述，何者正確？",
    options: {
      A: "程序允許進入主記憶體中等待被分配 CPU 時間來執行，屬於等待狀態",
      B: "程序已經獲得 CPU 時間，並正在執行其指令，屬於建立狀態",
      C: "程序正在等待外部資源，如等待 I/O 操作結束，屬於結束狀態",
      D: "程序完成等待外部資源後，終止中斷，屬於就緒狀態"
    },
    answer: "D",
    explanation: "(A) 進入主記憶體等待 CPU 排程屬「就緒（Ready）」狀態；(B) 獲得 CPU 正在執行屬「執行（Running）」狀態；(C) 等待 I/O 屬「等待／阻塞（Waiting/Blocked）」狀態；(D) I/O 完成事件中斷結束後，程序回到「就緒（Ready）」狀態等待排程，正確。",
    keyPoint: "程序五狀態流轉：New → Ready ⇄ Running → Terminated；Running → Waiting → Ready。"
  },
  {
    id: 25,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "氣泡排序追蹤",
    question: "請利用氣泡排序法(Bubble Sort)將陣列中的資料：80, 50, 30, 90, 20, 70, 10, 40, 60，由左至右且由小到大排列，第三次排序後的順序為何？",
    options: {
      A: "50, 30, 20, 10, 40, 60, 70, 80, 90",
      B: "30, 20, 50, 10, 40, 60, 70, 80, 90",
      C: "20, 30, 50, 10, 60, 40, 70, 80, 90",
      D: "10, 20, 30, 40, 50, 60, 70, 80, 90"
    },
    answer: "B",
    explanation: "第 1 次後：50, 30, 80, 20, 70, 10, 40, 60, 90（90 就位）；第 2 次後：30, 50, 20, 70, 10, 40, 60, 80, 90（80 就位）；第 3 次後：30, 20, 50, 10, 40, 60, 70, 80, 90（70 就位）。",
    keyPoint: "氣泡排序由左至右掃描，第 k 輪結束時最大的 k 個數固定於最右端。"
  },
  {
    id: 26,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "作業系統死結四條件",
    question: "在多程序(Process)運作中，下列何者不是發生死結(deadlock)的充分必要條件？",
    options: {
      A: "搶占(preemption)：系統資源可被強制從一個行程中退出",
      B: "持有和等待(hold and wait)：一個行程可以在等待時持有系統資源",
      C: "互斥(mutual exclusion)：資源只能同時分配給一個行程，無法多個行程共享",
      D: "循環等待(circular waiting)：一系列行程互相持有其他行程所需要的資源"
    },
    answer: "A",
    explanation: "死結發生的四個必要條件為：互斥（Mutual Exclusion）、持有並等待（Hold and Wait）、不可搶占（No Preemption）與循環等待（Circular Wait）。(A) 寫成「搶占（可強制退出）」反而會破壞死結條件，故非死結條件。",
    keyPoint: "死結四條件：互斥、持有且等待、「不可」搶占、循環等待。"
  },
  {
    id: 27,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "區塊鏈智慧合約",
    question: "下列何者是區塊鏈「智慧合約」的正確描述？",
    options: {
      A: "交易驗證與確認的過程",
      B: "保障區塊鏈資料庫數據準確和保密的主要核心",
      C: "將合約中的交易條款或商業規則內嵌在區塊鏈系統，在交易的環節中適時地執行",
      D: "網路上共享的資產帳簿，所有參與者都能有與自己完全相同副本的帳簿"
    },
    answer: "C",
    explanation: "智慧合約（Smart Contract）是部署於區塊鏈上的自動化程式碼，當預設的合約條款或觸發條件滿足時，系統會自動執行資產轉移或商業邏輯。(A) 為共識機制、(D) 為分散式帳本。",
    keyPoint: "智慧合約＝寫成程式碼部署於區塊鏈、條件成立即自動履約。"
  },
  {
    id: 28,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "AI Agent 概念",
    question: "在人工智慧領域中，下列關於 AI 代理(AI Agent)的敘述，何者正確？",
    options: {
      A: "核心價值在於超越傳統語言模型的語言理解力，能提供更精準的問答回覆",
      B: "具備自主性與目標導向，能進行任務規劃並具備調用外部工具以執行操作的能力",
      C: "運算架構受限於特定硬體，必須在高性能圖形處理器(GPU)上才能運行",
      D: "僅限於具備實體驅動裝置的機器人系統，不涵蓋純軟體環境中的代理程式"
    },
    answer: "B",
    explanation: "AI Agent 的關鍵在於以目標為導向，能自主拆解規劃任務、維護記憶並主動呼叫外部工具／API 與環境互動完成動作；不限實體機器人，亦可純軟體或雲端 API 運行。",
    keyPoint: "AI Agent 核心三要素：自主規劃（Planning）＋記憶（Memory）＋工具調用（Tool Use）。"
  },
  {
    id: 29,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "二分搜尋法分析",
    question: "在一個包含 n 個相異整數的陣列中進行二分搜尋，下列敘述何者正確？",
    options: {
      A: "若陣列長度 n = 100，則無論目標值位於陣列中的哪個位置，二分搜尋法找到目標值所需的比較次數皆固定為 log₂ 100 次",
      B: "當資料量增加為原本的 2 倍時，二分搜尋法在最差情況下的比較次數也會隨之增加 2 倍",
      C: "若陣列數列為 [2, 5, 8, 12, 19, 25, 31, 38, 42, 50, 61, 74, 88]，以二分搜尋法搜尋目標值「12」，若採中間偏左索引方式，需經過 4 次比較即可找到目標",
      D: "若陣列長度 n = 1000，則最差情況下僅需約 11 次比較"
    },
    answer: "C",
    explanation: "驗證 (C)（索引 0～12）：第 1 次 mid=6（值 31 > 12）；第 2 次 [0..5] mid=2（值 8 < 12）；第 3 次 [3..5] mid=4（值 19 > 12）；第 4 次 [3..3] mid=3（值 12 == 12），確為 4 次。(A) 最佳僅 1 次；(B) 資料量加倍最差只多 1 次；(D) ⌊log₂ 1000⌋+1 = 10 次。",
    keyPoint: "二分搜尋中間偏左即 mid = ⌊(low + high) / 2⌋；資料量 ×2，最壞僅 +1 次比較。"
  },
  {
    id: 30,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "軟體授權與智財權",
    question: "Jacky 在執行商業委託案期間，針對不同授權類型的工具軟體進行了處置。根據各類軟體的授權規範與法律原則，下列哪一項行為完全合法且不具侵權風險？",
    options: {
      A: "將免費軟體(Freeware)進行內容調整，更動其商標識別與名稱後，以個人名義重新提供給同業好友下載使用",
      B: "將自由軟體(Free Software)組件整合至收費產品中交付客戶，以商業機密為由，拒絕揭露該組件的來源資訊與原始授權說明",
      C: "使用共享軟體(Shareware)進行專案產出，於 30 天試用期屆滿後，因軟體功能未受限制，遂判定可不支付授權費並持續用於商業接案",
      D: "取得標註為公共領域(Public Domain Software)的原始檔案，經由個人專業加工與優化後，將該衍生版本視為個人設計產出，並販售予廣告公司營利"
    },
    answer: "D",
    explanation: "公共領域軟體（Public Domain Software）已放棄著作權保護，任何人皆可自由使用、修改、衍生與商業販售（D 合法）。(A) Freeware 仍受著作權保護不可擅自改作冒名；(B) 自由軟體仍須遵守授權條款標示來源／授權；(C) 試用期滿未付費續用構成侵權。",
    keyPoint: "公共領域（Public Domain）無著作權限制；Freeware 僅免費使用但不代表可改作重製。"
  },
  {
    id: 31,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "限制條件最小生成樹",
    question: "某電信公司準備在 A、B、C、D、E 五個節點之間佈設海底電纜（成本表如下：A-C=5、A-D=7、B-C=9、B-D=8、B-E=10、C-E=8、D-E=6、C-D=15）。若因特殊安全需求，規定佈線方案中「必須包含 C-D」這段線路，請問在連接所有節點且路徑不形成迴圈的前提下，最低總成本為多少百萬元？",
    customGraphic: "moe115_q31",
    options: { A: "26", B: "34", C: "35", D: "36" },
    answer: "B",
    explanation: "先強制選入 C-D（15），剩餘需再挑 3 條權重最小且不與已選邊成環的邊：依序選 A-C（5）、D-E（6）；跳過 A-D（7，會與 A-C-D 成環）；接著選 B-D（8）即可連通全部 5 個節點。最低總成本 = 15 + 5 + 6 + 8 = 34 百萬元。",
    keyPoint: "含必選邊的 MST：先納入必選邊，再以 Kruskal 演算法依權重由小到大補齊剩餘 (V-2) 條不成環的邊。"
  },
  {
    id: 32,
    section: "cs",
    sectionName: "全國高中 115 資訊科技",
    points: 2,
    topic: "過擬合 Overfitting",
    question: "某 AI 模型在訓練集表現極佳，但在新資料上表現明顯下降，此現象最可能為何？",
    options: {
      A: "欠擬合(Underfitting)",
      B: "過擬合(Overfitting)",
      C: "強化學習失敗",
      D: "硬體效能不足"
    },
    answer: "B",
    explanation: "模型過度記住訓練集的細節與雜訊，導致在訓練集準確率極高、但在未見過的新資料上泛化能力明顯下滑，稱為過擬合（Overfitting）。",
    keyPoint: "訓練好、測試差＝Overfitting；訓練與測試皆差＝Underfitting。"
  },
  {
    id: 33,
    section: "cs",
    sectionName: "全國高中 115 資訊科技（多選）",
    points: 4,
    multiSelect: true,
    topic: "機器學習演算法分類（多選）",
    question: "【多選題】Sophie 是一間大型電商平台的數據分析師，她正試圖利用各種機器學習(Machine Learning)演算法來優化平台的營運效率。關於她所採用的演算法與對應的應用情境，下列哪些敘述是錯誤的？",
    options: {
      A: "關聯性分析(Apriori)：可用於分析購買咖啡豆的顧客，通常也會同時購買牛奶，進而優化網頁的交叉銷售推薦組合。",
      B: "分群(K-means)：屬於一種監督式學習，Sophie 必須先手動標記出哪些顧客是高消費族群，系統才能將其他數據準確歸類。",
      C: "分類(KNN)：可用於郵件系統的垃圾信過濾，透過已標記的歷史郵件特徵，來預測新收到的信件是否屬於垃圾郵件。",
      D: "線性迴歸(Linear Regression)：主要用於處理非連續性的類別資料，例如將客戶自動區分為喜歡運動與喜歡閱讀兩個群體，不涉及數值預測。"
    },
    answer: "BD",
    explanation: "(A) Apriori 關聯規則分析正確；(B) 錯誤，K-means 屬於「非監督式學習」，不需事先標記標籤；(C) KNN 監督式分類應用正確；(D) 錯誤，線性迴歸主要用於預測「連續數值」（如銷售額、房價），非類別分群。故錯誤者為 (B)(D)。",
    keyPoint: "K-means＝非監督式分群；線性迴歸＝監督式連續數值預測。"
  },
  {
    id: 34,
    section: "cs",
    sectionName: "全國高中 115 資訊科技（多選）",
    points: 4,
    multiSelect: true,
    topic: "生成式 AI 工具與幻覺（多選）",
    question: "【多選題】Alex 是一位跨境電商創辦人，正試圖導入多種生成式 AI(Generative AI)工具以優化營運流程。關於他所接觸到的工具特性、分類與技術風險，下列哪些敘述是正確的？",
    options: {
      A: "當 Alex 需要撰寫多國語言商品描述、產出客服對話劇本或進行長篇市場報告摘要時，可採用 ChatGPT、Claude 或 Gemini 等文字生成工具。",
      B: "Midjourney 與 DALL-E 屬於圖像生成工具，其核心技術在於將抽象的文字描述轉化為具體的視覺影像，在技術分類上屬於文字轉圖像(Text to Image)應用。",
      C: "若 Alex 的開發團隊使用 GitHub Copilot，該工具能透過分析上下文自動補全程式碼、撰寫註解或修正邏輯錯誤，這在分類上屬於程式碼生成，能有效提升軟體開發效率。",
      D: "生成式 AI 若產出看似合理但與事實不符的資訊，稱為幻覺(Hallucination)，這主要是因為輸入提示詞(Prompt)長度不足導致的運算溢位或硬體存取錯誤，通常只要增加指令字數即可完全消除此現象。"
    },
    answer: "ABC",
    explanation: "(A)(B)(C) 皆正確描述對應之生成式 AI 工具與應用分類。(D) 錯誤：幻覺源自語言模型依機率預測下一個詞元的本質與訓練資料侷限，並非提示詞長度不足造成的運算溢位或硬體錯誤，也無法僅靠增加字數完全消除。",
    keyPoint: "生成式 AI 幻覺源於機率預測本質，需靠 RAG、工具驗證與人工審核降低風險。"
  },
  {
    id: 35,
    section: "cs",
    sectionName: "全國高中 115 資訊科技（多選）",
    points: 4,
    multiSelect: true,
    topic: "對稱與非對稱加密比較（多選）",
    question: "【多選題】Fiona 為了強化電商平台的資料安全，與技術團隊討論對稱式與非對稱式加密的特性比較。下列哪些敘述是正確的？",
    options: {
      A: "當需要針對伺服器內大量的商品圖檔與歷史訂單進行快速加密時，選擇對稱式加密較為合適，因為其加密速度快，適合處理大規模資料。",
      B: "在多方通訊的情境下，非對稱式加密能有效解決金鑰管理問題，使用者只需妥善保管自己的私鑰，並將公鑰自由分發給任何需要傳送加密訊息給他的人。",
      C: "非對稱式加密的缺點在於金鑰管理極其困難，因為每增加一位不同的通訊對象，系統就必須為該對象維護一把獨有的專屬金鑰，導致金鑰總數隨用戶量激增。",
      D: "對稱式加密的優勢在於運算邏輯簡單且速度快；而非對稱式加密雖然運算複雜且較慢，但能解決金鑰傳輸安全問題。"
    },
    answer: "ABD",
    explanation: "(A)(B)(D) 均正確。(C) 錯誤：n 人兩兩通訊需 n(n-1)/2 把金鑰導致金鑰數呈平方激增，這是「對稱式加密」的缺點；非對稱式加密每人只需 1 對公私鑰（共 2n 把），大幅簡化金鑰管理。",
    keyPoint: "對稱式快但金鑰數 O(n²)；非對稱式慢但金鑰數 O(n) 且解決金鑰配送問題。"
  },
  {
    id: 36,
    section: "cs",
    sectionName: "全國高中 115 資訊科技（多選）",
    points: 4,
    multiSelect: true,
    topic: "作業系統資源管理（多選）",
    question: "【多選題】關於作業系統(Operating System)的資源與記憶體管理機制，下列哪些敘述是正確的？",
    options: {
      A: "緩衝區(Buffer)：主要配置於實體記憶體(RAM)中作為暫存媒介，協調 CPU 處理速度與低速外部設備(如磁碟或印表機)間的傳輸速率差異。",
      B: "虛擬記憶體(Virtual Memory)：允許程式定址空間大於實際物理記憶體，其運作本質是將部分輔助儲存空間(如硬碟)作為物理記憶體的延伸，以支援大型程式執行。",
      C: "多元處理(Multi-processing)：指系統將所有工作任務拆分為微小片段，並限制在單一的 CPU 核心內輪流完成運算，以確保資料的運作順序。",
      D: "中斷機制(Interrupt)：為維護系統穩定，硬體設備發出請求後，必須等待 CPU 完整執行完當前應用程式的運算週期，才能獲得處理權限。"
    },
    answer: "AB",
    explanation: "(A)(B) 正確。(C) 錯誤：多元處理（Multi-processing）是指系統具備多個 CPU 或多核心同時平行運算，而非限制在單一核心輪流執行（那是單核心分時多工）；(D) 錯誤：中斷機制會暫停當前行程（在目前指令完成後即刻保存狀態並切換至 ISR），不須等待整個應用程式執行完畢。",
    keyPoint: "Buffer 協調速差、Virtual Memory 延伸定址；Multi-processing＝多核心平行；Interrupt＝即時暫停切換處理。"
  }
];
