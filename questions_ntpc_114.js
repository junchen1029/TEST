window.NTPC_114_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜最小堆積 Min Heap",
    question: "某數值資料使用 min heap 儲存，請問最佳情況下，欲在此資料結構中搜尋最小數的時間複雜度為何？",
    options: { A: "O(n²)", B: "O(n)", C: "O(log n)", D: "O(1)" },
    answer: "D",
    explanation: "最小堆積（Min Heap）的根節點（索引 0 或 1）永遠存放整個資料結構中的最小值，直接讀取根節點只需常數時間 `O(1)`。（若是「移除」最小值並重新調整堆積才需 O(log n)。）",
    keyPoint: "Min Heap 查詢最小值＝直接讀根節點＝O(1)。"
  },
  {
    id: 2, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜陣列隨機存取",
    question: "若要在長度 n 的陣列 (array) 中，存取第 i 個元素，其時間複雜度 (time complexity) 為？",
    options: { A: "O(1)", B: "O(i)", C: "O(log n)", D: "O(n)" },
    answer: "A",
    explanation: "陣列配置在連續記憶體空間，存取第 i 個元素可直接透過位址公式 `基底位址 + i × 元素大小` 一步算得，時間複雜度為 `O(1)`（隨機存取）。",
    keyPoint: "陣列依索引存取元素＝隨機存取 O(1)。"
  },
  {
    id: 3, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜分而治之 Divide and Conquer",
    question: "有關分而治之 (Divide and Conquer) 演算法的敘述，下列何者錯誤？",
    options: {
      A: "二元搜尋演算法是一種分而治之的演算法。",
      B: "分而治之演算法是將大問題分解成小問題的運算思維，例如：將學習管理系統分為學生資訊管理、課程管理、成績管理等小部分，各自完成就能組成大的系統。",
      C: "合併排序是一種分而治之的演算法。",
      D: "分而治之必須將子問題的「局部解」組合成「整體解」，因此必須謹慎處理子問題間可能互相影響或重疊的部分。"
    },
    answer: "B",
    explanation: "演算法中的「分而治之（Divide and Conquer）」是將問題遞迴拆解為「規模較小但性質相同」的子問題（如二元搜尋、合併排序、快速排序）；將軟體系統依功能切分成學生管理、課程管理、成績管理等不同子系統，屬於系統分析中的「功能拆解／模組化（Problem Decomposition / Modularization）」，而非 Divide and Conquer 演算法！故 (B) 錯誤。",
    keyPoint: "Divide & Conquer＝遞迴拆成「同性質小問題」；切分不同功能模組＝模組化設計。"
  },
  {
    id: 4, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜二元搜尋樹中序走訪",
    question: "欲建立一棵二元搜尋樹 (Binary Search Tree, BST)，比某節點小的放在左邊，大的則在右邊，依序插入下列整數：8, 9, 1, 4, 5, 6, 2。插入完成後，請問該二元搜尋樹的「中序走訪 (inorder traversal)」結果為何？",
    options: {
      A: "1, 2, 4, 5, 6, 8, 9",
      B: "1, 4, 2, 5, 6, 8, 9",
      C: "4, 1, 5, 9, 6, 8, 2",
      D: "9, 8, 1, 6, 5, 4, 2"
    },
    answer: "A",
    explanation: "二元搜尋樹（BST）最重要性質：無論插入順序為何，其「中序走訪（左→根→右）」的輸出結果必定是**由小到大的遞增排序序列**！故直接排序得 `1, 2, 4, 5, 6, 8, 9`。",
    keyPoint: "BST 中序走訪（Inorder）必為由小到大排序結果，秒殺不用畫樹！"
  },
  {
    id: 5, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜圖形廣度優先搜尋 BFS",
    question: "一個無向圖共有 6 個頂點 A, B, C, D, E, F，連接關係如相鄰矩陣所示。從 A 開始進行「廣度優先搜尋 (BFS)」，若有多個相鄰頂點同時加入佇列時依字母順序排列，請問最終 BFS 拜訪次序為何？",
    customGraphic: "q_ntpc114_5_matrix",
    options: {
      A: "A → B → C → D → E → F",
      B: "A → B → D → C → E → F",
      C: "A → C → B → D → F → E",
      D: "A → C → B → E → D → F"
    },
    answer: "A",
    explanation: "逐步追蹤佇列（Queue）：\n1. 拜訪 `A`，鄰居依序入隊：`B, C`（已訪：A, B, C）\n2. 取出 `B`，未訪鄰居入隊：`D, E`（佇列：C, D, E）\n3. 取出 `C`，未訪鄰居入隊：`F`（佇列：D, E, F）\n4. 依序取出 `D → E → F`。\n完整拜訪順序為 `A → B → C → D → E → F`。",
    keyPoint: "BFS 逐層展開：第 0 層 A → 第 1 層 B, C → 第 2 層 D, E, F。"
  },
  {
    id: 6, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 巢狀迴圈變數覆寫",
    question: "執行完下面 Python 程式後，其輸出結果為何？",
    codeLang: "python",
    code: `for x in range(1, 10):
    for y in range(1, 10):
        x+=1
print(x)`,
    options: { A: "18", B: "20", C: "10", D: "91" },
    answer: "A",
    explanation: "外層 `for x in range(1, 10)` 每回合都會從迭代器重新把 `x` 指派為 `1, 2, ..., 9`（前幾回合內層加的值會被下一回合蓋掉）。最後一回合外層指定 `x = 9`，接著內層 `for y in range(1, 10)` 執行 9 次 `x += 1`，故最終 `x = 9 + 9 = 18`。",
    keyPoint: "Python for 迴圈每回合重新賦值迭代變數：最後一回合 x=9 再加內層 9 次＝18。"
  },
  {
    id: 7, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 金字塔圖形迴圈",
    question: "欲透過 Python 迴圈印出 5 層對稱星號金字塔（第 1~5 層分別為 1, 3, 5, 7, 9 個符號），下列何者為程式碼中 A 的內容？",
    codeLang: "python",
    code: `h = int(input("請輸入您要顯示的金字塔層數(1~10):"))
s = input("請輸入要顯示的符號:")
for n in range(1, h+1):
    str = '{0:<}{1:<}'
    print(str.format(" "*(h-n), s*(___A___)))`,
    options: { A: "h-n-1", B: "h-n", C: "n*2-1", D: "n*2+1" },
    answer: "C",
    explanation: "當 `n = 1, 2, 3, 4, 5` 時，所需符號數量為 `1, 3, 5, 7, 9`，對應等差數列通式為 `n * 2 - 1`。",
    keyPoint: "第 n 層奇數星號個數公式＝2n − 1。"
  },
  {
    id: 8, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 同步多重賦值追蹤",
    question: "考慮下列 Python 程式執行後，其輸出結果為何？",
    codeLang: "python",
    code: `a=[1,2,3,4,5,6,7]
length=5
step=2
for i in range(0, length, step):
    a[i], a[i+1], a[i+2] = a[i+1], a[i+2], a[i]
print(a)`,
    options: {
      A: "[1, 2, 3, 4, 5, 6, 7]",
      B: "[2, 3, 4, 5, 6, 7, 1]",
      C: "[2, 3, 1, 4, 5, 6, 7]",
      D: "[2, 3, 4, 5, 1, 6, 7]"
    },
    answer: "B",
    explanation: "`range(0, 5, 2)` 依序執行 `i = 0, 2, 4`（每次把 `a[i]` 往後滾動 2 格）：\n- `i=0`：`[2, 3, 1, 4, 5, 6, 7]`\n- `i=2`：`[2, 3, 4, 5, 1, 6, 7]`\n- `i=4`：`[2, 3, 4, 5, 6, 7, 1]`。\n故輸出 `[2, 3, 4, 5, 6, 7, 1]`。",
    keyPoint: "1 從索引 0 移到 2、再移到 4、最後移到 6 → [2, 3, 4, 5, 6, 7, 1]。"
  },
  {
    id: 9, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python continue 與 break",
    question: "執行完下面 Python 程式後，其輸出結果為何？",
    codeLang: "python",
    code: `x=[1,2,3,4,5,6,7,8,9,10]
for a in x:
    if a % 5 == 0:
        continue
    elif a == 8:
        break
    print(a, end='')`,
    options: { A: "123467", B: "123467910", C: "510", D: "58" },
    answer: "A",
    explanation: "走訪 1~10：印出 1,2,3,4；遇 5（`5%5==0`）執行 `continue` 跳過；印出 6,7；遇 8 執行 `break` 直接結束整個迴圈。最終輸出 `123467`。",
    keyPoint: "continue 跳過 5，break 在 8 直接中止迴圈 → 123467。"
  },
  {
    id: 10, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 尾遞迴追蹤",
    question: "下列 Python 程式碼執行後會在螢幕上印出什麼數值？",
    codeLang: "python",
    code: `def myfunction(a, b):
    if a <= 1:
        return b
    else:
        return myfunction(a - 2, a + b)
print(myfunction(5, 2))`,
    options: { A: "2", B: "7", C: "10", D: "12" },
    answer: "C",
    explanation: "追蹤呼叫鏈：`myfunction(5, 2)` → `myfunction(3, 5+2=7)` → `myfunction(1, 3+7=10)`；此時 `a = 1 <= 1` 觸發終止條件，回傳 `b = 10`。",
    keyPoint: "(5,2) → (3,7) → (1,10) 回傳 10。"
  },
  {
    id: 11, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜最長回文子字串（中心擴展法）",
    question: "以下程式以中心擴展法找出字串中最長回文（Palindrome）子字串的長度，空白處應填入什麼？",
    codeLang: "python",
    code: `def longest_palindromic(s):
    if not s:
        return 0
    start, max_len = 0, 1
    def expand(l, r):
        while [          ]:
            l -= 1
            r += 1
        return (r - l - 1)
    for i in range(len(s)):
        len1 = expand(i, i)
        len2 = expand(i, i+1)
        curr_max = max(len1, len2)
        if curr_max > max_len:
            max_len = curr_max
    return max_len`,
    options: {
      A: "l >= 0 and r < len(s) and s[l] == s[r]",
      B: "l > 0 or r < len(s) and s[0] == s[r]",
      C: "l > r or r < len(s) and s[0] == s[r]",
      D: "l >= r and r < len(s) and s[0] == s[r]"
    },
    answer: "A",
    explanation: "中心擴展法向左右兩側擴張時，必須同時滿足三個條件：左指標未越界（`l >= 0`）、右指標未越界（`r < len(s)`）、且左右對稱字元相等（`s[l] == s[r]`）。故選 (A)。",
    keyPoint: "回文中心擴展條件：l >= 0 and r < len(s) and s[l] == s[r]。"
  },
  {
    id: 12, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言二維陣列轉置列印",
    question: "以下程式片段宣告一個二維陣列 A，並逐項列印出其中所有元素。請問程式執行完後，會印出什麼？",
    codeLang: "c",
    code: `int A[3][3] = {
    {9, 8, 7},
    {6, 5, 4},
    {3, 2, 1}
};
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        printf("%d ", A[j][i]); // 請留意索引順序是 [j][i]
    }
}`,
    options: {
      A: "1 2 3 4 5 6 7 8 9",
      B: "1 4 7 2 5 8 3 6 9",
      C: "9 6 3 8 5 2 7 4 1",
      D: "9 8 7 6 5 4 3 2 1"
    },
    answer: "C",
    explanation: "內層迴圈印出的是 `A[j][i]`（固定行 `i`，列 `j` 由 0 跑到 2，也就是直向逐行讀取）：第 0 行 `9 6 3` → 第 1 行 `8 5 2` → 第 2 行 `7 4 1`，合為 `9 6 3 8 5 2 7 4 1`。",
    keyPoint: "A[j][i] 為行優先（Column-major）直向讀取：9 6 3 | 8 5 2 | 7 4 1。"
  },
  {
    id: 13, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜最長連續相同元素長度",
    question: "以下程式執行後，mystery_len 會是多少？",
    codeLang: "python",
    code: `A = [2, 3, 2, 3, 1, 3, 3, 3, 2, 2, 2, 2, 1, 1]
n = len(A)
mystery_len = 1
curr_len = 1
for i in range(1, n):
    if A[i] == A[i - 1]:
        curr_len += 1
    else:
        if curr_len > mystery_len:
            mystery_len = curr_len
        curr_len = 1
if curr_len > mystery_len:
    mystery_len = curr_len`,
    options: { A: "2", B: "3", C: "4", D: "7" },
    answer: "C",
    explanation: "此程式計算串列中「連續相同元素的最大長度」：陣列中有三個連續的 `3`（長度 3）、四個連續的 `2`（長度 4）、兩個連續的 `1`（長度 2），最大值為 `4`。",
    keyPoint: "數出最長連續相同區段 `2, 2, 2, 2` → 長度 4。"
  },
  {
    id: 14, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 陣列相鄰比較",
    question: "下列程式碼的目的是要計算陣列 A 中「大於前一個元素」的項目共有幾個，空白處的程式碼應該填入什麼才能完成此任務？",
    codeLang: "python",
    code: `A = [3, 5, 4, 6, 2, 7]
count = 0
for i in range(1, len(A)):
    [          ]
print("Count:", count)`,
    options: {
      A: "if A[i - 1] > A[i]: count += 1",
      B: "if A[i] >= A[i - 1]: count = count+1",
      C: "if A[i] > A[i - 1]: count += 1",
      D: "count = count + A[i] - A[i - 1]"
    },
    answer: "C",
    explanation: "目前元素為 `A[i]`，前一個元素為 `A[i - 1]`，判斷大於（嚴格大於，不含等於）應寫為 `if A[i] > A[i - 1]: count += 1`。",
    keyPoint: "A[i] 大於前一個元素 A[i - 1] → if A[i] > A[i - 1]: count += 1。"
  },
  {
    id: 15, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 迴圈變數追蹤",
    question: "以下程式碼執行後印出的值為何？",
    codeLang: "python",
    code: `a, b, c = 1, 3, 5
for i in range(3):
    if a % 2 == 0:
        b += a
    if b > 3:
        c -= 1
    a += 1
print(a, b, c)`,
    options: { A: "5 4 3", B: "4 5 3", C: "4 7 2", D: "4 3 2" },
    answer: "B",
    explanation: "逐輪追蹤 `(a, b, c)`（初始 1, 3, 5）：\n- `i=0`：a=1 奇數(略)；b=3 不大於 3(略)；a 變 `2` → `(2, 3, 5)`\n- `i=1`：a=2 偶數 → b 變 `5`；b>3 → c 變 `4`；a 變 `3` → `(3, 5, 4)`\n- `i=2`：a=3 奇數(略)；b=5>3 → c 變 `3`；a 變 `4` → `(4, 5, 3)`。\n故印出 `4 5 3`。",
    keyPoint: "逐輪紀錄 (a,b,c)：(1,3,5) → (2,3,5) → (3,5,4) → (4,5,3)。"
  },
  {
    id: 16, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python for 迭代變數修改",
    question: "以下 Python 程式的執行結果為何？",
    codeLang: "python",
    code: `values = [100, 200, 300, 400]
for i in range(len(values)):
    values[i] = values[i] + i
    i = -1
print(values)`,
    options: {
      A: "[100, 101, 102, 103]",
      B: "[100, 201, 302, 403]",
      C: "[100, 200, 300, 400]",
      D: "發生 RuntimeError"
    },
    answer: "B",
    explanation: "在 Python 的 `for i in range(4):` 中，迴圈體內執行 `i = -1` 不會影響 `range` 迭代器下一輪指派的數值，`i` 仍依序取得 `0, 1, 2, 3`。因此 `values` 變成 `[100+0, 200+1, 300+2, 400+3] = [100, 201, 302, 403]`。",
    keyPoint: "Python for 迴圈內改寫迴圈變數 i 不會影響下一輪迭代值。"
  },
  {
    id: 17, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜B-Tree / B+ Tree 應用",
    question: "B 樹 (B-Tree) 或 B+ 樹 (B+ Tree) 主要應用於哪個領域？",
    options: {
      A: "In-memory Cache",
      B: "Compiler Symbol Table",
      C: "Database Indexing & File System",
      D: "Process Scheduling"
    },
    answer: "C",
    explanation: "B-Tree 與 B+ Tree 屬於多路平衡搜尋樹，樹高極低、能最大化單次磁碟 I/O 讀取的鍵值數量，是「資料庫索引（Database Indexing，如 MySQL InnoDB）」與「檔案系統（File System，如 NTFS、ext4）」最核心的底層資料結構。",
    keyPoint: "B-Tree / B+ Tree 減少磁碟 I/O 次數 → 資料庫索引與檔案系統。"
  },
  {
    id: 18, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言原地反轉字串",
    question: "下列程式的目的為何？",
    codeLang: "c",
    code: `void mystery(char str[]) {
    int len = strlen(str);
    int mid = len / 2;
    for (int i = 0; i < mid; i++) {
        char temp = str[i];
        str[i] = str[len - 1 - i];
        str[len - 1 - i] = temp;
    }
}`,
    options: {
      A: "反轉整個字串",
      B: "將字串分成兩半後，分別將前後兩字串反轉",
      C: "將字串中索引為奇數的字元與索引為偶數的字元依序交換",
      D: "將字串中每個字元依序與最後一個字元交換"
    },
    answer: "A",
    explanation: "迴圈從 `i = 0` 跑到 `len/2 - 1`，每次將頭端 `str[i]` 與尾端對稱位置 `str[len - 1 - i]` 交換，即為經典的「原地反轉整個字串（In-place string reverse）」。",
    keyPoint: "str[i] 與 str[len-1-i] 對稱交換至中點 → 反轉整個字串。"
  },
  {
    id: 19, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜鏈結串列優勢",
    question: "下列何種資料結構適用於頻繁 Insert 或 Delete 資料的場合？",
    options: { A: "Array", B: "Linked List", C: "Binary Search Tree", D: "Hash Table" },
    answer: "B",
    explanation: "鏈結串列（Linked List）在已知節點位置時，插入與刪除僅需修改指標指向（O(1)），無須像陣列一樣大規模搬移後續元素，非常適合頻繁增刪資料的場合。",
    keyPoint: "頻繁插入／刪除（不需搬移元素）→ Linked List。"
  },
  {
    id: 20, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜死結避免 Deadlock Avoidance",
    question: "以下哪一種處理策略是透過確保系統永遠不會進入 Unsafe State，以避免 Deadlock 的發生？",
    options: {
      A: "Deadlock Prevention",
      B: "Deadlock Avoidance",
      C: "Deadlock Detection and Recovery",
      D: "Ignoring Deadlock"
    },
    answer: "B",
    explanation: "「死結避免（Deadlock Avoidance，如銀行家演算法 Banker's Algorithm）」在每次資源配置前先動態檢查系統是否仍處於安全狀態（Safe State），絕不進入不安全狀態（Unsafe State）。（Deadlock Prevention 則是從源頭破壞死結四個必要條件之一。）",
    keyPoint: "確保不進入 Unsafe State（銀行家演算法）→ Deadlock Avoidance。"
  },
  {
    id: 21, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜分頁記憶體管理",
    question: "以下有關作業系統記憶體管理的描述，何者正確？",
    options: {
      A: "較小的 Page Size 有助於減少 Internal Fragmentation",
      B: "在多工 (Multitasking) 環境下，Direct Memory Access (DMA) 保護 Process 的記憶體空間不被其他 Process 非法存取",
      C: "在記憶體分頁管理中，頁面大小 (Page Size) 設定得小一些，可增加位址轉換的效率",
      D: "當作業系統花費大量時間在分頁置換 (Page Replacement) 上，將可提升系統效能"
    },
    answer: "A",
    explanation: "(A) 正確，每個行程平均在最後一頁浪費半個頁面的內部碎裂，故 Page Size 越小，內部碎裂越少；(B) 錯，記憶體保護由 MMU / Base-Limit 暫存器負責，DMA 是讓 I/O 裝置直接讀寫記憶體以減輕 CPU 負擔；(C) 錯，Page 越小會使分頁表變大、TLB 涵蓋範圍縮小而降低效率；(D) 錯，大量時間花在分頁置換稱為「輾轉（Thrashing）」，會導致系統效能崩盤。",
    keyPoint: "Page Size 越小 → 內部碎裂越少（但 Page Table 會變大）；過度分頁置換＝Thrashing（效能重挫）。"
  },
  {
    id: 22, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜內容傳遞網路 CDN",
    question: "下列哪一項雲端服務專門用於在全球各地部署快取伺服器，儲存網站的靜態內容 (如圖片、CSS、JavaScript 檔案)，以加速全球使用者的內容載入速度？",
    options: {
      A: "虛擬私人網路 (VPN)",
      B: "負載平衡器 (Load Balancer)",
      C: "內容傳遞網路 (Content Delivery Network, CDN)",
      D: "網域名稱系統 (Domain Name System, DNS)"
    },
    answer: "C",
    explanation: "CDN（內容傳遞網路）在全球各地邊緣節點部署快取伺服器，讓使用者就近下載圖片、影片、CSS/JS 等靜態資源，大幅縮短延遲並減輕源站負載。",
    keyPoint: "全球邊緣快取靜態內容加速載入 → CDN（Content Delivery Network）。"
  },
  {
    id: 23, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "新興科技｜區塊鏈結合 IoT",
    question: "下列有關 Blockchain 與 IoT 的描述，何者錯誤？",
    options: {
      A: "傳統 IoT 架構容易衍生資料安全與信任機制不足的問題",
      B: "Blockchain 的 Immutability 特性適用於強化 IoT 資料完整性",
      C: "Blockchain 可降低 IoT 設備成本",
      D: "Blockchain 可記錄 IoT 各環節數據，確保來源真實性"
    },
    answer: "C",
    explanation: "區塊鏈需要密碼學簽章、共識運算與分散式帳本同步，反而會增加運算、頻寬與硬體資源需求，並無法「降低 IoT 設備硬體成本」。故 (C) 錯誤。",
    keyPoint: "區塊鏈強化 IoT 信任與不可竄改性，但會增加運算與架構負擔，無法降低設備成本。"
  },
  {
    id: 24, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機結構｜快取平均存取時間",
    question: "若某處理器的主記憶體 (main memory) 存取一次需 100 個時脈週期 (clock cycles)，而快取記憶體 (cache) 存取一次需 5 個時脈週期，假設快取命中率 (hit rate) 為 80%，則平均一次存取花費的時脈週期為多少？",
    options: { A: "10", B: "20", C: "24", D: "80" },
    answer: "C",
    explanation: "依平均存取時間加權公式（並行存取模型）：`Hit_rate × Cache_time + Miss_rate × Memory_time = 0.8 × 5 + 0.2 × 100 = 4 + 20 = 24` 個時脈週期。",
    keyPoint: "平均存取時間＝0.8 × 5 + 0.2 × 100 = 24。"
  },
  {
    id: 25, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜子網路歸屬判斷",
    question: "IPv4 網路中某電腦的 IP 位址為 192.168.1.130，子網路遮罩 (subnet mask) 為 255.255.255.192，閘道 (gateway) 為 192.168.1.129，下列哪一台電腦與該電腦處於同一子網？",
    options: {
      A: "192.168.1.64",
      B: "192.168.1.189",
      C: "192.168.1.195",
      D: "192.168.2.129"
    },
    answer: "B",
    explanation: "遮罩 `255.255.255.192`（即 `/26`）每個子網路大小為 `256 − 192 = 64`。四個子網路最後一段範圍為 `0–63`、`64–127`、`128–191`、`192–255`。\n`192.168.1.130` 落在 `192.168.1.128 ~ 192.168.1.191`，選項中只有 (B) `192.168.1.189` 在同一子網內。",
    keyPoint: "遮罩 .192 每塊 64：.130 屬於 .128~.191 網段 → .189 同一子網。"
  },
  {
    id: 26, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜CPU 排程與飢餓現象",
    question: "下列有關作業系統中 CPU 排程 (CPU scheduling) 的敘述，何者正確？",
    options: {
      A: "先到先服務 (FCFS) 是最公平的排程，不會有「飢餓 (starvation)」或等候長時間程序的問題",
      B: "在優先權排程中，各個程序比較不會發生「飢餓」的問題",
      C: "在 Round-Robin 排程中，時間長的程序可以連續執行到完成，不會被系統切換",
      D: "在最短工作優先 (SJF) 或最短剩餘時間優先 (SRTF) 排程中，可能出現「飢餓」問題，因為時間長的程序不斷被短程序插隊"
    },
    answer: "D",
    explanation: "(A) 錯，FCFS 有「護衛效應（Convoy Effect）」會等候長程序；(B) 錯，優先權排程低優先權行程極易發生飢餓（需用 Aging 老化機制解決）；(C) 錯，RR 時間配額到即會強制切換；(D) 正確，SJF 與 SRTF 若不斷有短工作進入，長工作會無限期等待而發生飢餓（Starvation）。",
    keyPoint: "容易發生飢餓（Starvation）的排程：SJF、SRTF、Priority Scheduling（可用 Aging 解決）。"
  },
  {
    id: 27, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜類比訊號數位化步驟",
    question: "資料數位化過程中包含 1. Encoding，2. Quantization，3. Sampling，4. Compression。請問下列何者為正確的資料數位化步驟？",
    options: { A: "3214", B: "3124", C: "3421", D: "3412" },
    answer: "A",
    explanation: "類比轉數位（ADC）標準流程依序為：**取樣（Sampling, 3）**→ **量化（Quantization, 2）**→ **編碼（Encoding, 1）**→（選用）**壓縮（Compression, 4）**。故順序為 `3214`。",
    keyPoint: "數位化口訣「取量編壓」：Sampling → Quantization → Encoding → Compression（3214）。"
  },
  {
    id: 28, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "大數據｜結構化與非結構化資料",
    question: "下列有關資料處理與分析的敘述，何者錯誤？",
    options: {
      A: "資料分析是檢查、清理、轉換和建模資料的過程",
      B: "取樣樣本數量與範圍代表性，可能影響分析結果的偏差 (Bias)",
      C: "資料抽樣時提高樣本隨機性可降低選擇偏差 (Selection Bias)，以減少對資料量的需求",
      D: "絕大多數的資料屬於結構化資料 (Structured Data)"
    },
    answer: "D",
    explanation: "現實世界與大數據時代中，超過 80% 以上的資料屬於「非結構化資料（Unstructured Data）」（如圖片、影片、音訊、社群貼文、PDF 文件、電子郵件），而非結構化資料。故 (D) 錯誤。",
    keyPoint: "大數據絕大多數（80%+）為「非結構化資料」（影音圖文），而非結構化資料。"
  },
  {
    id: 29, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料開放｜Open Data 多元格式目的",
    question: "下列何者是在政府開放資料 (Open Data) 平台上，提供 CSV、JSON、XML 等多種格式的主要目的？",
    options: {
      A: "增加資料的結構性",
      B: "配合不同應用程式或使用者的需求與偏好",
      C: "測試使用者的電腦效能",
      D: "節省伺服器儲存空間"
    },
    answer: "B",
    explanation: "政府開放資料同時提供 CSV（便於 Excel／資料分析）、JSON（便於網頁與 API 開發）、XML（便於企業系統交換），主要目的是提升互通性，配合不同應用程式與開發者的多元需求。",
    keyPoint: "Open Data 提供 CSV/JSON/XML → 提高機器可讀性並滿足不同系統與使用者需求。"
  },
  {
    id: 30, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料庫｜主鍵 Primary Key 規範",
    question: "在關聯式資料庫 (relational database) 中，關於資料表 (table) 的主鍵 (primary key)，下列敘述何者正確？",
    options: {
      A: "一個資料表中，透過定義兩個不同欄位為兩個主鍵，可讓關聯的效率更好",
      B: "具有唯一性 (unique) 的欄位即為資料表的主鍵",
      C: "一個資料表在同一欄位中可同時放入不同型態的資料",
      D: "一個資料表僅能有一個主鍵 (primary key)"
    },
    answer: "D",
    explanation: "每個關聯式資料表「最多只能有一個主鍵」（該主鍵可由單一欄位或多個欄位組合成複合主鍵，但仍只算一個主鍵），且主鍵不可為 NULL 亦不可重複。(B) 錯，唯一性欄位可能是候選鍵或 Unique Key（允許 NULL），未必是主鍵；(C) 錯，關聯表同一欄位須同資料型態。",
    keyPoint: "一個資料表僅能有一個主鍵（Primary Key），且具唯一性與非空（NOT NULL）特性。"
  },
  {
    id: 31, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜霍夫曼編碼 Huffman Coding",
    question: "a、b、c、d、e 五個字母的出現頻率分別為 a:5, b:9, c:12, d:13, e:16。若依此進行霍夫曼編碼 (Huffman coding)，下列何者是可能的編碼結果？",
    options: {
      A: "a=00，b=01，c=10，d=110，e=111",
      B: "a=00，b=01，c=0，d=1，e=11",
      C: "a=010，b=110，c=11，d=00，e=011",
      D: "a=100，b=101，c=00，d=01，e=11"
    },
    answer: "D",
    explanation: "依頻率由小到大合併：1. a(5)+b(9)=14；2. c(12)+d(13)=25；3. 14+e(16)=30；4. 25+30=55。\n由此得各字元編碼長度：a=3 位元、b=3 位元、c=2 位元、d=2 位元、e=2 位元，且須符合前綴碼（Prefix-free，任一碼不可為另一碼開頭）。僅選項 (D) 同時符合長度與前綴碼條件！",
    keyPoint: "合併順序 (a+b)=14、(c+d)=25、(14+e)=30 → 長度 a,b=3 位元，c,d,e=2 位元，且互不為前綴 → (D)。"
  },
  {
    id: 32, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜影像檔案大小計算",
    question: "一張 24 位元 (bits) 色深的彩色影像，解析度為 512 × 512。請問這張影像若完全無壓縮，整體需要多少位元（bits）來儲存？",
    options: {
      A: "262,144",
      B: "6,291,456",
      C: "12,582,912",
      D: "18,874,368"
    },
    answer: "B",
    explanation: "總位元數＝寬 × 高 × 色深位元數 = `512 × 512 × 24 = 262,144 × 24 = 6,291,456 bits`。",
    keyPoint: "512 × 512 = 262,144 像素；再乘 24 bits = 6,291,456 bits。"
  },
  {
    id: 33, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜監督式學習標籤 Label",
    question: "在一個監督式機器學習 (Supervised Machine Learning) 的圖像分類任務中，資料標註工程師需要將每張圖片分配到「貓」、「狗」或「鳥」三個類別中的一個。這個分類處理的結果最適合被稱為什麼？",
    options: { A: "Feature", B: "Instance", C: "Tag", D: "Label" },
    answer: "D",
    explanation: "在監督式學習中，標註給每筆樣本的正確分類答案稱為「標籤（Label）」。Feature 是輸入特徵，Instance 是一筆資料樣本。",
    keyPoint: "監督式學習的標準答案標註＝Label（標籤）；輸入屬性＝Feature（特徵）。"
  },
  {
    id: 34, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊倫理｜個資保護資料最小化原則",
    question: "學校要求學生入學時僅提供「必要」的個人學籍資訊，這實踐了個資保護的哪一項核心原則？",
    options: {
      A: "Accuracy",
      B: "Security",
      C: "Storage Limitation",
      D: "Data Minimization"
    },
    answer: "D",
    explanation: "僅蒐集達成特定目的所「必要、最少」的個人資料，不過度蒐集無關個資，稱為「資料最小化原則（Data Minimization）」（GDPR 與個資法核心原則）。",
    keyPoint: "僅蒐集「必要」個資 → Data Minimization（資料最小化原則）。"
  },
  {
    id: 35, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜校園資安管理規範",
    question: "下列有關資訊安全管理的敘述，何者錯誤？",
    options: {
      A: "委外廠商人員不屬於學校成員，可不要求其遵守學校資安管理規範",
      B: "學校需根據風險評估結果，執行適當的防護基準控制措施",
      C: "學校須定期實施社交工程、電力失效、備份備援……等資安防護演練",
      D: "學校每年依規定在資訊資產盤點後，依其機密性、完整性、可用性與法規遵循性進行安全防護等級分級"
    },
    answer: "A",
    explanation: "依《資通安全管理法》及校園資安管理規範，委外廠商（供應鏈管理）接觸學校系統與資料時，必須簽署保密協定並嚴格遵守學校資安規範與稽核要求，絕不可豁免！故 (A) 錯誤。",
    keyPoint: "委外廠商屬於供應鏈資安管理重點，必須遵守機關／學校資安規範與保密義務。"
  },
  {
    id: 36, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "AI 法規｜USCO 2025 AI 著作權定調",
    question: "根據美國著作權局 (USCO) 2025 年發布「Copyright and Artificial Intelligence Part 2: Copyrightability」的定調，判定 AI 生成內容的版權歸屬時，法院通常要求作者對作品的創作需具備什麼條件？",
    options: {
      A: "AI 生成內容的創意發想程度",
      B: "使用者付費金額的多寡",
      C: "人類創作參與度及對生成過程的實質控制",
      D: "生成內容的商業價值"
    },
    answer: "C",
    explanation: "USCO 2025 年報告重申「人類作者身分（Human Authorship）」原則：純粹透過文字提示詞（Prompt）隨機產出的 AI 作品不受著作權保護；唯有具備足夠的「人類創作參與度、表達性編排修改與對生成過程的實質控制」之人類創作部分，方能享有著作權。",
    keyPoint: "USCO 2025 定調：AI 內容受著作權保護之關鍵＝「人類創作參與度與實質控制」。"
  },
  {
    id: 37, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜Transformer 與自注意力機制",
    question: "有關「大型語言模型 (Large Language Model, LLM)」的敘述何者正確？",
    options: {
      A: "LLM 需記住所有語料庫中的句子片段，並在使用者輸入提示詞時進行比對查找",
      B: "LLM 一般是透過大量資料建立規則系統 (rule-based system)",
      C: "LLM 一般是透過 CNN 進行深度學習",
      D: "LLM 一般是使用 Transformer 架構，透過多層的自注意力 (self-attention) 機制來對應上下文關係"
    },
    answer: "D",
    explanation: "現代大型語言模型（GPT、Gemini、Claude、Llama 等）皆以 **Transformer** 架構為核心，透過多層「自注意力（Self-Attention）」機制捕捉長距離語意與上下文關聯，並以統計權重生成回應（而非死背句子比對、規則系統或 CNN）。",
    keyPoint: "LLM 核心架構＝Transformer ＋ 多層自注意力機制（Self-Attention）。"
  },
  {
    id: 38, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜過度擬合 Overfitting",
    question: "機器學習在進行模型訓練時，若發生「過度擬合 (overfitting)」，以下描述何者正確？",
    options: {
      A: "增加模型的參數可以避免過度擬合",
      B: "過度擬合就是過度精確地匹配特定資料集，以至於無法適應其他資料",
      C: "訓練迭代次數過多且訓練範例過多會造成過度擬合",
      D: "訓練資料集若與驗證資料集過於重疊，則易造成過度擬合"
    },
    answer: "B",
    explanation: "(A) 錯，增加參數提高複雜度反而更易過擬合；(B) 正確，過度貼合訓練資料（連雜訊都背起來）導致泛化能力低落；(C) 錯，增加多樣訓練範例有助於「減緩」過擬合；(D) 錯，訓練集與驗證集重疊屬於資料洩漏（Data Leakage），會掩蓋過擬合而非造成過擬合。",
    keyPoint: "Overfitting＝過度貼合訓練集，導致對未知資料泛化表現差。"
  },
  {
    id: 39, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊素養｜媒體識讀與多方查證",
    question: "近來發生 Meta 疑似審查台灣與香港用戶的內容……身為資訊教師，您會怎麼教導學生正確的社群媒體使用態度，以培養其媒體素養？",
    options: {
      A: "使用社群媒體時，應相信自己的直覺與判斷，避免依賴社群媒體推薦的內容",
      B: "除了父母、師長的貼文，對於其他貼文都要謹慎判別其內容真偽",
      C: "只閱讀或分享與自己觀點一致的內容，不分享不同立場的內容，以避免歧異",
      D: "任何內容都須經多方查證，並比較不同媒體的報導內容"
    },
    answer: "D",
    explanation: "正確的媒體素養與事實查核態度是不盲從任何單一來源（包含親友轉傳或直覺），對任何資訊皆應「多方查證、交叉比對不同立場與獨立媒體的報導」。故選 (D)。",
    keyPoint: "媒體素養黃金準則：多方查證、交叉比對不同來源與媒體觀點。"
  },
  {
    id: 40, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊教育｜不插電運算思維教學",
    question: "有關程式設計與運算思維教學的敘述，下列何者正確？",
    options: {
      A: "運算思維是指人可以像電腦一樣思考的思維模式，因此可以寫程式觀察電腦如何運作。",
      B: "運算是一種數學的計算方法，可以讓程式設計更有效率。",
      C: "在視覺藝術課中，可以透過辨識圖形變化的規律來實施運算思維中樣式辨識的教學，不一定要透過程式設計等資訊科學內涵的教學。",
      D: "透過程式設計、資料結構、演算法等電腦科學知識與技能的學習，才能完整學習運算思維。"
    },
    answer: "C",
    explanation: "周以真（Jeannette Wing）強調運算思維是「人類解決問題的思維方式（而非要人像電腦一樣思考，故 A 錯）」，且可透過跨領域與「不插電（Unplugged）」活動融入各學科（如在視覺藝術中辨識圖形規律來練習樣式辨識 Pattern Recognition），不一定要寫程式才能教。故 (C) 正確。",
    keyPoint: "運算思維可跨領域、不插電教學（如藝術圖形規律→樣式辨識），不限於寫程式！"
  }
];
