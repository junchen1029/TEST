// 115 學年度 臺南市立蓮潭國民中小學(國中部)教師甄選：資訊科技科（50 題，每題 2 分，共 100 分）
// 題目來源：阿摩線上測驗（試卷 #140304）公開題目；標準答案與詳解由系統逐題推導驗證
window.TN_115_QUESTIONS = [
  {
    id: 1,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "運算式轉換",
    question: "將中序表示式 (A + B) * C 轉換成後序表示式 (Postfix) 後，結果為何？",
    options: {
      A: "AB+C*",
      B: "ABC*+",
      C: "*+ABC",
      D: "AB*C+"
    },
    answer: "A",
    explanation: "括號內 A + B 先轉為後序 AB+，再與 C 做乘法運算，將 * 置於兩者之後，得到 AB+C*。",
    keyPoint: "後序表示式將運算子放在對應運算元之後，且不需括號即可唯一決定運算順序。"
  },
  {
    id: 2,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "二元搜尋比較次數",
    question: "有一個長度為 8 的已排序陣列，使用二元搜尋尋找特定數值，最多需要幾次比較？",
    options: {
      A: "3 次",
      B: "4 次",
      C: "7 次",
      D: "8 次"
    },
    answer: "B",
    explanation: "長度為 n 的陣列使用二元搜尋，最壞情況比較次數為 ⌊log₂ n⌋ + 1。當 n = 8 時，⌊log₂ 8⌋ + 1 = 3 + 1 = 4 次（例如搜尋範圍 8 → 4 → 2 → 1，共比對 4 次）。",
    keyPoint: "二元搜尋最壞比較次數 = ⌊log₂ n⌋ + 1；n=8 時最多 4 次。"
  },
  {
    id: 3,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "排序演算法",
    question: "下列哪種排序演算法的基本思想是透過不斷交換相鄰的元素，將最大值移向一端？",
    options: {
      A: "合併排序",
      B: "快速排序",
      C: "泡沫排序",
      D: "選擇排序"
    },
    answer: "C",
    explanation: "泡沫排序（Bubble Sort）重複比較相鄰兩元素，若順序相反即交換，每一輪會將未排序區段的最大值（或最小值）像氣泡般推至一端。",
    keyPoint: "相鄰兩兩比較交換＝泡沫排序（Bubble Sort）。"
  },
  {
    id: 4,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "二元搜尋前提",
    question: "二元搜尋 (Binary Search) 演算法的前提條件是資料必須具備什麼特性？",
    options: {
      A: "已排序",
      B: "為整數",
      C: "儲存於鏈結串列",
      D: "資料量小於 100"
    },
    answer: "A",
    explanation: "二元搜尋依據中間值大小決定捨棄左半或右半區間，因此資料必須先經過排序（且通常搭配支援隨機存取的陣列結構）。",
    keyPoint: "二元搜尋必要前提：資料已排序。"
  },
  {
    id: 5,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "參數傳遞方式",
    question: "在 C 語言函式呼叫中，若傳入的是變數的位址 (如 func(&x))，這屬於哪種傳遞方式？",
    options: {
      A: "Call by Value",
      B: "Call by Reference",
      C: "Call by Name",
      D: "Call by ID"
    },
    answer: "B",
    explanation: "在傳統教材與考題分類中，傳入變數記憶體位址（&x）讓被呼叫函式能透過指標間接修改原變數，稱為傳址／傳參考呼叫（Call by Reference / Call by Address）。",
    keyPoint: "傳入變數值＝Call by Value；傳入位址（&x）以修改原值＝Call by Reference（傳址）。"
  },
  {
    id: 6,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "Python 串列運算",
    question: "Python 程式碼 print(3 * [1, 2]) 的輸出結果為何？",
    options: {
      A: "[3, 6]",
      B: "[1, 2, 1, 2, 1, 2]",
      C: "[1, 2, 3]",
      D: "錯誤 (Error)"
    },
    answer: "B",
    explanation: "在 Python 中，整數乘以串列（list）代表將該串列的元素重複串接指定次數，因此 3 * [1, 2] 會產生 [1, 2, 1, 2, 1, 2]。",
    keyPoint: "Python 串列的 * 運算子為「重複串接」，不是逐元素相乘。"
  },
  {
    id: 7,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "C/C++ 資料型態",
    question: "在 C/C++ 中，宣告一個可以儲存小數的變數應使用哪個關鍵字？",
    options: {
      A: "int",
      B: "char",
      C: "float",
      D: "bool"
    },
    answer: "C",
    explanation: "float（單精確度浮點數）與 double（雙精確度浮點數）用於儲存含小數點的實數；int 為整數、char 為字元、bool 為布林值。",
    keyPoint: "浮點數型態：float（32-bit）、double（64-bit）。"
  },
  {
    id: 8,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "布林代數",
    question: "關於布林邏輯，A AND (NOT A) 的結果恆為何？",
    options: {
      A: "真",
      B: "假",
      C: "A",
      D: "NOT A"
    },
    answer: "B",
    explanation: "依布林代數互補律（Complement Law），A 與 NOT A 必有一者為假（0），兩者做 AND 運算結果恆為假（0）。",
    keyPoint: "互補律：A AND (NOT A) = 0（假）；A OR (NOT A) = 1（真）。"
  },
  {
    id: 9,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "數位色彩表示法",
    question: "在色彩表示法 RGB (8,8,8) 中，總共可以產生多少種顏色組合？",
    options: {
      A: "256",
      B: "65536",
      C: "16777216",
      D: "2⁴"
    },
    answer: "C",
    explanation: "RGB 各通道 8 位元，共 24 位元全彩，總顏色數為 2⁸ × 2⁸ × 2⁸ = 2²⁴ = 16,777,216 種（俗稱 1677 萬色）。",
    keyPoint: "24-bit 全彩 = 2²⁴ = 16,777,216 色。"
  },
  {
    id: 10,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "虛擬化技術",
    question: "虛擬化技術 (Virtualization) 中，管理多個虛擬機器的軟體層稱為何？",
    options: {
      A: "Kernel",
      B: "Hypervisor",
      C: "BIOS",
      D: "Driver"
    },
    answer: "B",
    explanation: "Hypervisor（又稱虛擬機器監視器，VMM）負責在實體硬體上建立、配置資源並管理多個虛擬機器（VM）的運作，常見如 VMware ESXi、KVM、Hyper-V、VirtualBox。",
    keyPoint: "管理虛擬機器的核心軟體層＝Hypervisor（VMM）。"
  },
  {
    id: 11,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "機器學習分類",
    question: "下列何者屬於「監督式學習 (Supervised Learning)」的特徵？",
    options: {
      A: "資料不需要標籤",
      B: "透過與環境互動獲得獎勵",
      C: "資料需有成對的輸入與正確標籤",
      D: "自動發現資料的隱藏結構"
    },
    answer: "C",
    explanation: "監督式學習使用已標註答案的資料集（成對輸入與正確標籤）訓練模型，用於分類與迴歸；(A)(D) 為非監督式學習，(B) 為強化學習。",
    keyPoint: "監督式＝有標籤資料；非監督式＝無標籤找結構；強化學習＝環境互動與獎勵。"
  },
  {
    id: 12,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "生成式 AI 教育倫理",
    question: "根據《中小學使用生成式人工智慧注意事項》，學生使用 AI 產出作業時應注意？",
    options: {
      A: "只要標註來源即可全文複製",
      B: "需具備批判思考並進行事實查證",
      C: "應盡量使用 AI 破解軟體限制",
      D: "AI 答案恆為正確不必懷疑"
    },
    answer: "B",
    explanation: "生成式 AI 可能產生幻覺或偏見，學生使用時應遵守學術誠信、不直接抄襲全文，並具備批判思考能力對產出內容進行事實查證與修正。",
    keyPoint: "學生使用生成式 AI 原則：輔助學習、批判思考、事實查證、誠信標註。"
  },
  {
    id: 13,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "深度學習反向傳播",
    question: "深度學習神經網路中，「反向傳播 (Backpropagation)」的主要目的是？",
    options: {
      A: "初始化權重",
      B: "計算誤差梯度並更新權重",
      C: "增加網路層數",
      D: "壓縮資料量"
    },
    answer: "B",
    explanation: "反向傳播運用微積分連鎖律（Chain Rule），將輸出層的損失誤差由後往前傳遞，計算損失函數對各層權重的偏導數（梯度），再搭配梯度下降法更新權重以降低誤差。",
    keyPoint: "Backpropagation＝利用連鎖律計算梯度並回傳更新權重。"
  },
  {
    id: 14,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "電腦教室管理 WoL",
    question: "電腦教室管理中，若要實現「網路開機 (Wake-on-LAN)」，通常需透過發送什麼封包？",
    options: {
      A: "DNS Request",
      B: "Magic Packet",
      C: "Ping",
      D: "Token"
    },
    answer: "B",
    explanation: "Wake-on-LAN（WoL）透過發送包含 6 個位元組 0xFF 加上重複 16 次目標網卡 MAC 位址的「魔術封包（Magic Packet）」，喚醒處於待機狀態的遠端主機開機。",
    keyPoint: "Wake-on-LAN 關鍵封包：Magic Packet（含目標 MAC 位址重複 16 次）。"
  },
  {
    id: 15,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "非對稱式加密",
    question: "關於非對稱式加密 (如 RSA)，下列敘述何者正確？",
    options: {
      A: "加密與解密使用相同金鑰",
      B: "公鑰可以向大眾公開",
      C: "私鑰必須與公鑰一起公佈在網站上",
      D: "加密速度通常比對稱式快"
    },
    answer: "B",
    explanation: "非對稱式加密使用成對的公鑰與私鑰（A 錯），公鑰可公開發佈（B 對），私鑰則須嚴格保密（C 錯）；因涉及大數冪次運算，其加解密速度遠慢於對稱式加密（D 錯）。",
    keyPoint: "非對稱加密：公鑰公開、私鑰保密、運算較慢。"
  },
  {
    id: 16,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "PXE 網路開機還原",
    question: "電腦教室使用 PXE (Preboot eXecution Environment) 進行系統還原時，主要依賴哪兩種服務？",
    options: {
      A: "DHCP & TFTP",
      B: "HTTP & FTP",
      C: "DNS & SMTP",
      D: "SSH & TELNET"
    },
    answer: "A",
    explanation: "PXE 開機流程中，用戶端網卡先透過 DHCP 取得 IP 位址與開機伺服器位置，再透過輕量級的 TFTP（Trivial File Transfer Protocol）下載網路開機映像檔（NBP）啟動還原環境。",
    keyPoint: "PXE 兩大核心協定：DHCP（配發 IP 與指引）+ TFTP（下載開機檔）。"
  },
  {
    id: 17,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "HTTPS 網路安全",
    question: "下列關於 HTTPS 的敘述何者錯誤？",
    options: {
      A: "使用 443 通訊埠",
      B: "採用 SSL/TLS 加密",
      C: "僅能保護伺服器端不被攻擊",
      D: "提供資料完整性驗證"
    },
    answer: "C",
    explanation: "HTTPS（預設 Port 443）透過 SSL/TLS 提供用戶端與伺服器之間的傳輸加密、身分驗證與資料完整性保護，防止竊聽與中間人竄改，但無法單靠 HTTPS 就防範伺服器端的應用程式漏洞攻擊（如 SQL Injection、DDoS）。",
    keyPoint: "HTTPS 保護「傳輸通道」的機密性、完整性與身分驗證，並非防火牆。"
  },
  {
    id: 18,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "系統分析與建模",
    question: "某學生要設計一套班級成績分析系統。在開始撰寫程式之前，他先分析真實情境中的資料與關係，將「學生」、「科目」、「成績」與「班級」整理成結構（一位學生可有多筆不同科目成績、一班含多位學生、每筆成績記錄科目與分數），並畫出資料表關係圖規劃欄位與關聯，再據此設計程式。關於此作法，下列何者正確？",
    options: {
      A: "此作法主要屬於模組化程式設計 (modular programming)，因為學生把系統拆成「學生」、「科目」、「成績」與「班級」等部分，並可提升程式可維護性。",
      B: "此作法主要屬於建模 (modeling)，因為學生將真實世界中的班級成績情境抽象化為資料、關係與規則。",
      C: "此作法主要屬於物件導向程式設計 (object-oriented programming)，因為只要找出系統中的實體名稱，就等同於完成類別與物件的設計。",
      D: "此作法主要屬於資料庫正規化 (database normalization)，因為學生已經將所有資料關係整理成有效的資料表結構。"
    },
    answer: "B",
    explanation: "將真實世界問題抽象化為實體、屬性、關聯與規則（如繪製 ER Model 或資料表關係圖），正是「資料建模（Data Modeling）」的核心歷程。模組化是拆解程式功能；OOP 還需方法與封裝設計；題幹未檢驗正規化範式，故 (B) 最精確。",
    keyPoint: "真實情境抽象化為實體、欄位、關聯與規則 → 建模（Modeling）。"
  },
  {
    id: 19,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "動態規劃遞迴關係式",
    question: "一座工廠有四條生產線 A、B、C、D，每天固定啟動一條生產線，但同一條生產線不能連續兩天運作。已知 value[i][j] 表示第 i 天啟動第 j 條生產線時可獲得的產值（j ∈ {A,B,C,D}）。若以 dp[i][j] 表示「第 i 天啟動第 j 條生產線時，從第 1 天到第 i 天可得到的最高總產值」，下列哪一個遞迴關係式最適合用來計算 dp[i][j]？",
    options: {
      A: "dp[i][j] = value[i][j] + max_{k≠j} dp[i - 1][k]",
      B: "dp[i][j] = value[i][j] + max_{k≠j} dp[i][k]",
      C: "dp[i][j] = value[i][j] + max_{k≠j} dp[i - 2][k]",
      D: "dp[i][j] = max_{k≠j} (value[i][k] + dp[i - 1][j])"
    },
    answer: "A",
    explanation: "第 i 天選擇生產線 j，因不可與前一天（第 i-1 天）相同，故前一天必須從其他生產線 k ≠ j 中挑選累積總產值最大者 dp[i-1][k]，再加上今天的產值 value[i][j]，即得 dp[i][j] = value[i][j] + max_{k≠j} dp[i-1][k]。",
    keyPoint: "動態規劃轉移：今日狀態 dp[i][j] ＝ 今日產值 + 昨日合法狀態（k≠j）最大值。"
  },
  {
    id: 20,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "網路故障排除與 DNS",
    question: "某學校工程師測試校內教學平台連線：ping 203.64.12.10 成功；ping course.school.edu.tw 失敗（「找不到主機名稱」）；改用另一組公共 DNS 後仍失敗；在本機 hosts 檔加入「203.64.12.10 course.school.edu.tw」後再次 ping 網域即成功。最可能的問題原因為何？",
    options: {
      A: "防火牆封鎖了對外的 HTTPS 流量。",
      B: "本機或網路環境中的 DNS 查詢流程異常，導致主機名稱無法被解析。",
      C: "路由器的 NAT 設定錯誤，導致封包無法轉送至外部網路。",
      D: "網路卡驅動程式損毀，導致封包無法正常送出。"
    },
    answer: "B",
    explanation: "直接 ping IP 成功表示底層連線、網卡與路由均正常；僅靠網域名稱解析失敗、繞過 DNS 直接寫入 hosts 檔即成功，明確指出問題出在 DNS 查詢流程（如 DNS 封包被阻擋、本機 DNS 服務異常或紀錄未正確解析）。",
    keyPoint: "Ping IP 通但 Ping 網域不通，寫入 hosts 後通 → 典型的 DNS 解析故障。"
  },
  {
    id: 21,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "最小生成樹 MST",
    question: "給定下圖無向加權圖（頂點 A、B、C、D，邊權重 A-B=2、A-C=5、B-C=1、B-D=4、C-D=3），此圖的最小生成樹 (Minimum Spanning Tree) 權重總和為何？",
    customGraphic: "tn115_q21",
    options: {
      A: "6",
      B: "8",
      C: "10",
      D: "12"
    },
    answer: "A",
    explanation: "依 Kruskal 演算法由權重小到大挑選不形成迴圈的邊：(1) B-C（權重 1）；(2) A-B（權重 2）；(3) C-D（權重 3）。已選 3 條邊連通全部 4 個頂點，最小權重總和 = 1 + 2 + 3 = 6。",
    keyPoint: "4 個頂點的生成樹含 3 條邊，依序取權重最小且不成環的邊：1 + 2 + 3 = 6。"
  },
  {
    id: 22,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "K-means 分群計算",
    question: "使用 K-means 演算法進行分群。6 筆資料為 P1=(2,1)、P2=(7,7)、P3=(3,1)、P4=(1,4)、P5=(6,9)、P6=(11,8)，分為 2 群，初始群心 C1=(1,1)、C2=(8,8)。依歐氏距離完成第一次分群指派並重新計算群心後，新的群心座標為何？",
    options: {
      A: "C1 = (1, 1)，C2 = (8, 8)",
      B: "C1 = (2, 2)，C2 = (8, 8)",
      C: "C1 = (13/4, 13/4)，C2 = (17/2, 17/2)",
      D: "C1 = (13/3, 10/3)，C2 = (26/3, 20/3)"
    },
    answer: "B",
    explanation: "計算各點到兩初始群心的距離：離 C1(1,1) 較近者為 P1(2,1)、P3(3,1)、P4(1,4)；離 C2(8,8) 較近者為 P2(7,7)、P5(6,9)、P6(11,8)。重算平均值：新 C1 = ((2+3+1)/3, (1+1+4)/3) = (2, 2)；新 C2 = ((7+6+11)/3, (7+9+8)/3) = (8, 8)。",
    keyPoint: "K-means 兩步驟：依距離指派群組 → 取群內各點座標算術平均作為新群心。"
  },
  {
    id: 23,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "深度優先搜尋 DFS",
    question: "下圖為一個簡化的檔案樹狀結構，共有 A~L 12 個資料夾。若從資料夾 A 開始進行深度優先搜尋 (DFS)，並且同一層資料夾必須依英文字母順序由小到大拜訪，請問下列何者為正確的拜訪順序？",
    customGraphic: "tn115_q23",
    options: {
      A: "A→B→E→F→I→J→C→G→K→L→D→H",
      B: "A→B→E→I→F→J→C→G→K→L→D→H",
      C: "A→B→C→D→E→F→G→H→I→J→K→L",
      D: "I→J→K→L→E→F→G→H→B→C→D→A"
    },
    answer: "B",
    explanation: "DFS 深入到底再回溯：從 A 先進入 B → E → 深入子節點 I（回溯）→ F → J（回溯至 A）→ C → G → K → L（回溯至 A）→ D → H。完整順序為 A→B→E→I→F→J→C→G→K→L→D→H。(C) 為 BFS 順序。",
    keyPoint: "DFS 遇分支先一路深入葉節點再回溯；BFS 才是一層一層由左到右拜訪。"
  },
  {
    id: 24,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "子網路劃分",
    question: "某主機 IP 位址為 172.16.20.130，子網路遮罩為 255.255.255.192。下列哪一個 IP 與該主機位於同一子網路？",
    options: {
      A: "172.16.20.63",
      B: "172.16.20.100",
      C: "172.16.20.150",
      D: "172.16.20.200"
    },
    answer: "C",
    explanation: "遮罩 255.255.255.192（/26）的網段間隔為 256 - 192 = 64，四個子網段為 .0~.63、.64~.127、.128~.191、.192~.255。172.16.20.130 屬於 .128~.191 網段，選項中僅 172.16.20.150 在同一範圍內。",
    keyPoint: "遮罩末段 192 → 區塊大小 64，.130 與 .150 皆在 .128~.191 子網路。"
  },
  {
    id: 25,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "網路攻擊手法",
    question: "下列關於網路攻擊名稱與主要手法的配對，何者正確？",
    options: {
      A: "Phishing：利用大量流量癱瘓目標伺服器，使其無法提供服務",
      B: "DDoS：偽造官方網站或郵件，引誘使用者輸入帳號密碼",
      C: "SQL Injection：將惡意 SQL 指令插入輸入欄位，以嘗試讀取、竄改或破壞資料庫",
      D: "Social Engineering：利用程式自動排序大量資料，以提升系統效能"
    },
    answer: "C",
    explanation: "(A) 與 (B) 敘述互換（Phishing 為網路釣魚、DDoS 為分散式阻斷服務）；(D) 社交工程是利用人性弱點騙取機密資訊；僅 (C) SQL Injection 定義正確。",
    keyPoint: "SQL Injection＝注入惡意 SQL 語法操控資料庫，可透過參數化查詢防範。"
  },
  {
    id: 26,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "聲音數位化",
    question: "進行聲音數位化時，通常會經過取樣 (sampling) 與量化 (quantization)。關於取樣與量化的敘述，下列何者最正確？",
    options: {
      A: "取樣頻率主要影響時間軸上的解析度，量化位元數主要影響振幅可被表示的精細程度。",
      B: "提高量化位元數可以增加每秒取樣的次數，因此主要影響高頻聲音是否能被正確記錄。",
      C: "提高取樣頻率可以增加每次取樣時可表示的音量層次，因此主要可降低聲音雜訊。",
      D: "只要量化位元數足夠高，即使取樣頻率很低，也能完整還原原始聲音中的高頻成分。"
    },
    answer: "A",
    explanation: "取樣（Sampling）決定每秒擷取樣本的次數（時間軸解析度，須符合奈奎斯特定理 ≥ 2 倍最高頻率才能記錄高頻）；量化（Quantization）決定每個樣本振幅切分的位元深度（音量層次精細度與量化誤差）。",
    keyPoint: "取樣管時間軸（高頻還原）、量化管振幅軸（動態範圍與精細度）。"
  },
  {
    id: 27,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "機器學習過擬合與資料多樣性",
    question: "某校資訊教師帶領學生製作校園植物影像辨識模型，蒐集 500 張大多在晴天、正面角度、背景單純下拍攝的照片，訓練準確率達 98%，但新拍攝的陰天、側面或複雜背景照片容易判斷錯誤。下列敘述何者最合理？",
    options: {
      A: "模型在新照片表現不佳，主要是因為訓練 epochs 不夠多。",
      B: "若模型在新照片表現不佳，最適合直接增加輸出類別數量，讓模型可以辨識更多植物種類，以改善原本三類植物的辨識效果。",
      C: "影像辨識模型的設計原本就是設定只能辨識與訓練資料完全相同的照片，因此只要新照片與訓練照片不同，辨識錯誤是必然現象。",
      D: "模型可能過度擬合訓練資料中的拍攝條件與背景特徵，可透過增加多樣化資料來提升模型的泛化能力。"
    },
    answer: "D",
    explanation: "訓練資料高度同質（晴天、正面、單純背景），導致模型學到非本質的背景與光線特徵而產生過擬合。解法為蒐集不同光線、角度與背景的多樣化資料（或做資料擴增 Data Augmentation）以提升泛化能力。",
    keyPoint: "訓練資料偏差造成過擬合 → 透過增加資料多樣性與資料擴增改善泛化。"
  },
  {
    id: 28,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "多因素驗證 MFA",
    question: "關於多因素驗證 (multi-factor authentication, MFA) 的敘述，下列何者正確？",
    options: {
      A: "MFA 常見的做法是透過兩個步驟的登入流程，例如先輸入密碼再回答預先設定的安全性問題。",
      B: "MFA 要求使用者依序通過多個驗證步驟，因此只要增加驗證步驟的數量，安全強度就能獲得線性提升。",
      C: "MFA 的重點在於結合不同類型的驗證因素，例如密碼搭配一次性驗證碼、硬體安全金鑰或生物特徵。",
      D: "MFA 主要用來加密使用者資料，因此可避免資料庫遭 SQL injection 攻擊。"
    },
    answer: "C",
    explanation: "MFA 必須結合兩種以上「不同類別」的驗證因素：你所知道的（密碼）、你所擁有的（手機 OTP、安全金鑰）、你本身的特徵（指紋、臉部）。(A) 密碼與安全問題皆屬同一類別（知識因素），並非真正的多因素驗證。",
    keyPoint: "MFA 三大因素：知識（密碼）＋持有物（OTP/金鑰）＋生物特徵，須跨類別組合。"
  },
  {
    id: 29,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "選擇排序追蹤",
    question: "若使用選擇排序 (selection sort) 欲將陣列 [24, 17, 9, 31, 13] 由小到大排序，每一輪會找出目前尚未排序元素的最小值，請問執行完第 2 輪後，陣列狀態為何？",
    options: {
      A: "[9, 13, 24, 31, 17]",
      B: "[9, 17, 24, 31, 13]",
      C: "[9, 13, 17, 24, 31]",
      D: "[13, 17, 9, 31, 24]"
    },
    answer: "A",
    explanation: "原始：[24, 17, 9, 31, 13]。第 1 輪：找最小值 9 與索引 0 的 24 交換 → [9, 17, 24, 31, 13]。第 2 輪：於 [17, 24, 31, 13] 找最小值 13 與索引 1 的 17 交換 → [9, 13, 24, 31, 17]。",
    keyPoint: "選擇排序每輪找出未排序區最小值，與未排序區首位交換。"
  },
  {
    id: 30,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "Transformer 自注意力機制",
    question: "當大型語言模型讀到「學生把作業交給老師，因為他明天要請假。」若模型使用 Transformer 架構，下列哪一個機制最能幫助模型在處理「他」這個 token 時，同時參考句中其他 token 的語意關聯？",
    options: {
      A: "使用位置編碼 (positional encoding) 記錄每個 token 在句子中的位置，以判定代名詞所指涉的對象。",
      B: "使用詞嵌入 (word embedding) 將每個 token 轉換成向量，便可確認每個 token 的語意。",
      C: "使用前饋神經網路 (feed-forward neural network) 調整「他」這個 token 的向量表示，使其包含更多語意資訊，進而判斷所指對象。",
      D: "使用自注意力機制 (self-attention) 計算 token 之間的關聯權重，使模型可依上下文調整各 token 的表示。"
    },
    answer: "D",
    explanation: "Transformer 的核心「自注意力機制（Self-Attention）」會透過 Query、Key、Value 計算句中任意兩個 Token 之間的關聯權重，使模型處理「他」時能動態聚焦於「學生」或「老師」等上下文線索。",
    keyPoint: "Transformer 跨詞彙上下文語意關聯的核心＝Self-Attention（自注意力機制）。"
  },
  {
    id: 31,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "生成式 AI 與著作權",
    question: "某教師想將一本市售參考書的整章內容輸入生成式 AI，請 AI 改寫成較口語化的講義，再將改寫後的講義整理成自己的教材並上傳販售。關於此作法，下列何者最合理？",
    options: {
      A: "只要經過 AI 改寫，就會自動成為全新的著作，不必再考慮智財權的問題。",
      B: "因為 AI 不是人，所以 AI 改寫出的內容並不會構成侵權。",
      C: "將他人著作輸入 AI 進行改寫並公開販售，可能涉及重製、改作或侵權風險，應注意授權與合理使用範圍。",
      D: "因為是由生成式 AI 工具修改，所以著作權責任應由 AI 平台的廠商承擔，使用者不需注意授權問題。"
    },
    answer: "C",
    explanation: "未經授權將整章市售參考書輸入 AI 改寫並商業販售，涉及對原著作的「重製權」與「改作權」侵害，且因具商業營利性質與大幅利用比例，難以主張合理使用，法律責任由使用者自負。",
    keyPoint: "AI 改寫他人受保護著作仍可能構成重製／改作侵權，商業販售更難主張合理使用。"
  },
  {
    id: 32,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "雜湊值與數位簽章辨析",
    question: "李老師從某官方網站下載教學軟體安裝檔 setup.exe，下載頁面另列出 SHA-256 雜湊值並提供數位簽章檔 setup.exe.sig。關於 SHA-256 雜湊值與數位簽章的用途，下列何者錯誤？",
    options: {
      A: "使用者可在本機計算 setup.exe 的 SHA-256 雜湊值，並與官方網站公佈的雜湊值比對，以確認檔案內容是否一致。",
      B: "若使用者在本機計算出的 SHA-256 雜湊值與官方公佈值不同，表示下載檔案與官方公布版本內容不一致。",
      C: "數位簽章可協助驗證檔案是否由可信發佈者簽署，並確認簽署後檔案是否被竄改。",
      D: "若 SHA-256 雜湊值比對一致，即可確認該檔案是由官方發佈。"
    },
    answer: "D",
    explanation: "SHA-256 雜湊值僅能驗證「檔案完整性」（檔案與該雜湊值一致），但若網站遭駭客入侵同時替換了安裝檔與頁面上的雜湊值，比對依然會一致；必須透過「數位簽章」（搭配官方公鑰／憑證）才能真正確認發佈者身分。",
    keyPoint: "雜湊值只驗證完整性；「數位簽章」才能同時驗證完整性與發佈者身分。"
  },
  {
    id: 33,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "C++ 函式呼叫追蹤",
    question: "某程式執行後輸出為何？",
    codeLang: "cpp",
    code: "void A(int x) { cout << \"A\" << x; }\nvoid B(int x) { cout << \"b\" << x; A(x + 1); cout << \"B\" << x; }\nint main() { B(2); cout << \"E\"; return 0; }",
    options: {
      A: "b2B2A3E",
      B: "b2A3B2E",
      C: "A3b2B2E",
      D: "b2A3EB2"
    },
    answer: "B",
    explanation: "執行流程：main() 呼叫 B(2) → 印出 b2 → 呼叫 A(3) → 印出 A3 → 返回 B(2) 繼續印出 B2 → 返回 main() 印出 E。總輸出為 b2A3B2E。",
    keyPoint: "依函式呼叫堆疊（Call Stack）先進入、後返回之順序逐行追蹤。"
  },
  {
    id: 34,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "Python 遞迴追蹤",
    question: "以下 Python 遞迴函式執行後，輸出為何？",
    codeLang: "python",
    code: "def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 2)\n\nprint(f(6))",
    options: {
      A: "12",
      B: "24",
      C: "48",
      D: "720"
    },
    answer: "C",
    explanation: "逐步展開：f(6) = 6 × f(4) = 6 × 4 × f(2) = 6 × 4 × 2 × f(0) = 6 × 4 × 2 × 1 = 48。",
    keyPoint: "f(0) 觸發 n <= 1 回傳 1：6 × 4 × 2 × 1 = 48。"
  },
  {
    id: 35,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "HTML 與 JavaScript DOM 操作",
    question: "以下 HTML 與 JavaScript 程式會修改超連結內容，網頁最後顯示的超連結文字與連結目標為何？",
    codeLang: "html",
    code: "<a id=\"schoolLink\" href=\"https://old.example.com\">舊網站</a>\n<script>\n  const link = document.getElementById(\"schoolLink\");\n  link.innerText = \"前往學校網站\";\n  link.href = \"https://www.example.edu.tw\";\n</script>",
    options: {
      A: "顯示「舊網站」，連到 https://old.example.com",
      B: "顯示「前往學校網站」，連到 https://old.example.com",
      C: "顯示「舊網站」，連到 https://www.example.edu.tw",
      D: "顯示「前往學校網站」，連到 https://www.example.edu.tw"
    },
    answer: "D",
    explanation: "JavaScript 透過 getElementById 取得該 <a> 元素後，以 innerText 將顯示文字改為「前往學校網站」，並以 href 將連結目標更新為 https://www.example.edu.tw。",
    keyPoint: "DOM 常用屬性：innerText（顯示文字）、href（超連結目標網址）。"
  },
  {
    id: 36,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "Linux 檔案權限指令",
    question: "以下 Linux 指令的主要作用為何？ `chmod +x run.sh`",
    options: {
      A: "刪除 run.sh",
      B: "讓 run.sh 可執行",
      C: "壓縮 run.sh",
      D: "顯示 run.sh 內容"
    },
    answer: "B",
    explanation: "chmod（change mode）用於修改檔案權限，+x 代表新增執行（execute）權限，讓 run.sh 腳本可以直接執行。",
    keyPoint: "Linux 權限：r（讀 4）、w（寫 2）、x（執行 1）；chmod +x 賦予執行權限。"
  },
  {
    id: 37,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "創用 CC 授權判讀",
    question: "某資訊科技教師想在上課簡報中使用網路上的圖片，圖片標示授權為 CC BY-NC-SA 4.0，下列哪一項使用方式最符合此授權條件？",
    options: {
      A: "可以自由使用，不需要標示作者，也可以改作後販售",
      B: "可以在教學簡報中使用，但需標示作者；若改作後分享，也應採相同或相容授權，且不得作商業使用",
      C: "只要是學校使用，就可以刪除作者姓名並改成自己的作品",
      D: "只能觀看，不能下載、引用、改作或放入簡報"
    },
    answer: "B",
    explanation: "CC BY-NC-SA 4.0 代表：BY（姓名標示，須標註作者）、NC（非商業性，不可營利）、SA（相同方式分享，改作後須以相同或相容條款釋出）。",
    keyPoint: "BY=標示作者、NC=非商業、SA=相同授權分享、ND=禁止改作。"
  },
  {
    id: 38,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "規格驅動開發 SDD",
    question: "使用 AI 進行 vibe coding 時，若採用 SDD (Spec-Driven Development) 觀念，下列哪一項做法最符合 SDD 精神？",
    options: {
      A: "先讓 AI 自由生成完整系統，再依照畫面感覺慢慢修改",
      B: "先撰寫明確需求、介面規格與驗收條件，再讓 AI 依規格產生程式與測試",
      C: "只要 AI 產生的程式能執行，就不需要測試或文件",
      D: "將所有需求用一句「幫我做一個好用的網站」交給 AI 自行判斷"
    },
    answer: "B",
    explanation: "規格驅動開發（SDD, Spec-Driven Development）強調在撰寫或生成程式碼之前，先定義清楚的需求規格書（Spec）、資料／介面契約與驗收標準，以此作為 AI 生成程式與自動化測試的唯一真實來源（Single Source of Truth）。",
    keyPoint: "SDD 核心：規格先行（需求、介面、驗收條件）→ AI 依規格生成程式與測試。"
  },
  {
    id: 39,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "灰階影像位元計算",
    question: "一張 4×4 影像，每格數字代表一個像素的灰階值，共有 4 種灰階 (0、1、2、3)。若不考慮壓縮，至少需要多少位元才能完整表示這張圖？",
    codeLang: "text",
    code: "0 1 2 3\n1 1 0 2\n3 2 2 1\n0 0 1 3",
    options: {
      A: "16 位元",
      B: "24 位元",
      C: "32 位元",
      D: "64 位元"
    },
    answer: "C",
    explanation: "4 種灰階需使用 log₂(4) = 2 位元表示一個像素（00, 01, 10, 11）。整張圖共 4 × 4 = 16 個像素，總共至少需要 16 × 2 = 32 位元。",
    keyPoint: "像素總數 × ⌈log₂(灰階數)⌉ = 16 × 2 = 32 bits。"
  },
  {
    id: 40,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "網路架構與路由器",
    question: "觀察下列網路架構圖，下列哪一個裝置最主要負責把學校區域網路的資料送往外部網際網路？",
    customGraphic: "tn115_q40",
    options: {
      A: "Switch",
      B: "Router",
      C: "Printer",
      D: "Browser"
    },
    answer: "B",
    explanation: "路由器（Router）運作於網路層（Layer 3），負責連接不同網段（如校園 LAN 與外部 Internet）並依 IP 位址進行封包路徑選擇與轉送；Switch 僅負責同一區域網路內的訊框交換。",
    keyPoint: "Switch＝區域網路內部交換（L2）；Router＝跨網路連線與路由（L3）。"
  },
  {
    id: 41,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "監督式學習流程與資料洩漏",
    question: "「垃圾分類影像辨識」專題的監督式學習流程為：蒐集垃圾影像 → 標註類別（可回收／一般垃圾）→ 訓練模型 → 測試模型（保留測試資料，公正評估）→ 部署。若要提升模型品質，同時維持評估的公正性，下列做法何者最適當？",
    options: {
      A: "增加多樣且正確標註的訓練資料，並保留獨立測試資料只用於最後評估",
      B: "將測試資料加入訓練資料中，讓模型看過更多圖片後再回報測試準確率",
      C: "只針對測試資料表現反覆調整模型參數，直到測試準確率最高",
      D: "主要增加訓練次數，即使訓練資料標註錯誤或類別分布不均也不需處理"
    },
    answer: "A",
    explanation: "維持評估公正性的鐵律是防止「資料洩漏（Data Leakage）」：測試集絕不可混入訓練集（B 錯）或用來反覆調參（C 錯）；提升模型品質應從增加多樣且高品質標註的訓練資料著手（A 對）。",
    keyPoint: "測試集必須完全獨立且僅用於最終評估，否則會導致資料洩漏與評估失真。"
  },
  {
    id: 42,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "流程圖與迴圈次數分析",
    question: "流程圖如下：初始值為 i = 1，當「i 小於 n」成立時執行「輸出 i」並更新「i = i * 2」，否則結束。請問「輸出 i」總共會被執行幾次？（設 n ≥ 1）",
    customGraphic: "tn115_q42",
    options: {
      A: "⌈n/2⌉ 次",
      B: "⌈log₂ n⌉ 次",
      C: "⌊log₂ n⌋ 次",
      D: "⌊n/2⌋ 次"
    },
    answer: "B",
    explanation: "每次輸出的 i 值依序為 2⁰, 2¹, ..., 2^(k-1)，直到 2^k ≥ n 停止。檢驗特例：n=1 時執行 0 次（⌈log₂ 1⌉=0）；n=3 時輸出 1, 2 共 2 次（⌈log₂ 3⌉=2，而 ⌊log₂ 3⌋=1 不符）；n=4 時輸出 1, 2 共 2 次（⌈log₂ 4⌉=2）；n=5 時輸出 1, 2, 4 共 3 次（⌈log₂ 5⌉=3）。故正確公式為 ⌈log₂ n⌉ 次。",
    keyPoint: "帶入特例 n=3（輸出 1, 2 共 2 次）即可秒區分 ⌈log₂ n⌉ 與 ⌊log₂ n⌋。"
  },
  {
    id: 43,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "OSI 模型與 MAC 位址",
    question: "依據 OSI 網路模型分層（應用層 HTTP/SMTP/DNS、傳輸層 TCP/UDP、網路層 IP、資料連結層 MAC/Ethernet、實體層 Cable/Signal），關於 MAC 位址的敘述，下列何者最正確？",
    options: {
      A: "MAC 位址主要用於應用層，用來識別不同網站的網域名稱",
      B: "MAC 位址主要用於傳輸層，用來決定 TCP 或 UDP 的連線方式",
      C: "MAC 位址主要作用於資料連結層，用來識別區域網路中的網路介面",
      D: "MAC 位址主要用於實體層，用來決定網路線的電壓與訊號頻率"
    },
    answer: "C",
    explanation: "MAC（Media Access Control）位址為燒錄於網路卡上的 48 位元實體硬體位址，運作於 OSI 第二層「資料連結層」，用於區域網路內部的裝置識別與訊框傳遞。",
    keyPoint: "MAC 位址＝Layer 2 資料連結層＝48-bit 區域網路介面識別碼。"
  },
  {
    id: 44,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "搜尋演算法選擇",
    question: "班級名單已依學號由小到大排序，若要更有效率地找出某一學號是否存在，下列何者最適切？",
    options: {
      A: "循序搜尋",
      B: "二元搜尋",
      C: "泡沫排序",
      D: "線性回歸"
    },
    answer: "B",
    explanation: "資料已依學號排序，使用二元搜尋（Binary Search）僅需 O(log n) 時間即可完成查找，效率遠勝 O(n) 的循序搜尋。",
    keyPoint: "已排序名單查詢效率首選：二元搜尋 O(log n)。"
  },
  {
    id: 45,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "IEEE 754 浮點數標準",
    question: "關於計算機系統中用於表示浮點數的 IEEE 754 標準 (單精確度 32-bit)，下列敘述何者正確？",
    options: {
      A: "包含符號位元 (Sign) 1-bit、指數部份 (Exponent) 8-bit 以及小數／尾數部份 (Fraction/Mantissa) 23-bit。",
      B: "浮點數表示法能精確無誤地儲存所有的實數，不會產生任何捨入誤差 (Rounding error)。",
      C: "指數部份 (Exponent) 採用二的補數 (Two's complement) 來表示正負號。",
      D: "單精確度浮點數的範圍與精確度皆大於雙精確度 (64-bit) 浮點數。"
    },
    answer: "A",
    explanation: "IEEE 754 單精確度（32-bit）配置為 1-bit Sign + 8-bit Exponent（採偏移表示法 Excess-127，非二補數，故 C 錯）+ 23-bit Fraction。浮點數受限於有限位元會產生捨入誤差（如 0.1+0.2≠0.3，故 B 錯），且範圍與精確度皆小於 64-bit 雙精確度（1+11+52，故 D 錯）。",
    keyPoint: "IEEE 754 單精確度 32-bit = 1 + 8（超 127 碼）+ 23；雙精確度 64-bit = 1 + 11（超 1023 碼）+ 52。"
  },
  {
    id: 46,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "AI Agent 漸進式披露",
    question: "關於 AI Agent 的技能擴充與「漸進式披露 (Progressive Disclosure)」設計機制，下列敘述何者最為正確？",
    options: {
      A: "系統會在啟動時，將所有數千種工具的完整操作手冊一次性載入 LLM 的上下文窗口中，以利快速執行。",
      B: "Agent 僅依賴 LLM 原生的內部知識庫進行操作，無法動態調用外部腳本或 API。",
      C: "系統平時僅提供輕量級的技能目錄 (如 YAML Metadata) 供 LLM 建立路由，當確認確實需要該技能時，才動態載入完整的執行規範 (如 SKILL.md)，以避免上下文 Token 過載。",
      D: "當 Agent 執行工具發生錯誤時，系統會立刻關閉並要求人類工程師手動重寫底層原始碼，不具備自我修正 (Self-Healing) 能力。"
    },
    answer: "C",
    explanation: "漸進式披露（Progressive Disclosure）在 AI Agent 技能架構中用於節省 Context Window：平時僅注入各技能的簡短名稱與描述（如 YAML Metadata），待模型判斷任務需要某技能時，才按需載入完整的操作手冊（如 SKILL.md），大幅降低 Token 消耗與注意力稀釋。",
    keyPoint: "Agent 漸進式披露：先給輕量目錄（Metadata）做路由，需要時才動態載入完整規範。"
  },
  {
    id: 47,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "LLM 上下文窗口優化",
    question: "針對大型語言模型 (LLM) 或 AI Agent 常遇到的「上下文窗口 (Context Window) 限制」與 Token 成本問題，下列解決方案的敘述何者錯誤？",
    options: {
      A: "提示詞壓縮 (Prompt Compression)：透過演算法自動過濾輸入文本中的冗餘字詞或停用詞，在不大幅流失語意下，增加視窗內可容納的有效資訊量。",
      B: "檢索增強生成 (RAG)：將外部長文本切割並向量化，提問時僅檢索最相關的段落動態加入上下文，避免一次塞入全文。",
      C: "即時權重更新 (Real-time Weight Overwriting)：在每次對話推論 (Inference) 當下，即時執行反向傳播，將長篇上下文直接寫入模型權重中，藉此徹底釋放視窗空間。",
      D: "漸進式披露 (Progressive Disclosure)：系統預設僅載入眾多 AI 工具的輕量描述 (如 YAML 標籤)，待判斷有呼叫需求時，才動態載入該工具的完整程式碼。"
    },
    answer: "C",
    explanation: "LLM 在推論（Inference）階段模型權重是凍結（固定）的，並不會在每次對話當下執行反向傳播即時覆寫權重（否則計算成本極高且會引發災難性遺忘與多用戶狀態污染）。(A)(B)(D) 皆為真實常見的上下文優化技術。",
    keyPoint: "LLM 推論期權重固定；處理長上下文靠 RAG、摘要／壓縮、快取與漸進式披露。"
  },
  {
    id: 48,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "圖形搜尋 DFS 與 BFS",
    question: "關於圖形的深度優先搜尋 (DFS) 及廣度優先搜尋 (BFS) 演算法，下列敘述何者錯誤？",
    options: {
      A: "在某些特定結構 (如分支度極高且深度較淺的樹) 下，BFS 的記憶體空間使用量可能會比 DFS 還要大。",
      B: "BFS 通常使用佇列 (Queue) 作為輔助資料結構來進行搜尋，而 DFS 則依賴堆疊 (Stack) 的後進先出特性進行搜尋。",
      C: "在程式實作上，圖形最常見的兩種記憶體資料結構表示法為相鄰矩陣 (Adjacency Matrix) 與相鄰串列 (Adjacency List)。",
      D: "由於 DFS 需要不斷回溯 (Backtracking) 尋找下一個未走訪的節點，因此 DFS 程式極度不適合使用遞迴函數 (Recursion) 的方式來撰寫。"
    },
    answer: "D",
    explanation: "遞迴函數本身即利用系統的呼叫堆疊（Call Stack）自動完成狀態保存與回溯，因此 DFS 反而是「最適合」用遞迴撰寫的演算法之一，故 (D) 敘述錯誤。",
    keyPoint: "DFS 對應 Stack，天然最適合以遞迴實作；BFS 對應 Queue，寬樹時耗費較大記憶體。"
  },
  {
    id: 49,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "排序演算法最差複雜度",
    question: "關於演算法的時間複雜度 (Time Complexity)，在最差情況 (Worst Case) 下，下列哪一種排序演算法的時間複雜度為 O(n log n)？",
    options: {
      A: "泡沫排序 (Bubble Sort)",
      B: "插入排序 (Insertion Sort)",
      C: "選擇排序 (Selection Sort)",
      D: "合併排序 (Merge Sort)"
    },
    answer: "D",
    explanation: "合併排序（Merge Sort）採分治法，無論資料初始順序為何，其最佳、平均與最差時間複雜度皆穩定為 O(n log n)。泡沫、插入與選擇排序的最差複雜度皆為 O(n²)。",
    keyPoint: "最差仍保證 O(n log n) 的經典排序：合併排序（Merge Sort）、堆積排序（Heap Sort）。"
  },
  {
    id: 50,
    section: "cs",
    sectionName: "臺南 115 資訊科技",
    points: 2,
    topic: "C 語言傳值與傳址呼叫",
    question: "執行下列 C 語言程式碼，探討傳值呼叫 (Call by Value) 與傳址呼叫 (Call by Address) 的差異。請問程式最後印出的數值為何？",
    codeLang: "c",
    code: "#include <stdio.h>\nvoid update(int a, int *b) {\n    a = a * 2;\n    *b = *b + 3;\n}\nint main() {\n    int x = 5, y = 10;\n    update(x, &y);\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
    options: {
      A: "5 13",
      B: "10 13",
      C: "10 10",
      D: "5 10"
    },
    answer: "A",
    explanation: "變數 x 以傳值方式傳入 a，函式內修改 a = 10 不影響 main 中的 x（仍為 5）；變數 y 以傳址方式傳入指標 b，*b = *b + 3 直接修改 y 的記憶體內容變為 13。最後印出 5 13。",
    keyPoint: "傳值改動不影響原變數；傳址透過指標 *b 解參考會直接修改原變數。"
  }
];
