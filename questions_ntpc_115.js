window.NTPC_115_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜搜尋演算法時間複雜度",
    question: "下列有關搜尋演算法時間複雜度的敘述，何者錯誤？",
    options: {
      A: "線性搜尋（Sequential Search）適用於未排序資料，其最壞情況為 O(n)",
      B: "二元搜尋（Binary Search）適用於已排序資料，其最壞情況為 O(n)",
      C: "內插搜尋（Interpolation Search）之平均比較次數為 O(log(log n))",
      D: "指數搜尋（Exponential Search）之效率在處理無限序列時通常優於二元搜尋"
    },
    answer: "B",
    explanation: "二元搜尋（Binary Search）每次將已排序資料的搜尋區間砍半，其最壞與平均時間複雜度皆為 O(log n)，而非 O(n)。故 (B) 錯誤。",
    keyPoint: "二元搜尋最壞時間複雜度＝O(log n)；線性搜尋最壞＝O(n)。"
  },
  {
    id: 2, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜基礎主題範疇",
    question: "下列何者最不可能是基礎資料結構課程的技術主題名稱？",
    options: { A: "pipeline", B: "binary tree", C: "graph", D: "hash table" },
    answer: "A",
    explanation: "Binary tree（二元樹）、Graph（圖形）、Hash table（雜湊表）皆是資料結構的核心章節；`pipeline`（管線化）主要屬於計算機組織與結構（CPU 指令執行階段）或作業系統／軟體工程的概念。",
    keyPoint: "Pipeline（管線化）屬於計算機組織 CPU 加速技術，非基礎資料結構。"
  },
  {
    id: 3, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜圖論演算法",
    question: "有關 Graph Theory 演算法的敘述，下列何者正確？",
    options: {
      A: "Dijkstra 演算法可用於找出帶有負權重邊的最短路徑",
      B: "Kruskal 演算法透過 Greedy 策略可找出圖的 Minimum Spanning Tree",
      C: "Depth-First Search 保證能找到無權重圖的最短路徑",
      D: "一個具 n 個頂點的 Minimum Spanning Tree，其邊數必為 n"
    },
    answer: "B",
    explanation: "(A) 錯，Dijkstra 不可處理負權重邊（需用 Bellman-Ford）；(B) 正確，Kruskal 與 Prim 皆採貪婪策略（Greedy）求最小生成樹（MST）；(C) 錯，無權重圖找最短路徑應使用 BFS 而非 DFS；(D) 錯，n 個頂點的生成樹邊數必為 `n − 1`。",
    keyPoint: "Kruskal / Prim＝Greedy 找 MST（邊數 n−1）；無權重最短路徑用 BFS；負權重用 Bellman-Ford。"
  },
  {
    id: 4, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜佇列實作",
    question: "下列哪一種資料結構最適合用來實作「先進先出」(First-In-First-Out, FIFO) 的佇列（Queue）？",
    options: {
      A: "鏈結串列（Linked List）",
      B: "二元樹（Binary Tree）",
      C: "堆疊（Stack）",
      D: "陣列（Array）"
    },
    answer: "A",
    explanation: "使用帶有 head 與 tail 指標的鏈結串列（Linked List）實作佇列，無論前端出隊（Dequeue）或尾端入隊（Enqueue）皆為 O(1) 且可動態擴充不受固定容量限制（一般陣列移除首元素需 O(n) 搬移，除非額外實作環狀陣列）。",
    keyPoint: "Linked List 實作 FIFO Queue 可達 O(1) 進出隊且無容量上限問題。"
  },
  {
    id: 5, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜優先權排程資料結構",
    question: "下列哪一種資料結構通常適合用來實作作業系統中，管理不同優先權 process 的 scheduling？",
    options: {
      A: "Standard Queue",
      B: "Circular Linked List",
      C: "Stack",
      D: "Priority Queue"
    },
    answer: "D",
    explanation: "管理不同優先權的行程（Process）排程，每次需快速取出優先權最高者，最適合使用「優先佇列（Priority Queue）」（底層常以二元堆積 Binary Heap 實作，插入與取出最大值皆為 O(log n)）。",
    keyPoint: "依優先權排程 → Priority Queue（常以 Heap 實作）。"
  },
  {
    id: 6, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 切片與 sum",
    question: "執行以下 Python 指令之後，total 的數值多少？",
    codeLang: "python",
    code: `group = [1, 2, 3, 4, 5]
total = sum(group[2:4])`,
    options: { A: "7", B: "9", C: "6", D: "5" },
    answer: "A",
    explanation: "切片 `group[2:4]` 含索引 2、不含索引 4，取出 `[3, 4]`。`sum([3, 4]) = 7`。",
    keyPoint: "group[2:4] 取索引 2 與 3（3 和 4），總和為 7。"
  },
  {
    id: 7, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 集合運算",
    question: "依據以下所定義的 Python 資料，下列選項何者不正確？\ndata1 = {1, 2, 3, 4}\ndata2 = {3, 4, 5, 6}",
    options: {
      A: "len(data1 ^ data2) = 4",
      B: "len(data1 - data2) = 2",
      C: "(data1 & data2).issubset(data1) is False",
      D: "len(list(set([1, 2, 2, 3, 4, 4, 5]))) = 5"
    },
    answer: "C",
    explanation: "(A) 對稱差集 `data1 ^ data2 = {1, 2, 5, 6}`，長度 4（對）；(B) 差集 `data1 - data2 = {1, 2}`，長度 2（對）；(C) 交集 `data1 & data2 = {3, 4}` 必為 `data1` 的子集合，故 `.issubset(data1)` 為 **True**，寫 `is False` 錯誤！(D) 去重後 `{1,2,3,4,5}`，長度 5（對）。",
    keyPoint: "A 與 B 的交集（A & B）永遠是 A 的子集（issubset 為 True）。"
  },
  {
    id: 8, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "物件導向｜Overriding vs Overloading",
    question: "下列有關物件導向 overriding 的敘述何者錯誤？",
    options: {
      A: "物件之間傳遞訊息時，根據傳遞的參數類型或個數、值不同而執行不同程序",
      B: "父類別如果是 public/protected，子類別 overriding 的方法不能宣告為 private",
      C: "回傳值資料型態、方法名稱和參數列都必須相同，才可以進行 overriding",
      D: "只發生在繼承的子類別中"
    },
    answer: "A",
    explanation: "根據傳遞的「參數類型或個數不同」來決定執行不同同名方法，那是 **Overloading（方法多載）**；**Overriding（方法覆寫）**則是子類別以相同的名稱與參數列重新定義父類別的方法，且存取權限不可比父類別更嚴格。故 (A) 錯誤。",
    keyPoint: "同類別不同參數＝Overloading（多載）；子類別同簽章重寫＝Overriding（覆寫）。"
  },
  {
    id: 9, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜後序運算式求值",
    question: "已知算術運算式可用二元樹表示，若採用後序表示法（Postorder/Postfix）表示一個運算式為 (10, ((4, 2, +), (4, 2, −), /), ×)，請問此表達式的結果為何？",
    options: { A: "30", B: "20", C: "15", D: "10" },
    answer: "A",
    explanation: "由內向外求值：`(4, 2, +) = 4 + 2 = 6`；`(4, 2, −) = 4 − 2 = 2`；`(6, 2, /) = 6 / 2 = 3`；`(10, 3, ×) = 10 × 3 = 30`。",
    keyPoint: "10 × ((4+2) ÷ (4−2)) = 10 × (6 ÷ 2) = 30。"
  },
  {
    id: 10, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 字典 get() 方法",
    question: "執行以下 Python 指令之後，會印出什麼內容？",
    codeLang: "python",
    code: `scores={'數學': 80, '英語': 75}
scores['數學']=scores.get('數學',0)+10
bonus = scores.get('科學', 5)
print(f"{scores['數學']}, {bonus}")`,
    options: { A: "90, 5", B: "80, 5", C: "90, None", D: "指令有錯誤，會看到錯誤訊息" },
    answer: "A",
    explanation: "`scores.get('數學', 0)` 找得到鍵 `'數學'` 回傳 `80`，加 10 後更新 `scores['數學'] = 90`；`scores.get('科學', 5)` 找不到鍵 `'科學'`，回傳預設值 `5`。故輸出 `90, 5`。",
    keyPoint: "dict.get(key, default)：鍵存在回傳其值，不存在回傳 default（不會觸發 KeyError）。"
  },
  {
    id: 11, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 資料型別",
    question: "您正在撰寫一個 Python 程式，程式碼中：exam = {'Subject': 'IT', 'Score': 100}，屬於哪一種資料型別？",
    options: { A: "list", B: "set", C: "tuple", D: "dict" },
    answer: "D",
    explanation: "使用花括號 `{}` 且以 `Key: Value`（鍵值對）組成的是字典（`dict`）。",
    keyPoint: "鍵值對 {k: v} → dict（字典）。"
  },
  {
    id: 12, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜Python 氣泡排序（降冪）",
    question: "執行以下 Python 指令之後，以下選項中何者是最後產生的輸出結果？",
    codeLang: "python",
    code: `data = [5, 7, 5, 6, 3]
n = len(data)
for i in range(n):
    for j in range(0, n - i - 1):
        if data[j] < data[j + 1]:
            data[j], data[j + 1] = data[j + 1], data[j]
print(data)`,
    options: {
      A: "[7, 6, 5, 3]",
      B: "[3, 5, 5, 6, 7]",
      C: "[7, 6, 5, 5, 3]",
      D: "[3, 5, 6, 7]"
    },
    answer: "C",
    explanation: "氣泡排序條件為 `data[j] < data[j + 1]` 時交換（左小右大就交換 → 大的往左移），代表由大到小（降冪）排序，且排序不會刪除重複元素 `5`，故結果為 `[7, 6, 5, 5, 3]`。",
    keyPoint: "data[j] < data[j+1] 交換 → 降冪排序，保留重複元素 5 → [7, 6, 5, 5, 3]。"
  },
  {
    id: 13, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 遞迴追蹤",
    question: "執行下列 Python 遞迴函式 recursionExample(6)，其傳回值為何？",
    codeLang: "python",
    code: `def recursionExample(k):
    if k > 0:
        return recursionExample(k-3) + recursionExample(k-2)
    elif k == 0:
        return 1
    else:
        return 0`,
    options: { A: "1", B: "2", C: "3", D: "6" },
    answer: "B",
    explanation: "由小往大推算：`f(<0)=0`、`f(0)=1`、`f(1)=f(-2)+f(-1)=0`、`f(2)=f(-1)+f(0)=1`、`f(3)=f(0)+f(1)=1`、`f(4)=f(1)+f(2)=1`；因此 `f(6) = f(3) + f(4) = 1 + 1 = 2`。",
    keyPoint: "等價於「用 2 與 3 湊出 6（考慮順序）的方法數」：3+3 與 2+2+2，共 2 種！"
  },
  {
    id: 14, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言列舉 enum",
    question: "執行以下的 C 程式，會印出哪一個數字？",
    codeLang: "c",
    code: `#include <stdio.h>
enum Pets {
    CAT,
    DOT,
    FISH=3,
    SNAKE
};
int main() {
    enum Pets mine = SNAKE;
    printf("%d\\n", SNAKE+DOT);
    return 0;
}`,
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "C",
    explanation: "C 語言 `enum` 預設從 `0` 開始遞增，若手動指定某項數值，後續項目接續加 1：`CAT = 0`、`DOT = 1`、`FISH = 3`、`SNAKE = 4`。故 `SNAKE + DOT = 4 + 1 = 5`。",
    keyPoint: "enum 預設由 0 起算、遇賦值則從該值續增：DOT=1、SNAKE=4 → 1+4=5。"
  },
  {
    id: 15, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 字典生成式與條件加總",
    question: "執行以下 Python script 之後，data3 是多少？",
    codeLang: "python",
    code: `data1 = {35: 90, 45: 80, 55:70, 65:60, 75:50, 85:40}
data2 = {v:k for k,v in data1.items()}
data3 = sum([1 if k >= 60 else 0 for k in data2.keys()])`,
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "C",
    explanation: "`data2` 將 `data1` 的鍵與值互換，其 keys 為 `[90, 80, 70, 60, 50, 40]`。其中 `>= 60` 的鍵有 `90, 80, 70, 60` 共 **4** 個，故 `data3 = 4`。",
    keyPoint: "鍵值互換後 data2 的 keys 為 90, 80, 70, 60, 50, 40，大於等於 60 者共 4 個。"
  },
  {
    id: 16, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python continue 迴圈",
    question: "執行下列 Python 程式後，輸出結果為何？",
    codeLang: "python",
    code: `x = [1, 2, 3, 4, 5]
total = 0
for i in x:
    if i % 2 == 0:
        continue
    total += i
print(total)`,
    options: { A: "6", B: "9", C: "15", D: "10" },
    answer: "B",
    explanation: "遇偶數（2、4）執行 `continue` 跳過累加，僅加總奇數 `1 + 3 + 5 = 9`。",
    keyPoint: "continue 跳過偶數，加總奇數 1 + 3 + 5 = 9。"
  },
  {
    id: 17, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python format 位置參數",
    question: "執行下列 Python 程式後，輸出結果為何？",
    codeLang: "python",
    code: `x, y = 4, 3
result = x * x + 2 * x * y + y * y
print('({1} + {0}) ^2 = {2}'.format(x, y, result))`,
    options: {
      A: "(3 + 4) ^ 2 = 49",
      B: "({3} + {4}) ^ 2 = {49}",
      C: "({4} + {3}) ^ 2 = {49}",
      D: "(4 + 3) ^ 2 = 49"
    },
    answer: "A",
    explanation: "`result = 16 + 24 + 9 = 49`。`.format(x, y, result)` 的索引 0 是 `x=4`、索引 1 是 `y=3`、索引 2 是 `49`。字串中 `{1}` 在前、`{0}` 在後，故輸出 `(3 + 4) ^2 = 49`（對應選項 A）。",
    keyPoint: "注意 format 順序：{1} 是 y=3，{0} 是 x=4 → (3 + 4) ^2 = 49。"
  },
  {
    id: 18, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言指標初始化",
    question: "在 C 語言中宣告 “int *p;”，下列關於指標的敘述何者錯誤？",
    options: {
      A: "p 是一個變數名稱",
      B: "p 的內容代表一塊記憶體空間之地址",
      C: "*p 所指向的空間可存放一個整數值",
      D: "宣告後 p 的初始值保證為 0 (Null)"
    },
    answer: "D",
    explanation: "在 C 語言中，函式內的區域指標變數（auto variable）宣告後若未明確初始化，其內容為未定義的殘留垃圾值（野指標 Wild Pointer），並不會自動保證初始化為 `0 (NULL)`。故 (D) 錯誤。",
    keyPoint: "C 語言區域指標宣告後不會自動設為 NULL，必須手動初始化（如 int *p = NULL;）。"
  },
  {
    id: 19, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜大型語言模型核心技術",
    question: "下列有關大型語言模型（Large Language Model）建構的技術何者最不相關？",
    options: {
      A: "最佳化理論 (optimization)",
      B: "模擬技術 (simulation)",
      C: "自然語言處理技術 (natural language processing)",
      D: "類神經網路理論 (artificial neural networks)"
    },
    answer: "B",
    explanation: "LLM 建構高度依賴類神經網路（Transformer）、自然語言處理（NLP / Tokenization）與最佳化理論（梯度下降、AdamW 等）；「模擬技術（Simulation）」相對最不直接相關。",
    keyPoint: "LLM 三大基石：類神經網路、自然語言處理、數學最佳化理論。"
  },
  {
    id: 20, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機結構｜RAID 5 同位復原",
    question: "下列哪一個 RAID 層級使用同位資訊從失敗的磁碟復原資料？",
    options: { A: "RAID 0", B: "RAID 1", C: "RAID 5", D: "RAID 10" },
    answer: "C",
    explanation: "RAID 5 採用分散式同位元檢查（Distributed Parity），透過 XOR 同位資訊可在任一顆硬碟故障時重建還原遺失資料；RAID 0 無容錯，RAID 1 與 RAID 10 採鏡像（Mirroring）備份。",
    keyPoint: "使用同位元（Parity）容錯復原 → RAID 5（及 RAID 6）。"
  },
  {
    id: 21, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜下載時間換算",
    question: "使用一般網路服務廣告中所說家庭網路下載速度 100Mbps 時，下載 300MB 的檔案，最快需要多少時間？",
    options: { A: "3 秒", B: "24 秒", C: "48 秒", D: "3 分鐘" },
    answer: "B",
    explanation: "注意大小寫單位：`1 Byte (B) = 8 bits (b)`！檔案大小 `300 MB = 300 × 8 = 2400 Mb`，除以頻寬 `100 Mbps` = `2400 / 100 = 24 秒`。",
    keyPoint: "MB 轉 Mb 必乘 8：(300 × 8) ÷ 100 = 24 秒。"
  },
  {
    id: 22, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜無線網路 802.1X 與 RADIUS",
    question: "在無線網路中，那種標準支援對 RADIUS 伺服器驗證？",
    options: { A: "802.1X", B: "WEP", C: "WPA2", D: "OPEN" },
    answer: "A",
    explanation: "IEEE **802.1X** 是基於連接埠的網路存取控制標準（Port-Based Network Access Control），常用於企業與校園無線網路（如 WPA2-Enterprise / eduroam），透過 EAP 搭配後端 **RADIUS** 伺服器進行帳號身分驗證。",
    keyPoint: "搭配 RADIUS 伺服器做帳號認證的標準 → IEEE 802.1X。"
  },
  {
    id: 23, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜交換器鏈路聚合 Trunk",
    question: "您負責規劃學校網路，在您評估各單位需求後，發現某棟大樓 Uplink 的流量可能超出該交換器單一連接埠可提供的頻寬。若採用相同的 UTP 網路線類型，下列何種連接埠類型設定可提升該交換器的 Uplink 所需頻寬？",
    options: { A: "LAN", B: "WAN", C: "VLAN", D: "Trunk" },
    answer: "D",
    explanation: "透過交換器的 **Port Trunking（Link Aggregation / LACP）** 設定，將多條相同 UTP 實體連接埠合併綁定為單一邏輯高頻寬通道（Trunk），即可在不更換線材規格下倍增 Uplink 頻寬並提供備援。",
    keyPoint: "合併多條網路埠提升 Uplink 頻寬 → Port Trunking（Trunk / Link Aggregation）。"
  },
  {
    id: 24, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料通訊｜漢明碼錯誤更正",
    question: "下列的數碼錯誤檢查中，何者具有錯誤更正的能力？",
    options: {
      A: "Parity bit",
      B: "Cyclic Redundancy Code",
      C: "Hamming Code",
      D: "Checksum"
    },
    answer: "C",
    explanation: "Parity bit（同位元）、CRC（循環冗餘校驗）與 Checksum（檢查和）僅具備「錯誤偵測（Error Detection）」能力；**漢明碼（Hamming Code）**透過多組交錯同位位元可精準定位單一位元錯誤並自動「更正（Error Correction）」。",
    keyPoint: "具備錯誤「更正」能力 → Hamming Code（漢明碼）。"
  },
  {
    id: 25, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "數位邏輯｜十進位轉八進位",
    question: "下列何者是十進位的 1234 的八進位表示法？",
    options: { A: "2232", B: "2312", C: "2422", D: "2322" },
    answer: "D",
    explanation: "連除 8 取餘數：1234 ÷ 8 = 154 餘 2；154 ÷ 8 = 19 餘 2；19 ÷ 8 = 2 餘 3；2 ÷ 8 = 0 餘 2。由下往上讀取餘數得 `(2322)₈`。（驗算：2×512 + 3×64 + 2×8 + 2 = 1024 + 192 + 16 + 2 = 1234。）",
    keyPoint: "(1234)₁₀ = 2×512 + 3×64 + 2×8 + 2 = (2322)₈。"
  },
  {
    id: 26, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜檔案副檔名分類",
    question: "以下關於檔案名稱的說明何者有誤？",
    options: {
      A: ".mp4 和 .wav 檔案的內容是影片 (video)",
      B: ".jpg 和 .png 檔案的內容是圖片 (image)",
      C: ".mp3 和 .aac 檔案的內容是聲音 (audio)",
      D: ".txt 和 .json 檔案的內容是文字 (text)"
    },
    answer: "A",
    explanation: "`.wav`（Waveform Audio File Format）是無壓縮的「聲音（Audio）」檔案格式，並非影片格式！故 (A) 有誤。",
    keyPoint: ".wav 是聲音檔，不是影片檔。"
  },
  {
    id: 27, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜影像解析度與記憶體容量",
    question: "市售螢幕有不同解析度，Full HD 是 1920×1080，4K UHD 是 3840×2160。假定一部 Full HD 螢幕與一部 4K UHD 螢幕有相同的色彩深度 (color depth)，直接且完整（非壓縮版本）記錄一張 4K UHD 圖片所使用的記憶體是記錄 Full HD 圖片的幾倍？",
    options: { A: "大約兩倍", B: "大約四倍", C: "大約六倍", D: "大約八倍" },
    answer: "B",
    explanation: "4K UHD 的寬（3840）與高（2160）恰好都是 Full HD（1920×1080）的 **2 倍**，因此總像素數與無壓縮記憶體容量為 `2 × 2 = 4 倍`。",
    keyPoint: "寬 2 倍 × 高 2 倍 ＝ 總像素與容量 4 倍。"
  },
  {
    id: 28, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "數位邏輯｜7 進制補數",
    question: "下列何者為 7 進制值 0654204 之 7's 補數？",
    options: { A: "8234684", B: "6012464", C: "6012463", D: "6012462" },
    answer: "C",
    explanation: "r 進制的 r's 補數＝(r−1)'s 補數 + 1。先求 6's 補數（每位用 6 減去該位數）：`6666666 − 0654204 = 6012462`；再加 1 得 `6012463`。",
    keyPoint: "7's 補數＝每位用 6 減後再加 1：6012462 + 1 = 6012463。"
  },
  {
    id: 29, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料科學｜資料清理與缺漏值處理",
    question: "下列有關資料清理時，處理缺漏或異常資料作法的敘述，何者錯誤？",
    options: {
      A: "填補缺失的「考試分數」時，適合使用班級分數「平均值」代替",
      B: "處理房價、收入等資料出現極端值（Outliers）時，使用「中位數」代替會更穩定",
      C: "填補缺失的「營養午餐選擇」時，可用營養午餐的「眾數」填補",
      D: "為了維持資料集的完整性，所有的缺漏值都應直接刪除，不需進行填補或估算"
    },
    answer: "D",
    explanation: "資料清理面對缺漏值時，若一律「直接刪除」容易導致樣本量大幅縮減甚至引發嚴重的選擇偏差，應視資料型態與缺失機制選擇適當填補法（如平均值、中位數、眾數、模型預測填補）。故 (D) 錯誤。",
    keyPoint: "缺漏值不可一律刪除：常態數值→平均數、偏態極端值→中位數、類別資料→眾數。"
  },
  {
    id: 30, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "AI 倫理｜系統性偏差",
    question: "某國中利用歷史招聘資料訓練一個 AI 來篩選履歷，結果發現模型明顯偏好男性應徵者。此現象最可能源於大數據時代所面臨的哪一項核心挑戰？",
    options: {
      A: "抽樣偏差（Sampling Bias）",
      B: "系統性偏差（Systematic Bias）",
      C: "演算法的可擴展性（Scalability）不足",
      D: "數據儲存成本過高"
    },
    answer: "B",
    explanation: "歷史招聘資料中原本就潛藏社會長期對性別的結構性偏見（歷史偏見／系統性偏差 Systematic Bias），AI 模型學習後會將這種系統性歧視自動複製並放大（類似知名 Amazon AI 徵才偏見案例）。",
    keyPoint: "歷史資料隱含結構性偏見被 AI 複製放大 → 系統性偏差（Systematic Bias）。"
  },
  {
    id: 31, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜編碼 vs 加密",
    question: "資訊安全是非常重要的資訊技術領域，以下相關技術的敘述何者不正確？",
    options: {
      A: "假設我們以 even parity 傳送 01010101，現在要串上一個 parity bit，則應該串上 0",
      B: "數位隱寫術常利用數位圖片中的「最低有效位元（Least Significant Bit, LSB）」來隱藏秘密訊息",
      C: "雜湊函數具有「雪崩效應（avalanche effect）」，原始資料若只改變 1 個 bit，其產生的雜湊向量會發生劇烈變化",
      D: "Base64 透過對資料進行複雜的數學密鑰運算，確保未經授權者無法還原原始內容"
    },
    answer: "D",
    explanation: "Base64 只是將二進位資料轉為 ASCII 可印字元的「編碼方式（Encoding）」，完全沒有使用密鑰，也不具保密加密功能，任何人皆可直接解碼還原！故 (D) 不正確。",
    keyPoint: "Base64 是「編碼」不是「加密」，沒有密鑰、不具機密保護功能。"
  },
  {
    id: 32, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜模型即服務 MaaS",
    question: "一家軟體公司提供一個平台，讓開發者可以透過簡單的 API，調用其他平台（如：OpenAI、Anthropic）的大型語言模型來快速建構自己的 AI 應用，而無需自行訓練模型。這種在 AI 產業鏈中提供的服務被稱為什麼？",
    options: {
      A: "Foundation Models",
      B: "AI Alignment",
      C: "Model-as-a-Service, MaaS",
      D: "AI-Native Applications"
    },
    answer: "C",
    explanation: "將預訓練好的大型模型封裝為雲端 API 供開發者按需呼叫整合的服務模式，稱為「模型即服務（MaaS, Model-as-a-Service）」。",
    keyPoint: "透過 API 呼叫現成 AI 模型建構應用 → MaaS（Model-as-a-Service）。"
  },
  {
    id: 33, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜LLM 生成運作原理",
    question: "在使用生成式 AI 的大型語言模型（LLM）如 ChatGPT、Gemini、Copilot 時，其運作方式的核心可以被理解為下列何者？",
    options: {
      A: "在龐大的資料庫中搜尋完全匹配的答案並直接回傳",
      B: "根據使用者輸入的提示（Prompt），基於其學到的龐大文本機率分佈，逐字預測最可能出現的下一個詞彙，最終重組生成一段完整的回答",
      C: "將使用者的問題翻譯成程式碼，執行後再將結果翻譯回人類語言",
      D: "透過光學字元辨識（OCR）讀取網路上的所有資料來回答問題"
    },
    answer: "B",
    explanation: "自回歸式大型語言模型（Autoregressive LLM）的核心機制即「Next-Token Prediction」：依據 Prompt 與先前已生成的上下文，透過神經網路計算機率分佈，逐一預測下一個最可能出現的詞元（Token）直到完成回答。",
    keyPoint: "LLM 核心運作原理＝基於龐大語料機率分佈的「下一個詞元預測（Next-Token Prediction）」。"
  },
  {
    id: 34, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "新興科技｜量子電腦與資安",
    question: "以下關於量子電腦（量子計算）的敘述何者正確？",
    options: {
      A: "基於資訊理論，量子電腦採用二進位數字方式儲存數字",
      B: "以量子電腦實作任何演算法的效率均優於傳統電腦",
      C: "量子電腦技術對於傳統資訊安全技術有很大的挑戰",
      D: "以上皆正確"
    },
    answer: "C",
    explanation: "(A) 錯，量子電腦使用量子位元（Qubit），具疊加態而非單純傳統 0/1 二進位；(B) 錯，僅對特定問題（如質因數分解、量子模擬、搜尋）具量子優勢，並非「任何演算法」都優於傳統電腦；(C) 正確，Shor 演算法可在多項式時間破解 RSA/ECC 公鑰加密，對現有資安構成重大挑戰（因而催生後量子密碼學 PQC）。",
    keyPoint: "量子電腦（Shor 演算法）威脅現有 RSA/ECC 加密 → 推動後量子密碼學（PQC）。"
  },
  {
    id: 35, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "AI 素養｜LLM 幻覺風險",
    question: "下列有關大型語言模型（Large Language Model）的功能和服務何者不正確？",
    options: {
      A: "大型語言模型可以協助軟體程式設計的工作",
      B: "大型語言模型可以回答許多不同類型問題",
      C: "大型語言模型可以提供中學課程設計建議包含資訊科與數學科",
      D: "大型語言模型基於先進資訊技術，所提供的建議可以安心採用"
    },
    answer: "D",
    explanation: "大型語言模型可能產生「幻覺（Hallucination）」（看似流暢合理實則虛構錯誤的資訊）與偏見，因此所有輸出皆須經人類查核驗證，絕不可未經審查就「安心採用」。故 (D) 不正確。",
    keyPoint: "LLM 可能產生幻覺與偏見，務必查證不可盲目採用。"
  },
  {
    id: 36, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜對稱 vs 非對稱加密效率",
    question: "有關網路安全技術的敘述，下列何者錯誤？",
    options: {
      A: "平均而言，RSA 演算法處理速率快過 DES 演算法",
      B: "「加密與解密使用兩支不同金鑰，且這兩支金鑰是成對的」是非對稱加/解密法的特色",
      C: "TLS 應用到對稱式加/解密法",
      D: "SET 應用到非對稱式加/解密法，所以可確認交易者身分"
    },
    answer: "A",
    explanation: "非對稱加密（如 RSA，涉及大數模冪運算）的運算速度遠**慢於**對稱加密（如 DES、AES），相差可達數百至數千倍。因此實務上 TLS 是先用非對稱交換金鑰，再用對稱加密傳輸大量資料。故 (A) 錯誤。",
    keyPoint: "速度比較：對稱加密（DES/AES）遠快於非對稱加密（RSA）。"
  },
  {
    id: 37, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "AI 法規｜歐盟 AI 法案風險分級",
    question: "根據《歐盟 AI 法案》，像教育與職業訓練這類用於評估考試成績或影響錄取決策的 AI 應用，被歸類於下列哪個風險等級？",
    options: {
      A: "不可接受風險（直接禁止）",
      B: "高度風險（嚴格監管）",
      C: "有限風險（強制透明）",
      D: "最小風險（鼓勵自願遵守）"
    },
    answer: "B",
    explanation: "《歐盟 AI 法案（EU AI Act）》將 AI 分為四級風險：不可接受（如社會評分、潛意識操縱）、**高度風險（High-risk，包含教育入學錄取、考試評分、醫療、招聘、執法等影響重大權益之系統，須嚴格合規監管）**、有限風險（如聊天機器人須揭露）、最小風險（如垃圾信過濾）。",
    keyPoint: "歐盟 AI 法案：教育考試評分與入學錄取 → 高度風險（High-risk）。"
  },
  {
    id: 38, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "AI 法規｜我國人工智慧基本法",
    question: "下列有關資訊科技合理使用原則何者不正確？",
    options: {
      A: "我國人工智慧基本法已經於 2026 年一月公布",
      B: "我國人工智慧基本法宣示行政院應成立國家人工智慧戰略特別委員會",
      C: "人工智慧基本法公布之後，行政機關應再訂定使用人工智慧系統參考指引",
      D: "數位發展部隸屬於行政院因此不需要在人工智慧基本法中直接指定任務"
    },
    answer: "D",
    explanation: "我國《人工智慧基本法》（2026 年 1 月公布）明確指定「數位發展部」負責多項關鍵法定義務（包含 AI 風險分類框架之推動、資料開放與治理、評測與驗證機制等），絕非「不需要在法中直接指定任務」。故 (D) 不正確。",
    keyPoint: "我國《人工智慧基本法》明定數位發展部之風險分類框架與推動任務。"
  },
  {
    id: 39, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "AI 倫理｜生成式 AI 隱私與著作權",
    question: "以下關於生成式人工智慧的應用的敘述何者有誤？",
    options: {
      A: "已經透過付費使用生成式人工智慧服務所生成的圖像，仍然可能有圖像的著作權問題",
      B: "儘管法律條文的規範有明確的定義，但是詢問大型語言模型關於行為是否違法所得的回覆，仍然不能完全信賴",
      C: "只要是付費訂閱的生成式人工智慧服務，系統便會自動確保使用者輸入的所有訊息不會被用於後續模型的預訓練",
      D: "生成式人工智慧的回覆品質與觀點，往往會受到預訓練語料中存在的偏見（bias）或社會成見所影響"
    },
    answer: "C",
    explanation: "並非「只要付費訂閱」就自動免於模型訓練！多數個人付費方案（如一般個人訂閱版）預設仍可能將對話用於模型改進，使用者須手動至隱私設定關閉訓練選項，或使用企業版（Enterprise / Team）／商業 API 才享有預設不用於訓練的條款保障。故 (C) 有誤。",
    keyPoint: "個人付費訂閱版未必預設關閉資料訓練，機敏資料應注意隱私條款與設定。"
  },
  {
    id: 40, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊與社會｜臺灣資訊科技產業優勢",
    question: "下列資訊產業中，我國於哪一項目名列世界最重要地位？",
    options: { A: "量子電腦製造", B: "無人機製造", C: "IC 設計", D: "半導體製造" },
    answer: "D",
    explanation: "臺灣在「半導體製造（晶圓代工，以台積電為首）」掌握全球過半市佔率與超過九成先進製程產能，為全球最具戰略關鍵地位的科技核心產業。",
    keyPoint: "臺灣於全球最具領先與戰略地位的資訊產業 → 半導體製造（晶圓代工）。"
  }
];
