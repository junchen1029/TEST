window.NTPC_112_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜最小生成樹 MST",
    question: "以下何種演算法可用以找出最小生成樹（Minimum Spanning Tree）？",
    options: {
      A: "Kruskal 演算法",
      B: "Dijkstra 演算法",
      C: "深度優先搜尋（Depth-First Search）演算法",
      D: "二元搜尋（Binary Search）演算法"
    },
    answer: "A",
    explanation: "找最小生成樹（MST）的兩大經典演算法為 **Kruskal**（依邊權重由小到大加邊，避免成環）與 **Prim**；Dijkstra 則是求單源最短路徑。",
    keyPoint: "最小生成樹（MST）＝Kruskal、Prim；最短路徑＝Dijkstra。"
  },
  {
    id: 2, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜時間複雜度比較",
    question: "下列演算法的時間複雜度（n 為輸入資料的數量）何者最高？",
    options: { A: "O(n²)", B: "O(log n)", C: "O(2ⁿ)", D: "O(log nⁿ)" },
    answer: "C",
    explanation: "注意 (D) `O(log nⁿ) = O(n log n)`。比較大小：`O(log n) < O(n log n) < O(n²) < O(2ⁿ)`，指數級 `O(2ⁿ)` 複雜度最高。",
    keyPoint: "對數性質 log(nⁿ) = n log n，故指數級 O(2ⁿ) 最高。"
  },
  {
    id: 3, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言陣列宣告",
    question: "下列有關 C 程式語言中變數的宣告，何者錯誤？",
    options: { A: "int x[]={1, 2, 3};", B: "int n=10, x[n];", C: "char s[10]=\"hello\";", D: "char *x[3];" },
    answer: "B",
    explanation: "傳統標準 C（ANSI C / C89）及 C++ 中，宣告靜態陣列大小必須是編譯時期常數（Constant Expression），不可使用變數 `n` 作為陣列長度（`int n=10, x[n];`）。(A)(C)(D) 皆為完全合法宣告。",
    keyPoint: "標準 C89 / C++ 靜態陣列長度必須為常數，不可用一般變數 n。"
  },
  {
    id: 4, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "物件導向｜C++ 繼承方式",
    question: "下列何者不是 C++ 程式語言中類別繼承的方式？",
    options: { A: "public", B: "private", C: "protected", D: "static" },
    answer: "D",
    explanation: "C++ 類別繼承的存取修飾方式僅有三種：`public`、`protected`、`private`；`static` 不是繼承方式。",
    keyPoint: "C++ 三種繼承方式：public、protected、private。"
  },
  {
    id: 5, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜結構化程式三結構",
    question: "結構化程式的執行流程通常不包含下列哪一種結構？",
    options: { A: "Sequential structure", B: "Selection structure", C: "Jump structure", D: "Loop structure" },
    answer: "C",
    explanation: "結構化程式設計僅包含循序（Sequential）、選擇（Selection）、重複（Loop/Iteration）三種結構，反對任意跳躍（Jump / goto）。",
    keyPoint: "結構化程式設計反對 Jump（goto）結構。"
  },
  {
    id: 6, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "物件導向｜封裝 Encapsulation",
    question: "在物件導向程式語言中，將資料及操作資料的方法包裝成一個類別，此概念稱之為何？",
    options: { A: "Inheritance", B: "Overloading", C: "Overriding", D: "Encapsulation" },
    answer: "D",
    explanation: "將資料屬性（Fields）與操作該資料的方法（Methods）綁定包裝於類別中，並透過存取權限隱藏內部實作細節，稱為「封裝（Encapsulation）」。",
    keyPoint: "資料＋方法打包在類別中並隱藏細節 → Encapsulation（封裝）。"
  },
  {
    id: 7, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜雜湊表搜尋複雜度",
    question: "下列資料結構運用到查找（Search）資料時，哪個有最小的時間複雜度？",
    options: { A: "Hash Table", B: "Array", C: "Linked List", D: "Heap" },
    answer: "A",
    explanation: "雜湊表（Hash Table）透過雜湊函式直接定位儲存桶，平均查找時間複雜度為 **O(1)**，優於未排序陣列、鏈結串列與堆積的 O(n)。",
    keyPoint: "Hash Table 平均搜尋複雜度＝O(1)。"
  },
  {
    id: 8, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜相鄰矩陣空間大小",
    question: "一個圖（Graph）共有 n 個頂點（Vertex）與 e 個邊（Edge），若以一鄰接矩陣（Adjacency matrix）來表示此圖，則此鄰接矩陣的大小為何？",
    options: { A: "n × n", B: "n × e", C: "n² + e", D: "n² × e" },
    answer: "A",
    explanation: "相鄰矩陣以列與行代表各頂點間是否相連，因此具 n 個頂點的圖需要 `n × n` 的二維矩陣（空間複雜度 O(n²)，與邊數 e 無關）。",
    keyPoint: "相鄰矩陣大小＝n × n（與邊數 e 無關）。"
  },
  {
    id: 9, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜VPN 特性",
    question: "有關 VPN（Virtual Private Network），下列何者錯誤？",
    options: {
      A: "對接收端隱藏網路發送端的位址",
      B: "加密保護傳輸的資料",
      C: "常應用於區域網路",
      D: "需先架設一個 VPN Gateway"
    },
    answer: "C",
    explanation: "VPN 是在「公共網際網路（WAN / Internet）」上建立加密虛擬通道，以安全連接遠端分支機構或外勤裝置，並非主要應用於內部區域網路（LAN）。故 (C) 錯誤。",
    keyPoint: "VPN 是在公眾網際網路（WAN）建立加密安全通道，非區域網路（LAN）。"
  },
  {
    id: 10, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料庫｜ODBC 資料庫連接介面",
    question: "下列何者提供介面讓應用程式或網頁程式可連接不同的 DBMS 所建立的資料庫，來進行標準的處理？",
    options: { A: "ODBC", B: "CGI", C: "Winsock", D: "HTTP" },
    answer: "A",
    explanation: "ODBC（Open Database Connectivity，開放式資料庫連接）是標準化的資料庫存取中介介面，讓應用程式不需針對不同 DBMS 重寫底層程式碼即可統一存取 SQL Server、MySQL、Oracle 等資料庫。",
    keyPoint: "跨 DBMS 標準資料庫連接介面＝ODBC（Java 則為 JDBC）。"
  },
  {
    id: 11, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料庫｜索引 Index",
    question: "設計資料表時，為加快資料庫搜尋或排序的速度，可將資料表中某一個或多個欄位指定為？",
    options: { A: "Primary key", B: "Foreign key", C: "Link", D: "Index" },
    answer: "D",
    explanation: "在經常被查詢（WHERE）或排序（ORDER BY）的欄位上建立「索引（Index，底層常為 B+ Tree）」，可大幅加快查詢與排序效率。",
    keyPoint: "加快資料庫搜尋與排序速度 → 建立 Index（索引）。"
  },
  {
    id: 12, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料庫｜SQL DDL 指令 ALTER",
    question: "下列何者是 SQL 語言中用來修改表格定義的指令？",
    options: { A: "REVISE", B: "MODIFY", C: "ALTER", D: "EDIT" },
    answer: "C",
    explanation: "SQL 資料定義語言（DDL）三大核心指令：`CREATE`（建立）、`ALTER`（修改資料表結構定義，如 `ALTER TABLE`）、`DROP`（刪除）。",
    keyPoint: "SQL DDL：CREATE 建立、ALTER 修改結構、DROP 刪除。"
  },
  {
    id: 13, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜Linux cat 指令",
    question: "Linux 系統中要顯示一個文字檔 test 的內容，可以使用下面哪個指令？",
    options: { A: "sh test", B: "ls test", C: "cat test", D: "type test" },
    answer: "C",
    explanation: "Linux 顯示文字檔內容用 `cat test`（`type` 是 Windows CMD 的指令；`ls` 列出檔名；`sh` 執行腳本）。",
    keyPoint: "顯示文字檔內容：Linux 用 cat，Windows CMD 用 type。"
  },
  {
    id: 14, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料通訊｜CRC 錯誤偵測",
    question: "下列哪一種編碼技術具有錯誤檢查（Error Detection）能力？",
    options: { A: "ASCII code", B: "BCD code", C: "Unicode", D: "CRC（Cyclic Redundancy Check）code" },
    answer: "D",
    explanation: "CRC（循環冗餘校驗碼）透過多項式除法產生校驗碼附於訊框尾端，廣泛應用於乙太網路與儲存裝置的錯誤檢查（Error Detection）。",
    keyPoint: "CRC＝循環冗餘校驗，具強大錯誤偵測能力。"
  },
  {
    id: 15, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜路由器轉送依據",
    question: "網路中的 Router 收到一封包後，一般會根據該封包的哪種 address 來判斷如何轉送該封包？",
    options: { A: "MAC address", B: "IP address", C: "兩者都會使用到", D: "不一定，看 Router 採用哪種 Routing Protocol" },
    answer: "B",
    explanation: "路由器（Router）運作在 OSI 第三層（網路層），依據封包標頭中的目的地 **IP address** 查閱路由表（Routing Table）決定下一跳轉送路徑。（Switch 才是依據第二層 MAC address 轉送。）",
    keyPoint: "Router 看 L3 IP 位址轉送；Switch 看 L2 MAC 位址轉送。"
  },
  {
    id: 16, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜對稱加密金鑰配送問題",
    question: "下列何者是對稱式加解密系統主要的難題？",
    options: { A: "如何在中斷後可以續傳", B: "如何確認對方收到", C: "如何進行身分驗證", D: "如何共享金鑰" },
    answer: "D",
    explanation: "對稱式加密加解密共用同一把秘密金鑰，其最大痛點在於「金鑰配送與安全共享問題（Key Distribution）」：如何在不安全的網路中安全地把同一把金鑰交給對方而不被竊聽。",
    keyPoint: "對稱加密主要難題＝金鑰配送與如何安全共享金鑰（實務以非對稱加密或 Diffie-Hellman 解決）。"
  },
  {
    id: 17, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜Linux ifconfig 指令",
    question: "在 Linux 作業系統中，要顯示網路卡的設定組態，可使用下列哪個指令？",
    options: { A: "ping", B: "ipconfig", C: "ifconfig", D: "route" },
    answer: "C",
    explanation: "Linux 查詢網卡設定傳統指令為 `ifconfig`（現代 Linux 亦常用 `ip addr`）；`ipconfig` 為 Windows 指令。",
    keyPoint: "查網卡組態：Linux 用 ifconfig（或 ip a），Windows 用 ipconfig。"
  },
  {
    id: 18, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 遞迴追蹤",
    question: "請問執行以下 Python 程式碼會印出？",
    codeLang: "python",
    code: `def recursionExample(k):
    if(k>0):
        return recursionExample(k-3)+recursionExample(k-2)
    elif k==0:
        return 1
    else:
        return 0
print(recursionExample(6))`,
    options: { A: "0", B: "1", C: "2", D: "6" },
    answer: "C",
    explanation: "`f(0)=1, f(1)=0, f(2)=1, f(3)=1, f(4)=1`，故 `f(6) = f(3) + f(4) = 1 + 1 = 2`。（此題在 115 年新北市資訊科技第 13 題幾乎原題重現！）",
    keyPoint: "f(6) = f(3) + f(4) = 1 + 1 = 2（新北 112、115 考古題重出！）。"
  },
  {
    id: 19, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜臨界區互斥執行",
    question: "作業系統應讓要進入臨界區（Critical Section）的多個程序（Process）以何種方式執行？",
    options: { A: "Concurrent", B: "Mutually exclusive", C: "Random", D: "Pipelined" },
    answer: "B",
    explanation: "為避免多個行程同時存取共享資源產生競態條件（Race Condition），同一時間只允許一個行程進入臨界區，稱為「互斥（Mutually Exclusive）」。",
    keyPoint: "臨界區三大條件之首：互斥（Mutual Exclusion）。"
  },
  {
    id: 20, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜核心功能範疇",
    question: "下列何者不是作業系統的主要功能？",
    options: { A: "記憶體管理", B: "資料庫管理", C: "執行緒（Thread）的管理", D: "硬碟管理" },
    answer: "B",
    explanation: "「資料庫管理」是由應用層級的資料庫管理系統（DBMS，如 MySQL、Oracle）負責，不屬於作業系統的核心功能。",
    keyPoint: "作業系統管 CPU/行程、記憶體、I/O 與檔案系統；資料庫管理屬 DBMS。"
  },
  {
    id: 21, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜插入排序最佳情況",
    question: "以下為插入排序（insertion sort）虛擬碼，請問哪個 A 陣列會讓第 5 行 `while i > 0 and A[i] > key` 執行最少次？",
    codeLang: "text",
    code: `1. INSERTION-SORT(A)
2.   for j = 2 to A.length
3.     key = A[j]
4.     i = j - 1
5.     while i > 0 and A[i] > key
6.       A[i + 1] = A[i]
7.       i = i - 1
8.     A[i + 1] = key`,
    options: {
      A: "A = [1,2,3,4,5,6,7,8]",
      B: "A = [8,7,6,5,4,3,2,1]",
      C: "A = [7,5,3,1,2,4,6,8]",
      D: "A = [2,3,2,3,2,3,2,3]"
    },
    answer: "A",
    explanation: "當陣列已經完全由小到大排好序 `[1,2,3,4,5,6,7,8]` 時，每次檢查 `A[i] > key` 都立刻為假，while 迴圈內部一次都不執行，此為插入排序的最佳情況 O(n)。",
    keyPoint: "插入排序最佳情況＝已由小到大排好序，時間複雜度 O(n)。"
  },
  {
    id: 22, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜漸進符號 O / Ω / Θ",
    question: "若演算法 A 解決排序問題時，最差情況（worst case）時間為 n²+n，最佳情況（best case）時間為 3n+1，請問以下敘述何者正確？",
    options: {
      A: "演算法 A 的時間複雜度 T(n) = θ(n²)",
      B: "演算法 A 的時間複雜度 T(n) = O(n²)",
      C: "演算法 A 的時間複雜度 T(n) = Ω(n²)",
      D: "演算法 A 的時間複雜度 T(n) = θ(n)"
    },
    answer: "B",
    explanation: "因為最佳情況是 `3n+1`（下界 Ω(n)）、最差情況是 `n²+n`（上界 O(n²)），上下界不同階，所以不能寫成 `Θ(n²)` 或 `Θ(n)`，也不能說下界是 `Ω(n²)`；唯一對所有輸入都成立的敘述是上界 `T(n) = O(n²)`。",
    keyPoint: "最佳 Ω(n) ≠ 最差 O(n²) → 不可寫 Θ，但上界 T(n) = O(n²) 恆成立。"
  },
  {
    id: 23, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜合併排序緊確界 Θ",
    question: "下列敘述何者正確？",
    options: {
      A: "合併排序（merge sort）演算法的時間複雜度是 θ(n²)",
      B: "合併排序（merge sort）演算法的時間複雜度是 θ(n lg n)",
      C: "插入排序（insertion sort）演算法的時間複雜度是 θ(n²)",
      D: "插入排序（insertion sort）演算法的時間複雜度是 θ(n lg n)"
    },
    answer: "B",
    explanation: "合併排序無論最佳、平均、最差情況皆為 `n log n`，上下界同階故精確記為 `Θ(n lg n)`。（插入排序最佳為 Ω(n)、最差為 O(n²)，故不可寫成 Θ(n²)。）",
    keyPoint: "Merge Sort 最佳＝平均＝最差＝Θ(n lg n)。"
  },
  {
    id: 24, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 巢狀 while 追蹤",
    question: "請問執行以下 Python 程式碼會印出？",
    codeLang: "python",
    code: `i,j = 0,0
result=0
while i<5:
    while i>2 and j<3:
        j = j + 1
        if j%2==0:
            continue
        result = result + i + j
    i=i+1
print(result)`,
    options: { A: "0", B: "10", C: "12", D: "15" },
    answer: "B",
    explanation: "`i=0,1,2` 時不進內層。當 `i=3` 時進入內層：\n- `j=0→1`（奇數）：`result = 0 + 3 + 1 = 4`\n- `j=1→2`（偶數）：`continue`\n- `j=2→3`（奇數）：`result = 4 + 3 + 3 = 10`\n- `j=3` 結束內層。輪到 `i=4` 時因 `j` 未歸零（仍為 3），不再進內層！最終輸出 `10`。",
    keyPoint: "關鍵陷阱：j 在外層迴圈沒有重設為 0，故只在 i=3 執行一次內層 → 4 + 6 = 10。"
  },
  {
    id: 25, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 參數傳遞（不可變物件）",
    question: "請問執行以下 Python 程式碼會印出？",
    codeLang: "python",
    code: `def sumList(a,a1):
    a = 10
    a1 = 20

a = [1,2,3]
a1 = 3
sumList(a[2],a1)
print(a,a1)`,
    options: { A: "[1,2,3] 3", B: "[1,2,3] 20", C: "[1,10,3] 20", D: "10 20" },
    answer: "A",
    explanation: "`sumList(a[2], a1)` 傳入的是兩個整數值（3 與 3），函式內部將區域變數重新綁定為 10 與 20，完全不會影響外部的串列 `a` 與整數 `a1`。故輸出 `[1, 2, 3] 3`。",
    keyPoint: "函式內重新賦值區域變數不會改變外部的 list 與 int。"
  },
  {
    id: 26, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 迴圈 continue",
    question: "請問執行以下 Python 程式碼會印出？",
    codeLang: "python",
    code: `sum=0
for i in range(1,11):
    if i%5==0 or i%7==0:
        continue
    sum=sum+i
print(str(sum))`,
    options: { A: "33", B: "40", C: "48", D: "55" },
    answer: "A",
    explanation: "1 到 10 的總和為 `55`，扣除 5 的倍數（`5, 10`）與 7 的倍數（`7`）：`55 − 5 − 10 − 7 = 33`。",
    keyPoint: "55 − (5 + 7 + 10) = 33。"
  },
  {
    id: 27, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜二維陣列記憶體位址計算",
    question: "有一個二維陣列 A[i,j]，i, j 索引都由 1 開始，若第一個元素 A[1,1] 位址是 2、A[2,3] 位址是 18、A[3,2] 位址是 28，則 A[5,5] 的位址為何？",
    options: { A: "36", B: "46", C: "56", D: "58" },
    answer: "D",
    explanation: "設列優先（Row-major）每列有 C 行、每元素佔 s 位元組：`Addr(i,j) = 2 + ((i−1)C + (j−1))×s`。\n- `A[2,3]`：`(C + 2)s = 16`\n- `A[3,2]`：`(2C + 1)s = 26`\n解聯立得 `C = 6, s = 2`（每列 6 元素、每元素 2 bytes）。\n代入 `A[5,5]`：`2 + (4×6 + 4)×2 = 2 + 28×2 = 58`。",
    keyPoint: "列聯立求得每列 6 行、每元素 2 bytes → A[5,5] = 2 + (24+4)×2 = 58。"
  },
  {
    id: 28, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜前中序還原後序",
    question: "已知二元樹之前序追蹤結果為 ABDECFHIG，且中序追蹤結果為 DBEAHFICG，則該二元樹後序追蹤結果為何？",
    options: { A: "DEBHIFGCA", B: "DBEHIFGCA", C: "GIHFCRDBA", D: "HIDEFGBCA" },
    answer: "A",
    explanation: "1. 前序首碼 `A` 為根；中序 `DBE | A | HFICG`。\n2. 左子樹前序 `BDE`、中序 `DBE` → 根 `B`、左 `D`、右 `E` → 左子樹後序 `DEB`。\n3. 右子樹前序 `CFHIG`、中序 `HFI | C | G` → 根 `C`、右 `G`、左子樹（前 `FHI`、中 `HFI` → 根 `F`、左 `H`、右 `I` → 後序 `HIF`）→ 右子樹後序 `HIFGC`。\n合併左右根得 `DEBHIFGCA`。",
    keyPoint: "左子樹後序 DEB ＋ 右子樹後序 HIFGC ＋ 根 A ＝ DEBHIFGCA。"
  },
  {
    id: 29, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜鏈結串列實作 Stack",
    question: "一個使用鏈結串列實作的堆疊（top 指向堆疊頂端節點），請問程式碼 `newNode.next = top; top = newNode;` 最有可能在進行堆疊的哪個操作？",
    options: { A: "push", B: "pop", C: "new", D: "delete" },
    answer: "A",
    explanation: "將新節點的 `next` 指向原本的 `top`，再將 `top` 更新指向新節點，正是把新元素壓入堆疊頂端的 **push** 操作。",
    keyPoint: "新節點接上原 top、top 移至新節點 → Stack Push。"
  },
  {
    id: 30, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機結構｜程式計數器 PC",
    question: "程式計數器（program counter）的功能為何？",
    options: {
      A: "儲存下一條要執行的指令（Instruction）的記憶體位址",
      B: "儲存目前正在執行的指令已被執行的次數",
      C: "儲存目前正在執行的指令的記憶體位址",
      D: "儲存目前正在執行的指令"
    },
    answer: "A",
    explanation: "程式計數器（PC, Program Counter）專門儲存「下一條要抓取執行之指令的記憶體位址」。（儲存目前正在執行指令內容的是指令暫存器 IR。）",
    keyPoint: "PC＝下一條指令的記憶體位址；IR＝目前正在執行的指令。"
  },
  {
    id: 31, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜CPU 排程 Round Robin",
    question: "以下關於 CPU 排程（scheduling）的敘述何者錯誤？",
    options: {
      A: "FCFS 排程可能造成短的執行時間的程序等待非常長執行時間的程序",
      B: "SJF 比 FCFS 排程有較短的平均等待時間",
      C: "若 Round-Robin (RR) 排程的時間片段過大時，RR 排程就會相似最短優先排程",
      D: "最短優先排程可能會產生飢餓（starvation）現象"
    },
    answer: "C",
    explanation: "若 Round-Robin 的時間配額（Time Quantum）設得過大，每個行程都能在一次配額內直接跑完不需切換，RR 就會退化成「先到先服務（FCFS）」，而非最短工作優先（SJF）！故 (C) 錯誤。",
    keyPoint: "RR 時間配額過大 → 退化為 FCFS；過小 → 頻繁 Context Switch 降效能。"
  },
  {
    id: 32, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "數位邏輯｜8 位元二補數",
    question: "若一整數以 8 bits 2 的補數（two's complement）表示是 11111011，請問此整數為？",
    options: { A: "251", B: "-123", C: "-5", D: "-3" },
    answer: "C",
    explanation: "MSB=1 為負數。取二補數：反轉 `00000100` (= 4)，加 1 得 `00000101` (= 5)，加上負號即 **`-5`**。",
    keyPoint: "11111011₂ 取反加一得 00000101₂ → −5。"
  },
  {
    id: 33, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "數位邏輯｜十六進位轉八進位",
    question: "16 進制的 31A 轉換為 8 進制為多少？",
    options: { A: "4132", B: "2314", C: "2341", D: "1432" },
    answer: "D",
    explanation: "透過二進位當橋樑最不容易算錯：`31A₁₆` = `0011 0001 1010₂`，從右邊每 3 位一組：`001 | 100 | 011 | 010` = `1432₈`。",
    keyPoint: "16 進位轉 8 進位：先 4 位轉二進位，再 3 位一組轉八進位 → 1432₈。"
  },
  {
    id: 34, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料庫｜正規化目的",
    question: "下列敘述何者錯誤？",
    options: {
      A: "資料探勘（data mining）是在資料集中發現模式的計算過程",
      B: "群聚分析（cluster analysis）是資料探勘的一種方法，它是一種非監督式學習的演算法",
      C: "SQL 是一種基於關聯式資料庫的語言，它能執行對關聯式資料庫中資料的檢索和操作",
      D: "資料庫的正規化其主要目的是要找出資料間的不一致"
    },
    answer: "D",
    explanation: "資料庫正規化（Normalization）的主要目的是透過結構設計「消除資料冗餘（Redundancy）」並「預防更新、新增、刪除異常」，以維持資料一致性，而非去「找出既有的不一致」。故 (D) 錯誤。",
    keyPoint: "正規化目的＝消除資料冗餘與預防異常，不是找出不一致。"
  },
  {
    id: 35, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊倫理｜創用 CC 標章辨識",
    question: "以下關於創用 CC (Creative Commons) 的敘述，何者錯誤？（選項 D 標章顯示 CC BY-SA）",
    options: {
      A: "創用 CC 授權條款包括四個授權要素：姓名標示、非商業性、禁止改作、相同方式分享",
      B: "由授權要素，創用 CC 共組成六種授權條款，而姓名標示是其中一種條款",
      C: "姓名標示授權條款允許使用者重製、散布、傳輸以及修改著作，但使用時必須保留對原作品的姓名標示",
      D: "「CC BY-SA（人像＋迴轉箭頭）」標章代表姓名標示─禁止改作條款"
    },
    answer: "D",
    explanation: "迴轉箭頭 `SA` 代表「相同方式分享（ShareAlike）」；「禁止改作（ND）」的圖示是等號 `=`。故 (D) 錯誤。",
    keyPoint: "SA（迴轉箭頭）＝相同方式分享；ND（等號 =）＝禁止改作。"
  },
  {
    id: 36, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜AI 直接應用辨別",
    question: "以下生活中的應用，哪個不是人工智慧技術的直接應用？",
    options: { A: "掃地機器人", B: "停車場車牌辨識自動進出", C: "虛擬實境遊戲", D: "自動駕駛車" },
    answer: "C",
    explanation: "掃地機器人（SLAM 路徑規劃與障礙物辨識）、車牌辨識（電腦視覺 OCR）、自動駕駛車皆為 AI 技術的直接應用；虛擬實境（VR）遊戲的核心技術是 3D 圖學渲染與空間感測顯示，非 AI 直接應用。",
    keyPoint: "VR 核心為 3D 圖學與沉浸顯示，非 AI 直接應用。"
  },
  {
    id: 37, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊倫理｜資安與網路霸凌",
    question: "以下敘述何者最正確？",
    options: {
      A: "資訊倫理是人在面對資訊時的態度與行為，藉由倫理道德的是非觀念，所建立的行為準則",
      B: "資訊安全需確保資料傳遞與儲存的隱密性",
      C: "在社群媒體持續不斷地對某網友使用言語暴力是一種網路霸凌",
      D: "以上皆正確"
    },
    answer: "D",
    explanation: "(A) 資訊倫理定義、(B) 資訊安全機密性要求、(C) 網路霸凌構成特徵皆正確，故選 (D) 以上皆正確。",
    keyPoint: "資訊倫理、資訊安全、網路霸凌定義皆正確。"
  },
  {
    id: 38, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜內部碎裂 vs 外部碎裂",
    question: "以下關於記憶體管理的敘述何者錯誤？",
    options: {
      A: "虛擬記憶體是一種技術，使我們能夠將一個大的邏輯地址空間映射到一個較小的實體記憶體地址空間",
      B: "當總記憶體空間足夠滿足某程序的請求，但這些可用的記憶體空間卻非連續的，沒有任何一塊連續的記憶體空間能滿足此程序的請求則產生內部碎片（internal fragmentation）",
      C: "分頁（paging）是避免外部碎片（external fragmentation）的一個技術",
      D: "demand paging 是實作虛擬記憶體的一種技術，它會在程式需要某分頁時才將需要的分頁載入記憶體"
    },
    answer: "B",
    explanation: "總剩餘空間足夠但「不連續」導致無法配置給新行程的現象，稱為「**外部碎片（External Fragmentation）**」，不是內部碎片！（內部碎片是指已配置給行程的固定區塊內部沒用完的剩餘空間。）故 (B) 錯誤。",
    keyPoint: "總空間夠但不連續＝外部碎裂；分給程式的區塊內部沒用完＝內部碎裂。"
  },
  {
    id: 39, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜OSI 七層架構",
    question: "以下何者不是開放式系統互聯模型（OSI）七層中的一層？",
    options: {
      A: "實體層（Physical Layer）",
      B: "網路層（Network Layer）",
      C: "會議層（Session Layer）",
      D: "軟體層（Software Layer）"
    },
    answer: "D",
    explanation: "OSI 七層由下而上為：實體層、資料連結層、網路層、傳輸層、會議層、表達層、應用層，沒有「軟體層」。",
    keyPoint: "OSI 七層口訣：物連網傳會表應（無軟體層）。"
  },
  {
    id: 40, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜霍夫曼樹編碼",
    question: "若 a, b, c, d, e, f 字元出現的頻率分別為 45, 13, 12, 16, 9, 5，若使用霍夫曼編碼法產生的霍夫曼樹中左連結為 0、右連結為 1，則 a 的霍夫曼碼為？",
    options: { A: "0", B: "10", C: "110", D: "1110" },
    answer: "A",
    explanation: "逐步合併最小兩個節點：f(5)+e(9)=14 → c(12)+b(13)=25 → 14+d(16)=30 → 25+30=55 → 最後合併 `a(45)`（較小放左邊＝`0`）與 `55`（較大放右邊＝`1`）得 100。故 `a` 的霍夫曼碼為 `0`。",
    keyPoint: "a 頻率 45 遠高於其餘單字元，最後與其餘總和 55 合併於樹根左側 → 編碼為 0。"
  }
];
