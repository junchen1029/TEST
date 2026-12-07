window.NTPC_113_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜遞迴式排序法",
    question: "下列四種排序法：（1）Insertion Sort、（2）Quick Sort、（3）Merge Sort、（4）Bubble Sort，哪些是遞迴式（Recursive）的演算法？",
    options: { A: "1、2", B: "1、4", C: "2、3", D: "3、4" },
    answer: "C",
    explanation: "Quick Sort（快速排序）與 Merge Sort（合併排序）皆採用分治法（Divide and Conquer），標準實作為遞迴式演算法；Insertion Sort 與 Bubble Sort 則為迭代式雙層迴圈排序。",
    keyPoint: "分治遞迴排序法：Quick Sort、Merge Sort。"
  },
  {
    id: 2, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜二元搜尋",
    question: "以下何種演算法最適合用於在已排序的陣列中快速尋找特定的資料？",
    options: { A: "Linear Search", B: "Breadth First Search", C: "Depth First Search", D: "Binary Search" },
    answer: "D",
    explanation: "已排序陣列使用二元搜尋法（Binary Search）每次將範圍減半，時間複雜度僅 O(log n)。",
    keyPoint: "已排序陣列搜尋首選＝Binary Search O(log n)。"
  },
  {
    id: 3, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜快速排序特性",
    question: "下列何者不是快速排序（Quick sort）演算法的特性？",
    options: { A: "Greedy approach", B: "Recursive approach", C: "Divide and Conquer", D: "Worst-case time complexity 為 O(n²)" },
    answer: "A",
    explanation: "快速排序屬於分治法（Divide and Conquer）與遞迴演算法，最差時間複雜度為 O(n²)，但並非貪婪演算法（Greedy approach，如 Kruskal / Prim / Huffman）。",
    keyPoint: "Quick Sort＝Divide & Conquer + Recursive + Worst O(n²)，非 Greedy。"
  },
  {
    id: 4, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜插入排序程式碼判讀",
    question: "依據標準排序函式（內層迴圈包含 `arr[j+1] = arr[j]` 向右平移元素指令），該 Python function 的功能是實現哪一種排序（sorting）技術？",
    codeLang: "python",
    code: `def sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and key < arr[j]:
            arr[j+1] = arr[j]  # PROB2
            j -= 1
        arr[j+1] = key`,
    options: { A: "氣泡排序（bubble sort）", B: "選擇排序（selection sort）", C: "插入排序（insertion sort）", D: "快速排序（quick sort）" },
    answer: "C",
    explanation: "每次取出 `key = arr[i]`，將前方已排序區間中比 `key` 大的元素透過 `arr[j+1] = arr[j]` 逐一向右平移，再將 `key` 插入空位，這是標準的「插入排序（Insertion Sort）」。",
    keyPoint: "將較大元素逐一右移 `arr[j+1] = arr[j]` 再插入 key → Insertion Sort。"
  },
  {
    id: 5, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜插入排序平移次數追蹤",
    question: "承上題插入排序程式。如果令 `alist = [1, 5, 2, 4]`，呼叫 `sort(alist)`，則指令 `arr[j+1] = arr[j]` 將會被執行幾次？",
    options: { A: "1 次", B: "2 次", C: "3 次", D: "4 次" },
    answer: "B",
    explanation: "追蹤 `[1, 5, 2, 4]`：\n- `i=1 (key=5)`：5 > 1，不平移（0 次）\n- `i=2 (key=2)`：5 > 2，右移 5（第 1 次），變 `[1, 2, 5, 4]`\n- `i=3 (key=4)`：5 > 4，右移 5（第 2 次），變 `[1, 2, 4, 5]`。\n共執行 **2 次**。",
    keyPoint: "反序對個數＝插入排序右移次數：(5,2) 與 (5,4) 共 2 對 → 2 次。"
  },
  {
    id: 6, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜BFS 佇列",
    question: "撰寫廣度優先搜尋（Breadth-First Search, BFS）的程式通常會使用哪種資料結構來控制搜尋的順序？",
    options: { A: "Queue", B: "Stack", C: "Linked List", D: "Tree" },
    answer: "A",
    explanation: "BFS 由近而遠逐層拜訪，須使用先進先出的佇列（Queue）。",
    keyPoint: "BFS → Queue；DFS → Stack。"
  },
  {
    id: 7, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜霍夫曼編碼用途",
    question: "哈夫曼編碼（Huffman coding）法通常用於資料的 _________。空格內應填入下列何者？",
    options: { A: "搜尋", B: "排序", C: "壓縮", D: "加解密" },
    answer: "C",
    explanation: "霍夫曼編碼依據字元出現頻率賦予變動長度編碼（高頻短碼、低頻長碼），是最經典的「無失真資料壓縮（Lossless Compression）」演算法。",
    keyPoint: "Huffman Coding → 無失真資料壓縮。"
  },
  {
    id: 8, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜結構化程式設計優點",
    question: "在結構化程式設計的概念中，下列何者正確？",
    options: {
      A: "可提高程式執行速度",
      B: "可增加程式的可讀性和可維護性",
      C: "應使用遞迴（Recursion）結構來取代迴圈（Iteration）結構",
      D: "選擇（Selection）結構應使用「if … then … else …」而不應使用「switch … case …」"
    },
    answer: "B",
    explanation: "結構化程式設計以循序、選擇、重複三結構取代雜亂的 `goto`，核心價值是大幅提升程式的「可讀性、模組化與可維護性」。",
    keyPoint: "結構化程式設計主要優勢：提高可讀性與可維護性。"
  },
  {
    id: 9, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C/C++ 前置遞增運算",
    question: "在 C/C++ 程式語言中執行 `int x=1; int y=(++x==1); printf(\"x=%d, y=%d\\n\", x, y);`，畫面會顯示下列何者？",
    options: { A: "x=1, y=0", B: "x=1, y=1", C: "x=2, y=0", D: "x=2, y=1" },
    answer: "C",
    explanation: "`++x` 為前置遞增，先將 `x` 加 1 變為 `2`，再與 `1` 比較：`2 == 1` 為假（C 語言中假為 `0`），故 `y = 0`。輸出 `x=2, y=0`。",
    keyPoint: "++x 先加 1 變 2 再比較 → (2==1) 為 0 → x=2, y=0。"
  },
  {
    id: 10, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C/C++ 左移位元運算",
    question: "在 C/C++ 程式語言中執行 `int a=2; a=(a<<2); printf(\"a=%d\", a);`，畫面會顯示下列何者？",
    options: { A: "a=0", B: "a=1", C: "a=4", D: "a=8" },
    answer: "D",
    explanation: "位元左移 2 位（`<< 2`）相當於乘以 2² = 4，故 `2 << 2 = 2 × 4 = 8`。",
    keyPoint: "a << k 等同於 a × 2^k；2 << 2 = 8。"
  },
  {
    id: 11, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式語言｜OOP 與非 OOP 共通技術",
    question: "在物件導向程式語言與非物件導向程式語言中，下列何者是兩者都有的技術？",
    options: { A: "Encapsulation", B: "Recursion", C: "Overloading", D: "Polymorphism" },
    answer: "B",
    explanation: "遞迴（Recursion，函式自我呼叫）在傳統程序式語言（如 C、Pascal）與物件導向語言（如 Java、Python、C++）皆普遍支援；封裝、多載、多型則為物件導向特性。",
    keyPoint: "遞迴（Recursion）是程序式與物件導向語言共通的程式設計技術。"
  },
  {
    id: 12, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C/C++ union 共用體",
    question: "在 C/C++ 程式語言中，下列哪一種宣告方式可以讓不同資料型態的成員共用同一塊記憶體空間？",
    options: { A: "Protected", B: "Public", C: "Private", D: "union" },
    answer: "D",
    explanation: "`union`（共用體／聯合體）會讓內部所有不同型態的成員從同一個記憶體位址開始重疊共用空間（總大小等於最大成員的大小），與 `struct` 各自配置獨立空間不同。",
    keyPoint: "C/C++ 成員共用同一塊記憶體空間 → union。"
  },
  {
    id: 13, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python list append 與 pop",
    question: "執行下列這段 Python 程式碼，結果會顯示下列何者？",
    codeLang: "python",
    code: `arr = [1, 2, 3, 4, 5]
arr.append(6)
arr.pop(0)
print(arr)`,
    options: { A: "[0, 1, 2, 3, 4, 5, 6]", B: "[1, 2, 3, 4, 5, 6]", C: "[0, 1, 2, 3, 4]", D: "[2, 3, 4, 5, 6]" },
    answer: "D",
    explanation: "`arr.append(6)` 在尾端加 6 → `[1, 2, 3, 4, 5, 6]`；`arr.pop(0)` 移除索引 0 的元素 `1` → `[2, 3, 4, 5, 6]`。",
    keyPoint: "append(6) 尾端加入 6，pop(0) 移除第一個元素 1 → [2, 3, 4, 5, 6]。"
  },
  {
    id: 14, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜BST 與 DFS/BFS 比較",
    question: "二元樹結構如下：根節點 5，左子樹 3（左 0、右 4），右子樹 8（左 6、右 9）。依據此樹結構，下列選項何者錯誤？",
    options: {
      A: "如果以 depth-first search（DFS）來搜尋這整棵樹，搜尋的順序可能是：5-8-6-9-3-4-0",
      B: "如果以 breadth-first search（BFS）來搜尋這整棵樹，搜尋的順序可能是：5-3-8-4-0-6-9",
      C: "如果以 binary search trees（BST）的角度來搜尋這棵樹中是否儲存 7，則搜尋的順序是 5-8-6",
      D: "如果要確認樹中是否有儲存 0，則使用 BST 必然比使用 DFS 要快"
    },
    answer: "D",
    explanation: "若 DFS 採「先左後右」的走訪順序（5 → 3 → 0），只需造訪 3 個節點就找到 `0`，與 BST 搜尋（5 → 3 → 0）造訪的節點數完全一樣，因此說 BST「必然」比 DFS 快是錯誤的！故選 (D)。",
    keyPoint: "DFS 若恰好先走正確分支（5→3→0），步數與 BST 相同，故 BST 並非「必然」較快。"
  },
  {
    id: 15, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜BST 搜尋虛擬碼",
    question: "假設 x 為二元樹節點，下列虛擬碼最可能用來實現哪一種 search 任務？",
    codeLang: "text",
    code: `search(x, key)
    if x = NIL or key = x.key then
        return x
    if key < x.key then
        return search(x.left, key)
    else
        return search(x.right, key)
    end if`,
    options: {
      A: "depth-first search",
      B: "breadth-first search",
      C: "binary search tree 的 search",
      D: "A* search"
    },
    answer: "C",
    explanation: "依據目標 `key` 與當前節點 `x.key` 的大小比較，小於往左子樹走、大於往右子樹走，正是標準的「二元搜尋樹搜尋（BST Search）」。",
    keyPoint: "key < x.key 往左、否則往右 → BST Search。"
  },
  {
    id: 16, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python zip 與列表生成式",
    question: "針對 Python 指令 `z = [(x, y) for x, y in zip([1,2,3], [3,1,4]) if x+y >= 4]` 所得的 z，下列敘述何者正確？（註：原卷標示複選，本系統以選項 A 為準，詳解併說明 D）",
    options: {
      A: "sum([w[0] for w in z]) = 4",
      B: "z 不包含 (3, 4)",
      C: "z 是一個包含三筆二維資料的 list",
      D: "z 不包含 (3, 3)"
    },
    answer: "A",
    explanation: "`zip([1,2,3], [3,1,4])` 配對產生 `(1,3)`(和4)、`(2,1)`(和3)、`(3,4)`(和7)。篩選 `x+y >= 4` 後得 `z = [(1, 3), (3, 4)]`（共 2 筆）。\n- (A) 正確：`sum([1, 3]) = 4`\n- (B) 錯：包含 `(3, 4)`\n- (C) 錯：僅 2 筆\n- (D) 原卷複選亦正確：`z` 確實不包含 `(3, 3)`。",
    keyPoint: "z = [(1, 3), (3, 4)]，首元素總和 1+3=4，且不包含 (3, 3)（原卷為複選題 A、D）。"
  },
  {
    id: 17, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python zip 與 dict",
    question: "依照以下 Python 程式，以下選項何者錯誤？",
    codeLang: "python",
    code: `a_list_of_tuples = [c for c in zip(['a', 'b', 'c', 'd', 'e'], range(5))]
a_dict = dict(a_list_of_tuples)
def cipherer(word, encoding=a_dict):
    value = 0
    for c in word:
        value += encoding[c]
    return value`,
    options: {
      A: "cipherer('ace') = 6",
      B: "a_dict['b'] = 2",
      C: "cipherer('bad') = 4",
      D: "a_dict['e'] = 4"
    },
    answer: "B",
    explanation: "`range(5)` 為 `0, 1, 2, 3, 4`，所以 `a_dict = {'a':0, 'b':1, 'c':2, 'd':3, 'e':4}`。因此 `a_dict['b']` 應為 **`1`** 而非 `2`！驗證其餘選項：`'ace'` = 0+2+4 = 6；`'bad'` = 1+0+3 = 4；`a_dict['e']` = 4。故 (B) 錯誤。",
    keyPoint: "range(5) 從 0 起算：a:0, b:1, c:2, d:3, e:4 → a_dict['b'] = 1。"
  },
  {
    id: 18, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言遞迴追蹤（原卷官方送分題）",
    question: "【註：本題原卷因選項數值誤植已公告送分】假設 C 函式為 `int f(int n){ if (n==1) return 1; else return 2*n + f(n-1); }`，則以下選項何者正確？（練習時請記住實際遞迴值：f(2)=5, f(4)=19, f(6)=41）",
    options: {
      A: "f(2) = 6（實際為 5）",
      B: "f(4) = 21（實際為 19）",
      C: "f(6) = 42（實際為 41）",
      D: "這是一個自己呼叫自己的錯誤程式（註：本題官方送分）"
    },
    answer: "D",
    explanation: "實際遞迴計算：`f(1)=1`、`f(2)=4+1=5`、`f(3)=6+5=11`、`f(4)=8+11=19`、`f(5)=10+19=29`、`f(6)=12+29=41`（通式 `n²+n-1`）。原題四選項皆無正解，故新北市教育局當年公告**本題送分（已刪除）**。",
    keyPoint: "f(n) = 2n + f(n-1) 且 f(1)=1 → f(2)=5, f(4)=19, f(6)=41（原試題送分）。"
  },
  {
    id: 19, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言 for 轉 while",
    question: "將 `for (int i=0; i<5; i++) printf(\"%d\", a[i]);` 改寫為下列 while 迴圈，cond 應選用哪一選項？",
    codeLang: "c",
    code: `int j = 0;
while ( cond ) {
    printf("%d", a[j]);
    j = j + 1;
}`,
    options: { A: "j > 0", B: "j < 4", C: "j < 5", D: "j <= 5" },
    answer: "C",
    explanation: "陣列 `a[5]` 合法索引為 `0, 1, 2, 3, 4`，與 `for` 條件 `i < 5` 等價的條件即 `j < 5`。",
    keyPoint: "索引 0 到 4 → 迴圈條件為 j < 5。"
  },
  {
    id: 20, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式語言｜強型別與動態型別",
    question: "變數（variables）在程式語言中扮演重要角色，以下相關敘述何者錯誤？",
    options: {
      A: "在 C 語言程式中，必須先宣告變數型態才能使用該變數",
      B: "在 Python 語言程式中，不必先宣告變數型態就可以使用該變數",
      C: "在 C 語言程式中，不同型態的變數可以執行的運算有所差異",
      D: "在 Python 語言程式中，任何變數可以執行的運算沒有差異"
    },
    answer: "D",
    explanation: "Python 雖為「動態型別」（不需事先宣告型態），但仍是「強型別（Strongly Typed）」語言，不同資料型別支援的運算差異很大（例如字串不能直接減去數字，`'abc' - 1` 會引發 TypeError）。故 (D) 錯誤。",
    keyPoint: "Python 是「動態強型別」語言，不同型別允許的運算仍有嚴格差異。"
  },
  {
    id: 21, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式語言｜Python 物件導向支援",
    question: "結構化與模組化程式設計是近代從事大型軟體系統設計的重要根基。以下敘述何者錯誤？",
    options: {
      A: "模組化程式設計的基本理念是把複雜工作分解為數個相關且可分開完成並重新整合的元件",
      B: "物件導向程式設計（OOP）有助於實踐模組化程式設計理念",
      C: "與 C++ 不同，C 和 Python 都沒有物件導向設計的機制",
      D: "模組化程式設計的一個理念是盡量利用 if-then-else 或者 while 取代 goto 指令"
    },
    answer: "C",
    explanation: "Python 原生完整支援物件導向程式設計（`class`、封裝、繼承、多型），甚至在 Python 中「一切皆物件」！故 (C) 說 Python 沒有物件導向機制完全錯誤。",
    keyPoint: "C 為程序式語言（無內建 OOP）；C++ 與 Python 皆完整支援物件導向。"
  },
  {
    id: 22, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜虛擬記憶體",
    question: "當電腦的主記憶體空間不足時可以利用部分硬碟空間來解決，這個技術稱為？",
    options: { A: "Cache Memory", B: "Virtual Memory", C: "Direct Memory Access", D: "Memory Paging" },
    answer: "B",
    explanation: "利用輔助儲存裝置（硬碟／SSD 置換空間 Swap / Pagefile）延伸主記憶體容量的技術稱為「虛擬記憶體（Virtual Memory）」。",
    keyPoint: "以硬碟空間補足主記憶體不足 → Virtual Memory（虛擬記憶體）。"
  },
  {
    id: 23, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜行程 Process 與執行緒 Thread",
    question: "在作業系統（Operating System）中，下列有關執行緒（Thread）與行程（Process）的敘述何者正確？",
    options: {
      A: "一個 Thread 可視為是一個輕量（Light Weight）的 Process",
      B: "每個 Thread 都會有自己獨立的記憶體空間和資源",
      C: "通常一個 Thread 可以產生多個 Process",
      D: "通常 Process 由使用者或應用程式本身負責管理，而 Thread 由作業系統負責管理"
    },
    answer: "A",
    explanation: "(A) 正確，執行緒常被稱為輕量級行程（Lightweight Process, LWP），同一行程下的多條執行緒共享程式碼區、資料區與開啟檔案，僅各自保有獨立的暫存器與堆疊，切換成本遠低於行程（故 B 錯）；一個 Process 可包含多個 Thread（故 C 錯）。",
    keyPoint: "Thread＝輕量級 Process，同 Process 內共享記憶體與資源。"
  },
  {
    id: 24, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜Linux 執行檔特性",
    question: "在 Linux 作業系統中，執行檔的附檔名規定應取名為何？",
    options: { A: ".exe", B: ".obj", C: ".out", D: "都可以，沒有規定" },
    answer: "D",
    explanation: "Linux 並非以副檔名判斷檔案是否可執行，而是依據檔案權限中的「執行權限（`x`）」與檔案開頭魔數（Magic Number / Shebang）判斷，因此執行檔副檔名沒有限制。",
    keyPoint: "Linux 靠權限位元 x 決定是否可執行，副檔名無強制規定。"
  },
  {
    id: 25, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜IEEE 802.11 所在層級",
    question: "下列關於電腦網路技術的敘述何者不正確？",
    options: {
      A: "domain name server 提供把網域文字名稱轉換成 IP 位址的服務",
      B: "circuit switching 是電腦網路傳輸資料的方式",
      C: "HTTP 屬於 application layer",
      D: "我們採購 WiFi 分享器時包裝上所寫的 IEEE 802.11 則是屬於 transport layer"
    },
    answer: "D",
    explanation: "IEEE 802.11（Wi-Fi 無線區域網路標準）定義的是實體層（Physical Layer）與資料連結層（Data Link Layer / MAC），絕非傳輸層（Transport Layer，TCP/UDP 才在傳輸層）。故 (D) 不正確。",
    keyPoint: "IEEE 802.11 (Wi-Fi) 與 802.3 (Ethernet) 屬於實體層＋資料連結層。"
  },
  {
    id: 26, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜分段記憶體管理",
    question: "下列何者關於電腦作業系統的功能描述錯誤？",
    options: {
      A: "Segmentation 是管理中央處理單元（CPU）時間分配的一種技術",
      B: "Mutual exclusion 技術與避免自動化售票系統（例如高鐵）重複售票相關",
      C: "Virtual memory 是管理電腦記憶體的一種技術，有助於增進電腦運作效能",
      D: "個人電腦能夠儲存與應用的儲存空間與是否有與雲端服務連結相關"
    },
    answer: "A",
    explanation: "分段（Segmentation）是作業系統的「記憶體管理」技術（依邏輯區段如程式碼段、資料段配置記憶體），並非 CPU 時間分配技術（CPU 時間分配為排程 Scheduling）。故 (A) 錯誤。",
    keyPoint: "Segmentation（分段）與 Paging（分頁）皆屬「記憶體管理」，非 CPU 排程。"
  },
  {
    id: 27, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機概論｜程式語言翻譯器",
    question: "CPU 實際能夠執行的指令是以 0 與 1 表示的機器語言，人類專家所撰寫的程式必須經過某種翻譯程序才能讓 CPU 執行。以下何者不是「某種翻譯程序」的可能選項？",
    options: { A: "解譯器（interpreters）", B: "組譯器（assemblers）", C: "編譯器（compilers）", D: "轉換器（converters）" },
    answer: "D",
    explanation: "三大程式語言翻譯程式：組譯器（Assembler，翻譯組合語言）、編譯器（Compiler，一次編譯高階語言）、直譯器／解譯器（Interpreter，逐行翻譯執行高階語言）。「轉換器（converters）」非標準翻譯程式類型。",
    keyPoint: "三大語言翻譯器：Assembler、Compiler、Interpreter。"
  },
  {
    id: 28, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜奈奎斯特取樣定理",
    question: "假設有一段聲音資料，其最高頻率為 20KHz，今要將該段聲音資料數位化……為了使之後撥放出來的聲音不失真，取樣頻率最少應設定為多少？",
    options: { A: "10KHz", B: "20KHz", C: "30KHz", D: "40KHz" },
    answer: "D",
    explanation: "依奈奎斯特取樣定理（Nyquist-Shannon Sampling Theorem），為避免混疊失真，取樣頻率必須大於或等於原始訊號最高頻率的 **2 倍**：`2 × 20 KHz = 40 KHz`（這也是 CD 音質採 44.1 KHz 的原因）。",
    keyPoint: "奈奎斯特定理：取樣頻率 ≥ 2 × 最高頻率（2 × 20KHz = 40KHz）。"
  },
  {
    id: 29, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "訊號處理｜離散傅立葉變換 DFT",
    question: "數位信號處理中的離散傅立葉變換（Discrete Fourier Transform, DFT）是將信號做怎樣的處理？",
    options: {
      A: "將時間域信號（Time-domain Signal）轉換為頻率域信號（Frequency-domain Signal）",
      B: "將連續信號（Continuous Signal）轉換為離散信號（Discrete Signal）",
      C: "將振幅域信號（Amplitude-domain Signal）轉換為頻率域信號（Frequency-domain Signal）",
      D: "將數位信號（Digital Signal）轉換為類比信號（Analog Signal）"
    },
    answer: "A",
    explanation: "傅立葉變換（DFT / FFT）的核心功能是將隨時間變化的「時間域（Time-domain）」訊號分解轉換成由不同頻率組成的「頻率域（Frequency-domain）」頻譜。",
    keyPoint: "DFT / FFT：時間域（Time-domain）→ 頻率域（Frequency-domain）。"
  },
  {
    id: 30, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜音訊與視訊格式",
    question: "資料數位化是以電腦二進位表示法來記錄人類所認知的資訊。以下敘述何者錯誤？",
    options: {
      A: "UTF-8 是一種儲存文字資料的編碼方式",
      B: "JPEG 是儲存圖片的一種檔案格式",
      C: "MP3 是儲存影片的一種檔案格式",
      D: "MP4 是儲存影片的新型檔案格式"
    },
    answer: "C",
    explanation: "MP3（MPEG-1 Audio Layer III）是「聲音（音訊）」壓縮格式，不是影片格式！故 (C) 錯誤。",
    keyPoint: "MP3＝聲音；MP4＝影片。"
  },
  {
    id: 31, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜BMP / JPEG / PNG / MP3",
    question: "針對可將多媒體資料數位化的多種技術（檔案類型），以下何者錯誤？",
    options: {
      A: "BMP 檔案只有儲存黑白圖片是最精簡的圖檔格式",
      B: "JPEG 的壓縮比率會影響肉眼可感受的照片品質",
      C: "JPEG 和 PNG 採用不同的壓縮技術",
      D: "MP3 並未忠實儲存原本聲音的全部資訊，但是人類聽覺難以察覺，所以盛行"
    },
    answer: "A",
    explanation: "BMP 是「未壓縮」的點陣圖格式，支援全彩（24-bit 等）且檔案體積通常非常龐大，絕非「只存黑白且最精簡」。故 (A) 錯誤。",
    keyPoint: "BMP＝未壓縮點陣圖（檔案大）；JPEG＝破壞性壓縮；PNG＝無失真壓縮。"
  },
  {
    id: 32, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜色彩模式 Color Model",
    question: "電腦儲存相片或者圖片資料以像素（pixels）作為基礎。以下關於圖片的數位化敘述何者錯誤？",
    options: {
      A: "通常包含圖片大小的橫向和縱向的解析度",
      B: "通常包含用以描述圖片的顏色資訊",
      C: "電腦記錄色彩資料的色彩模式 (color model) 都直接用三原色 (紅綠藍、RGB) 的方法",
      D: "為了檔案可以交換，常見的例如 JPEG、PNG、BMP 這幾類檔案都有自己的標準格式"
    },
    answer: "C",
    explanation: "電腦處理色彩並非「都直接用 RGB」，還包含印刷用的 **CMYK**、影像與視訊壓縮用的 **YCbCr / YUV**、以及圖像處理常用的 **HSV / HSL** 與灰階模式等。故 (C) 錯誤。",
    keyPoint: "常見色彩模式：RGB（螢幕）、CMYK（印刷）、YCbCr（JPEG/視訊）、HSV（色相飽和明度）。"
  },
  {
    id: 33, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料表示｜字元編碼標準",
    question: "文字資料的數位化是把各國文字編號記錄在檔案中。以下何者不是這一些編號系統的簡稱？",
    options: { A: "UTF-4", B: "BIG5", C: "UTF-8", D: "UTF-16" },
    answer: "A",
    explanation: "Unicode 常見的 UTF 編碼標準為 UTF-8、UTF-16、UTF-32，並不存在「UTF-4」。BIG5 為繁體中文傳統編碼。",
    keyPoint: "Unicode 編碼：UTF-8、UTF-16、UTF-32（沒有 UTF-4）。"
  },
  {
    id: 34, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜ChatGPT 機率生成特性",
    question: "大型語言模型可以有許多應用，例如 ChatGPT，以下何者錯誤？",
    options: {
      A: "我們可以直接透過網頁與 ChatGPT 對話",
      B: "ChatGPT 的服務是以複雜的程式建構，所以不同次詢問所得的答覆固定且可靠",
      C: "ChatGPT 的服務建構在以軟體技術分析世界上極大量的資料的基礎之上",
      D: "我們可以透過 application programming interface 以程式與 ChatGPT 對話"
    },
    answer: "B",
    explanation: "ChatGPT 基於機率取樣生成文字，同樣的問題不同次詢問可能產生不同回應，且存在幻覺風險，絕非「答覆固定且可靠」。故 (B) 錯誤。",
    keyPoint: "LLM 屬機率生成模型：同問題回答具隨機性且可能出錯，非固定且絕對可靠。"
  },
  {
    id: 35, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜社交工程攻擊",
    question: "有關網路資訊安全，哪一種攻擊屬於社交工程攻擊（Social Engineering Attack）？",
    options: { A: "Phishing Attack", B: "Botnet Attack", C: "Denial-of-Service Attack", D: "Trojan Horse Attack" },
    answer: "A",
    explanation: "網路釣魚（Phishing Attack）透過偽裝信件或網站操縱人性弱點誘騙機敏資訊，是典型的社交工程攻擊。",
    keyPoint: "Phishing（釣魚攻擊）＝最常見的社交工程攻擊。"
  },
  {
    id: 36, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜密碼學雜湊函數特性",
    question: "有關在資訊安全技術中常用的雜湊（Hash）函數，下列敘述何者正確？",
    options: {
      A: "雜湊值的大小通常是不固定的",
      B: "相同資料所產生的雜湊值可能會不相同",
      C: "不同資料所產生的雜湊值一定不會相同",
      D: "無法由所得的雜湊值反向得到原始的資料"
    },
    answer: "D",
    explanation: "(A) 錯，雜湊值長度固定（如 SHA-256 固定 256 bits）；(B) 錯，相同輸入必得相同雜湊值；(C) 錯，理論上因鴿籠原理存在極低機率的雜湊碰撞（Hash Collision）；(D) 正確，密碼學雜湊函數具「單向不可逆性（One-way）」。",
    keyPoint: "雜湊函數特性：定長輸出、同輸入必同輸出、單向不可逆、雪崩效應。"
  },
  {
    id: 37, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜數位憑證內容",
    question: "由認證中心（Certificate Authority）發出的數位證書（Digital Certificate）內不包含下列哪些資訊？",
    options: {
      A: "證書擁有者的數位簽章（Digital Signature）",
      B: "證書擁有者的資訊",
      C: "證書擁有者的公開金鑰（Public Key）",
      D: "證書簽發者（Issuer）的資訊"
    },
    answer: "A",
    explanation: "CA 簽發的 X.509 數位憑證內含：憑證擁有者資訊（Subject）、憑證擁有者的公開金鑰、簽發者（CA）資訊、有效期限，以及「**簽發者（CA）的數位簽章**」（用來背書這張憑證是真的），並不包含「證書擁有者自己的數位簽章」。故選 (A)。",
    keyPoint: "數位憑證裡是「CA 簽發者的數位簽章」＋「擁有者的公鑰」，不是擁有者的簽章！"
  },
  {
    id: 38, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜無線網路安全協定 WPA",
    question: "下列何種協定主要是用來保護無線網路資料傳輸的安全？",
    options: { A: "SIP", B: "NAT", C: "WPA", D: "VPN" },
    answer: "C",
    explanation: "WPA / WPA2 / WPA3（Wi-Fi Protected Access）是專為保護 Wi-Fi 無線網路傳輸加密與存取認證設計的安全協定。",
    keyPoint: "保護 Wi-Fi 無線網路安全協定：WPA / WPA2 / WPA3。"
  },
  {
    id: 39, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "網頁設計｜響應式網頁設計 RWD",
    question: "下列何者是響應式網頁設計（Responsive Web Design, RWD）方式的主要特點？",
    options: {
      A: "對網頁加密",
      B: "網頁版面會隨著螢幕尺寸而自動改變",
      C: "加快網頁的存取速度",
      D: "捨棄 HTML 和 CSS 的限制，以新的網頁設計語言來讓網頁設計更美觀"
    },
    answer: "B",
    explanation: "RWD 運用彈性網格（Fluid Grid）與 CSS Media Queries，讓同一份網頁能依手機、平板、桌機等不同螢幕寬度自動調整版面配置。",
    keyPoint: "RWD＝透過 CSS Media Queries 讓版面隨螢幕尺寸自動調適。"
  },
  {
    id: 40, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊法規｜歐盟 GDPR",
    question: "有關 GDPR（General Data Protection Regulation），下列敘述何者正確？",
    options: {
      A: "是一個美國聯邦法案，主要規範企業的資料安全保護措施",
      B: "主要目的是保護個人資料隱私權",
      C: "適用於個人不適用於企業組織",
      D: "企業取得預設同意後即可處理個人資料"
    },
    answer: "B",
    explanation: "GDPR 是「歐盟」的《一般資料保護規則》（非美國法案，A 錯），規範對象為處理歐盟居民個資的企業與組織（C 錯），要求「明確主動同意（Opt-in）」而非預設勾選同意（D 錯），核心目的是保護個人資料與隱私權（B 正確）。",
    keyPoint: "GDPR＝歐盟個資保護法規，強調明確同意、被遺忘權與個資隱私保護。"
  }
];
