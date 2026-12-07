window.CS_111_QUESTIONS = [
  {
    id: 41, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "新興科技｜區塊鏈 Blockchain",
    question: "有關區塊鏈的描述，下列哪一個選項是正確的？",
    options: {
      A: "是一種用來去中心化，保證採用虛擬貨幣的金融交易模式",
      B: "採用分布式總帳本的觀念，通過點對點網路對節點管理，以提升安全",
      C: "將所有區塊的數據儲存在共享資料庫，方便查詢或修正前一個區塊中的數據",
      D: "有第三方公正中介機構參與，讓每一次的交易行為都受到保障"
    },
    answer: "B",
    explanation: "區塊鏈（Blockchain）核心為「分散式總帳本（Distributed Ledger）」搭配 P2P 點對點網路與密碼學雜湊連結，具備去中心化（不靠第三方中介機構，D 錯）與不可竄改性（不可任意修正前一個區塊，C 錯），且應用不限於虛擬貨幣（如供應鏈追蹤、醫療病歷等，A 錯）。故選 (B)。",
    keyPoint: "區塊鏈核心特性：分散式帳本、P2P 節點共識、去中心化、不可竄改。"
  },
  {
    id: 42, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜資安三原則 CIA",
    question: "有關資訊安全的三原則，下列哪一個敘述是錯誤的？",
    options: {
      A: "安全性 (Security)：所有的機密資料都會受到完整的保護",
      B: "機密性 (Confidentiality)：未經過授權的機密資料是不被允許看見的",
      C: "完整性 (Integrity)：所有的機密資料都不會被修改甚至破壞",
      D: "可用性 (Availability)：當使用者得到授權存取這些資料的時候，必定可以取得"
    },
    answer: "A",
    explanation: "資訊安全三要素（CIA Triad）為：機密性（Confidentiality）、完整性（Integrity）、可用性（Availability），並不包含「安全性（Security）」作為其中一項分項原則。故 (A) 錯誤。",
    keyPoint: "資安 CIA 三原則：Confidentiality（機密性）、Integrity（完整性）、Availability（可用性）。"
  },
  {
    id: 43, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "計算機結構｜記憶體階層速度",
    question: "以記憶體階層而言，下列何者速度最快？",
    options: { A: "SSD 之 HDD", B: "RAM", C: "cache", D: "register" },
    answer: "D",
    explanation: "記憶體存取速度由快至慢依序為：CPU 內部暫存器（Register） > 快取記憶體（Cache：L1 > L2 > L3） > 主記憶體（RAM） > 固態硬碟（SSD） > 傳統硬碟（HDD）。故最快為 (D) register。",
    keyPoint: "速度最快→最慢：Register > Cache > RAM > SSD > HDD。"
  },
  {
    id: 44, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "網頁設計｜HTML 頁內書籤超連結",
    question: "在網頁設計中欲超連結至同一個網頁 cl.htm 之書籤 bmx，下列何者命令是正確？",
    options: {
      A: "< link src = 'cl.htm! bmx' > 連結cl < /link >",
      B: "< link source = \"cl.htm? bmx\" > 連結cl < /link >",
      C: "< A src = 'cl.htm~bmx' > 連結cl < /A >",
      D: "< A href = \"#bmx\" > 連結cl < /a >"
    },
    answer: "D",
    explanation: "HTML 超連結使用 `<a>` 標籤搭配 `href` 屬性，若連結至「同一網頁」內部的書籤錨點（id=\"bmx\"），直接使用 `#書籤名稱` 即可：`<a href=\"#bmx\">連結cl</a>`。",
    keyPoint: "HTML 頁內書籤超連結語法：<a href=\"#錨點名稱\">文字</a>。"
  },
  {
    id: 45, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "計算機硬體｜SSD 介面規格",
    question: "下列哪一個規格並不是用於支援 SSD 格式？",
    options: { A: "Arc", B: "M.2", C: "PCIe", D: "SATA" },
    answer: "A",
    explanation: "M.2、PCIe（NVMe）與 SATA 皆為常見的 SSD 固態硬碟外型或傳輸介面規格；`Arc`（如 Intel Arc）為獨立顯示卡品牌／架構名稱（或音訊回傳通道 ARC），並非 SSD 規格。",
    keyPoint: "SSD 常見介面規格：SATA、M.2、PCIe / NVMe。"
  },
  {
    id: 46, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位邏輯｜基本邏輯閘符號",
    question: "下列何者為 NOT gate 基本邏輯閘？",
    customGraphic: "q111_46_notgate",
    options: {
      A: "三角形緩衝器（Buffer，無反相圓圈）",
      B: "二極體（Diode，三角形接直線）",
      C: "反相器（NOT gate，三角形接小圓圈）",
      D: "發光二極體（LED，二極體加向外箭頭）"
    },
    answer: "C",
    explanation: "NOT 閘（反相器）的標準電路符號是一個三角形右側加上一個代表反相（Invert）的「小圓圈」。(A) 為緩衝器 Buffer、(B) 為二極體、(D) 為發光二極體 LED。",
    keyPoint: "NOT 閘符號＝三角形＋輸出端反相小圓圈（Bubble）。"
  },
  {
    id: 47, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位邏輯｜十進位轉二、十六進位",
    question: "已知 (123)₁₀ = (a)₂ = (b)₁₆，則 (a, b) = ？",
    options: {
      A: "(1110101, 69)",
      B: "(1111011, 7B)",
      C: "(1011101, 7B)",
      D: "(1110101, 6C)"
    },
    answer: "B",
    explanation: "轉十六進位最快：123 ÷ 16 = 7 餘 11（十六進位 11 為 `B`），故 b = `7B`。再將 `7B` 逐碼轉 4 位元二進位：`7` = `0111`，`B` (11) = `1011`，合併去掉前導 0 得 `1111011`（驗算：64+32+16+8+2+1 = 123）。故選 (B)。",
    keyPoint: "123 = 7×16 + 11 → (7B)₁₆ = (0111 1011)₂ = (1111011)₂。"
  },
  {
    id: 48, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位邏輯｜4 位元整數表示範圍",
    question: "在 4 Bit 電腦系統，下列整數 (integer) 資料表示法之數值範圍，何者正確？",
    options: {
      A: "1's 補數表示法數值範圍為 -8 ~ +8",
      B: "2's 補數表示法數值範圍為 -8 ~ +7",
      C: "超 7 (excess-7) 表示法數值範圍為 -7 ~ +7",
      D: "unsigned 表示法數值範圍為 0 ~ 16"
    },
    answer: "B",
    explanation: "4 位元共 2⁴ = 16 種組合：\n- Unsigned（無號數）：`0 ~ 15`（故 D 錯）\n- 1's 補數：`-7 ~ +7`（有 +0 與 -0，故 A 錯）\n- **2's 補數**：`-2³ ~ +(2³−1)` = **`-8 ~ +7`**（B 正確！）\n- 超 7（Excess-7）：0−7 ~ 15−7 = `-7 ~ +8`（故 C 錯）。",
    keyPoint: "n 位元二補數範圍：−2^(n−1) ~ +(2^(n−1)−1)；4 位元即 −8 ~ +7。"
  },
  {
    id: 49, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "多媒體｜音訊與視訊檔案格式",
    question: "下列哪一個格式並不是常見的聲音格式檔案？",
    options: { A: "MP3", B: "WAV", C: "WMV", D: "AAC" },
    answer: "C",
    explanation: "MP3、WAV、AAC 皆為常見音訊（聲音）格式；`WMV`（Windows Media Video）是微軟開發的「視訊（影片）」格式（對應的音訊格式才是 WMA）。",
    keyPoint: "WMV＝Video（影片）；WMA / MP3 / WAV / AAC＝Audio（聲音）。"
  },
  {
    id: 50, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "雲端運算｜SaaS 實例",
    question: "下列哪一種常見的網路服務屬於 SaaS 型態的一種？",
    options: {
      A: "Google Gmail",
      B: "Apple AppStore",
      C: "Microsoft Windows",
      D: "HP Blade System"
    },
    answer: "A",
    explanation: "Google Gmail 是透過網路瀏覽器直接提供的雲端電子郵件軟體服務，為最典型的 SaaS（Software as a Service）。",
    keyPoint: "Gmail、Google Docs、Office 365 → 經典 SaaS。"
  },
  {
    id: 51, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "科技課綱｜108 資訊科技學習內容主題",
    question: "依據《十二年國民基本教育科技領域課程綱要》，資訊科技部定課程部定必修的學習內容未包括下列哪一個主題？",
    options: {
      A: "演算法",
      B: "程式設計",
      C: "資訊科技與人類社會",
      D: "科技的應用"
    },
    answer: "D",
    explanation: "108 科技領域課綱中，**資訊科技**六大學習內容主題為：演算法（A）、程式設計（P）、系統平台（S）、資料表示處理及分析（D）、資訊科技應用（T）、資訊科技與人類社會（H）。「科技的應用」是「生活科技」領域的主題之一，非資訊科技必修主題。故選 (D)。",
    keyPoint: "資訊科技 6 主題：演算法、程式設計、系統平台、資料表示處理分析、資訊科技應用、資訊科技與人類社會。"
  },
  {
    id: 52, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "科技課綱｜國中資訊科技學習內容",
    question: "依據《十二年國民基本教育科技領域課程綱要》，下列哪一項學習內容明訂於國中階段？",
    options: {
      A: "結構化程式設計",
      B: "分而治之演算法",
      C: "排程演算法",
      D: "文字式程式設計"
    },
    answer: "A",
    explanation: "依據 108 科技領域課綱，國中（第四學習階段）明訂「資 P-IV-2 結構化程式設計」（包含循序、選擇、重複結構，教學不限定積木式或文字式，故 D 未限定於國中）；「分而治之演算法」與「排程演算法」皆屬高中（第五學習階段）學習內容。",
    keyPoint: "108 課綱國中資訊科技明訂：結構化程式設計（資 P-IV-2）。"
  },
  {
    id: 53, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜瀏覽器 Cookie 原理",
    question: "當我們使用裝置瀏覽網站時，經常會看到網頁出現「是否同意使用 Cookie？」的這方面訊息，有關 Cookie 的描述下列何者是正確的？",
    options: {
      A: "類似快取，是用於儲存使用者與瀏覽網站之間的瀏覽紀錄，以此用來加快觀看的速度",
      B: "只用於記錄使用者登入的帳號密碼，以便下一次進入該網站的時候不需要再一次輸入帳號密碼",
      C: "多數網站出現是否同意使用 Cookie 的訊息是基於保護使用者免受第三方網站的侵擾",
      D: "如果電腦內安裝了多個瀏覽器，即使瀏覽同一個網站，不同瀏覽器也可能產生不同的 Cookie"
    },
    answer: "D",
    explanation: "Cookie 是由「各別瀏覽器」獨立儲存在本機的純文字小型資料（用來維持 Session 登入狀態、購物車、偏好設定等），不同瀏覽器（如 Chrome 與 Edge）之間彼此隔離，因此瀏覽同一網站會各自儲存不同的 Cookie。(A) 加速載入是 Cache 快取的功能；(B) 並非「只」存帳密（且不應存明文密碼）；(C) 彈窗主要是遵循 GDPR 等隱私法規告知與徵求同意。",
    keyPoint: "Cookie 由各瀏覽器獨立儲存管理，跨瀏覽器不共用。"
  },
  {
    id: 54, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜阻斷服務攻擊 DoS",
    question: "藉由短時間內不斷發送大量訊息，使目標電腦的網路或系統資源耗盡，服務暫時中斷，無法提供服務或癱瘓，此種攻擊手法稱為？",
    options: {
      A: "Denial of Service (DoS) attack",
      B: "SQL Injection attack",
      C: "Phishing attack",
      D: "Ransomware attack"
    },
    answer: "A",
    explanation: "透過大量無效請求耗盡目標資源、癱瘓服務的攻擊稱為阻斷服務攻擊（DoS, Denial of Service）；若動員大量分散主機同時發動則稱為 DDoS。",
    keyPoint: "耗盡系統／網路資源導致服務癱瘓 → DoS（阻斷服務攻擊）。"
  },
  {
    id: 55, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜流程圖規範判斷",
    question: "以下是某個流程圖的一部分，判斷哪一個選項的畫法是最正確的？",
    customGraphic: "q111_55_flowchart",
    options: {
      A: "使用平行四邊形作判斷分支（不合規範）",
      B: "菱形判斷框上進、下出進矩形處理後迴圈回到菱形左側、右出進圓角結束框",
      C: "菱形上方箭頭向外指且缺少迴圈返回線",
      D: "流程線方向顛倒且混用平行四邊形"
    },
    answer: "B",
    explanation: "標準流程圖規範：條件判斷須使用「菱形」（一進二出），處理程序使用「矩形」，起訖點使用「圓角矩形」，流程線須具明確方向且迴圈須回到判斷框之前。僅選項 (B) 符號與箭頭流向完全正確。",
    keyPoint: "流程圖：菱形判斷（1 進 2 出）→ 矩形處理 → 箭頭回指判斷框形成迴圈，另一出口至圓角結束框。"
  },
  {
    id: 56, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜Wi-Fi 6 (802.11ax)",
    question: "Wi-Fi 6 是 Wi-Fi 聯盟在 2019 下半年根據 IEEE 推出的最新 Wi-Fi 認證標準，下列有關 Wi-Fi 6 的描述何者是正確的？",
    options: {
      A: "亦即 IEEE 802.11ap 標準，但為了讓一般人便於記憶，故命名為 Wi-Fi 6",
      B: "採用 OFDMA 技術來提高傳輸速度以及覆蓋範圍",
      C: "延伸 MU-MIMO 的基礎，可同時與 16 個裝置連結",
      D: "由原本 Wi-Fi 5 的 256QAM，提高至 512QAM 增加傳送容量"
    },
    answer: "B",
    explanation: "Wi-Fi 6 對應 IEEE **802.11ax**（故 A 錯），關鍵新技術包含 **OFDMA**（正交分頻多重存取，大幅提升多裝置高密度環境下的傳輸效率與覆蓋範圍，B 正確）、8×8 上下行 MU-MIMO（最多 8 條空間串流，故 C 錯）、以及調變由 256-QAM 提升至 **1024-QAM**（故 D 錯）。",
    keyPoint: "Wi-Fi 6＝802.11ax、OFDMA、1024-QAM、上下行 MU-MIMO、TWT 省電技術。"
  },
  {
    id: 57, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜藍牙 5.0 技術特色",
    question: "藍牙 (Bluetooth) 是一種無線通訊技術標準……藍牙第五代與上一個版本的第四代有著許多明顯的技術提升，但不包含下列哪一個描述？",
    options: {
      A: "提高有效傳輸距離",
      B: "提升傳輸速度",
      C: "降低傳輸功率",
      D: "室內定位導航"
    },
    answer: "C",
    explanation: "藍牙 5.0 相較於藍牙 4.2（BLE）的重大升級為：傳輸速度提升 2 倍、有效傳輸距離提升 4 倍、廣播資料容量提升 8 倍，並支援 Beacon 室內定位導航。其主要特色是提升速度與距離（而非以「降低傳輸功率」作為相對於 4.0 BLE 的升級主軸；BLE 低功耗是藍牙 4.0 時期即導入的核心特色）。故選 (C)。",
    keyPoint: "藍牙 5.0 三大升級：2 倍速、4 倍距離、8 倍廣播容量＋室內定位。"
  },
  {
    id: 58, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "人工智慧｜監督式學習",
    question: "機器學習 (Machine Learning) 是人工智慧 (AI) 的分支……其中讓機器從標籤化 (labeled) 的資訊中分析模式後做出預測的學習方式稱之為？",
    options: {
      A: "監督式學習 (Supervised Learning)",
      B: "非監督式學習 (Unsupervised Learning)",
      C: "增強式學習 (Reinforcement Learning)",
      D: "非增強式學習 (Unforcement Learning)"
    },
    answer: "A",
    explanation: "使用「已標記（Labeled）」訓練資料（包含輸入特徵與正確答案標籤）來訓練模型進行分類或迴歸預測，即為「監督式學習（Supervised Learning）」。",
    keyPoint: "有標籤資料（Labeled Data）→ 監督式學習。"
  },
  {
    id: 59, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "人工智慧｜非監督式學習",
    question: "下列關於非監督式學習 (unsupervised learning) 之敘述，何者錯誤？",
    options: {
      A: "非監督式學習又稱歸納性學習 (inductive learning)",
      B: "非監督式學習中，資訊是無標籤的 (without label)",
      C: "非監督式學習可分為聚類 (clustering) 和降維 (dimension reduction)",
      D: "聚類用於根據屬性和行為物件進行分群、分組，由訓練師事先提供"
    },
    answer: "D",
    explanation: "非監督式學習的聚類（Clustering）是演算法依據資料本身的相似性「自動」分群，並非由人類訓練師事先提供分群標籤（若由訓練師事先標記類別則屬於監督式學習的分類 Classification）。故 (D) 錯誤。",
    keyPoint: "非監督式聚類（Clustering）＝無標籤、由演算法自動分群，非由訓練師事先提供標籤。"
  },
  {
    id: 60, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜私有 IP 範圍 RFC 1918",
    question: "在網際網路的位址架構中，專用網路是指遵守 RFC 1918（IPv4）……下列哪一組 IP 即屬於私有 IP 範圍？",
    options: {
      A: "1.2.3.4",
      B: "10.20.30.40",
      C: "172.171.170.169",
      D: "192.182.172.162"
    },
    answer: "B",
    explanation: "三大私有 IP 範圍：`10.0.0.0–10.255.255.255`（B 正確）、`172.16.0.0–172.31.255.255`（C 的 172.171 超出範圍）、`192.168.0.0–192.168.255.255`（D 的 192.182 非 192.168）。故選 (B)。",
    keyPoint: "小心陷阱數字：172.16–31（非 172.171）、192.168（非 192.182）；10.x.x.x 為 Class A 私有 IP。"
  },
  {
    id: 61, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "電腦網路｜ping 指令參數",
    question: "ping 指令是常用的網路檢測工具，下列何者能自動查詢 IP 位址的 DNS 反解名稱？",
    options: {
      A: "ping -n 10 cooc.tp.edu.tw",
      B: "ping -I eth0 cooc.tp.edu.tw",
      C: "ping -t cooc.tp.edu.tw",
      D: "ping -a 163.21.245.177"
    },
    answer: "D",
    explanation: "Windows `ping` 常用參數：`-a` 將 IP 位址反向解析為主機名稱（DNS 反解）；`-n count` 指定發送次數；`-t` 持續 ping 直到手動中斷；Linux 的 `-I` 指定網路介面。",
    keyPoint: "ping -a <IP>＝DNS 反向解析主機名稱；-t＝持續 ping；-n＝指定次數。"
  },
  {
    id: 62, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "雲端運算｜公有雲開發平台",
    question: "進入雲端時代後，公司企業會轉向公有雲配置，透過雲端的運算能力，直接在雲平台上開發應用程式，下列哪一個選項的主要服務並不是提供此類雲端運算功能？",
    options: {
      A: "Google Cloud Platform",
      B: "Apple iCloud",
      C: "Microsoft Azure",
      D: "AWS"
    },
    answer: "B",
    explanation: "GCP、Microsoft Azure、AWS 是全球三大企業級公有雲運算平台（提供 IaaS/PaaS 運算與開發環境）；`Apple iCloud` 則是面向消費者的個人雲端儲存與裝置資料同步服務（SaaS），並非企業雲端運算開發平台。",
    keyPoint: "三大公有雲開發平台：AWS、Azure、GCP；iCloud 為個人雲端儲存同步服務。"
  },
  {
    id: 63, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "運算思維｜抽象化 Abstraction",
    question: "一首音樂以五線譜型式表達，若以運算思維概念而言，與下列何者最相近？",
    options: { A: "問題解析", B: "平行化", C: "抽象化", D: "演算法" },
    answer: "C",
    explanation: "五線譜將連續複雜的聲波震動，簡化擷取成音高、節拍與強弱等核心符號模型來記錄與傳遞，正是運算思維中「抽象化（Abstraction）」的經典生活實例。",
    keyPoint: "地圖、地鐵路線圖、五線譜 → 皆為「抽象化（Abstraction）」的經典範例。"
  },
  {
    id: 64, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "新興科技｜元宇宙定義",
    question: "「元宇宙」(Metaverse) 一詞來自於美國科幻小說家尼爾史蒂文森 (Neal Stephenson) 的小說，有關元宇宙的描述下列何者是正確的？",
    options: {
      A: "是一種用於設計多人線上虛擬遊戲的規格",
      B: "是一種透過網路存取的共享虛擬環境空間",
      C: "是由多家遊戲公司廠商共同開發的大型網路服務",
      D: "是透過虛擬實境 (Virtual Reality) 與網路連結與他人互動的軟體"
    },
    answer: "B",
    explanation: "元宇宙並非單一遊戲規格或某套軟體，而是一種透過網際網路存取、持續運作且多人即時互動的「共享虛擬環境空間」。故選 (B)。",
    keyPoint: "元宇宙＝透過網路存取的共享虛擬環境空間。"
  },
  {
    id: 65, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜時間複雜度大小比較",
    question: "分析演算法的效能時我們經常以時間複雜度來分析演算法的好壞，下列哪一個時間複雜度實務上是最為理想的演算法？",
    options: { A: "O(n²)", B: "O(log n)", C: "O(n log n)", D: "O(n³)" },
    answer: "B",
    explanation: "時間複雜度效率由優到劣（成長率由慢到快）：`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ)`。四選項中 `O(log n)` 成長最慢、效能最理想。",
    keyPoint: "時間複雜度越低越好：O(log n) < O(n log n) < O(n²) < O(n³)。"
  },
  {
    id: 66, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜穩定與不穩定排序",
    question: "一般而言排序演算法可以區分為穩定 (Stable) 和不穩定 (Unstable) 兩種，下列哪一種排序演算法是屬於不穩定排序演算法？",
    options: {
      A: "泡沫排序 (bubble sort)",
      B: "插入排序 (insertion sort)",
      C: "二元樹排序 (binary tree sort)",
      D: "快速排序 (quick sort)"
    },
    answer: "D",
    explanation: "穩定排序（相同鍵值元素的相對前後順序不變）：Bubble Sort、Insertion Sort、Merge Sort、Binary Tree Sort（中序走訪若相等往右放可保穩定）；**不穩定排序**：**Quick Sort**、Selection Sort、Heap Sort、Shell Sort。",
    keyPoint: "常見不穩定排序速記「快選希堆」：Quick、Selection、Shell、Heap Sort。"
  },
  {
    id: 67, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "數位教學工具｜線上評量平台",
    question: "若教師在下課前，想以五題單選題來評量學生學習情形，且無線網路流暢及平板電腦充足，下列軟體或平台最合適一般學科教師？",
    options: { A: "App Inventor", B: "Xmind", C: "Switch", D: "Quizlet" },
    answer: "D",
    explanation: "App Inventor 是手機 App 積木開發工具；Xmind 是心智圖軟體；Switch 是遊戲機／網路交換器；**Quizlet**（以及 Kahoot!、Quizizz 等）是專為課堂學習卡與即時線上測驗評量設計的數位教學平台。",
    keyPoint: "Quizlet＝數位學習卡與即時線上測驗平台；Xmind＝心智圖；App Inventor＝手機程式開發。"
  },
  {
    id: 68, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "軟體工程｜模組化程式設計",
    question: "模組化程式設計 (Modular programming)，是將程式的功能設計或分離成獨立的、可相互改變的「模組」(Module)，下列哪一個選項是模組化程式設計所能帶來的優勢？",
    options: {
      A: "單人程式設計下可以提供更完備的環境",
      B: "整體程式效能將有效的提升",
      C: "在變數傳遞的複雜度與溝通協調上會更便利",
      D: "方便在單一模組的功能下除錯或修正"
    },
    answer: "D",
    explanation: "模組化將大型系統拆分為高內聚、低耦合的獨立模組，最大優勢在於「易於分工開發、提高程式碼重用性、並方便針對單一模組進行獨立測試、除錯與維護修正」。",
    keyPoint: "模組化優勢：高內聚低耦合、易維護重用、方便單一模組除錯與修正。"
  },
  {
    id: 69, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Scratch 角色資料共用",
    question: "在 Scratch 程式語言架構中，角色與角色之間的變數值傳遞，可以透過哪一種 Scratch 中所提供的功能來達成？",
    options: { A: "分身", B: "廣播", C: "函式積木", D: "清單" },
    answer: "D",
    explanation: "在 Scratch 中：「廣播」只能發送事件訊號，不能直接夾帶參數值；「函式積木（自訂積木）」作用域僅限單一角色內部；若要跨角色共用與傳遞多個資料數值，可透過全域變數或全域「清單（List）」來存取傳遞。故選 (D)。",
    keyPoint: "Scratch 跨角色傳遞資料值：使用全域變數或「清單（List）」（廣播僅傳事件不帶參數）。"
  },
  {
    id: 70, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Python 質數判斷",
    question: "觀察以下 Python 程式碼，若程式本身沒有出錯，則下列哪一個選項的值指派給 num 變數之後，執行的結果為 Yes!？",
    codeLang: "python",
    code: `num = [特定值]
yesno = True
if num > 1:
    for i in range(2, num):
        if (num % i) == 0:
            yesno = False
            break
if yesno:
    print("Yes!")
else:
    print("No!")`,
    options: { A: "39", B: "49", C: "59", D: "69" },
    answer: "C",
    explanation: "此程式檢查 `num` 是否不能被 `2 ~ num-1` 的任何數整除，也就是「質數判斷程式」！檢驗四選項：`39 = 3×13`、`49 = 7×7`、`69 = 3×23` 皆為合數；唯有 **`59`** 是質數，會印出 `Yes!`。",
    keyPoint: "迴圈檢查 2 ~ num-1 有無因數＝質數判斷；59 為質數。"
  },
  {
    id: 71, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Python 字串切片",
    question: "觀察以下 Python 程式碼，若程式本身沒有出錯，則下列哪一個選項將會是執行的結果？",
    codeLang: "python",
    code: `str1 = "1234567890"
print(str1[3:4])`,
    options: { A: "3456", B: "4", C: "4567", D: "34" },
    answer: "B",
    explanation: "Python 索引從 0 開始，切片 `[start:end]` 包含 start 但「不含 end」。`str1[3:4]` 只取索引 3 的單一字元：索引 0='1'、1='2'、2='3'、**3='4'**。故輸出 `4`。",
    keyPoint: "切片 [3:4] 含頭不含尾＝只取索引 3 → '4'。"
  },
  {
    id: 72, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資料結構｜Array / List / Linked List",
    question: "關於 Array、List、Linked List，下列何者敘述錯誤？",
    options: {
      A: "Scratch 的 List 相當於 C 語言的 array",
      B: "App Inventor 的 List 的索引 (index) 由 0 開始",
      C: "以 C 語言實作 Linked List 經常使用 pointer",
      D: "以 Java 實作 Linked List 經常使用 reference"
    },
    answer: "B",
    explanation: "MIT App Inventor（與 Scratch 相同）為了貼近初學者直覺，其 List（清單）的索引（index）是「從 1 開始」，而非從 0 開始！故 (B) 錯誤。",
    keyPoint: "索引從 1 開始的積木語言：Scratch、App Inventor；索引從 0 開始：C/C++/Java/Python/JS。"
  },
  {
    id: 73, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Scratch 分身私有變數與旋轉方向",
    question: "觀察 Scratch 積木（舞台顯示私有變數 `貓咪: i = 0`）：\n【當綠旗被點擊】隱藏 → 變數 i 設為 0 → 重複 5 次（變數 i 改變 1；建立自己的分身）。\n【當分身產生】如果 i = 2 那麼（顯示；面朝 -90 度）。\n若未更動預設旋轉方式，點擊綠旗之後，舞台區會出現下列哪一個結果？",
    codeLang: "text",
    code: `當 ⚑ 被點擊：
  隱藏
  變數 [i] 設為 0
  重複 5 次：
    變數 [i] 改變 1
    建立 [自己] 的分身

當分身產生：
  如果 <(i) = (2)> 那麼：
    顯示
    面朝 (-90) 度`,
    options: {
      A: "貓咪頭朝上、面向左邊",
      B: "貓咪上下顛倒（頭朝下）、面向左邊",
      C: "貓咪上下顛倒（頭朝下）、面向右邊",
      D: "貓咪頭朝上、面向右邊"
    },
    answer: "B",
    explanation: "1. 舞台顯示 `貓咪: i` 表示 `i` 為「僅適用當前角色」的私有變數，5 個分身各自複製當時的 `i` 值（1, 2, 3, 4, 5），因此第 2 個分身符合 `i = 2` 會顯示出來。\n2. Scratch 角色預設旋轉方式為「不設限（360 度任意旋轉）」，因此當貓咪（預設面向 +90 度向右）執行 `面朝 -90 度`（向左）時，會旋轉 180 度變成「上下顛倒、面向左邊」！故選 (B)。",
    keyPoint: "Scratch 預設旋轉方式為「不設限」→ 面朝 -90 度會「上下顛倒朝左」（要不倒立須設為左右翻轉）。"
  },
  {
    id: 74, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Scratch 重複直到迴圈追蹤",
    question: "追蹤 Scratch 程式：變數 p 設為 100、變數 a 設為 7；重複直到 a > p【a 設為 a + 15；p 設為 p - 10】；最後說出 a。執行結果會說出？",
    codeLang: "text",
    code: `變數 [p] 設為 100
變數 [a] 設為 7
重複直到 <(a) > (p)>：
  變數 [a] 設為 (a + 15)
  變數 [p] 設為 (p - 10)
說出 (a) 11 秒`,
    options: { A: "7", B: "57", C: "67", D: "77" },
    answer: "C",
    explanation: "逐步追蹤 `(a, p)`：\n- 初始：(7, 100)\n- 第 1 次：(22, 90)\n- 第 2 次：(37, 80)\n- 第 3 次：(52, 70)\n- 第 4 次：(67, 60) → 此時 `67 > 60` 成立，跳出迴圈！\n故最後說出 `a = 67`。",
    keyPoint: "每次 a+15、p-10，差距縮小 25：第 4 次 a=67 > p=60 即停止。"
  },
  {
    id: 75, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Java 巢狀迴圈追蹤",
    question: "追蹤以下程式，程式印出內容為？",
    codeLang: "java",
    code: `int i=1, j=2, n=3;
for(n=2, i=1; i<=7; i++){
    for(j=i; j>=i; j-=2)
        { n++; j--; }
    i++;
}
System.out.print(n); //印出 n`,
    options: { A: "4", B: "6", C: "8", D: "10" },
    answer: "B",
    explanation: "外層迴圈起始把 `n` 重設為 `2`、`i = 1`；內層迴圈 `j = i` 條件 `j >= i` 永遠只執行「1 次」（執行 `n++` 後 `j` 共減 3 就跳出內層），接著外層迴圈體內 `i++` 再加上 for 的 `i++`，使 `i` 每次遞增 2。\n追蹤 `i`：`i = 1` (n=3) → `i = 3` (n=4) → `i = 5` (n=5) → `i = 7` (n=6) → `i = 9` 結束！故最後印出 `6`。",
    keyPoint: "n 從 2 起跳，i 依序跑 1, 3, 5, 7 共 4 次，每次內層 n+1 → 2 + 4 = 6。"
  },
  {
    id: 76, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "程式設計｜Java 迴圈變數終值追蹤",
    question: "追蹤以下程式，程式印出內容為？",
    codeLang: "java",
    code: `int x=1, y=0;
while(x>0){
    x--;
    for(y=0; y<=3; y++)
        y+=2;
}
System.out.println(y); //印出 y`,
    options: { A: "3", B: "5", C: "6", D: "9" },
    answer: "C",
    explanation: "`while(x > 0)` 只執行 1 次（`x--` 後 x=0）。追蹤 `for(y=0; y<=3; y++) { y += 2; }`：\n- 初始 `y = 0` ≤ 3 → 執行 `y += 2` 變 `2` → `y++` 變 `3`\n- `y = 3` ≤ 3 → 執行 `y += 2` 變 `5` → `y++` 變 **`6`**\n- `y = 6` > 3，條件不成立跳出迴圈！\n故最後印出 `6`。",
    keyPoint: "別漏算最後一次離開迴圈前的 y++：0→2→3→5→6（跳出），答案為 6。"
  },
  {
    id: 77, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "作業系統｜CPU 分時排程 Round Robin",
    question: "下列哪一 CPU 排程法主要為分時作業系統而設計的？",
    options: {
      A: "先到先服務（First Come First Served）排程法",
      B: "最短工作優先（Shortest Job First）排程法",
      C: "優先等級（Priority）排程法",
      D: "知更鳥式循環（Round Robin, RR）排程法"
    },
    answer: "D",
    explanation: "循環排程法（Round Robin, RR）為每個行程分配固定長度的時間配額（Time Quantum），時間到即強制切換給下一個就緒行程，確保所有使用者都能獲得即時回應，正是專為「分時作業系統（Time-sharing OS）」設計的排程演算法。",
    keyPoint: "分時系統（Time-sharing）專用 CPU 排程＝Round Robin（RR，依時間配額輪流執行）。"
  },
  {
    id: 78, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "演算法｜選擇排序法追蹤",
    question: "已知一組尚未排序的數據為：4, 1, 2, 5, 3。觀察以下數據間順序產生的變化，研判該數據採用了哪一種排序演算法？\n4,1,2,5,3 → 1,4,2,5,3 → 1,2,4,5,3 → 1,2,3,5,4 → 1,2,3,4,5",
    options: {
      A: "Selection sort",
      B: "Insertion sort",
      C: "Merge sort",
      D: "Quick sort"
    },
    answer: "A",
    explanation: "注意與 112 年第 67 題的關鍵差別！看第 3 步到第 4 步：`1, 2, [4], 5, [3]` → `1, 2, [3], 5, [4]`，是把未排序區間的最小值 `3` 直接與第 3 格的 `4` **兩兩交換**（5 沒有右移），接著再交換 `5` 與 `4`。每回合找出最小值與最前端交換，正是「選擇排序法（Selection Sort）」！",
    keyPoint: "每回合找未排序最小值直接與前面交換（如 4 與 3 互換得 1,2,3,5,4）→ Selection Sort。"
  },
  {
    id: 79, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "資訊安全｜HTTPS 加密傳輸",
    question: "現今極大多數的網站均採用 HTTPS 協定，而不再採用 HTTP 協定，主要的原因是什麼？",
    options: {
      A: "網路傳輸速度將會有明顯提升",
      B: "新的 HTML 技術已陸續不再支援 HTTP 連線格式",
      C: "採用更高規格的加密協議，確保使用者瀏覽安全",
      D: "較高的瀏覽器版本已朝開發 64 位元版本，而無法執行 HTTP 版本"
    },
    answer: "C",
    explanation: "HTTPS 是在 HTTP 下層加入 SSL/TLS 加密協定，對傳輸資料進行加密、完整性驗證與伺服器身分憑證驗證，防止中間人竊聽與竄改，確保瀏覽與交易安全。",
    keyPoint: "HTTPS = HTTP + SSL/TLS 加密傳輸與身分憑證驗證。"
  },
  {
    id: 80, section: "cs", sectionName: "資訊科技專業科目", points: 1.75,
    topic: "嵌入式開發｜Arduino setup() 與 loop()",
    question: "關於 Arduino 之程式設計，下列敘述何者正確？",
    options: {
      A: "程式只能讀取數位資料",
      B: "setup( ) 是無窮迴圈",
      C: "loop( ) 只會執行一次",
      D: "loop( ) 是無窮迴圈"
    },
    answer: "D",
    explanation: "Arduino 程式基本架構包含兩大函式：`setup()` 在開機或重置時「只執行一次」（用於腳位與序列埠初始化）；`loop()` 則會在 `setup()` 結束後「不斷重複執行的無窮迴圈」。此外 Arduino 同時具備數位與類比（Analog）輸入腳位。",
    keyPoint: "Arduino：setup() 執行一次初始化；loop() 為無窮迴圈持續執行。"
  }
];
