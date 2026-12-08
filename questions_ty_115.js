window.TY_115_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "程式設計｜C 語言遞迴追蹤",
    question: "（原卷第 51 題）請問下面程式的輸出為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int f(int x) { return x > 0 ? x + f(x-1) : 1; }
int main() {
    printf("%d", f(10));
    return 0;
}`,
    options: { A: "10", B: "55", C: "56", D: "78" },
    answer: "C",
    explanation: "注意終止條件 `x == 0` 時回傳 `1`（不是 0！）。故 `f(10) = 10 + 9 + ... + 1 + f(0) = 55 + 1 = 56`。",
    keyPoint: "別漏看 Base Case 回傳 1：55 + 1 = 56。"
  },
  {
    id: 2, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "程式設計｜C 語言字串與 sizeof",
    question: "（原卷第 52 題）請問下面程式的輸出為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int main() {
    char str[] = "Hello Kitty";
    printf("%ld", sizeof(str));
    return 0;
}`,
    options: { A: "8", B: "11", C: "12", D: "16" },
    answer: "C",
    explanation: "`\"Hello Kitty\"` 含空白共 11 個可見字元，加上 C 字串結尾自動補上的空字元 `'\\0'`，陣列總大小 `sizeof(str) = 12` bytes。",
    keyPoint: "sizeof(字元陣列) 包含結尾 '\\0'（11 + 1 = 12）；strlen() 才不含 '\\0'。"
  },
  {
    id: 3, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "數位邏輯｜十六進位 XOR 運算",
    question: "（原卷第 53 題）請問 0x12 ⊕ 0x34 的值是？（十進位）",
    options: { A: "38", B: "86", C: "97", D: "120" },
    answer: "A",
    explanation: "`0x12 = 0001 0010₂`，`0x34 = 0011 0100₂`。逐位 XOR 得 `0010 0110₂ = 0x26 = 2×16 + 6 = 38`。",
    keyPoint: "0x12 ^ 0x34 = 0x26 = 38。"
  },
  {
    id: 4, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "編譯器原理｜C 語言預處理",
    question: "（原卷第 54 題）請問 C 語言中的 #include 是編譯過程中哪一個階段處理的？",
    options: { A: "預處理 (Preprocessing)", B: "編譯 (Compilation)", C: "組譯 (Assembly)", D: "連結 (Linking)" },
    answer: "A",
    explanation: "所有以 `#` 開頭的指示詞（如 `#include`、`#define`、`#ifdef`）皆在第一階段「預處理（Preprocessing）」展開處理。",
    keyPoint: "C 編譯四階段：預處理（#指令）→ 編譯 → 組譯 → 連結。"
  },
  {
    id: 5, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "程式設計｜記憶體洩漏 Memory Leak",
    question: "（原卷第 55 題）在 C 程式中，關於「記憶體洩漏 (Memory Leak)」的敘述，下列何者正確？",
    options: {
      A: "程式執行時因為存取了未經授權的記憶體位址而導致崩潰 (Crash)",
      B: "動態分配的記憶體在不再需要使用後，卻沒有被釋放回系統，導致可用記憶體減少",
      C: "程式碼中宣告了過多的全域變數，導致編譯器無法處理",
      D: "電腦硬體中的 RAM 條發生物理損壞，導致資料無法讀取"
    },
    answer: "B",
    explanation: "使用 `malloc / calloc` 動態配置的堆積（Heap）記憶體，用完未呼叫 `free()` 釋放即造成記憶體洩漏（Memory Leak）。(A) 屬區段錯誤（Segmentation Fault）。",
    keyPoint: "動態配置未 free() 釋放 → Memory Leak（記憶體洩漏）。"
  },
  {
    id: 6, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資料結構｜平衡二元搜尋樹 AVL",
    question: "（原卷第 56 題）關於「平衡二元搜尋樹」(Balanced Binary Search Tree) 的定義與特性，下列敘述何者最為正確？",
    options: {
      A: "二元搜尋樹的左子樹節點總數等於右子樹節點總數，即稱為平衡",
      B: "樹中任一節點的左子樹與右子樹之高度差 (Height Difference) 絕對值不超過 1",
      C: "平衡二元搜尋樹是為了確保在執行搜尋動作時，時間複雜度能達到 O(1)",
      D: "樹中所有的葉子節點 (Leaf Nodes) 都必須位於同一層次"
    },
    answer: "B",
    explanation: "平衡二元搜尋樹（如 AVL Tree）的經典定義為任一節點的左右子樹高度差（平衡因子）絕對值 ≤ 1，藉此保證搜尋、插入、刪除皆維持 O(log n) 效率。",
    keyPoint: "AVL 平衡條件：任一節點 |左子樹高 − 右子樹高| ≤ 1，搜尋複雜度 O(log n)。"
  },
  {
    id: 7, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資料結構｜Array vs Linked List",
    question: "（原卷第 57 題）關於 Array 與鏈結串列 Linked List 的敘述，下列何者正確？",
    options: {
      A: "陣列在插入或刪除中間元素時，平均時間複雜度為 O(1)，而鏈結串列則為 O(n)",
      B: "鏈結串列支援隨機存取元素，時間複雜度為 O(1)，陣列則需 O(n)",
      C: "陣列的元素在記憶體中是連續配置的，因此可以快速隨機存取，而鏈結串列的元素分散存放，每次訪問特定位置都需從頭遍歷",
      D: "鏈結串列在所有操作上都比陣列快，因為不需要移動元素"
    },
    answer: "C",
    explanation: "陣列採連續記憶體配置，支援 O(1) 隨機存取但中間增刪需 O(n) 搬移；鏈結串列分散配置，存取第 k 個位置需 O(n) 從頭遍歷，但已知節點時增刪為 O(1)。故 (C) 正確。",
    keyPoint: "Array＝連續記憶體、隨機存取 O(1)；Linked List＝分散配置、循序存取 O(n)。"
  },
  {
    id: 8, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "演算法｜Quick Sort 最壞情況",
    question: "（原卷第 58 題）關於使用 Quick Sort 演算法來排序資料，下列何者是最壞的情況？",
    options: {
      A: "當每次選的 pivot 都剛好將陣列平均切分時",
      B: "當每次選的 pivot 都是最小或最大的元素時",
      C: "當欲排序的資料已完全隨機排列時",
      D: "Quick Sort 演算法在任何情況下都有相同的運算時間複雜度"
    },
    answer: "B",
    explanation: "每次選到的 Pivot 都是最小或最大值（極端不平衡分割，一邊 0 個、一邊 n−1 個），遞迴深度變為 n，時間複雜度退化為最壞情況 `O(n²)`。",
    keyPoint: "Quick Sort 最壞情況＝每次 Pivot 選到極端值（最大或最小）→ O(n²)。"
  },
  {
    id: 9, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "演算法｜貪婪演算法 vs 動態規劃",
    question: "（原卷第 59 題）下列何者不是貪婪 (Greedy) 演算法？",
    options: {
      A: "Kruskal 演算法 (用於最小生成樹)",
      B: "Prim 演算法 (用於最小生成樹)",
      C: "Dijkstra 演算法 (用於最短路徑)",
      D: "Bellman-Ford 演算法 (用於最短路徑)"
    },
    answer: "D",
    explanation: "Kruskal、Prim、Dijkstra 皆屬於貪婪演算法（每次選擇當前局部最佳的邊或頂點）；**Bellman-Ford** 演算法透過對所有邊進行 V−1 輪鬆弛（Relaxation），屬於「動態規劃（Dynamic Programming）」策略（因此可處理負權重邊）。",
    keyPoint: "Kruskal / Prim / Dijkstra＝Greedy；Bellman-Ford＝Dynamic Programming。"
  },
  {
    id: 10, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "計算機結構｜儲存階層速度",
    question: "（原卷第 60 題）關於電腦儲存階層的存取速度比較，下列何者最快？",
    options: { A: "Memory", B: "SSD", C: "Hard Disk", D: "Register" },
    answer: "D",
    explanation: "存取速度由快到慢：Register（暫存器） > Cache > Memory（RAM） > SSD > Hard Disk。",
    keyPoint: "最快＝CPU 內部暫存器（Register）。"
  },
  {
    id: 11, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "計算機結構｜CPU 管線化 Pipeline",
    question: "（原卷第 61 題）關於 CPU 的流水線 (Pipeline) 設計，下列何者正確？",
    options: {
      A: "流水線主要用來減少 CPU 的功耗，透過安插氣泡的方式來節省電力消耗",
      B: "流水線將指令分成多個階段，每個階段同時處理不同指令，提高整體吞吐量",
      C: "流水線可以完全消除每個指令的執行時間，使 CPU 執行速度無限快",
      D: "流水線設計會使單個指令的延遲時間減少到最小"
    },
    answer: "B",
    explanation: "管線化（Pipelining）將指令拆成擷取、解碼、執行、寫回等階段重疊並行處理，無法縮短「單一指令延遲（Latency）」，但能大幅提升單位時間完成的「整體吞吐量（Throughput）」。",
    keyPoint: "CPU Pipeline 提升「吞吐量（Throughput）」，不會縮短單一指令延遲。"
  },
  {
    id: 12, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "作業系統｜分頁技術 Paging",
    question: "（原卷第 62 題）在虛擬記憶體 (Virtual Memory) 系統中，使用「分頁 (Paging)」技術的主要目的為何？",
    options: {
      A: "增加 CPU 的處理速度",
      B: "讓每個程式都能直接存取實體硬碟",
      C: "提高記憶體使用效率並避免記憶體碎片化",
      D: "將所有程式永久存放於 RAM 中"
    },
    answer: "C",
    explanation: "分頁將實體與邏輯記憶體切成固定大小的頁框／頁面，允許非連續配置，徹底消除外部碎片化並大幅提升記憶體利用率。",
    keyPoint: "分頁（Paging）＝非連續配置、消除外部碎裂、提升記憶體效率。"
  },
  {
    id: 13, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "作業系統｜POSIX 標準",
    question: "（原卷第 63 題）以下哪一個不是 POSIX (Portable Operating System Interface) 標準的作業系統？",
    options: { A: "macOS", B: "Microsoft Windows", C: "Linux", D: "FreeBSD" },
    answer: "B",
    explanation: "macOS（認證 UNIX）、Linux 與 FreeBSD 皆屬於類 UNIX（Unix-like）POSIX 相容作業系統；Microsoft Windows 原生採用 Win32 / NT API 架構，非 POSIX 作業系統。",
    keyPoint: "Unix-like（macOS / Linux / BSD）相容 POSIX；Windows 採用 Win32/NT 架構。"
  },
  {
    id: 14, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜HTTP 狀態碼",
    question: "（原卷第 64 題）下列關於 HTTP 狀態碼的敘述，何者正確？",
    options: {
      A: "200 OK 表示伺服器發生錯誤，但仍成功回應請求",
      B: "301 Moved Permanently 表示資源暫時無法存取，稍後會恢復",
      C: "404 Not Found 表示伺服器已成功處理請求，但沒有回傳內容",
      D: "500 Internal Server Error 表示伺服器在處理請求時發生未預期的錯誤"
    },
    answer: "D",
    explanation: "HTTP 狀態碼分類：2xx 成功（200 OK 正常成功）、3xx 重新導向（301 永久搬移）、4xx 用戶端錯誤（404 找不到資源）、5xx 伺服器端錯誤（500 伺服器內部未預期錯誤）。故 (D) 正確。",
    keyPoint: "200 成功｜301 永久轉址｜404 找不到資源｜500 伺服器內部錯誤。"
  },
  {
    id: 15, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜CIDR 子網路位址",
    question: "（原卷第 65 題）某 IP 位址為 192.168.78.134/26，請問其對應的子網路位址 (network address) 為何？",
    options: { A: "192.168.78.0", B: "192.168.78.64", C: "192.168.78.128", D: "192.168.78.192" },
    answer: "C",
    explanation: "`/26` 每個子網大小為 2⁶ = 64（區塊：0–63, 64–127, 128–191, 192–255）。`134` 落在 `128–191`，故子網路位址為 `192.168.78.128`。",
    keyPoint: "/26 區塊大小 64：134 屬於 128–191 → 網路位址 192.168.78.128。"
  },
  {
    id: 16, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資訊安全｜凱撒加密法 Caesar Cipher",
    question: "（原卷第 66 題）請問下列哪個訊息可以用凱撒加密法加密成為 “alhjoly”？",
    options: { A: "student", B: "teacher", C: "network", D: "cipher" },
    answer: "B",
    explanation: "觀察密文 `alhjoly` 的字母重複模式：第 2 碼 `l` 與第 6 碼 `l` 相同（長度 7），選項中只有 `teacher` 第 2 碼 `e` 與第 6 碼 `e` 相同！驗算位移：每個字母往後移 7 格（`t+7=a, e+7=l, a+7=h, c+7=j, h+7=o, e+7=l, r+7=y`），完全吻合！",
    keyPoint: "凱撒加密速解法：看字長與重複字母位置（alhjoly 第 2、6 碼皆 l ↔ teacher 第 2、6 碼皆 e）。"
  },
  {
    id: 17, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資訊安全｜DDoS 攻擊",
    question: "（原卷第 67 題）關於 DDoS (分散式阻斷服務攻擊)，下列何者正確？",
    options: {
      A: "DDoS 攻擊利用大量分散來源的請求，使目標系統資源耗盡而無法正常服務",
      B: "DDoS 攻擊主要是透過竊取使用者帳號密碼來達成系統入侵",
      C: "DDoS 攻擊只能由單一電腦發動，且效果有限",
      D: "DDoS 攻擊的主要目的是修改目標伺服器上的資料內容"
    },
    answer: "A",
    explanation: "DDoS 動員大量分散主機（殭屍網路）同時發送海量請求，耗盡目標頻寬與運算資源，使其無法提供正常服務。",
    keyPoint: "DDoS＝分散式大量請求耗盡目標資源、破壞可用性。"
  },
  {
    id: 18, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資訊安全｜RSA 與 OAEP 填充",
    question: "（原卷第 68 題）關於 RSA 加密演算法，下列敘述何者正確？",
    options: {
      A: "RSA 加密與解密使用相同的密鑰，因此屬於對稱式加密",
      B: "RSA 在加密時使用私鑰，在解密時使用公鑰",
      C: "RSA 是加密演算法，無法用於數位簽章",
      D: "OAEP (Optimal Asymmetric Encryption Padding) 是一種用於 RSA 的填充機制，避免確定性加密問題"
    },
    answer: "D",
    explanation: "(A) 錯，RSA 為非對稱加密；(B) 錯，加密用接收者公鑰、解密用私鑰；(C) 錯，RSA 亦廣泛用於數位簽章；(D) 正確，OAEP 加入隨機鹽值填充，使相同明文每次加密結果不同，防止選擇明文攻擊與確定性加密弱點。",
    keyPoint: "RSA-OAEP＝透過隨機填充避免相同明文產出相同密文（語義安全）。"
  },
  {
    id: 19, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資訊安全｜網路釣魚特徵",
    question: "（原卷第 69 題）關於網路詐騙訊息 (phishing scam)，下列何者最可能是正確的判斷？",
    options: {
      A: "只要訊息來自熟人或看起來像官方網站，就一定安全可靠",
      B: "只要網站有 HTTPS (鎖頭符號)，就可以完全確定不是詐騙網站",
      C: "詐騙訊息常利用「緊急性」、「獎勵誘惑」或「帳號異常」等方式誘導使用者點擊連結",
      D: "收到要求立即登入帳號並更新密碼的連結時，應直接點擊以免帳號被停用"
    },
    answer: "C",
    explanation: "詐騙釣魚網站同樣可以申請免費 HTTPS 憑證（B 錯），熟人帳號也可能被盜（A 錯）；利用「緊急停權、異常警示、抽獎誘惑」製造恐慌與貪念誘導點擊是釣魚最典型手法（C 正確）。",
    keyPoint: "有 HTTPS 鎖頭不代表不是詐騙網站！切勿輕信緊急帳號異常連結。"
  },
  {
    id: 20, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "軟體工程｜Git 分支本質",
    question: "（原卷第 70 題）關於 Git 的敘述，下列何者正確？",
    options: {
      A: "Git 是一種集中式版本控制系統，所有版本資料存放在中央伺服器",
      B: "Git commit 會直接修改遠端儲存庫 (remote repository)",
      C: "Git 無法在離線狀態下進行任何版本控制操作",
      D: "Git 的分支 (branch) 本質上是一個指向特定 commit 的可移動指標 (pointer)"
    },
    answer: "D",
    explanation: "Git 是「分散式」版本控制系統，可完全離線 commit（`git push` 才會推送至遠端），且 Git 的分支（branch）本質上只是一個輕量級的 40 字元 SHA-1 指標，指向特定的 commit 節點。",
    keyPoint: "Git＝分散式版本控制、支援離線 commit、Branch＝指向 commit 的可移動指標。"
  },
  {
    id: 21, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "人工智慧｜GAN 生成對抗網路",
    question: "（原卷第 71 題）關於生成式對抗網路 (GAN) 的運作機制，下列何者正確？",
    options: {
      A: "GAN 由兩個模型組成：生成器 (Generator) 負責產生假資料，判別器 (Discriminator) 負責判斷真假資料",
      B: "GAN 的訓練目標是讓生成器與判別器同時最大化彼此的分類準確率",
      C: "GAN 只能用於影像分類任務，無法生成新資料",
      D: "GAN 的生成器不需要隨機輸入，只依賴訓練資料即可產生結果"
    },
    answer: "A",
    explanation: "GAN 由生成器（從隨機雜訊生成假樣本以騙過判別器）與判別器（區分真實樣本與生成假樣本）進行極小極大博弈訓練。故 (A) 正確。",
    keyPoint: "GAN＝生成器（造假）vs 判別器（抓假）的對抗博弈訓練。"
  },
  {
    id: 22, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "人工智慧｜LLM 參數量命名",
    question: "（原卷第 72 題）使用模型 Gemma-4-31B-it，請問 31B 代表的意義是？",
    options: {
      A: "31B 代表模型可以同時處理 31 種不同語言",
      B: "31B 代表模型訓練資料集大小約為 31GB",
      C: "31B 代表模型參數量約為 310 億",
      D: "31B 代表模型可支援的最大 context window 為 31,000 tokens"
    },
    answer: "C",
    explanation: "大型語言模型命名中的 `B` 代表 Billion（十億），因此 `31B` 表示該模型的神經網路權重參數量約為 **310 億**（31 Billion）；`it` 則代表 Instruction-Tuned（指令微調版）。",
    keyPoint: "LLM 規格中的 B＝Billion（十億參數），31B＝310 億參數。"
  },
  {
    id: 23, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資料視覺化｜統計圖表選用",
    question: "（原卷第 73 題）關於 Data Visualization 中不同圖表的適用情境，下列何者配對最適當？",
    options: {
      A: "使用長條圖 (bar chart) 來呈現連續時間序列資料 (如股價每日變化趨勢)",
      B: "使用折線圖 (line chart) 來比較不同類別的銷售總額",
      C: "使用散佈圖 (scatter plot) 來分析兩個數值變數之間的關係",
      D: "使用圓餅圖 (pie chart) 來呈現多個時間點的變化趨勢"
    },
    answer: "C",
    explanation: "長條圖適合比較離散類別數值；折線圖適合呈現連續時間趨勢；圓餅圖適合呈現單一整體的各部分比例；**散佈圖（Scatter Plot）**最適合觀察「兩個連續數值變數之間的相關性」。故選 (C)。",
    keyPoint: "類別比較→長條圖；時間趨勢→折線圖；比例分布→圓餅圖；兩數值相關性→散佈圖。"
  },
  {
    id: 24, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "應用軟體｜Word 支援檔案格式",
    question: "（原卷第 74 題）關於 Word 中可支援的檔案格式，其副檔名不含何者？",
    options: { A: "rtf", B: "wmv", C: "docx", D: "odt" },
    answer: "B",
    explanation: "`.docx`（Word 預設）、`.rtf`（Rich Text Format）、`.odt`（OpenDocument Text）皆為 Word 支援開啟與儲存的文書檔案格式；`.wmv` 為視訊影片檔。",
    keyPoint: ".wmv 為影片格式，非文書檔案格式。"
  },
  {
    id: 25, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜各層資料單元 PDU",
    question: "（原卷第 75 題）一般將網路連結層（Data Link Layer）的封包稱為？",
    options: { A: "區段 (segment)", B: "資料報 (datagram)", C: "表頭 (header)", D: "訊框 (frame)" },
    answer: "D",
    explanation: "OSI 各層 PDU 名稱：傳輸層＝區段（Segment / Datagram）、網路層＝封包（Packet）、**資料連結層＝訊框（Frame）**、實體層＝位元（Bit）。",
    keyPoint: "傳輸層 Segment｜網路層 Packet｜連結層 Frame｜實體層 Bit。"
  },
  {
    id: 26, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資料通訊｜傳輸媒介訊號",
    question: "（原卷第 76 題）銅質纜線傳送的成分是？",
    options: { A: "電流", B: "電磁波", C: "光訊號", D: "電壓" },
    answer: "A",
    explanation: "雙絞線與同軸電纜等銅質導線以「電流（電訊號）」傳送資料；光纖傳送「光訊號」；無線網路以「電磁波」傳送。",
    keyPoint: "銅線＝電流（電訊號）；光纖＝光訊號；無線＝電磁波。"
  },
  {
    id: 27, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資料表示｜Unicode 萬國碼",
    question: "（原卷第 77 題）何種編碼系統，可以解決 ASCII 編碼無法滿足世界各國文字與符號的問題？",
    options: { A: "擴展的 ASCII 編碼", B: "Big-5 編碼", C: "GB 編碼", D: "Unicode 編碼" },
    answer: "D",
    explanation: "Unicode（萬國碼）統一收錄全球各國語言文字、數學符號與 Emoji，徹底解決 ASCII（僅 128 字元）與各地區編碼（Big5/GB）互不相容的亂碼問題。",
    keyPoint: "跨國界統一字元編碼標準＝Unicode。"
  },
  {
    id: 28, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "計算機概論｜類比與數位訊號",
    question: "（原卷第 78 題）何者屬於類比裝置或類比訊號？",
    options: { A: "電子錶", B: "耳溫槍", C: "FM 廣播", D: "計步器" },
    answer: "C",
    explanation: "傳統調頻廣播（FM Radio）是將連續變化的聲波調變在連續無線電載波頻率上傳送，屬於類比訊號；電子錶、數位耳溫槍與電子計步器皆為數位顯示裝置。",
    keyPoint: "AM / FM 廣播＝類比調變訊號。"
  },
  {
    id: 29, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜行動通訊蜂巢式拓樸",
    question: "（原卷第 79 題）行動通訊網路的基地台佈建屬於何種拓樸？",
    options: { A: "環狀", B: "直線狀", C: "星狀", D: "蜂巢狀" },
    answer: "D",
    explanation: "行動電話網路（Cellular Network）將涵蓋區域劃分為相鄰的六角形「細胞（Cell）」配置基地台以利頻率重複使用，稱為「蜂巢狀（Cellular）」拓樸。",
    keyPoint: "行動通訊網路＝蜂巢狀（Cellular）基地台佈建。"
  },
  {
    id: 30, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜乙太網路 MAC 位址",
    question: "（原卷第 80 題）關於乙太網路的 MAC 位址，敘述何者正確？",
    options: {
      A: "一片網路卡只能有一個 MAC 位址",
      B: "一片網路卡最多能有兩個 MAC 位址",
      C: "網路卡出廠時都沒有賦予 MAC 位址",
      D: "網路卡的 MAC 位址由使用者指定"
    },
    answer: "A",
    explanation: "每片實體網路卡（NIC）在出廠時皆由製造商燒錄一組全球唯一的 48 位元實體 MAC 位址（前 24 位元廠商碼 OUI ＋ 後 24 位元序號）。",
    keyPoint: "MAC 位址＝出廠燒錄、48 位元（6 Bytes）、每張網卡一組唯一實體位址。"
  },
  {
    id: 31, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜IPv6 位址長度",
    question: "（原卷第 81 題）關於網際網路通訊協定 IPv6，其 IP 位址長度是多少位元 (bits)？",
    options: { A: "32", B: "48", C: "64", D: "128" },
    answer: "D",
    explanation: "IPv4 長度為 32 bits，MAC 位址為 48 bits，IPv6 長度擴增至 **128 bits**（8 組 16 進位數字，以冒號分隔）。",
    keyPoint: "IPv4＝32 bits｜MAC＝48 bits｜IPv6＝128 bits。"
  },
  {
    id: 32, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜衛星通訊 Starlink",
    question: "（原卷第 82 題）有關網路傳輸技術，何者涵蓋的網路服務距離與範圍最大？",
    options: { A: "Bluetooth 服務", B: "Wi-Fi 服務", C: "5G 服務", D: "Star Link 服務" },
    answer: "D",
    explanation: "Starlink（星鏈）利用數千顆低軌道衛星（LEO）提供涵蓋全球陸地、海洋與極區的衛星寬頻上網，覆蓋距離與範圍遠大於藍牙、Wi-Fi 與地面 5G 基地台。",
    keyPoint: "涵蓋範圍：Bluetooth < Wi-Fi < 5G 地面基地台 < Starlink 低軌衛星（全球）。"
  },
  {
    id: 33, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "數位邏輯｜含小數二進位轉十進位",
    question: "（原卷第 83 題）將二進位數值 (1111011.101)₂ 轉換成十進位數值，下列何者正確？",
    options: { A: "(123.875)₁₀", B: "(119.875)₁₀", C: "(123.625)₁₀", D: "(119.625)₁₀" },
    answer: "C",
    explanation: "整數部分 `1111011₂ = 64+32+16+8+2+1 = 123`；小數部分 `.101₂ = 1×0.5 + 0×0.25 + 1×0.125 = 0.625`。合併為 `123.625`。",
    keyPoint: ".101₂ = 0.5 + 0.125 = 0.625 → 123.625。"
  },
  {
    id: 34, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "多媒體｜影格率 FPS 與流暢度",
    question: "（原卷第 84 題）某一電腦動畫的畫面 (frames) 以每張畫面顯示多久的時間播放時，看起來最不順暢、最慢？",
    options: { A: "1/45 sec", B: "1/35 sec", C: "1/25 sec", D: "1/10 sec" },
    answer: "D",
    explanation: "每張畫面停留 `1/10 秒` 代表每秒僅播放 **10 張畫面（10 FPS）**，遠低於人眼視覺暫留流暢門檻（24~30 FPS），因此看起來最卡頓不順暢。",
    keyPoint: "每張 1/10 秒＝10 FPS（影格率最低、最不流暢）。"
  },
  {
    id: 35, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜TCP/UDP Checksum 計算",
    question: "（原卷第 85 題）UDP 和 TCP 都使用 1 補數來運算其檢查和。已知有三個 8 bits 資料：0010 0011, 0100 1110, 0101 0100。這三個資料總和之 1 補數為何？",
    options: { A: "1000 0101", B: "1000 0110", C: "0011 1010", D: "1100 0101" },
    answer: "C",
    explanation: "轉十進位相加最快：`0010 0011₂ = 35`、`0100 1110₂ = 78`、`0101 0100₂ = 84`。總和 `35 + 78 + 84 = 197 = 1100 0101₂`（未超過 255，無進位回捲）。取 1 補數（0、1 全部反轉）得 **`0011 1010`**。",
    keyPoint: "35 + 78 + 84 = 197 = 1100 0101₂ → 反轉取 1 補數得 0011 1010。"
  },
  {
    id: 36, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "雲端運算｜PaaS 服務模式",
    question: "（原卷第 86 題）提供軟體開發工具、資料庫管理、商務分析與系統安全性等，屬於雲端運算何種服務模式？",
    options: { A: "DaaS", B: "IaaS", C: "PaaS", D: "SaaS" },
    answer: "C",
    explanation: "提供開發工具、執行環境與資料庫管理平台供開發者建置應用程式，屬於 **PaaS（Platform as a Service）**。",
    keyPoint: "開發工具＋資料庫管理平台 → PaaS。"
  },
  {
    id: 37, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "程式設計｜C 語言趣味運算子 `-->`",
    question: "（原卷第 87 題）下列程式碼的輸出為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int main() {
    int i = 8;
    while (i --> 0)
        printf("%d ", i);
    return 0;
}`,
    options: {
      A: "8 7 6 5 4 3 2 1 0",
      B: "7 6 5 4 3 2 1 0",
      C: "8 7 6 5 4 3 2 1",
      D: "0 1 2 3 4 5 6 7"
    },
    answer: "B",
    explanation: "`i --> 0` 並不是特殊箭頭運算子，而是 `(i--) > 0`！先拿目前 `i` 與 `0` 比較，立刻將 `i` 減 1 後才進迴圈印出：當 `i=8` 時 8>0 成立、減 1 印 `7`……最後 `i=1` 時 1>0 成立、減 1 印 `0`，接著 `i=0` 不大於 0 結束。故輸出 `7 6 5 4 3 2 1 0`。",
    keyPoint: "C 語言經典彩蛋：`while (i --> 0)` 等同於 `while ((i--) > 0)` → 輸出 7 6 5 4 3 2 1 0。"
  },
  {
    id: 38, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "物件導向｜封裝目的",
    question: "（原卷第 88 題）在物件導向程式設計中，封裝 (Encapsulation) 的主要目的為何？",
    options: { A: "增加程式執行速度", B: "隱藏內部實作細節", C: "使所有類別皆可繼承", D: "強制使用多型" },
    answer: "B",
    explanation: "封裝透過存取權限控制（如 private）隱藏類別內部實作細節，僅對外公開安全介面（public methods），保護資料完整性並降低耦合。",
    keyPoint: "封裝核心目的＝資料保護與隱藏內部實作細節。"
  },
  {
    id: 39, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "資訊安全｜非對稱式加密演算法",
    question: "（原卷第 89 題）下列哪一項最適合作為非對稱式加密演算法？",
    options: { A: "AES", B: "DES", C: "RSA", D: "MD5" },
    answer: "C",
    explanation: "RSA 為經典非對稱加密（公私鑰）；AES、DES 為對稱加密；MD5 為單向雜湊函數。",
    keyPoint: "非對稱＝RSA/ECC；對稱＝AES/DES；雜湊＝MD5/SHA-256。"
  },
  {
    id: 40, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "程式設計｜Python 串列別名參照",
    question: "（原卷第 90 題）下面 Python 程式碼的輸出為何？",
    codeLang: "python",
    code: `x = [1, 2, 3]
y = x
y.append(4)
print(x)`,
    options: { A: "[1, 2, 3]", B: "[1, 2, 3, 4]", C: "[1, 2]", D: "None" },
    answer: "B",
    explanation: "`y = x` 不會複製串列，而是讓 `y` 與 `x` 指向同一個記憶體中的串列物件（別名參照）。因此 `y.append(4)` 也會同步反映在 `x` 上，輸出 `[1, 2, 3, 4]`。",
    keyPoint: "y = x 共用同一串列物件，改 y 等同改 x → [1, 2, 3, 4]。"
  },
  {
    id: 41, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "數位邏輯｜八進位轉十六進位",
    question: "（原卷第 91 題）下列何者為八進位制 126 的十六進位表示法？",
    options: { A: "56", B: "57", C: "59", D: "5B" },
    answer: "A",
    explanation: "`126₈` 轉二進位（每碼 3 位）= `001 010 110₂`；從右每 4 位一組轉十六進位：`0101 | 0110` = **`56₁₆`**。",
    keyPoint: "126₈ = 0101 0110₂ = 56₁₆。"
  },
  {
    id: 42, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜電子郵件協定 SMTP",
    question: "（原卷第 92 題）對外寄送電子郵件時所使用的通訊協定為何？",
    options: { A: "FTP", B: "POP", C: "SMTP", D: "IMAP" },
    answer: "C",
    explanation: "寄信使用 **SMTP**（Simple Mail Transfer Protocol）；收信使用 POP3 或 IMAP。",
    keyPoint: "寄信＝SMTP；收信＝POP3 / IMAP。"
  },
  {
    id: 43, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "演算法｜二元搜尋前提條件",
    question: "（原卷第 93 題）二元搜尋 (Binary Search) 適用於？",
    options: { A: "任意順序資料", B: "雜湊表", C: "已排序資料", D: "動態陣列" },
    answer: "C",
    explanation: "二元搜尋必須在「已排序」的資料上才能依中位元素大小決定捨棄左半或右半區間。",
    keyPoint: "二元搜尋必要前提＝已排序資料。"
  },
  {
    id: 44, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "演算法｜三重迴圈時間複雜度",
    question: "（原卷第 94 題）以下演算法區塊之時間複雜度為何？（註：精確緊確界為 Θ(n² log₂ n)，在原卷四選項中以滿足大 O 上界之 O(n³) 為合法上界）",
    codeLang: "java",
    code: `for (int i = 1; i < n; i++)
    for (int j = 0; j < i; j++)
        for (int k = n; k > 0; k = k/2)
            System.out.println(i + " " + j + " " + k);`,
    options: { A: "O(n³)", B: "O(n³ log₂ n)", C: "O(n log₂ n)", D: "O(n²)" },
    answer: "A",
    explanation: "外兩層迴圈執行 `1 + 2 + ... + (n−1) = Θ(n²)` 次；最內層 `k = k / 2` 執行 `Θ(log₂ n)` 次，故精確複雜度為 `Θ(n² log₂ n)`。原題四選項疑漏印 `O(n² log₂ n)`，在 Big-O 上界定義下 `n² log₂ n = O(n³)`（C 與 D 皆小於實際複雜度不成立），故四選項中最精確之合法上界為 (A) O(n³)。",
    keyPoint: "精確複雜度＝Θ(n² log₂ n)（外兩層 n² × 內層 log₂ n）；本題選項中最小合法上界為 O(n³)。"
  },
  {
    id: 45, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "新興科技｜邊緣運算概念",
    question: "（原卷第 95 題）下列何者最符合邊緣運算 (Edge Computing) 的概念？",
    options: {
      A: "所有資料皆送往雲端集中處理",
      B: "僅能在大型資料中心執行",
      C: "將資料處理移至接近資料來源的位置",
      D: "完全取代雲端運算"
    },
    answer: "C",
    explanation: "邊緣運算在靠近終端感測器與資料來源端就近運算，以降低延遲與節省頻寬，與雲端運算屬互補協作而非完全取代。",
    keyPoint: "邊緣運算＝資料處理移至接近資料來源端（低延遲、省頻寬）。"
  },
  {
    id: 46, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "程式設計｜Python 遞迴加總",
    question: "（原卷第 96 題）以下 Python 遞迴函式 f(2) 的回傳值為？",
    codeLang: "python",
    code: `def f(n):
    if n == 0:
        return 0
    return n + f(n-1)`,
    options: { A: "0", B: "1", C: "3", D: "4" },
    answer: "C",
    explanation: "`f(2) = 2 + f(1) = 2 + 1 + f(0) = 2 + 1 + 0 = 3`。",
    keyPoint: "f(2) = 2 + 1 + 0 = 3。"
  },
  {
    id: 47, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "人工智慧｜模型微調 Fine-tuning",
    question: "（原卷第 97 題）在 AI 模型訓練中，微調 (Fine-tuning) 是指？",
    options: {
      A: "完全重新設計硬體設備",
      B: "使用少量特定資料進一步調整既有模型",
      C: "刪除所有訓練資料",
      D: "將模型轉換成資料庫"
    },
    answer: "B",
    explanation: "微調（Fine-tuning）是在已完成大規模預訓練（Pre-training）的基礎模型上，使用少量特定領域或任務資料繼續訓練以調整權重，使其更擅長特定專業任務。",
    keyPoint: "Fine-tuning＝以特定領域少量資料進一步調整預訓練模型權重。"
  },
  {
    id: 48, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "電腦網路｜DNS 功能",
    question: "（原卷第 98 題）在電腦網路中，DNS 的主要功能為何？",
    options: { A: "分配 IP 位址", B: "加密網路封包", C: "將網域名稱轉換為 IP 位址", D: "管理電子郵件傳輸" },
    answer: "C",
    explanation: "DNS（Domain Name System）負責將人類易讀的網域名稱（如 www.edu.tw）解析為機器通訊所需的 IP 位址。（分配 IP 位址為 DHCP。）",
    keyPoint: "DNS＝網域名稱轉 IP；DHCP＝自動分配 IP。"
  },
  {
    id: 49, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "人工智慧｜檢索增強生成 RAG",
    question: "（原卷第 99 題）在生成式 AI 應用中，RAG (Retrieval-Augmented Generation) 技術的主要目的為何？",
    options: {
      A: "降低顯示卡耗電量",
      B: "結合外部知識檢索提升回答正確性",
      C: "壓縮影像檔案大小",
      D: "加速鍵盤輸入速度"
    },
    answer: "B",
    explanation: "RAG 在 LLM 生成回答前，先從外部最新或專屬知識庫檢索相關文件段落作為參考上下文，大幅提升事實正確性、時效性並降低幻覺。",
    keyPoint: "RAG＝先檢索外部知識再生成回答 → 提升正確性、降低幻覺。"
  },
  {
    id: 50, section: "cs", sectionName: "桃園市資訊科技科", points: 2,
    topic: "人工智慧｜模型量化 Model Quantization",
    question: "（原卷第 100 題）在 AI 推論部署中，模型量化 (Model Quantization) 的主要目的為何？",
    options: {
      A: "增加模型參數",
      B: "降低模型精度以減少計算與記憶體需求",
      C: "提升訓練資料品質",
      D: "增加網路延遲"
    },
    answer: "B",
    explanation: "模型量化是將原本高精度浮點權重（如 FP32 / FP16）轉換為較低位元數值（如 INT8 / INT4），以些微精度折衷換取大幅降低記憶體佔用（VRAM）並加速邊緣／本地端推論速度。",
    keyPoint: "Model Quantization（量化）＝FP32/16 轉 INT8/INT4 → 降記憶體與加速推論。"
  }
];
