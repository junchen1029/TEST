// 115 學年度 高雄市市立國民中學教師聯合甄選：資訊科技（50 題，每題 2 分，共 100 分）
// 題目來源：阿摩線上測驗（試卷 #141562）公開題目；標準答案與詳解由系統逐題推導驗證
window.KH_115_QUESTIONS = [
  {
    id: 1,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "資訊科技教學專業",
    question: "關於國中資訊科技教師的教學專業，下列哪一項最完整？",
    options: {
      A: "只需熟悉單一程式語言即可",
      B: "只需會使用教室設備即可",
      C: "應能理解課綱、引導學生運算思維、資訊倫理、合作共創與問題解決",
      D: "只需讓學生完成考卷即可"
    },
    answer: "C",
    explanation: "依據十二年國教（108 課綱）科技領域精神，國中資訊科技教師除專業知能外，應能理解課綱目標，透過專題與實作引導學生發展運算思維、資訊倫理、合作共創與系統化問題解決能力，而非僅止於單一工具操作或紙筆測驗。",
    keyPoint: "108 課綱資訊科技教學核心：運算思維、資訊倫理、合作共創、問題解決。"
  },
  {
    id: 2,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "時間複雜度",
    question: "Linear Search 在最壞情況下的時間複雜度為何？",
    options: {
      A: "O(1)",
      B: "O(log n)",
      C: "O(n)",
      D: "O(n²)"
    },
    answer: "C",
    explanation: "線性搜尋（Linear Search）從頭到尾逐一比對元素，最壞情況（目標位於最後一筆或不存在）需比對全部 n 筆資料，時間複雜度為 O(n)。",
    keyPoint: "Linear Search：最佳 O(1)、平均 O(n)、最壞 O(n)。"
  },
  {
    id: 3,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "資料庫正規化",
    question: "關於資料庫正規化 (Normalization)，下列何者最符合其目的？",
    options: {
      A: "降低資料冗餘與更新異常",
      B: "增加所有資料表的欄位數",
      C: "讓資料庫只能儲存文字",
      D: "強制所有資料不得查詢"
    },
    answer: "A",
    explanation: "資料庫正規化透過將資料表依功能相依性拆解至 1NF、2NF、3NF、BCNF 等形式，核心目的在於消除重複資料（降低資料冗餘）並避免新增、修改與刪除異常（Update/Insert/Delete Anomalies）。",
    keyPoint: "正規化兩大目標：降低冗餘、消除新增／修改／刪除異常。"
  },
  {
    id: 4,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "堆疊與佇列應用",
    question: "下列哪一項最不適合使用堆疊 (Stack) 解決？",
    options: {
      A: "函式呼叫追蹤",
      B: "括號匹配",
      C: "瀏覽器上一頁功能",
      D: "銀行叫號排隊系統"
    },
    answer: "D",
    explanation: "堆疊為後進先出（LIFO），適用於函式呼叫堆疊、括號匹配、瀏覽器上一頁與復原（Undo）。銀行叫號排隊遵循先到先服務（FIFO），應使用佇列（Queue）。",
    keyPoint: "Stack（LIFO）vs. Queue（FIFO，排隊／叫號／印表機緩衝）。"
  },
  {
    id: 5,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "生成式 AI 幻覺",
    question: "關於生成式 AI 的幻覺問題，下列敘述何者最正確？",
    options: {
      A: "幻覺是指 AI 模型因硬體過熱而停止運作",
      B: "幻覺是指 AI 產出看似合理但可能不正確或無根據的內容",
      C: "幻覺只會出現在影像生成，不會出現在文字生成",
      D: "幻覺代表 AI 具有人類意識"
    },
    answer: "B",
    explanation: "AI 幻覺（Hallucination）係因生成式模型依機率分布預測下一個詞元（Token），可能憑空捏造看似流暢合理、卻與事實不符或無出處依據的內容，文字與影像模型皆可能發生。",
    keyPoint: "AI 幻覺：看似合理但虛構或錯誤的輸出，需靠事實查核與 RAG 降低風險。"
  },
  {
    id: 6,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "機器學習資料集劃分",
    question: "在機器學習中，訓練集、驗證集與測試集的主要目的為何？",
    options: {
      A: "三者完全相同，只是名稱不同",
      B: "驗證集只用來儲存圖片，不參與模型評估",
      C: "測試集可以反覆用來調整模型參數",
      D: "訓練集用來訓練模型，驗證集用來調整模型，測試集用來評估最終泛化能力"
    },
    answer: "D",
    explanation: "訓練集（Training Set）用於學習模型權重；驗證集（Validation Set）用於調整超參數與挑選模型；測試集（Test Set）必須完全獨立且僅在最終評估模型的泛化能力，不可用於調參以免資料洩漏。",
    keyPoint: "Training 學參數、Validation 調超參數、Test 測最終泛化力。"
  },
  {
    id: 7,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "影像數位化計算",
    question: "一張圖片解析度為 200 × 100 像素，每個像素使用 RGB 三色，各色 8 bits，請問此圖片未壓縮大小為多少 bits？",
    options: {
      A: "160,000 bits",
      B: "240,000 bits",
      C: "480,000 bits",
      D: "640,000 bits"
    },
    answer: "C",
    explanation: "總像素數 = 200 × 100 = 20,000 像素；每像素色彩深度 = 3 × 8 = 24 bits。未壓縮總大小 = 20,000 × 24 = 480,000 bits（相當於 60,000 bytes）。",
    keyPoint: "未壓縮影像大小(bits) = 寬 × 高 × 每像素位元數(RGB 各 8 bits = 24 bits)。"
  },
  {
    id: 8,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "遞迴呼叫次數",
    question: "觀察下列程式，若計算 f(5)，函式 f 總共被呼叫幾次？包含第一次呼叫。",
    codeLang: "python",
    code: "def f(n):\n    if n <= 1:\n        return 1\n    return f(n - 1) + f(n - 2)\n\nprint(f(5))",
    options: {
      A: "9 次",
      B: "11 次",
      C: "15 次",
      D: "19 次"
    },
    answer: "C",
    explanation: "設 C(n) 為呼叫 f(n) 的總次數：C(0) = 1、C(1) = 1；C(n) = 1 + C(n-1) + C(n-2)。依序計算：C(2)=3、C(3)=5、C(4)=9、C(5)=1+9+5=15 次。",
    keyPoint: "雙分支遞迴呼叫數：C(n) = 1 + C(n-1) + C(n-2)，C(5) = 15。"
  },
  {
    id: 9,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "二補數與溢位",
    question: "使用 8-bit 二補數計算：01111111₂ + 00000001₂，下列何者正確？",
    options: {
      A: "結果為 10000000₂，代表 -128，且發生溢位",
      B: "結果為 10000000₂，代表 128，未發生溢位",
      C: "結果為 00000000₂，代表 0，且發生溢位",
      D: "結果為 11111111₂，代表 -1，未發生溢位"
    },
    answer: "A",
    explanation: "8-bit 二補數範圍為 -128 ~ +127。01111111₂ (+127) + 00000001₂ (+1) = 10000000₂（在二補數中代表 -128）。兩正數相加結果變為負數，超出 +127 上限，故發生溢位（Overflow）。",
    keyPoint: "正＋正得負，或負＋負得正，即發生有號數溢位。"
  },
  {
    id: 10,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "傳輸層協定 TCP vs UDP",
    question: "在網路模型中，TCP 相較於 UDP 的主要特性為何？",
    options: {
      A: "TCP 一定比 UDP 適合所有即時影音串流",
      B: "TCP 提供可靠傳輸與連線導向機制",
      C: "TCP 不需要 IP 位址",
      D: "TCP 只能在區域網路使用"
    },
    answer: "B",
    explanation: "TCP 具三方交握連線導向、確認重傳、順序控制與流量／壅塞控制，提供可靠傳輸；UDP 為無連線、低延遲，常較適合即時語音或低延遲串流。",
    keyPoint: "TCP＝連線導向、可靠傳輸；UDP＝無連線、低延遲。"
  },
  {
    id: 11,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "108 課綱科技素養",
    question: "依據 108 課綱，「科技素養」較完整的定義是下列哪一項？",
    options: {
      A: "理解應用反思科技與社會關係",
      B: "善用與檢視科技產品應用特性",
      C: "結合行動載具與課程學習能力",
      D: "科技與設計的程式邏輯分析"
    },
    answer: "A",
    explanation: "108 課綱科技領域強調培養學生的「科技素養」，涵蓋理解科技概念、正確應用科技工具解決問題，並能批判反思科技與個人、社會及環境間的互動關係。",
    keyPoint: "科技素養包含「理解、應用、反思」科技與社會之關係。"
  },
  {
    id: 12,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "個人化與適性化學習",
    question: "在數位學習中，「個人化學習」與「適性化學習」最大差異為何？",
    options: {
      A: "個人化主要結合 AI 功能",
      B: "適性化會依據個人化處理",
      C: "個人化重視學生自行學習運作",
      D: "適性化會依學習狀況即時調整"
    },
    answer: "D",
    explanation: "適性化學習（Adaptive Learning）的核心特色是系統依據學習者即時的答題表現、錯誤類型與掌握度，動態即時調整學習路徑、教材難度與提示回饋；個人化學習（Personalized Learning）則偏向配合學習者興趣、目標或步調進行整體客製。",
    keyPoint: "適性化學習關鍵字：依學習狀況「動態、即時調整」路徑與難度。"
  },
  {
    id: 13,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "API 概念",
    question: "API 最核心的功能是下列哪一項呢？",
    options: {
      A: "系統間交換資料與服務",
      B: "記憶體之間的結構轉換",
      C: "不同介面的畫面輸出",
      D: "資料庫連結設定應用"
    },
    answer: "A",
    explanation: "應用程式介面（API, Application Programming Interface）定義了軟體或系統之間溝通的規格與協定，讓不同系統能以標準化方式安全地交換資料與呼叫服務。",
    keyPoint: "API 是不同軟體／系統間交換資料與調用服務的標準介面。"
  },
  {
    id: 14,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "區塊鏈教育應用",
    question: "區塊鏈技術在教育上的潛在價值可為以下哪一項內容？",
    options: {
      A: "提高學生的成績查閱效果",
      B: "強化學生資料的完整結構",
      C: "提供較難竄改的學習驗證紀錄",
      D: "增加不同分數等級的處理"
    },
    answer: "C",
    explanation: "區塊鏈具備去中心化、雜湊串接與不可竄改（防偽可驗證）等特性，在教育上最具代表性的應用為數位學歷證書、微學分與學習歷程的防偽存證與跨校驗證。",
    keyPoint: "區塊鏈教育應用核心價值：防偽、不可竄改的學習與證書驗證紀錄。"
  },
  {
    id: 15,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "密碼學加密演算法",
    question: "下列何者屬於非對稱式加密演算法呢？",
    options: {
      A: "AES",
      B: "DES",
      C: "RSA",
      D: "Blowfish"
    },
    answer: "C",
    explanation: "RSA 使用一對公鑰與私鑰，屬於非對稱式加密演算法；AES、DES 與 Blowfish 皆為加解密使用同一把金鑰的對稱式加密演算法。",
    keyPoint: "非對稱式：RSA、ECC、ElGamal；對稱式：AES、DES、3DES、Blowfish。"
  },
  {
    id: 16,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "Python 遞迴追蹤",
    question: "請問以下 Python 程式碼輸出結果為何？",
    codeLang: "python",
    code: "def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 2)\n\nprint(f(5))",
    options: {
      A: "5",
      B: "15",
      C: "120",
      D: "發生無限遞迴"
    },
    answer: "B",
    explanation: "逐步展開：f(5) = 5 × f(3) = 5 × 3 × f(1) = 5 × 3 × 1 = 15（計算奇數雙階乘 5!!）。",
    keyPoint: "每次減 2 直到 n <= 1 回傳 1：5 × 3 × 1 = 15。"
  },
  {
    id: 17,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "教學評量",
    question: "下列何者最符合資訊科技的「形成性評量」精神？",
    options: {
      A: "學期末資訊科技整合能力測驗",
      B: "依學科主題進行科技能力檢視",
      C: "依教學過程持續進行評量修正",
      D: "依學生科技能力強化程式應用"
    },
    answer: "C",
    explanation: "形成性評量（Formative Assessment）是在教學進行過程中持續蒐集學生學習回饋，據以即時調整教學策略與協助學生修正迷思；(A) 學期末測驗屬總結性評量。",
    keyPoint: "形成性評量強調「教學歷程中持續回饋與修正」。"
  },
  {
    id: 18,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "演算法複雜度",
    question: "若演算法時間複雜度為 O(log n)，下列何者最符合呢？",
    options: {
      A: "線性搜尋",
      B: "二元搜尋",
      C: "泡沫排序",
      D: "選擇排序"
    },
    answer: "B",
    explanation: "二元搜尋（Binary Search）每次將搜尋範圍減半，時間複雜度為 O(log n)。線性搜尋為 O(n)，泡沫排序與選擇排序為 O(n²)。",
    keyPoint: "每次折半縮小規模 → O(log n)，代表演算法為二元搜尋。"
  },
  {
    id: 19,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "TCP/IP 四層架構",
    question: "在 TCP/IP 四層架構中，HTTP 協定屬於哪一層呢？",
    options: {
      A: "網路存取層",
      B: "網際網路層",
      C: "傳輸層",
      D: "應用層"
    },
    answer: "D",
    explanation: "HTTP（超文本傳輸協定）為網頁瀏覽器與伺服器之間的溝通協定，屬於 TCP/IP 四層架構中的應用層（Application Layer）。",
    keyPoint: "TCP/IP 應用層常見協定：HTTP/HTTPS、DNS、SMTP、FTP、SSH。"
  },
  {
    id: 20,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "網頁技術 DOM",
    question: "在網頁技術中，DOM 的主要功能為何呢？",
    options: {
      A: "管理資料庫",
      B: "建立網路連線",
      C: "表示與操作網頁文件結構",
      D: "壓縮圖片"
    },
    answer: "C",
    explanation: "DOM（Document Object Model，文件物件模型）將 HTML／XML 網頁文件解析為樹狀物件結構，讓 JavaScript 能動態讀取、修改內容、樣式與節點結構。",
    keyPoint: "DOM 將 HTML 轉為節點樹，供程式動態操作網頁內容與結構。"
  },
  {
    id: 21,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "AI 輔助程式教學反思",
    question: "某教師在科技課中安排學生利用 AI 工具自動生成完整程式碼，學生僅需修改介面即可完成作品。依據 108 課綱科技領域精神，下列何者是最適切的檢討？",
    options: {
      A: "學生已完成數位創作，符合科技素養需求",
      B: "教學已導入 AI 工具，符合新興科技趨勢",
      C: "學生缺乏問題分析與設計歷程，須注意運算思維培養",
      D: "程式作品能運作，已達成科技核心素養要求"
    },
    answer: "C",
    explanation: "108 課綱重視學生在解決問題過程中的「問題分解、演算法設計、除錯與反思」等運算思維歷程。若學生僅直接複製 AI 生成的完整程式而未參與邏輯分析與設計，將喪失核心能力培養。",
    keyPoint: "AI 融入資訊課不能取代學生的問題分析、邏輯設計與除錯歷程。"
  },
  {
    id: 22,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "雜湊表效能",
    question: "雜湊表 (Hash Table) 平均查詢效率接近 O(1)，但最壞情況可能退化為 O(n)。造成此現象的主要原因是什麼？",
    options: {
      A: "所有資料都已排序",
      B: "發生大量碰撞 (collision)",
      C: "Hash Table 無法儲存字串",
      D: "Hash Table 一定使用遞迴"
    },
    answer: "B",
    explanation: "當雜湊函數設計不良或負載因子過高時，大量鍵值對應到同一個桶位（發生嚴重雜湊碰撞），查詢時必須逐一比對同桶位鏈結或線性探測序列，導致時間複雜度退化為 O(n)。",
    keyPoint: "Hash Table 最壞 O(n) 的主因：大量雜湊碰撞（Collision）。"
  },
  {
    id: 23,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "磁碟陣列 RAID",
    question: "磁碟陣列 (RAID) 的哪一種設定可將資料分散寫入多顆硬碟以提升存取效能，但不具備容錯能力？",
    options: {
      A: "RAID 0",
      B: "RAID 1",
      C: "RAID 10",
      D: "以上皆具備容錯能力"
    },
    answer: "A",
    explanation: "RAID 0（Striping 等量分割）將資料分散寫入多顆硬碟，可顯著提升讀寫效能且空間利用率 100%，但任一顆硬碟損壞即導致全部資料遺失，無容錯能力。RAID 1（鏡像）與 RAID 10 皆具容錯能力。",
    keyPoint: "RAID 0：效能最高、空間 100%、無容錯；RAID 1：鏡像容錯、空間 50%。"
  },
  {
    id: 24,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "堆疊出棧順序",
    question: "給定一個堆疊及數字 1, 2, 3, 4，在經過任一順序的 4 個 Push 與 4 個 Pop 動作後，下列哪個輸出 (Pop) 數字順序不可能發生？",
    options: {
      A: "4, 3, 2, 1",
      B: "2, 1, 4, 3",
      C: "3, 4, 1, 2",
      D: "1, 2, 4, 3"
    },
    answer: "C",
    explanation: "欲先輸出 3，必先依序 Push 1, 2, 3 並 Pop 3，此時堆疊內由底至頂為 [1, 2]；接著 Push 4 並 Pop 4，堆疊仍為 [1, 2]（2 在頂端），下一步必先 Pop 2 才能 Pop 1，絕不可能先輸出 1 再輸出 2，故 (C) 不可能發生。",
    keyPoint: "堆疊合法出棧判別：任何已出棧數字 x 後面所有比 x 小的數字，必呈遞減順序。"
  },
  {
    id: 25,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "後量子密碼 PQC",
    question: "關於後量子密碼 (Post-Quantum Cryptography, PQC)，下列敘述何者最正確？",
    options: {
      A: "PQC 是指必須在量子電腦上執行的密碼技術",
      B: "PQC 是設計來抵抗量子攻擊、可在傳統電腦上實作的密碼演算法",
      C: "PQC 只用於圖片壓縮",
      D: "PQC 可以完全取代所有資安管理制度"
    },
    answer: "B",
    explanation: "後量子密碼（PQC）是基於晶格（Lattice）、雜湊等數學難題設計的新一代演算法，目標是抵抗未來量子電腦（如 Shor 演算法破解 RSA/ECC）的攻擊，且完全可在現有的傳統電腦與網路協定上運行。",
    keyPoint: "PQC 跑在「傳統電腦」上，用來抵抗「量子電腦」的破解攻擊。"
  },
  {
    id: 26,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "十六進位運算",
    question: "請問 (BCD)₁₆ + ( ______ )₁₆ = (FEA)₁₆，算式中應填入何數字？",
    options: {
      A: "41D",
      B: "3DB",
      C: "42D",
      D: "4CD"
    },
    answer: "A",
    explanation: "計算 (FEA)₁₆ - (BCD)₁₆：個位 A(10) - D(13) 不足，借 16 得 26 - 13 = 13 (D)；十位 E(14) 被借 1 剩 13，13 - C(12) = 1；百位 F(15) - B(11) = 4。結果為 (41D)₁₆。驗算：BCD + 41D = FEA。",
    keyPoint: "十六進位借位以 16 計：A=10、B=11、C=12、D=13、E=14、F=15。"
  },
  {
    id: 27,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "子網路與廣播位址",
    question: "給定網域 10.0.0.0 的遮罩 (Netmask) 為 255.255.96.160，請問該網段的廣播位址為何？",
    options: {
      A: "10.0.159.0",
      B: "10.0.96.160",
      C: "10.0.96.255",
      D: "10.0.159.95"
    },
    answer: "D",
    explanation: "廣播位址公式為：網路位址 OR (NOT 遮罩)，將主機位元（遮罩中為 0 的位元）全填為 1。對遮罩 255.255.96.160 取補數（各組 255 減之）：0.0.(255-96).(255-160) = 0.0.159.95。與 10.0.0.0 做位元 OR 得 10.0.159.95。",
    keyPoint: "Broadcast = Network_IP | (~Netmask)，即使非連續遮罩亦直接適用。"
  },
  {
    id: 28,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "環狀佇列 Circular Queue",
    question: "以下哪項是使用 Circular Queue 相較一般陣列 Queue 的主要優勢？",
    options: {
      A: "所有動作都只需要 O(log n)",
      B: "只需要一個指標紀錄 front 即可",
      C: "可避免大量搬移，提高空間利用率",
      D: "可以自動排序"
    },
    answer: "C",
    explanation: "一般線性陣列佇列在前端元素出列後會留下無法重複使用的空位（假溢位），若要回收空間就得搬移剩餘元素；環狀佇列透過取餘數 `(index + 1) % size` 讓尾端繞回前端，無須搬移即可重複利用空間。",
    keyPoint: "Circular Queue 解決陣列假溢位，避免 O(n) 元素搬移並提升空間利用率。"
  },
  {
    id: 29,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "邏輯推理與模運算",
    question: "桌上有 3 個按鈕及對應的顯示器，顯示器只會顯示「@」、「#」或「$」符號。每按一次按鈕，對應的顯示器符號就會依規則改變：@ → #，# → $，$ → @。若一開始 3 個顯示器都顯示「@」，且每次一定要同時按下兩個按鈕，請問最少需要同時按幾次按鈕才能顯示 2 個 @、1 個 # 符號？",
    options: {
      A: "5",
      B: "6",
      C: "7",
      D: "8"
    },
    answer: "A",
    explanation: "將狀態對應為 mod 3：@=0、#=1、$=2。初始 (0,0,0)，目標 (1,0,0)。設總按次為 k，未按按鈕 1、2、3 的次數分別為 a、b、c（a+b+c=k）。各顯示器被按次數為 k-a ≡ 1、k-b ≡ 0、k-c ≡ 0 (mod 3)。總和 2k ≡ 1 (mod 3) → k ≡ 2 (mod 3)，可能值為 2, 5, 8...。若 k=2，需 b≡2 且 c≡2，則 b+c≥4>2 不合；當 k=5 時取 a=1, b=2, c=2，各鈕被按 (4,3,3) ≡ (1,0,0) (mod 3)，恰達目標，故最少 5 次。",
    keyPoint: "模 3 系統：每次總和 +2，需 2k ≡ 1 (mod 3) 且滿足各鈕非負次數約束，最小解 k=5。"
  },
  {
    id: 30,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "雲端運算服務模式",
    question: "在雲端運算服務模式中，Google Workspace 最接近下列哪一項呢？",
    options: {
      A: "IaaS",
      B: "PaaS",
      C: "SaaS",
      D: "DaaS"
    },
    answer: "C",
    explanation: "Google Workspace（含 Gmail、Docs、Drive、Sheets 等）直接透過瀏覽器提供完整應用軟體服務，屬於軟體即服務（SaaS, Software as a Service）。",
    keyPoint: "IaaS（底層主機）、PaaS（開發部署平台）、SaaS（現成雲端軟體如 Google Workspace）。"
  },
  {
    id: 31,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "互遞迴函式推導",
    question: "若 f(n)、g(n) 皆為遞迴函式，已知 f(0)=g(0)=1，g(47)=72，且 f(n)=g(n-1)+1。請問 g(n) 遞迴函式可為以下哪一個定義？",
    options: {
      A: "g(n)=f(n-1)+1",
      B: "g(n)=2*f(n-1)",
      C: "g(n)=f(n-1)+3",
      D: "g(n)=f(n-1)+2"
    },
    answer: "D",
    explanation: "將 f(n-1) = g(n-2) + 1 代入各選項檢驗奇數項 g(47)：(D) g(n) = f(n-1) + 2 = g(n-2) + 3，其中 g(1) = f(0) + 2 = 3，故 g(47) = g(1) + ((47-1)/2) × 3 = 3 + 23 × 3 = 72，完全吻合。",
    keyPoint: "代換消去 f(n-1) 得到 g(n) = g(n-2) + 3 的等差遞迴關係。"
  },
  {
    id: 32,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "後序運算式求值",
    question: "給定一個後序運算式 AB+CD*-BA-*，若 A=2，B=3，C=4，D=5，請問計算結果為何？",
    options: {
      A: "-15",
      B: "15",
      C: "-3",
      D: "35"
    },
    answer: "A",
    explanation: "依堆疊由左而右計算：AB+ = 2+3 = 5；CD* = 4×5 = 20；5 - 20 = -15；BA- = 3-2 = 1；最後 (-15) × 1 = -15。",
    keyPoint: "後序求值遇到二元運算子時，先彈出者為右運算元、後彈出者為左運算元。"
  },
  {
    id: 33,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "邊緣運算 Edge Computing",
    question: "邊緣運算 (Edge Computing) 的重要特性為何？",
    options: {
      A: "所有資料都送至雲端處理",
      B: "在接近資料來源端即時處理",
      C: "依據網路速度完成即時運算",
      D: "離線時進行操作系統運作處理"
    },
    answer: "B",
    explanation: "邊緣運算將部分資料運算與推論放在靠近感測器或使用者的終端／閘道器進行，能大幅降低網路延遲、節省上傳頻寬並提升即時反應與隱私保護。",
    keyPoint: "Edge Computing：就近即時運算、降延遲、省頻寬。"
  },
  {
    id: 34,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "過擬合 Overfitting",
    question: "若使用自行準備的 Q&A 問答集訓練人工智慧模型，結果模型在跟這些資料有關的問題上表現很好，但對稍微不同情境的問題表現則明顯不如預期，請問這是屬於哪一種現象？",
    options: {
      A: "過擬合 (Overfitting)",
      B: "強化學習 (Reinforcement Learning)",
      C: "提示工程 (Prompt Engineering)",
      D: "蒸餾 (Distillation) 不足"
    },
    answer: "A",
    explanation: "模型在訓練資料上表現極佳、但在未看過的新情境或測試資料上泛化能力差，正是典型的過擬合（Overfitting）現象。",
    keyPoint: "訓練高分、測試低分（背題不泛化）＝ Overfitting。"
  },
  {
    id: 35,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "運算思維四核心",
    question: "在以程式解決問題時，把一個龐大複雜的問題分成數個較小且較容易處理的個別子問題，這是哪一個面向的運算思維具體表現？",
    options: {
      A: "演算法思考 (Algorithmic Thinking)",
      B: "抽象化 (Abstraction)",
      C: "規律辨識 (Pattern Recognition)",
      D: "問題分解 (Decomposition)"
    },
    answer: "D",
    explanation: "運算思維四大核心包含：問題分解（Decomposition，拆解大問題為小問題）、規律辨識（Pattern Recognition）、抽象化（Abstraction，聚焦重點忽略細節）與演算法設計（Algorithm Design）。",
    keyPoint: "大問題拆小問題＝問題分解（Decomposition）。"
  },
  {
    id: 36,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "代理式 AI (Agentic AI)",
    question: "相較於生成式 (generative) AI，代理式 (agentic) AI 更強調哪一項能力？",
    options: {
      A: "可以產生更長與完整的文章",
      B: "所產生文章較沒有幻覺",
      C: "可以讀取本地端文件加以回應",
      D: "能自主規劃方法並加以執行"
    },
    answer: "D",
    explanation: "生成式 AI 著重於依提示詞產出內容；代理式 AI（Agentic AI）進一步具備目標拆解、自主規劃（Planning）、呼叫外部工具（Tool Use）、依環境回饋迭代修正並完成多步驟任務的執行能力。",
    keyPoint: "Agentic AI 核心：自主規劃、調用工具、多步驟執行與反思修正。"
  },
  {
    id: 37,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "RAG 檢索增強生成",
    question: "某學校希望建立親師客服 AI 系統，回答時需引用既有文件內容或每天更新的最新消息內容、且希望保留模型的通用能力，但不希望每天重新訓練模型。若要符合以上需求，以下哪個方案較為合理？",
    options: {
      A: "進行模型預訓練",
      B: "更新文件就進行模型微調",
      C: "使用向量資料庫與 RAG 架構",
      D: "設定提示詞長度至最大"
    },
    answer: "C",
    explanation: "檢索增強生成（RAG）搭配向量資料庫，只需將每日更新的文件切片嵌入存入資料庫，提問時動態檢索相關片段注入提示詞即可生成有根據的回答，無需重新訓練或微調模型，又能完整保留原模型通用能力。",
    keyPoint: "資料常更新、需引用內部文件、不想重訓模型 → 首選 RAG + 向量資料庫。"
  },
  {
    id: 38,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "數位簽章與憑證",
    question: "手機報稅時，民眾可使用行動自然人憑證完成身分驗證與申報確認。下列敘述何者最正確？",
    options: {
      A: "憑證會用雜湊函數還原申報資料，以確認報稅內容正確",
      B: "憑證可用私鑰產生數位簽章，供系統驗證申報者身分",
      C: "憑證會將申報資料加密成雜湊值，供國稅局解密後審查",
      D: "憑證會用公鑰加密簽章，使申報者無法否認報稅資料"
    },
    answer: "B",
    explanation: "數位簽章流程是先對資料取單向雜湊（無法還原或解密，故 A、C 錯），再以簽署者的「私鑰」加密雜湊值產生簽章（故 D 錯），接收方（國稅局）再以公鑰驗證簽章，確認身分、完整性與不可否認性。",
    keyPoint: "數位簽章：私鑰簽署、公鑰驗證；雜湊函數不可逆。"
  },
  {
    id: 39,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "費氏數列遞迴呼叫數",
    question: "以下 Python 程式碼片段為計算費波那契數列 (Fibonacci sequence) 的遞迴函式，因重複計算效能不佳。請問若執行 print(fib(10))，fib() 函式總共會被呼叫大約幾次？",
    codeLang: "python",
    code: "def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)",
    options: {
      A: "50 - 99 次",
      B: "100 - 149 次",
      C: "150 - 199 次",
      D: "200 次以上"
    },
    answer: "C",
    explanation: "呼叫次數 C(n) 滿足 C(0)=1, C(1)=1, C(n)=1+C(n-1)+C(n-2) = 2×F(n+1) - 1。依序計算：C(2)=3, C(3)=5, C(4)=9, C(5)=15, C(6)=25, C(7)=41, C(8)=67, C(9)=109, C(10)=177 次，落在 150 - 199 次區間。",
    keyPoint: "fib(n) 遞迴呼叫總次數 = 2×F(n+1) - 1，n=10 時為 2×89 - 1 = 177 次。"
  },
  {
    id: 40,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "二元樹後序走訪",
    question: "下圖為一棵二元樹 (Binary Tree) 的結構示意圖，請問這棵樹的後序走訪 (Postorder Traversal) 結果為何？",
    customGraphic: "kh115_q40",
    options: {
      A: "G H D B E I F C A",
      B: "G D H B A E C I F",
      C: "A B D G H C E F I",
      D: "G H D B I E F C A"
    },
    answer: "A",
    explanation: "後序走訪規則為「左子樹 → 右子樹 → 根節點」：左子樹 B（左 D[左 G、右 H] → G H D → B）得 G H D B；右子樹 C（左 E、右 F[左 I] → I F → C）得 E I F C；最後走訪根節點 A，合併為 G H D B E I F C A。",
    keyPoint: "Postorder＝左→右→根；Preorder＝根→左→右；Inorder＝左→根→右。"
  },
  {
    id: 41,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "進位制轉換",
    question: "10 進制的 1002 轉換為 16 進制及 2 進制分別為？",
    options: {
      A: "3DA，001111011010",
      B: "3E8，001111101000",
      C: "3EA，001111101010",
      D: "3EB，001111101011"
    },
    answer: "C",
    explanation: "1002 ÷ 16 = 62 餘 10(A)；62 ÷ 16 = 3 餘 14(E)；3 ÷ 16 = 0 餘 3，故 16 進制為 3EA。每位 16 進制轉 4 位 2 進制：3=0011、E=1110、A=1010，合為 001111101010。",
    keyPoint: "1002 = 3×256 + 14×16 + 10 = 3EA₁₆ = 0011 1110 1010₂。"
  },
  {
    id: 42,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "108 課綱系統平台教學",
    question: "關於國中階段資訊科技課程中「系統平台」單元的教學，下列何者的教學設計最符合十二年國教 (108 課綱) 科技領域的精神與目標？",
    options: {
      A: "講授記憶體配置與排程演算法，幫助學生建立正確的資訊科學理論基礎",
      B: "結合生活比喻解釋軟硬體溝通原理，並實作檔案目錄管理與基礎設定",
      C: "訓練學生實作「安裝作業系統」與硬體故障排除，培養實用的操作能力",
      D: "介紹文書與簡報軟體的進階排版，確保學生具備升學所需的應用技能"
    },
    answer: "B",
    explanation: "108 課綱國中階段「系統平台」學習內容著重理解資訊系統組成架構、軟硬體運作原理、檔案管理與基本系統操作；(A) 屬大學作業系統深度，(C)(D) 偏離國中資訊科技核心概念。",
    keyPoint: "國中「系統平台」重生活化理解軟硬體運作與檔案管理，避免過度偏重大學理論或純文書技能。"
  },
  {
    id: 43,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "Java 編譯與執行機制",
    question: "以下為一段 Java 程式，若要使此程式在某一處理器平台上執行，下列敘述何者最正確？",
    codeLang: "java",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello\");\n    }\n}",
    options: {
      A: "Java compiler 將 source code 轉為 executable file，CPU 依 Java 語法進行 CPU execution",
      B: "Assembler 將 Java source code 轉為 object file，linker 再結合 library 成 executable file",
      C: "Java compiler 產生 bytecode/class file，由 JVM 透過 interpreter 或 JIT 使程式最終以平台原生指令交由 CPU 執行",
      D: "Class loader 將 class file 轉回 source code，library 再交由 CPU 逐行直譯執行"
    },
    answer: "C",
    explanation: "Java 原始碼（.java）經 javac 編譯器編譯成跨平台的位元組碼（Bytecode，.class），執行時由各平台的 JVM（Java Virtual Machine）透過直譯器或即時編譯器（JIT）轉譯為該 CPU 的原生機器指令執行。",
    keyPoint: "Java 跨平台關鍵：.java → (javac) → .class Bytecode → (JVM 直譯/JIT) → 原生指令。"
  },
  {
    id: 44,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "大數據 3V 特性",
    question: "下列何者所描述的資料應用情境，最不符合 Big Data 常見之 3V 特性？",
    options: {
      A: "某社群平台每日蒐集數億筆使用者貼文、按讚、留言與分享紀錄，並即時分析熱門議題趨勢",
      B: "某電商平台整合交易紀錄、瀏覽軌跡、搜尋關鍵字與商品評論，用以建立個人化推薦模型",
      C: "某智慧城市系統持續接收交通感測器、監視器影像與公車定位資料，以即時調整號誌控制",
      D: "某教育單位彙整全國學生一次段考之國文、英文與數學成績，並以試算表計算各校平均分數"
    },
    answer: "D",
    explanation: "大數據 3V 指大量（Volume）、高速（Velocity）與多樣（Variety）。(D) 僅為單次段考的結構化分數彙整，資料量小、非即時串流、格式單一，用傳統試算表即可處理，最不符合 3V 特性。",
    keyPoint: "Big Data 3V：Volume（海量）、Velocity（高速即時）、Variety（多樣非結構化）。"
  },
  {
    id: 45,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "作業系統 LRU 頁面置換",
    question: "某作業系統採用 LRU (Least Recently Used) 頁面置換演算法。若目前配置給某行程的實體頁框數為 3，且頁面參考字串為「7, 0, 1, 2, 0, 3, 0, 4」，一開始所有頁框皆為空。請問執行完後共會發生幾次 page fault？",
    options: {
      A: "4",
      B: "5",
      C: "6",
      D: "7"
    },
    answer: "C",
    explanation: "逐步追蹤（括號內依最久未用→最近使用排列）：7→[7](F1)；0→[7,0](F2)；1→[7,0,1](F3)；2→替換7得[0,1,2](F4)；0→命中得[1,2,0]；3→替換1得[2,0,3](F5)；0→命中得[2,3,0]；4→替換2得[3,0,4](F6)。共發生 6 次分頁錯誤。",
    keyPoint: "LRU 每次命中須更新該頁為「最近使用」，缺頁時置換最久未用頁。"
  },
  {
    id: 46,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "計算複雜度理論 NP-Complete",
    question: "關於 NP 完備性 (NP-completeness) 的敘述，下列何者最正確？",
    options: {
      A: "若某問題屬於 NP-complete，表示該問題屬於 NP，且所有 NP 問題皆可在多項式時間內歸約至該問題",
      B: "若某問題屬於 NP-complete，表示目前已知存在多項式時間演算法可求解該問題",
      C: "若某問題屬於 NP-complete，表示目前在計算機理論中，已嚴格證明該問題不存在多項式時間的解法",
      D: "若某問題屬於 NP-complete，表示該問題求解上被認為困難，因此其候選解也無法在多項式時間內被驗證"
    },
    answer: "A",
    explanation: "NP-complete 問題須同時滿足兩個條件：(1) 屬於 NP（候選解可在多項式時間內驗證，故 D 錯）；(2) 屬於 NP-hard（所有 NP 問題皆可在多項式時間內歸約至該問題）。目前 P 是否等於 NP 仍未獲證明，故 B、C 皆錯。",
    keyPoint: "NP-complete ＝ NP ∩ NP-hard；P vs. NP 仍是未解之謎。"
  },
  {
    id: 47,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "Python 優先佇列 heapq",
    question: "閱讀下列 Python 程式碼，下列何者為程式輸出結果？",
    codeLang: "python",
    code: "import heapq\n\npq = []\n\nheapq.heappush(pq, (1, \"Task D\"))\nheapq.heappush(pq, (2, \"Task C\"))\nheapq.heappush(pq, (1, \"Task B\"))\nheapq.heappush(pq, (3, \"Task A\"))\n\nwhile pq:\n    print(heapq.heappop(pq)[1])",
    options: {
      A: "Task D / Task C / Task B / Task A",
      B: "Task D / Task B / Task C / Task A",
      C: "Task A / Task C / Task D / Task B",
      D: "Task B / Task D / Task C / Task A"
    },
    answer: "D",
    explanation: "Python 的 heapq 為最小堆積（Min-Heap），比較元組（Tuple）時先比第一個元素（優先度數字小者優先），若相同則比第二個元素（字串字典序 \"Task B\" < \"Task D\"）。因此依序彈出 Task B、Task D、Task C、Task A。",
    keyPoint: "heapq 預設為 Min-Heap；Tuple 同優先權時依第二欄位字典序排列。"
  },
  {
    id: 48,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "創用 CC 授權",
    question: "創用 CC (Creative Commons) 授權條款由不同授權標示組合而成。下列哪一組標示不會同時出現在同一個創用 CC 授權中？",
    options: {
      A: "BY 與 NC",
      B: "NC 與 ND",
      C: "BY 與 SA",
      D: "ND 與 SA"
    },
    answer: "D",
    explanation: "ND（禁止改作，NoDerivatives）規定不得修改原著作；SA（相同方式分享，ShareAlike）則規定改作後須採相同授權分享。兩者語意互斥，故不會同時出現於同一組創用 CC 授權中。",
    keyPoint: "創用 CC 互斥組合：ND（禁止改作）與 SA（改作須同授權）不可並存。"
  },
  {
    id: 49,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "網路應用與傳輸協定",
    question: "某校資訊組規劃多項校園網路服務，包含線上考試系統、即時語音通話、直播教學、檔案下載與 DNS 查詢等功能。關於這些應用服務與其傳輸層協定的關係，下列敘述何者最正確？",
    options: {
      A: "線上考試系統與檔案下載通常建立在 TCP 之上，因為資料完整性、順序控制與錯誤重傳較為重要",
      B: "即時語音通話通常建立在 TCP 之上，因為每個封包都必須完整重傳後才能播放",
      C: "DNS 查詢通常建立在 TCP 之上，因為 DNS 回應內容需要可靠傳輸才能被解析",
      D: "直播教學通常建立在 UDP 之上，因為 UDP 傳輸延遲較低，所以可保證影像資料被快速且完整地接收"
    },
    answer: "A",
    explanation: "線上考試作答與檔案下載不容資料遺失或錯序，故採 TCP；即時語音常用 UDP 降低延遲（B 錯）；一般 DNS 查詢預設採 UDP（僅區域傳輸或大型回應轉用 TCP，C 錯）；UDP 不保證封包完整接收（D 錯）。",
    keyPoint: "重完整性選 TCP（考試／下載）；重低延遲選 UDP（語音／一般 DNS），且 UDP 不保證完整送達。"
  },
  {
    id: 50,
    section: "cs",
    sectionName: "高雄 115 資訊科技",
    points: 2,
    topic: "排程與貪婪最佳化",
    question: "咖啡屋引進智慧機器人沖泡咖啡，沖泡一杯咖啡需時 1 分鐘。拿到一張訂單後，機器人需沖泡完成訂單上所有咖啡才能再選下一張訂單。若店內有 3 台機器人，且目前有 11 張訂單，分別需要 6、1、2、3、2、5、4、1、3、2、2 杯咖啡，且三台機器人盡量平均分攤工作，請問最快幾分鐘後就能完成所有訂單？",
    options: {
      A: "9 分鐘",
      B: "10 分鐘",
      C: "11 分鐘",
      D: "12 分鐘"
    },
    answer: "C",
    explanation: "11 張訂單總杯數 = 6+1+2+3+2+5+4+1+3+2+2 = 31 杯。3 台機器人平均分攤的理論下限為 ⌈31 / 3⌉ = 11 分鐘。實際可完美分配為：機1(6+5=11)、機2(4+3+3=10)、機3(2+2+2+2+1+1=10)，最大完工時間即為 11 分鐘。",
    keyPoint: "多機排程下限 = ⌈總工作量 / 機器數⌉，再驗證是否存在達標分配。"
  }
];
