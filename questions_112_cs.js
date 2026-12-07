window.CS_112_QUESTIONS = [
  {
    id: 41, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "雲端運算｜SaaS 服務模式",
    question: "Google 所提供 Coogle（註：原題應指 Coggle 心智圖／Google 雲端應用服務）是屬於哪種雲端的服務模式？",
    options: { A: "DaaS", B: "IaaS", C: "PaaS", D: "SaaS" },
    answer: "D",
    explanation: "透過瀏覽器即可直接使用的線上應用工具（如 Coggle 線上心智圖、Google Docs 等）皆屬於「軟體即服務」（SaaS, Software as a Service）。",
    keyPoint: "免安裝、打開瀏覽器直接使用的線上軟體服務 → SaaS。"
  },
  {
    id: 42, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位教學｜WSQRI 自主學習策略",
    question: "在自主學習計畫實施教學中常用 WSQ、WSQA、WSQRI 學習策略或學習單，下列關於 WSQRI 描述何者有誤？",
    options: {
      A: "S 代表 summary，如以心智圖來摘要學習內容",
      B: "Q 代表 question，如對於教學內容提問",
      C: "R 代表 response，如回應相關問題",
      D: "I 代表 interaction，如以分享解題成果之方式進行互動"
    },
    answer: "C",
    explanation: "在自主學習 WSQRI 策略中：W = Watch（觀看影片）、S = Summary（摘要重點）、Q = Question（提出問題）、R = Reflection（反思／省思，而非 Response）、I = Interaction（互動討論）。故 (C) 有誤。",
    keyPoint: "WSQRI：Watch 觀看、Summary 摘要、Question 提問、Reflection 反思、Interaction 互動。"
  },
  {
    id: 43, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "新興科技｜元宇宙 Metaverse",
    question: "關於元宇宙（metaverse）技術之描述，下列何者有誤？",
    options: {
      A: "元宇宙會結合 VR/AR、AI、5G、Block Chain 等技術",
      B: "元宇宙是平行於現實世界的虛擬數位世界，提供給人類以虛擬身份深度參與互動",
      C: "元宇宙提供深度感官體驗，具有情境化學習（situated learning）價值",
      D: "元宇宙源自於元/後設認知（meta cognition）理論"
    },
    answer: "D",
    explanation: "「Metaverse（元宇宙）」一詞源自 1992 年美國作家 Neal Stephenson 的科幻小說《潰雪（Snow Crash）》，由 Meta（超越）與 Universe（宇宙）組合而成，並非源自心理學的「後設認知（metacognition）」理論。故 (D) 有誤。",
    keyPoint: "Metaverse 源自科幻小說《Snow Crash》（超越宇宙），與後設認知理論無關。"
  },
  {
    id: 44, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜電腦病毒感染對象",
    question: "下列哪一種類型檔案或磁區，不是電腦病毒想感染的對象？",
    options: {
      A: "MS-Word 的 .doc",
      B: "記事本的 .txt",
      C: "MS-Excel 的 .xls",
      D: "硬碟的啟動磁區（Boot sector）"
    },
    answer: "B",
    explanation: "`.doc` 與 `.xls` 可能夾帶巨集病毒（Macro Virus），硬碟啟動磁區可能感染開機型病毒（Boot Sector Virus）；純文字檔 `.txt` 僅儲存字元資料、不含可執行程式碼或巨集，因此不是病毒感染執行的對象。",
    keyPoint: "純文字檔 .txt 不具執行碼或巨集，不會成為病毒感染寄生的對象。"
  },
  {
    id: 45, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "網頁設計｜HTML 下拉式選單標籤",
    question: "關於網頁顯示結果（下拉式選單），空白處應填入下列哪一 HTML 標籤？",
    codeLang: "html",
    code: `北市資訊教育重點
<_____________ name="edu" id="ict">
    <option value="ML">Mobile learning</option>
    <option value="ST">STEAM</option>
    <option value="WSQ">CT</option>
    <option value="POEC">四學</option>
</_____________>`,
    options: { A: "li", B: "ul", C: "select", D: "input" },
    answer: "C",
    explanation: "HTML 表單中建立下拉式選單（Dropdown List）須使用 `<select>...</select>` 標籤包住內部的多個 `<option>` 選項。",
    keyPoint: "HTML 下拉式選單＝<select> 搭配 <option>。"
  },
  {
    id: 46, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜霍夫曼編碼 Huffman Code",
    question: "Huffman code 是依字元出現頻率來編碼，若字元出現頻率為 A:10、B:20、C:80、D:40、E:50，則其編碼結果，下列何者正確？",
    options: {
      A: "B 字元之碼為 1011",
      B: "C 字元之碼為 11",
      C: "D 字元之碼為 1110",
      D: "E 字元之碼為 10"
    },
    answer: "D",
    explanation: "建構霍夫曼樹（依序合併最小兩個節點）：\n1. A(10)+B(20) = 30\n2. 30+D(40) = 70\n3. E(50)+70 = 120\n4. C(80)+120 = 200。\n檢視各字元深度（編碼位元長度）：C 為 1 位元（0 或 1）、E 為 2 位元（如 `10`）、D 為 3 位元、A 與 B 為 4 位元（但若 E=10 則 70=11，B 必以 11 開頭而非 1011）。唯一長度與編碼皆吻合的是 (D) E 字元之碼為 10（2 位元）。",
    keyPoint: "先算霍夫曼樹各字元深度（位元數）：C=1 位元、E=2 位元、D=3 位元、A/B=4 位元，即可秒殺！"
  },
  {
    id: 47, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜對稱加密 AES vs DES",
    question: "關於 AES 及 DES 二項加密技術，下列何者有誤？",
    options: {
      A: "DES 將明文分成兩半，再進一步處理",
      B: "AES 以整塊進行處理，生成密文",
      C: "DES 處理較慢，但比較安全",
      D: "DES 金鑰長度為 56 bits，AES 金鑰長度則有 128、192、256 bits"
    },
    answer: "C",
    explanation: "DES 僅使用 56 位元金鑰，現代電腦已能輕易暴力破解，早已被淘汰；AES（128/192/256 bits）不僅「更安全」且在軟硬體上的運算效率「更快」。故 (C) 說 DES 比較安全完全錯誤。",
    keyPoint: "AES 全面取代 DES：金鑰更長（128/192/256 bits）、安全性更高、效能更快。"
  },
  {
    id: 48, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜身份驗證方式",
    question: "以指紋進行使用者身份識別，目的在確認是否為合法系統使用者，它是屬於哪一種驗證方法？",
    options: { A: "證件驗證", B: "通行密碼驗證", C: "影像分析驗證", D: "生物特性驗證" },
    answer: "D",
    explanation: "利用人體獨一無二的生理或行為特徵（指紋、虹膜、臉部、聲紋）進行身份鑑別，稱為「生物特性驗證（Biometric Authentication）」。",
    keyPoint: "指紋、臉部、虹膜識別 → 生物特性驗證（Something you are）。"
  },
  {
    id: 49, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "運算思維｜抽象化 Abstraction",
    question: "能理解文字與圖示之關係、能從問題中擷取出關鍵重點，並運用適當的資料表示方法，最接近何種運算思維內涵？",
    options: {
      A: "歸納、一般化 (Generalization)",
      B: "演算法則 (Algorithm)",
      C: "評估分析 (Evaluation)",
      D: "抽象化 (Abstraction)"
    },
    answer: "D",
    explanation: "運算思維四大核心之一「抽象化（Abstraction）」是指忽略次要細節、從複雜問題中擷取關鍵重點，並用適當的模型或資料結構加以表示。",
    keyPoint: "忽略枝節、擷取關鍵重點並建立表示模型 → 抽象化（Abstraction）。"
  },
  {
    id: 50, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜ARP 位址解析協定",
    question: "用以轉換網路 IP 位址與 MAC 位址為下列哪一個協定？",
    options: { A: "HTTP", B: "FTP", C: "ARP", D: "SSH" },
    answer: "C",
    explanation: "ARP（Address Resolution Protocol，位址解析協定）負責在區域網路中將已知的網路層 IP 位址解析轉換成對應的資料連結層實體 MAC 位址。",
    keyPoint: "IP → MAC 位址轉換協定＝ARP。"
  },
  {
    id: 51, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜電子郵件安全標準 DKIM",
    question: "郵件收件伺服器會透過數位簽章驗證郵件真實可信，且在傳輸過程中未遭到偽造或竄改，屬於下列何種電子郵件標準？",
    options: { A: "SPF", B: "SSL", C: "SSH", D: "DKIM" },
    answer: "D",
    explanation: "電子郵件防偽三大標準：SPF（驗證寄件伺服器 IP 是否授權）、DKIM（DomainKeys Identified Mail，透過非對稱加密「數位簽章」驗證郵件來源真實性與內容未被竄改）、DMARC（結合 SPF 與 DKIM 制定驗證失敗處置政策）。",
    keyPoint: "郵件數位簽章防竄改 → DKIM；驗證寄件 IP 清單 → SPF。"
  },
  {
    id: 52, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資料結構｜二元樹前中後序追蹤",
    question: "如果二元樹之中序拜訪結果為 BDCAFE，前序拜訪結果為 BADCEF，則關於此二元樹之描述，下列何者有誤？",
    options: {
      A: "後序追蹤結果為 ACDEFB",
      B: "樹根（root）為 B",
      C: "此二元樹不是一棵平衡樹",
      D: "D 之子節點 (child node) 為 C"
    },
    answer: "A",
    explanation: "還原二元樹：\n1. 前序 `BADCEF` 第一個字 `B` 為樹根；中序 `BDCAFE` 中 `B` 左側為空，右側 `DCAFE` 全在 B 的右子樹。\n2. 前序剩 `ADCEF`，故 `A` 為 B 的右子節點；中序 `DCAFE` 中 `A` 左側為 `DC`、右側為 `FE`。\n3. 左子樹前序 `DC`、中序 `DC` → `D` 為根、`C` 為 D 的右子節點。\n4. 右子樹前序 `EF`、中序 `FE` → `E` 為根、`F` 為 E 的左子節點。\n因此正確的後序追蹤（左右根）為 `C D F E A B`，絕非 `ACDEFB`！故 (A) 有誤。",
    keyPoint: "前序找根、中序切左右；還原後得後序為 C D F E A B。"
  },
  {
    id: 53, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Java 陣列與迴圈",
    question: "追蹤下列程式碼，該執行結果顯示為何？",
    codeLang: "java",
    code: `int [] p=new int[10];
int [] q=new int[10];
int m=9, n=0, tp2;
while (m>=0) {
    p[m]=3*m;
    q[m]=5+m;
    m--;
}
tp2=p[2]+q[2];
System.out.println(tp2);`,
    options: { A: "9", B: "13", C: "17", D: "22" },
    answer: "B",
    explanation: "迴圈將 `m = 9` 遞減至 `0` 填入陣列：當 `m = 2` 時，`p[2] = 3 * 2 = 6`，`q[2] = 5 + 2 = 7`。故 `tp2 = p[2] + q[2] = 6 + 7 = 13`。",
    keyPoint: "直接代入索引 m = 2：p[2]=3×2=6，q[2]=5+2=7，總和 13。"
  },
  {
    id: 54, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊教育｜ChatGPT 應用於程式教學",
    question: "關於 ChatGPT 應用於程式教育，下列何者有誤？",
    options: {
      A: "將 Scratch 程式檔案 (.sb3) 傳給 ChatGPT 協助 debug",
      B: "對於同一問題，請 ChatGPT 產生 C、Python、Java 等程式語言根源程式 (source codes)，以利於比較",
      C: "ChatGPT 會撰寫 Scratch 程式設計演算過程",
      D: "ChatGPT 撰寫多元程式解題方法，如由 BMI 判斷體位"
    },
    answer: "A",
    explanation: "在 112 年（2023 年）ChatGPT 命題時空下，ChatGPT 為純文字對話介面，無法直接上傳並解析 Scratch 的二進位壓縮專案檔（`.sb3`）進行除錯。(B)(C)(D) 皆為文字型程式輔助應用，故選 (A)。",
    keyPoint: "112 年考點：.sb3 為壓縮封裝檔，非純文字程式碼，當年無法直接傳給文字版 ChatGPT 除錯。"
  },
  {
    id: 55, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Scratch 清單與迴圈追蹤",
    question: "追蹤 Scratch 程式碼及二 List a1、b1（初始皆空）：設 x=1, y=4, z=1；重複 10 次【將 (x mod y) 插入 a1 的第 x 項；x 設為 x+1】；再重複 10 次【將 a1 的第 (x−1) 項加到 b1；x 設為 x−1】；最後說出 b1 的第 (x+4) 項。貓咪會說出內容為何？",
    codeLang: "text",
    code: `delete all of a1; delete all of b1
set x to 1; set y to 4; set z to 1
repeat 10:
    insert (x mod y) at x of a1
    set x to x + 1
repeat 10:
    add (item (x - 1) of a1) to b1
    set x to x - 1
say (item (x + 4) of b1) for 5 seconds`,
    options: { A: "0", B: "1", C: "2", D: "3" },
    answer: "C",
    explanation: "1. 第一個迴圈 x 從 1 跑到 10，將 `x mod 4` 依序存入 `a1`：\n   `a1 = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2]`（迴圈結束後 `x = 11`）。\n2. 第二個迴圈從 `x - 1 = 10` 倒序取 `a1` 放入 `b1`，相當於把 `a1` 反轉：\n   `b1 = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1]`（迴圈結束後 `x = 1`）。\n3. 最後輸出 `b1` 的第 `x + 4 = 1 + 4 = 5` 項（Scratch 索引從 1 起算）：第 5 項為 `2`。故選 (C)。",
    keyPoint: "Scratch 清單索引從 1 起算：a1=[1,2,3,0,1,2,3,0,1,2]，反轉成 b1=[2,1,0,3,2,...]，第 5 項為 2。"
  },
  {
    id: 56, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "計算機結構｜RISC 與 CISC 比較",
    question: "關於精簡指令集電腦 (RISC) 與複雜指令集電腦 (CISC) 比較，下列何者有誤？",
    options: {
      A: "RISC 對於主記憶體只提供 load、store 處理",
      B: "CISC 各類型指令長度相同",
      C: "RISC 之定址模式較多",
      D: "CISC 提供基本指令與複雜指令"
    },
    answer: "C",
    explanation: "依官方標準答案為 (C)：RISC（精簡指令集）為了簡化硬體解碼與利於管線化，其「定址模式較少」、指令長度固定且僅以 Load/Store 存取記憶體；反而是 CISC 定址模式較多且指令長度可變（註：選項 B「CISC 指令長度相同」在學理上亦有爭議，但本題官方標準答案維持為 C）。",
    keyPoint: "RISC：指令精簡、長度固定、定址模式少、Load/Store 架構；CISC：指令多樣、長度可變、定址模式多。"
  },
  {
    id: 57, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Java 條件判斷追蹤",
    question: "追蹤下列程式，該程式印出內容為？",
    codeLang: "java",
    code: `int d=5, t=7, f=6, z=0;
if(t>f) {
    d++;
    if (d!=z)
        z+=6;
    else
        z=(z+d)/3;
}
else
    z=++t%f+z;
System.out.println(z);`,
    options: { A: "5", B: "6", C: "7", D: "8" },
    answer: "B",
    explanation: "初始 `d=5, t=7, f=6, z=0`。判斷 `t > f`（7 > 6 為真）進入 if 區塊：`d++` 使 `d = 6`；接著判斷 `d != z`（6 != 0 為真），執行 `z += 6` 使 `z = 6`。最後印出 `6`。",
    keyPoint: "7>6 成立 → d=6 → 6!=0 成立 → z=0+6=6。"
  },
  {
    id: 58, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位邏輯｜1 位元半減器",
    question: "假設 ^、&、|、! 分別代表 xor、and、or、not 邏輯符號，在設計 1 位元 (1 bit) 減法器中，x 為被減數，y 為減數，輸出 D 為差值，B 為借位，下列何者正確？",
    options: {
      A: "D = x ^ y　　B = x | y",
      B: "D = x ^ y　　B = (!x) & y",
      C: "D = !(x ^ y)　　B = x | y",
      D: "D = x & y　　B = (!x) | y"
    },
    answer: "B",
    explanation: "1 位元半減器（x − y）真值表：0−0→D=0,B=0；0−1→D=1,B=1（唯一需借位的情況：x=0 且 y=1）；1−0→D=1,B=0；1−1→D=0,B=0。因此差值 `D = x XOR y`（`x ^ y`），借位 `B = (NOT x) AND y`（`(!x) & y`）。",
    keyPoint: "半減器（x−y）：差值 D = x ⊕ y；借位 B = x' · y（只有 0−1 需要借位）。"
  },
  {
    id: 59, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資料結構｜圖形搜尋 BFS 與 Queue",
    question: "以程式實作 Graph 之深度優先搜尋 (BFS)，主要採用資料結構為何？（註：原題中文誤植為深度優先，英文標註 BFS）",
    options: { A: "stack", B: "Linked-list", C: "BST", D: "Queue" },
    answer: "D",
    explanation: "廣度優先搜尋（BFS, Breadth-First Search）依層展開，使用先進先出的「佇列（Queue）」；深度優先搜尋（DFS）則使用後進先出的「堆疊（Stack）」。本題題幹英文標示 `(BFS)`，官方標準答案為 (D) Queue。",
    keyPoint: "BFS（廣度優先）→ Queue（佇列）；DFS（深度優先）→ Stack（堆疊）。"
  },
  {
    id: 60, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資料庫｜正規化 Normalization",
    question: "下列敘述何者是資料庫設計技術，用以減少資料庫中資料冗餘 (redundancy)，以增進資料的一致性？",
    options: { A: "正規化", B: "工業化", C: "迴歸化", D: "常態化" },
    answer: "A",
    explanation: "資料庫「正規化（Normalization，如 1NF、2NF、3NF、BCNF）」透過合理拆分資料表與主外鍵關聯，有效消除資料重複冗餘並避免新增、修改、刪除異常，進而確保資料一致性。",
    keyPoint: "減少資料庫資料冗餘、避免更新異常 → 正規化（Normalization）。"
  },
  {
    id: 61, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜社交工程 Social Engineering",
    question: "下列何者是利用人性弱點，應用簡單的溝通和欺騙技倆，以獲取帳號、通行碼、身分證號碼或其他機敏資料？",
    options: { A: "資安工程", B: "社交工程", C: "社交網絡", D: "人因工程" },
    answer: "B",
    explanation: "利用人的信任、恐懼、貪念或疏忽等人性弱點，透過偽裝、話術或釣魚信件誘騙機敏資訊的攻擊手法，稱為「社交工程（Social Engineering）」。",
    keyPoint: "利用人性弱點與欺騙話術套取機敏資料 → 社交工程。"
  },
  {
    id: 62, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊素養｜媒體識讀 5W1H",
    question: "現代科技的進步連帶媒體不實消息到處散播，下列哪一種作法較有可能讓你培養良好的媒體識讀能力？",
    options: {
      A: "多比較不同網路社群散播出來的懶人包",
      B: "將內容農場的文章都做反向解讀就對了",
      C: "少看業配新聞，只看廣告量較少的新聞媒體",
      D: "以「5W1H 思考法」來辨識網路資訊的正確性及安全性"
    },
    answer: "D",
    explanation: "培養媒體識讀能力應透過系統化查證（如 5W1H：Who 誰發布的、What 說了什麼、When 何時發生、Where 在哪發生、Why 發布動機為何、How 如何佐證）來檢視消息來源與真實性。",
    keyPoint: "媒體識讀查證工具：5W1H 思考法（來源、動機、時間地點、佐證資料）。"
  },
  {
    id: 63, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜流程圖符號",
    question: "下列哪一個符號在流程圖當中是用來表示「決策判斷」？",
    customGraphic: "q112_63_flowchart",
    options: { A: "半圓柱形（延遲 Delay）", B: "平行四邊形（輸入／輸出 I/O）", C: "菱形（決策判斷 Decision）", D: "梯形（手動操作 Manual Operation）" },
    answer: "C",
    explanation: "標準流程圖符號：橢圓／圓角矩形＝開始/結束、矩形＝處理程序、平行四邊形＝輸入/輸出、**菱形＝決策判斷（條件分支）**。",
    keyPoint: "流程圖決策判斷＝菱形；輸入輸出＝平行四邊形；處理＝矩形。"
  },
  {
    id: 64, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜結構化程式設計三要素",
    question: "良好的程式設計應該要具備結構化程式設計，下列哪一個選項並不是結構化程式設計定義的要素？",
    options: { A: "循序結構", B: "控制結構", C: "選擇結構", D: "重複結構" },
    answer: "B",
    explanation: "結構化程式設計（Structured Programming）定理指出，任何演算法皆可僅由三種基本結構組成：「循序結構（Sequence）」、「選擇結構（Selection）」與「重複結構（Iteration/Loop）」。「控制結構」是這些結構的統稱，而非三要素之一。",
    keyPoint: "結構化程式設計三要素：循序、選擇、重複。"
  },
  {
    id: 65, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊倫理｜創用 CC 授權標章",
    question: "在創用 CC 的六種授權條款中，下列那一個是「允許使用者重製、散布、傳輸著作，但不得為商業目的之使用，亦不得修改該著作，使用時必須按照著作人指定的方式表彰其姓名。」？",
    options: {
      A: "CC BY-NC-SA（姓名標示－非商業性－相同方式分享）",
      B: "CC BY-ND（姓名標示－禁止改作）",
      C: "CC BY-NC-ND（姓名標示－非商業性－禁止改作）",
      D: "CC BY-SA（姓名標示－相同方式分享）"
    },
    answer: "C",
    explanation: "對照題意條件：表彰姓名＝`BY`、不得商業使用＝`NC`、不得修改著作＝`ND`（禁止改作）。組合起來即為 `CC BY-NC-ND`，對應選項 (C)。",
    keyPoint: "BY（姓名標示）＋ NC（非商業性）＋ ND（禁止改作）＝CC BY-NC-ND（最嚴格條款）。"
  },
  {
    id: 66, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Python 型態轉換 int()",
    question: "觀察以下 Python 程式碼，若程式本身沒有出錯，則執行之後的結果為何？",
    codeLang: "python",
    code: `a=4.5
b=4.6
c=int(a)+int(b)
print("result={0},{1}".format(int(a+b),c))`,
    options: { A: "result=9,9", B: "result=9,10", C: "result=8,9", D: "result=9,8" },
    answer: "D",
    explanation: "`int()` 對正浮點數採「無條件捨去小數」：`int(4.5) = 4`、`int(4.6) = 4`，故 `c = 4 + 4 = 8`。而 `a + b = 9.1`，`int(9.1) = 9`。依序填入 `{0},{1}` 輸出 `result=9,8`。",
    keyPoint: "int() 為無條件捨去（非四捨五入）：int(4.5)+int(4.6)=8，int(4.5+4.6)=int(9.1)=9。"
  },
  {
    id: 67, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜插入排序法追蹤",
    question: "已知一組尚未排序的數據為：4, 1, 2, 5, 3。觀察以下數據間順序產生的變化，研判該數據採用了哪一種排序演算法？\n4,1,2,5,3 → 1,4,2,5,3 → 1,2,4,5,3 → 1,2,3,4,5",
    options: { A: "Selection sort", B: "Insertion sort", C: "Merge sort", D: "Quick sort" },
    answer: "B",
    explanation: "觀察每一步驟：第 1 步把 `1` 插入 `4` 前面 → `[1,4], 2, 5, 3`；第 2 步把 `2` 插入 `[1,4]` 中間 → `[1,2,4], 5, 3`；第 3 步 `5` 已在正確位置 → `[1,2,4,5], 3`；第 4 步把 `3` 插入 `[1,2,4,5]` 中間 → `[1,2,3,4,5]`。完全符合「插入排序法（Insertion Sort）」逐步將元素插入前方已排序區間的特徵。",
    keyPoint: "前方已排序區間逐步擴大、新元素插入對應位置 → Insertion Sort（插入排序）。"
  },
  {
    id: 68, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位邏輯｜二、八、十、十六進位運算",
    question: "已知 bin(010111)=dec(23), hex(17)=dec(23), oct(27)=dec(23)，請判斷下列敘述何者正確？",
    options: {
      A: "bin(111)+hex(2)=dec(13)",
      B: "dec(10)-bin(111)=oct(2)",
      C: "hex(10)+bin(11)=oct(23)",
      D: "oct(33)-dec(10)=hex(10)"
    },
    answer: "C",
    explanation: "全部轉成十進位驗算：\n(A) 7 + 2 = 9 ≠ 13\n(B) 10 − 7 = 3 ≠ 2\n(C) `hex(10)` = 16、`bin(11)` = 3，16 + 3 = 19；而 `oct(23)` = 2×8 + 3 = 19，左右相等！\n(D) `oct(33)` = 27，27 − 10 = 17 ≠ `hex(10)`(16)。故選 (C)。",
    keyPoint: "不同進位加減比較一律先轉十進位：hex(10)=16、bin(11)=3、oct(23)=19。"
  },
  {
    id: 69, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "人工智慧｜ChatGPT 特性",
    question: "下列有關 ChatGPT (Chat Generative Pre-trained Transformer) 的描述，何者是正確的？",
    options: {
      A: "透過監督學習產生模型讓機器人與使用者對話，回答相對應的問題",
      B: "現階段已能做到處理使用者正常文字對話，但還沒有撰寫或除錯電腦程式的能力",
      C: "基於網路共享與協助訓練的基礎，開發者會以免費且開源的形式持續開發後續版本",
      D: "能夠分析使用者輸入的內容回應並產生自然對話，甚至編寫出整段完整的文章"
    },
    answer: "D",
    explanation: "(A) 預訓練階段為自監督學習，微調結合監督與強化學習（RLHF）；(B) ChatGPT 具備撰寫與除錯程式碼能力；(C) ChatGPT（OpenAI）為閉源商業服務（非開源）；(D) 正確。",
    keyPoint: "ChatGPT 基於 Transformer 大型語言模型，可生成自然對話、文章與程式碼（屬閉源模型）。"
  },
  {
    id: 70, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜公有 IP vs 私有 IP",
    question: "要讓設備連接網際網路，就必須為其配置一組合法的 IP 位址，方可正常連結到網路上，下列哪一個選項的 IP 位址理論上是可以使用在對外的 IP 位址？",
    options: { A: "10.20.30.40", B: "8.7.6.5", C: "172.27.72.27", D: "192.168.192.168" },
    answer: "B",
    explanation: "私有 IP（不可直接對外路由）三大範圍：`10.x.x.x`（A 選項）、`172.16.x.x ~ 172.31.x.x`（C 選項 `172.27.72.27` 落在此範圍）、`192.168.x.x`（D 選項）。唯獨 (B) `8.7.6.5` 屬於合法公有 IP 位址。",
    keyPoint: "排除三大私有 IP（10.x、172.16–31.x、192.168.x），剩餘即公有 IP。"
  },
  {
    id: 71, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜Python 插入排序（由大到小）",
    question: "觀察以下程式碼，如果程式本身沒有出錯，則執行之後的結果為何？",
    codeLang: "python",
    code: `a = [4,8,1,5,2,7]

def myfun(a):
    for i in range(1,len(a)):
        j = i
        while j > 0 and a[j] > a[j-1]:
            a[j],a[j-1] = a[j-1],a[j]
            j += -1
myfun(a)
print(a)`,
    options: { A: "[1,2,4,5,7,8]", B: "[8,4,1,5,2,7]", C: "[7,2,5,1,8,4]", D: "[8,7,5,4,2,1]" },
    answer: "D",
    explanation: "觀察 `while j > 0 and a[j] > a[j-1]:` 條件：當右邊元素「大於」左邊元素時就往前交換，這是由大到小（降冪）的插入排序法！因此 `[4,8,1,5,2,7]` 排序後變成 `[8,7,5,4,2,1]`。",
    keyPoint: "看懂交換條件 a[j] > a[j-1] → 大的往前移 → 降冪排列 [8,7,5,4,2,1]。"
  },
  {
    id: 72, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Python 負索引與切片",
    question: "觀察以下程式碼，如果程式本身沒有出錯，則執行之後的結果為何？",
    codeLang: "python",
    code: `my_num = [-7,1,5,-4,2]
my_str = "XJH-GFE;S_YBU"
my_key=""
for i in my_num:
    my_key += my_str[i]
print(my_key, sum(my_num[1:2]))`,
    options: { A: "EJF_H 6", B: "GXGSJ 2", C: "EJG;H -1", D: "GJF-J 1" },
    answer: "A",
    explanation: "依官方標準答案為 (A)。\n檢視字串 `\"XJH-GFE;S_YBU\"`（長度 13，索引 0~12）：\n- `my_str[-7]` = `my_str[6]` = `'E'`\n- `my_str[1]` = `'J'`\n- `my_str[5]` = `'F'`\n- `my_str[-4]` = `my_str[9]` = `'_'`\n- `my_str[2]` = `'H'`\n組合成 `my_key = \"EJF_H\"`，四個選項中僅 (A) 開頭為 `EJF_H`！（註：原題 `sum(my_num[1:2])` 在 Python 實跑為 `1`，命題者疑誤算為 `my_num[1]+my_num[2]=1+5=6`，但憑前半段 `EJF_H` 即可唯一鎖定選項 A。）",
    keyPoint: "Python 負索引從尾端 -1 算起：[-7,1,5,-4,2] 對應 'EJF_H'，即可唯一選出 (A)。"
  },
  {
    id: 73, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Python 字串乘法與圖形列印",
    question: "觀察以下程式碼，如果程式本身沒有出錯，則執行之後的結果為何？",
    codeLang: "python",
    code: `x = 10
for i in range(1,x,2):
    print(" "*(5-int((i+1)/2)),"A"*i)`,
    options: {
      A: "靠左對齊的 5 層遞增三角形（1, 3, 5, 7, 9 個 A）",
      B: "靠右對齊的 5 層遞增三角形（1, 3, 5, 7, 9 個 A）",
      C: "置中對齊的 5 層正金字塔三角形（1, 3, 5, 7, 9 個 A）",
      D: "置中對齊的 5 層倒金字塔三角形（9, 7, 5, 3, 1 個 A）"
    },
    answer: "C",
    explanation: "`range(1, 10, 2)` 使 `i` 依序為 1, 3, 5, 7, 9（逐列增加 2 個 `A`）；前方空白數 `5 - int((i+1)/2)` 依序為 4, 3, 2, 1, 0（每列少 1 個空白、右側多 2 個 A，正好左右各擴張 1 格），因此印出「置中對齊的正三角形金字塔」。故選 (C)。",
    keyPoint: "左空白逐列少 1、A 數量逐列增 2（1,3,5,7,9）→ 置中正金字塔。"
  },
  {
    id: 74, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜二元搜尋最大比較次數",
    question: "若陣列 A 中，若含有 1023 筆資料，且已事先由小至大排序妥當，若要尋找此筆資料中的某一筆，試問以二元搜尋法最多需比較幾次？",
    options: { A: "8次", B: "9次", C: "10次", D: "11次" },
    answer: "D",
    explanation: "依臺北市 112 年官方公告標準答案為 (D) 11 次（註：學理上 1023 筆資料構成滿二元樹高度為 10，⌊log₂(1023)⌋ + 1 = 10 次即可找遍所有節點；若額外計入「找不到」終止判斷或採 ⌈log₂(1023)⌉ + 1 則為 11 次，本題官方標準答案採 D）。",
    keyPoint: "二元搜尋最多比較次數公式為 ⌊log₂N⌋ + 1（N=1023 學理為 10 次，但 112 北市官方答案卷給 D: 11 次，作答時須留意）。"
  },
  {
    id: 75, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "硬體與嵌入式｜I2C 傳輸介面",
    question: "下列對 I2C 的傳輸介面的介紹，哪一個是錯誤的？",
    options: {
      A: "是一種全雙工的傳輸介面",
      B: "一個開發板可以藉由 I2C 介面，同時連接多個支援 I2C 的感測器",
      C: "是屬於同步傳輸介面",
      D: "只使用兩條雙向開放洩極 (Open Drain) 傳輸線，分別為串列資料 (SDA) 線及串列時脈 (SCL) 線"
    },
    answer: "A",
    explanation: "I2C（Inter-Integrated Circuit）僅使用一條資料線（SDA）與一條時脈線（SCL），同一時間只能單向傳送或接收資料，因此屬於「半雙工（Half-duplex）」同步串列傳輸介面，而非全雙工（SPI 與 UART 才是全雙工）。故 (A) 錯誤。",
    keyPoint: "I2C＝兩線（SDA/SCL）、同步、半雙工、可接多裝置；SPI＝四線、同步、全雙工。"
  },
  {
    id: 76, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "新興科技｜物聯網 IoT",
    question: "下列有關物聯網的描述，哪一個描述是正確的？",
    options: {
      A: "簡稱 IoT，即 Internet of Technology，泛指一切透過資訊網路科技應用於網路的物品",
      B: "為確保傳輸效率，均採用 WiFi 或是藍芽等高速無線網路交換數據",
      C: "想維持物聯網上的數據正確與有效運作，讓後期養護的成本反而是物聯網的缺點",
      D: "智慧家電、我們身上的穿戴裝置或是遠端監控設備，均是物聯網的應用"
    },
    answer: "D",
    explanation: "(A) 錯，IoT 全名為 Internet of **Things**；(B) 錯，物聯網亦大量使用低功耗廣域網路（如 LoRa、NB-IoT、Zigbee）而非皆用高速 WiFi/藍牙；(D) 正確，智慧家電、穿戴式裝置與遠端監控皆是典型 IoT 應用。",
    keyPoint: "IoT＝Internet of Things（物聯網），常見應用包含智慧家電、穿戴裝置、智慧監控。"
  },
  {
    id: 77, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "人工智慧｜增強式學習 RL",
    question: "機器學習 (Machine Learning) 是人工智慧 (AI) 的分支……其中不需給機器任何的資料，讓機器直接從互動中去學習的方式稱之為何？",
    options: {
      A: "監督式學習 (Supervised Learning)",
      B: "非監督式學習 (Unsupervised Learning)",
      C: "增強式學習 (Reinforcement Learning)",
      D: "非增強式學習 (Unforcement Learning)"
    },
    answer: "C",
    explanation: "增強式學習（強化學習，Reinforcement Learning）不需事先準備大量標記資料集，而是讓代理人（Agent）在環境中不斷嘗試行動，依據環境回饋的獎勵（Reward）或懲罰（Penalty）從互動中自主學習最佳策略。",
    keyPoint: "透過與環境互動、依獎懲回饋學習策略 → 增強式／強化學習（Reinforcement Learning）。"
  },
  {
    id: 78, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "試算表｜Excel COUNTIF 函數",
    question: "如下截圖，關於 MS-Excel 儲存格函數或公式，下列何者正確？（C2:C11 為數學分數，J3 為 100~90 分人數，J4 為 89~80 分人數）",
    customGraphic: "q112_78_excel",
    options: {
      A: "J3 儲存格函數或公式為 = frquencyif($C$2:$C$11,\">=90\")",
      B: "J4 儲存格函數或公式為 =COUNTIF($C$2:$C$11,\">=80\")-J3",
      C: "J6 儲存格函數或公式為 = IF(\"<90\" and \">=80\",$C$2:$C$11)",
      D: "J7 儲存格函數或公式為 = frquency (C2: C11,\"<60\")"
    },
    answer: "B",
    explanation: "Excel 並無 `frquencyif` 函數（A 錯），`IF` 與 `FREQUENCY` 語法亦錯誤（C、D 錯且拼錯 frequency）。(B) `=COUNTIF($C$2:$C$11, \">=80\") - J3` 先統計大於等於 80 分的總人數，再扣除 90 分以上人數（J3），精準算出 80～89 分的人數，語法完全正確！",
    keyPoint: "區間人數計算技巧：COUNTIF(範圍, \">=80\") − COUNTIF(範圍, \">=90\")。"
  },
  {
    id: 79, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "區塊鏈｜加密貨幣特性",
    question: "有關現階段加密貨幣的描述，下列敘述何者是正確的？",
    options: {
      A: "每筆加密貨幣的交易成本不同，通常由區塊鏈的擁擠狀況而定，甚至可能高達數千美元",
      B: "加密貨幣都會儲存在個人的儲存裝置內，避免放在網路上遭受駭客入侵竊取",
      C: "透過演算法的方式取得加密貨幣，也就是所謂的挖礦，因此發行量不受限制",
      D: "加密貨幣的精神為去中心化，因此買賣加密貨幣都是透過區塊鏈進行，沒有銀行中心化交易所機制"
    },
    answer: "A",
    explanation: "(A) 正確，區塊鏈手續費（如 Gas Fee）會隨網路壅塞程度浮動，高峰期單筆手續費確實可能飆升；(B) 錯，許多用戶存放在線上熱錢包或交易所；(C) 錯，如比特幣總發行量固定上限為 2,100 萬枚；(D) 錯，實務上存在大量中心化交易所（CEX，如 Binance、Coinbase）。",
    keyPoint: "加密貨幣交易手續費（Gas Fee）隨區塊鏈擁擠程度浮動；比特幣有總量上限 2,100 萬枚。"
  },
  {
    id: 80, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資料結構｜後序轉前序與運算求值",
    question: "請將後序運算式表示的式子 752-*3/2+ 轉換為前序運算式，並求出正確運算值，以下何者正確？",
    options: {
      A: "前序運算式: +*7-52/32　　運算值: 10.5",
      B: "前序運算式: -*75/2+32　　運算值: 32.5",
      C: "前序運算式: +-*75/232　　運算值: 35.5",
      D: "前序運算式: +/*7-5232　　運算值: 9"
    },
    answer: "D",
    explanation: "用堆疊逐步解析後序式 `7 5 2 - * 3 / 2 +`：\n1. `5 2 -` → `(5 - 2) = 3`（前序 `-52`）\n2. `7 * 3` → `7 * (5 - 2) = 21`（前序 `*7-52`）\n3. `21 / 3` → `21 / 3 = 7`（前序 `/*7-523`）\n4. `7 + 2` → `7 + 2 = 9`（前序 `+/*7-5232`）。\n因此前序為 `+/*7-5232`，運算值為 `9`，選 (D)。",
    keyPoint: "752-*3/2+ 還原中序＝((7*(5-2))/3)+2 = (21/3)+2 = 9，前序＝+/*7-5232。"
  }
];
