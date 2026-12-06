window.CS_QUESTIONS = [
  {
    id: 41,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜機器學習類型",
    question: "下列哪個是非監督學習？",
    options: { A: "Clustering", B: "Classification", C: "Regression", D: "Reinforcement" },
    answer: "A",
    explanation: "機器學習主要分為三大類：(1) 監督學習（Supervised）：有標記資料，如分類（Classification）與迴歸（Regression）；(2) 非監督學習（Unsupervised）：無標記資料，自動尋找資料結構，如分群（Clustering，如 K-means）與降維；(3) 強化學習（Reinforcement）：透過環境回饋獎懲學習策略。",
    keyPoint: "非監督學習＝無標籤資料 → 分群（Clustering）、降維（PCA）。"
  },
  {
    id: 42,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機概論｜開機流程 POST",
    question: "什麼是「開機自我測試」（POST）？",
    options: {
      A: "安裝作業系統的程序",
      B: "測試網絡連線的程序",
      C: "檢查硬體是否正常運作的程序",
      D: "檢查軟體版本的程序"
    },
    answer: "C",
    explanation: "POST（Power-On Self-Test，開機自我測試）是電腦通電啟動時，由 BIOS/UEFI 首先執行的診斷程序，用來檢查 CPU、記憶體、顯示卡、鍵盤等基本硬體是否正常運作，通過後才會載入作業系統。",
    keyPoint: "POST（Power-On Self-Test）＝BIOS/UEFI 檢查基本硬體健康狀態。"
  },
  {
    id: 43,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "分散式系統｜Paxos 演算法",
    question: "在分散式系統中，Paxos 演算法主要解決下列何者？",
    options: { A: "壓縮", B: "加密", C: "共識問題", D: "排序" },
    answer: "C",
    explanation: "Paxos（由 Leslie Lamport 提出）與 Raft 皆是分散式系統中最經典的「共識演算法」（Consensus Algorithm），用於在存在網路延遲或節點故障的環境中，讓多個分散節點對某個數值或狀態達成一致。",
    keyPoint: "Paxos / Raft → 解決分散式系統的「共識問題」（Consensus）。"
  },
  {
    id: 44,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "數位邏輯｜進位轉換與邏輯閘",
    question: "二進位數 101010 表示的十進位數是 X；一個 4 輸入的 AND 閘，若有一個輸入為 0，輸出是 Y，請問 X 和 Y 分別是什麼？",
    options: { A: "42和0", B: "40和1", C: "39和0", D: "38和1" },
    answer: "A",
    explanation: "二進位 (101010)₂ = 1×2⁵ + 0×2⁴ + 1×2³ + 0×2² + 1×2¹ + 0×2⁰ = 32 + 8 + 2 = 42，故 X = 42。AND 閘必須「所有輸入皆為 1」輸出才為 1，只要任一輸入為 0，輸出即為 0，故 Y = 0。",
    keyPoint: "(101010)₂ = 32 + 8 + 2 = 42；AND 閘遇 0 即為 0。"
  },
  {
    id: 45,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "數位邏輯｜位元計數器",
    question: "一個 4 位元計數器最多可以計數到多少？",
    options: { A: "7", B: "13", C: "15", D: "16" },
    answer: "C",
    explanation: "n 位元無號二進位數可表示 2ⁿ 個狀態，數值範圍為 0 到 2ⁿ − 1。當 n = 4 時，共 16 個狀態（0000 ~ 1111），最大值（計數上限）為 2⁴ − 1 = 15。",
    keyPoint: "n 位元計數器：共有 2ⁿ 種狀態（0 ~ 2ⁿ−1），最大計數值為 2ⁿ − 1（4 位元即 15）。"
  },
  {
    id: 46,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C 語言二維陣列與指標",
    question: "以下 C 程式碼的輸出結果為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int main(){
    int a[2][2]={{4,3},{1,1}};
    int(*p)[2]=a;
    *(*(p+1)+0)=6;
    printf("%d %d\\n",a[1][0],a[1][1]);
    return 0;
}`,
    options: { A: "6 1", B: "6 4", C: "1 1", D: "4 6" },
    answer: "A",
    explanation: "`int (*p)[2] = a;` 宣告 p 為指向「長度為 2 的 int 陣列」的指標，初始指向 `a[0]`。`p + 1` 指向下一列 `a[1]`，`*(p + 1) + 0` 指向 `a[1][0]`，因此 `*(*(p + 1) + 0) = 6;` 等同於 `a[1][0] = 6;`。原陣列變為 `{{4,3},{6,1}}`，故輸出 `a[1][0]` 與 `a[1][1]` 為 `6 1`。",
    keyPoint: "二維陣列指標等價式：*(*(p + i) + j) 等同於 a[i][j]。"
  },
  {
    id: 47,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資料庫｜交易 ACID 特性",
    question: "在資料庫中，ACID 中的 I 代表下列何者？",
    options: { A: "Instance", B: "Isolation", C: "Index", D: "Integrity" },
    answer: "B",
    explanation: "資料庫交易的 ACID 四大特性：A = Atomicity（原子性）、C = Consistency（一致性）、I = Isolation（隔離性，多個並行交易互不干擾）、D = Durability（持久性）。",
    keyPoint: "ACID：Atomicity 原子性、Consistency 一致性、Isolation 隔離性、Durability 持久性。"
  },
  {
    id: 48,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C 語言陣列長度",
    question: "在 C 語言中，若使用陣列 (array)，什麼方法計算靜態陣列的元素數量？",
    options: {
      A: "sizeof(array) / sizeof(array[0])",
      B: "strlen(array)",
      C: "sizeof(array)",
      D: "arr.length"
    },
    answer: "A",
    explanation: "C 語言沒有內建 `.length` 屬性，`sizeof(array)` 回傳整個靜態陣列佔用的總位元組數（bytes），除以單一元素的位元組數 `sizeof(array[0])`，即可得到元素個數。`strlen()` 僅用於計算以 `'\\0'` 結尾的 C 字串長度。",
    keyPoint: "C 語言靜態陣列元素數量＝sizeof(array) / sizeof(array[0])。"
  },
  {
    id: 49,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C 語言檔案 I/O",
    question: "在 C 語言中，若使用檔案操作，什麼函數用於開啟檔案？",
    options: { A: "fclose()", B: "fread()", C: "fopen()", D: "fwrite()" },
    answer: "C",
    explanation: "C 標準函式庫 `<stdio.h>` 中：`fopen()` 用於開啟檔案並回傳 `FILE*` 指標；`fclose()` 用於關閉檔案；`fread()` 與 `fwrite()` 分別用於讀取與寫入二進位資料。",
    keyPoint: "C 語言開檔：fopen(檔名, 模式)，關檔：fclose(指標)。"
  },
  {
    id: 50,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C 語言指標運算",
    question: "以下 C 程式碼的輸出結果為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int main(){
    int a[5]={5,4,3,2,1};
    int* p=a;
    int* q=p+2;
    *q+=*(p+1);
    printf("%d %d %d\\n",a[1],a[2],a[3]);
    return 0;
}`,
    options: { A: "4 7 2", B: "4 3 2", C: "4 5 2", D: "4 5 3" },
    answer: "A",
    explanation: "`p` 指向 `a[0]`（值 5），`q = p + 2` 指向 `a[2]`（值 3），`*(p + 1)` 即 `a[1]`（值 4）。執行 `*q += *(p + 1);` 等同於 `a[2] = a[2] + a[1] = 3 + 4 = 7`。因此 `a[1], a[2], a[3]` 分別為 `4 7 2`。",
    keyPoint: "指標位移：p+k 指向 a[k]，*(p+k) 即 a[k]。"
  },
  {
    id: 51,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python map 與 lambda",
    question: "以下 Python 程式執行後，輸出為何？",
    codeLang: "python",
    code: `a=[i for i in range(3)]
y=map(lambda i:i*i,a)
print(list(y))`,
    options: { A: "[3, 3, 3]", B: "[4, 9, 16]", C: "[1, 4, 9]", D: "[0, 1, 4]" },
    answer: "D",
    explanation: "`range(3)` 產生 0, 1, 2，因此 `a = [0, 1, 2]`。`map(lambda i: i*i, a)` 將每個元素平方，轉成 `list` 後得到 `[0, 1, 4]`。",
    keyPoint: "range(3) 從 0 開始不含 3（即 0, 1, 2），各自平方得 [0, 1, 4]。"
  },
  {
    id: 52,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Java 主程式宣告",
    question: "以下 Java 程式碼中，X 和 Y 應填入什麼關鍵字以正確定義一個公開的類別？",
    codeLang: "java",
    code: `___X___ class T29 {
    public ___Y___ void main(String[] args) {
        System.out.println("Hello");
    }
}`,
    options: {
      A: "X= public, Y= static",
      B: "X= private, Y= static",
      C: "X= static, Y= public",
      D: "X= public, abstract"
    },
    answer: "A",
    explanation: "定義公開類別須使用 `public class T29`（故 X = public）；Java 程式進入點固定簽章為 `public static void main(String[] args)`（故 Y = static），讓 JVM 不需建立物件即可直接呼叫執行。",
    keyPoint: "Java 公開類別與進入點標準寫法：public class ... / public static void main(String[] args)。"
  },
  {
    id: 53,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python sum 與 set",
    question: "以下 Python 程式執行後，輸出為何？",
    codeLang: "python",
    code: `x=[1,2,3]
y=set([1,1,2])
print(sum(x),y)`,
    options: {
      A: "[1, 2, 3] {1, 2}",
      B: "{6, 1, 2}",
      C: "6 {1, 2}",
      D: "6 {1, 1, 2}"
    },
    answer: "C",
    explanation: "`sum(x)` 計算串列 `[1, 2, 3]` 的總和為 `6`；`set([1, 1, 2])` 建立集合並自動去除重複元素，得到 `{1, 2}`。`print(6, {1, 2})` 預設以空白分隔輸出 `6 {1, 2}`。",
    keyPoint: "Python 的 set（集合）會自動去除重複元素，並以花括號 {} 顯示。"
  },
  {
    id: 54,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C++ 參考參數與求值順序",
    question: "以下 C++ 程式執行後，輸出為何？",
    codeLang: "cpp",
    code: `#include <iostream>
using namespace std;
int f331(int&y) {return ++y;}
int f332(int&y) {return y++;}
int main(){
    int x =7;
    cout<<f331(x)<<" "<<x<<" "<<f332(x);
}`,
    options: { A: "9 8 7", B: "8 7 8", C: "7 7 8", D: "8 8 9" },
    answer: "A",
    explanation: "兩個函式皆以傳參考（`int& y`）直接修改 `x`。在傳統 C++（C++17 前 GCC/MinGW 等編譯器）中，`cout << ...` 的參數由右至左求值：先執行 `f332(x)`（後置遞增回傳 7，x 變為 8）→ 再讀取中間的 `x`（值為 8）→ 最後執行 `f331(x)`（前置遞增 x 變為 9 並回傳 9），最後由左至右印出 `9 8 7`。（註：C++17 起標準規範 `<<` 由左至右求值會印出 8 8 8，但本題無此選項，顯見採傳統由右至左求值命題。）",
    keyPoint: "前置 ++y 先加再回傳、後置 y++ 先回傳再加；傳統 C++ 串流參數求值常考「由右至左」。"
  },
  {
    id: 55,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C++ Lambda 捕獲與 mutable",
    question: "以下 C++ 程式執行後，輸出為何？",
    codeLang: "cpp",
    code: `#include <iostream>
using namespace std;
int main(){
    int a = 7;
    auto lambda = [=]() mutable {a++;return a;};
    cout<<lambda()<<" "<<a;
}`,
    options: { A: "8 8", B: "7 7", C: "8 7", D: "7 8" },
    answer: "C",
    explanation: "`[=]` 表示以「傳值（by value）」捕獲外部變數 `a`（在 lambda 內部複製一份值為 7 的副本）。加上 `mutable` 允許修改該副本，因此 `lambda()` 內部 `a++` 讓副本變為 8 並回傳 8，但外部原本的變數 `a` 完全不受影響仍為 7，故輸出 `8 7`。",
    keyPoint: "[=] 傳值捕獲＋mutable 只會改動 lambda 內部的副本，不會改變外部原變數。"
  },
  {
    id: 56,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊倫理｜創用 CC 授權",
    question: "創用 CC 授權標章中，「非商業性」的代號是下列何者？",
    options: { A: "BY", B: "NC", C: "ND", D: "SA" },
    answer: "B",
    explanation: "創用 CC（Creative Commons）四大核心要素代號：BY＝姓名標示（Attribution）、NC＝非商業性（NonCommercial）、ND＝禁止改作（NoDerivatives）、SA＝相同方式分享（ShareAlike）。",
    keyPoint: "BY 姓名標示｜NC 非商業性｜ND 禁止改作｜SA 相同方式分享。"
  },
  {
    id: 57,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊素養｜演算法推薦與同溫層",
    question: "短視頻中的「演算法推薦」如何影響閱聽人的媒體素養？",
    options: {
      A: "讓視野更廣闊",
      B: "讓閱聽人變得更聰明",
      C: "自動過濾掉所有假新聞",
      D: "形成「同溫層」，限制接觸多元觀點"
    },
    answer: "D",
    explanation: "推薦演算法傾向依據使用者過往點擊、停留與按讚紀錄，持續推送相似立場與偏好的內容，容易造成「過濾氣泡（Filter Bubble）」與「同溫層效應（Echo Chamber）」，使閱聽人更難接觸多元與異議觀點。",
    keyPoint: "演算法推薦常見風險：過濾氣泡、同溫層效應、強化偏見與極化。"
  },
  {
    id: 58,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "雲端運算｜服務模式 IaaS/PaaS/SaaS",
    question: "在雲端系統平台中，提供「開發環境、資料庫管理系統」的是下列何者？",
    options: { A: "IaaS", B: "SaaS", C: "PaaS", D: "DaaS" },
    answer: "C",
    explanation: "雲端三大服務層級：IaaS（基礎設施即服務）提供虛擬機、儲存、網路；PaaS（平台即服務）提供應用程式開發環境、執行時期與資料庫管理系統（如 Google App Engine、Heroku）；SaaS（軟體即服務）直接提供終端應用軟體（如 Gmail、Google Docs）。",
    keyPoint: "開發環境與資料庫平台 → PaaS（Platform as a Service）。"
  },
  {
    id: 59,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "多媒體｜灰階影像位元深度",
    question: "影像處理中的「灰階」影像，若以 8 位元存儲一個像素，其數值範圍為何？",
    options: { A: "0-1", B: "0-100", C: "0-255", D: "0-1024" },
    answer: "C",
    explanation: "8 位元（8-bit）可表示 2⁸ = 256 種灰階亮度，數值範圍為 0（全黑）到 255（全白）。",
    keyPoint: "8 位元灰階像素：2⁸ = 256 階，數值範圍 0～255。"
  },
  {
    id: 60,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機結構｜位址匯流排與定址空間",
    question: "若一記憶體位址匯流排（Address Bus）有 36 根，則其最大可定址空間為多少？",
    options: { A: "4GB", B: "16GB", C: "64GB", D: "256GB" },
    answer: "C",
    explanation: "36 根位址線可定址 2³⁶ Bytes。因為 2³⁰ Bytes = 1 GB，所以 2³⁶ = 2⁶ × 2³⁰ = 64 GB。（速記：32 位元＝4 GB，每多 1 根位址線容量 × 2，多 4 根即 4 × 16 = 64 GB。）",
    keyPoint: "2¹⁰=KB、2²⁰=MB、2³⁰=GB；2³⁶ = 2⁶ × 2³⁰ = 64 GB。"
  },
  {
    id: 61,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "作業系統｜Linux 檔案權限",
    question: "在 Linux 權限設定中，-rwxr-xr-- 對應的八進位權限值為何？",
    options: { A: "644", B: "775", C: "755", D: "754" },
    answer: "D",
    explanation: "Linux 權限 r=4, w=2, x=1, -=0，扣除第 1 碼檔案類型 `-` 後分三組（擁有者 u / 群組 g / 其他人 o）：`rwx` = 4+2+1 = 7；`r-x` = 4+0+1 = 5；`r--` = 4+0+0 = 4。合起來為 `754`。",
    keyPoint: "r=4, w=2, x=1；rwx(7) / r-x(5) / r--(4) → 754。"
  },
  {
    id: 62,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資料結構｜堆疊 Stack",
    question: "下列何種資料結構具有「後進先出（LIFO）」的特性？",
    options: { A: "Stack", B: "Queue", C: "Array", D: "List" },
    answer: "A",
    explanation: "堆疊（Stack）具有後進先出（LIFO, Last-In First-Out）特性，如同疊盤子，最後放入的最先取出；佇列（Queue）則為先進先出（FIFO）。",
    keyPoint: "Stack＝LIFO（後進先出）；Queue＝FIFO（先進先出）。"
  },
  {
    id: 63,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "演算法｜搜尋演算法效率",
    question: "在已排序的數列中尋找特定值，哪種搜尋法效率最高？",
    options: { A: "線性搜尋", B: "二元搜尋", C: "隨機搜尋", D: "深度搜尋" },
    answer: "B",
    explanation: "對於「已排序」的數列，二元搜尋（Binary Search）每次將搜尋範圍砍半，時間複雜度僅為 O(log n)，遠優於線性搜尋的 O(n)。",
    keyPoint: "已排序數列搜尋 → 二元搜尋法，時間複雜度 O(log n)。"
  },
  {
    id: 64,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜遞迴與呼叫堆疊",
    question: "遞迴函式若缺乏終止條件，會導致什麼後果？",
    options: {
      A: "堆疊溢位（Stack Overflow）",
      B: "磁碟損毀",
      C: "網路斷線",
      D: "編譯失敗"
    },
    answer: "A",
    explanation: "每次函式呼叫都會在記憶體的呼叫堆疊（Call Stack）中建立一個堆疊框架（Stack Frame）。若遞迴缺少終止條件（Base Case），會無限自我呼叫直到堆疊記憶體耗盡，引發「堆疊溢位」（Stack Overflow）執行時期錯誤。",
    keyPoint: "遞迴無終止條件 → 無限壓入 Call Stack → Stack Overflow。"
  },
  {
    id: 65,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊安全｜SQL Injection 防護",
    question: "為了防止 SQL Injection 攻擊，程式開發者最應採取哪種做法？",
    options: {
      A: "禁止使用者輸入特殊符號",
      B: "增加伺服器記憶體",
      C: "使用參數化查詢",
      D: "隱藏資料庫名稱"
    },
    answer: "C",
    explanation: "防範 SQL 隱碼攻擊（SQL Injection）最根本且有效的方法是使用「參數化查詢」（Parameterized Queries / Prepared Statements），將 SQL 指令結構與使用者輸入的資料完全分離，使輸入內容永遠不會被當作 SQL 指令執行。",
    keyPoint: "防止 SQL Injection 最佳實務：參數化查詢（Prepared Statements）。"
  },
  {
    id: 66,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Scratch 自訂積木",
    question: "在 Scratch 的「自訂積木」中，勾選「執行完畢時再更新畫面」的主要作用為何？",
    options: {
      A: "保護螢幕",
      B: "讓迴圈運算瞬間完成",
      C: "隱藏角色",
      D: "減少電腦耗能"
    },
    answer: "B",
    explanation: "Scratch 預設每個迴圈迭代都會等待畫面重繪（約每秒 30 幀）。勾選「執行完畢時再更新畫面（Run without screen refresh）」後，會跳過中間重繪等待，使繪圖、碰撞偵測或大量迴圈運算在單一影格內瞬間完成。",
    keyPoint: "Scratch「執行完畢時再更新畫面」＝關閉迴圈中的影格重繪延遲，讓運算／畫圖瞬間完成。"
  },
  {
    id: 67,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊倫理｜著作權法保護標的",
    question: "下列何者受「著作權法」保護？",
    options: {
      A: "單純的姓名",
      B: "單純的數據資料",
      C: "學生寫的小說",
      D: "法律條文"
    },
    answer: "C",
    explanation: "依《著作權法》第 9 條，法律命令、公文、標語通用符號名詞（如姓名）、單純傳達事實之新聞與客觀數據資料均不受著作權保護。學生創作的小說具備原創性與表達形式，完成時即自動享有著作權。",
    keyPoint: "著作權採創作保護主義，保護具原創性之表達（如小說）；法律條文、單純姓名與客觀數據不受保護。"
  },
  {
    id: 68,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜過適 Overfitting",
    question: "關於機器學習模型在訓練資料發生「過適（Overfitting）」，下列敘述何者正確？",
    options: {
      A: "模型在訓練集表現很差",
      B: "數據量不足導致模型無法訓練",
      C: "模型運算速度太快",
      D: "模型在訓練集表現太好但測試集表現差"
    },
    answer: "D",
    explanation: "過適（Overfitting）是指模型過度死背訓練資料中的雜訊與細節，導致在訓練集準確率極高，但泛化能力（Generalization）極差，在未見過的測試集上表現大幅滑落。",
    keyPoint: "過適（Overfitting）＝訓練集表現極佳、測試集表現差（泛化能力不足）。"
  },
  {
    id: 69,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Scratch 巢狀迴圈繪圖",
    question: "下面哪一個 Scratch 積木程式，可以劃出下面的圖形？（5 個均勻排列的完整圓形）",
    customGraphic: "q69_circles",
    scratchOptions: {
      A: { outer: 5, inner: 12, move: 10, innerTurn: 24, outerTurn: 72 },
      B: { outer: 5, inner: 36, move: 10, innerTurn: 10, outerTurn: 72 },
      C: { outer: 6, inner: 36, move: 10, innerTurn: 10, outerTurn: 60 },
      D: { outer: 12, inner: 12, move: 10, innerTurn: 24, outerTurn: 30 }
    },
    options: {
      A: "外層重複 5 次（右轉 72°），內層重複 12 次（移動 10 點、右轉 24°）",
      B: "外層重複 5 次（右轉 72°），內層重複 36 次（移動 10 點、右轉 10°）",
      C: "外層重複 6 次（右轉 60°），內層重複 36 次（移動 10 點、右轉 10°）",
      D: "外層重複 12 次（右轉 30°），內層重複 12 次（移動 10 點、右轉 24°）"
    },
    answer: "B",
    explanation: "繪製一個封閉圓形，內層迴圈總旋轉角度須為 360°：36 次 × 10° = 360°（選項 A、D 的 12×24°=288° 無法閉合成圓）。題目圖形共有 5 個圓均勻環繞一圈，外層迴圈須重複 5 次、每次右轉 360° ÷ 5 = 72°（選項 C 會畫出 6 個圓）。故選 (B)。",
    keyPoint: "畫封閉圓：內層次數 × 角度 = 360°；環繞 N 個圓：外層重複 N 次、每次轉 360°/N。"
  },
  {
    id: 70,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機結構｜RAID 磁碟陣列",
    question: "下列關於 RAID 磁碟陣列的敘述，何者能在兼顧資料安全的情況下擁有最高的空間利用率（三顆硬碟以上）？",
    options: { A: "RAID 5", B: "RAID 1", C: "RAID 0", D: "RAID 10" },
    answer: "A",
    explanation: "比較各 RAID（設 N 顆硬碟，N ≥ 3）：RAID 0 無容錯（不具資料安全）；RAID 1 與 RAID 10 有容錯但空間利用率僅 50%；RAID 5 採用分散式同位元檢查（Parity），允許壞 1 顆硬碟且空間利用率為 (N−1)/N（如 3 顆為 66.7%、4 顆為 75%），兼顧安全與最高空間利用率。",
    keyPoint: "RAID 5（N ≥ 3）：容錯 1 顆硬碟，空間利用率 (N−1)/N，高於 RAID 1/10 的 50%。"
  },
  {
    id: 71,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "演算法｜快速排序 Quick Sort",
    question: "快速排序（Quick Sort）的效能關鍵在於何者的選擇？",
    options: {
      A: "陣列長度",
      B: "遞迴深度",
      C: "記憶體大小",
      D: "基準點 (Pivot)"
    },
    answer: "D",
    explanation: "快速排序採用分治法（Divide and Conquer），若每次選取的基準點（Pivot）能將資料大致平分為兩半，時間複雜度為最佳／平均的 O(n log n)；若每次都選到最大或最小值（例如已排序資料直接取首元素當 Pivot），則會退化為最差情況 O(n²)。",
    keyPoint: "Quick Sort 效能關鍵在 Pivot（基準點）的選擇：平衡分割 O(n log n)，極端不平衡退化至 O(n²)。"
  },
  {
    id: 72,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "網路與新興科技｜邊緣運算",
    question: "邊緣運算（Edge Computing）相對於雲端運算的優勢為何？",
    options: {
      A: "低延遲與節省頻寬",
      B: "擁有無限的運算力",
      C: "儲存空間較大",
      D: "不需任何硬體"
    },
    answer: "A",
    explanation: "邊緣運算將資料處理放在靠近資料來源端的終端或閘道設備上執行，不必將所有原始資料都上傳至遠端雲端中心，因此能大幅「降低網路延遲（Low Latency）」並「節省骨幹頻寬」，特別適合自駕車、工業物聯網等即時應用。",
    keyPoint: "邊緣運算核心優勢：就近運算 → 低延遲、省頻寬、提升隱私與離線韌性。"
  },
  {
    id: 73,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 變數作用域 global",
    question: "執行下列 Python 程式碼後，螢幕上輸出的結果為何？",
    codeLang: "python",
    code: `x=10
def modify_value():
    x = 20
    def inner_modify():
        global x
        x=30
    inner_modify()
    print(x, end=" ")

modify_value()
print(x)`,
    options: { A: "20 20", B: "30 30", C: "20 30", D: "30 10" },
    answer: "C",
    explanation: "`inner_modify()` 中宣告的是 `global x`，代表它修改的是最外層的「全域變數 x」（從 10 改為 30），並不會改動外層函式 `modify_value()` 自己的區域變數 `x`（仍為 20；若要改動外層函式變數須使用 `nonlocal x`）。因此 `modify_value()` 印出 `20 `，最後全域 `print(x)` 印出 `30`，合為 `20 30`。",
    keyPoint: "Python 作用域：global 指向最外層全域變數；nonlocal 指向外層巢狀函式的區域變數。"
  },
  {
    id: 74,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 四大資料結構",
    question: "關於 Python 四大資料結構的特性描述，下列何者錯誤？",
    options: {
      A: "list 使用方括號 []，元素有順序性且內容可以自由修改",
      B: "tuple 使用圓括號 ()，一旦建立後就無法修改其內部的元素參照",
      C: "set 使用花括號 {}，內部元素沒有順序性，且允許存在重複的資料",
      D: "dict 使用花括號 {}，由鍵值對（Key-Value pairs）組成，其 Key 必須是不可變動（Immutable）的型態"
    },
    answer: "C",
    explanation: "Python 的 `set`（集合）核心特性是無序且「不允許重複資料」（加入重複元素會自動去重）。故 (C) 敘述錯誤。",
    keyPoint: "Python set（集合）：無序、元素唯一（不允許重複）；dict 的 Key 須為不可變（Hashable）型態。"
  },
  {
    id: 75,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Scratch 清單對應 Python list",
    question: "從 Scratch 的「清單（List）」過渡到 Python 程式設計。下列關於 Scratch 清單積木與 Python list 方法的對應，何者錯誤？",
    options: {
      A: "Scratch 的【添加 ... 到清單】 對應 Python 的 list.extend()",
      B: "Scratch 的【插入 ... 於清單的第 1 項】對應 Python 的 list.insert(0, ...)",
      C: "Scratch 的【刪除清單的第 1 項】 對應 Python 的 list.pop(0) 或 del list[0]",
      D: "Scratch 的【清單的長度】 對應 Python 的 len(list)"
    },
    answer: "A",
    explanation: "Scratch 的【添加單一項目到清單末端】應對應 Python 的 `list.append(x)`；而 `list.extend(iterable)` 是用來將另一個可迭代物件（如另一個串列）的所有元素逐一附加到串列尾端。另外注意 Scratch 索引從 1 開始，Python 索引從 0 開始，故 (B)(C)(D) 皆正確。",
    keyPoint: "新增單一元素到尾端用 list.append()；合併另一個串列才用 list.extend()。"
  },
  {
    id: 76,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 集合交集",
    question: "執行下列 Python 程式碼後，變數 result 的內容為何？",
    codeLang: "python",
    code: `class_A=["Tom","John","Mary","Tom"]
class_B=["Mary","Bob","John","Mary"]
set_A=set(class_A)
set_B=set(class_B)
result=set_A.intersection(set_B)
print(result)`,
    options: {
      A: "['John', 'Mary']",
      B: "{'John', 'Mary'}",
      C: "{'Tom', 'John', 'Mary', 'Bob'}",
      D: "程式會因元素重複而報錯"
    },
    answer: "B",
    explanation: "`set_A = {'Tom', 'John', 'Mary'}`、`set_B = {'Mary', 'Bob', 'John'}`。`intersection()` 取兩個集合的交集（共同擁有的元素），回傳一個新的 `set`：`{'John', 'Mary'}`。",
    keyPoint: "set.intersection() 回傳型態仍為 set（花括號 {}），內容為兩集合的共同元素。"
  },
  {
    id: 77,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 巢狀字典走訪",
    question: "學校舉辦科技競賽，以下是學生的得分紀錄。執行這段 Python 程式碼後，螢幕會印出什麼？",
    codeLang: "python",
    code: `scoreboard = {
    "Team_Alpha": {"round1": 80, "round2": 90},
    "Team_Beta": {"round1": 85, "round2": 75}
}
total = 0
for team in scoreboard:
    total += scoreboard[team]["round1"]
print(total)`,
    options: { A: "165", B: "175", C: "330", D: "程式會出現 KeyError" },
    answer: "A",
    explanation: "`for team in scoreboard:` 會依序取出字典的鍵 `\"Team_Alpha\"` 與 `\"Team_Beta\"`。迴圈累加各隊的 `\"round1\"` 分數：80 + 85 = 165。",
    keyPoint: "直接迭代 dict 會取得其 Key，再透過 scoreboard[team][\"round1\"] 存取巢狀值。"
  },
  {
    id: 78,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 淺拷貝 Shallow Copy",
    question: "執行下列 Python 程式碼後，螢幕上輸出的結果為何？",
    codeLang: "python",
    code: `matrix = [ [1,2], [3,4] ]
new_matrix = matrix[:]
new_matrix[0][0]= 99
new_matrix[1]=[5,6]
print(matrix)`,
    options: {
      A: "[[99, 2], [3, 4]]",
      B: "[[1, 2], [3, 4]]",
      C: "[[99, 2], [5, 6]]",
      D: "[[1, 2], [5, 6]]"
    },
    answer: "A",
    explanation: "切片 `matrix[:]` 屬於「淺拷貝」（Shallow Copy）：外層串列是新建立的，但裡面的子串列 `[1, 2]` 與 `[3, 4]` 仍與 `matrix` 共用同一個記憶體位址。因此：(1) `new_matrix[0][0] = 99` 直接修改共用子串列的內容，連帶讓 `matrix[0]` 變成 `[99, 2]`；(2) `new_matrix[1] = [5, 6]` 只是讓 `new_matrix[1]` 改指向一個全新串列，不影響 `matrix[1]`（仍為 `[3, 4]`）。故輸出 `[[99, 2], [3, 4]]`。",
    keyPoint: "list[:] 是淺拷貝：修改內部子串列元素會同步影響原串列，但重新指派整個索引則不影響。"
  },
  {
    id: 79,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "電腦網路｜校園無線漫遊架構",
    question: "現代校園為了達成「無線網路無縫漫遊（Seamless Roaming）」，讓老師與學生在不同教室間移動時網路不中斷，通常會採用薄型基地台（Thin AP）架構。請問在這種架構下，負責集中管理全校 AP 的設定、頻道分配與認證導向的關鍵核心設備/機制為何？",
    options: {
      A: "DHCP Server（動態主機設定協定伺服器）",
      B: "Wireless LAN Controller（WLC，無線網路控制器）",
      C: "Layer 2 Switch（第二層交換器）",
      D: "NAT Gateway（網路位址轉換網閘）"
    },
    answer: "B",
    explanation: "在 Thin AP（輕量型／瘦基地台）架構中，各教室 AP 僅負責無線訊號收發，所有的設定派發、頻道干擾調整、功率控制、認證與無縫漫遊切換皆由集中式的「無線網路控制器」（WLC, Wireless LAN Controller）統一管理。",
    keyPoint: "Thin AP 集中管理核心設備＝WLC（Wireless LAN Controller，無線網路控制器）。"
  },
  {
    id: 80,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "電腦網路｜子網路切割 CIDR",
    question: "學校的行政網路獲配一個 Class C 的 IP 網段為 192.168.10.0/26。請問該網段經過子網路切割後，每個子網路實際可分配給電腦、印表機等設備使用的「可用 IP 位址（Usable IP Addresses）」共有幾個？",
    options: { A: "30 個", B: "32 個", C: "62 個", D: "64 個" },
    answer: "C",
    explanation: "IPv4 共 32 位元，`/26` 代表網路遮罩佔 26 位元，主機位元（Host bits）剩餘 32 − 26 = 6 位元。每個子網路總 IP 數為 2⁶ = 64 個；扣除 1 個「網路位址」（全 0）與 1 個「廣播位址」（全 1）後，實際可用 IP 數為 64 − 2 = 62 個。",
    keyPoint: "可用主機 IP 數＝2^(32 − 遮罩位元數) − 2；/26 即 2⁶ − 2 = 62 個。"
  }
];
