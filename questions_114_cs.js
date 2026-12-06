window.CS_114_QUESTIONS = [
  {
    id: 41,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機概論｜資料儲存單位換算",
    question: "2 GB 等於多少 MB？",
    options: { A: "2048", B: "2000", C: "1024", D: "1000" },
    answer: "A",
    explanation: "在計算機二進位單位換算中，1 GB = 2¹⁰ MB = 1024 MB，因此 2 GB = 2 × 1024 = 2048 MB。",
    keyPoint: "二進位容量換算：1 KB = 1024 B、1 MB = 1024 KB、1 GB = 1024 MB。"
  },
  {
    id: 42,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資料庫｜關聯式資料庫 RDBMS",
    question: "下列哪個是關聯式資料庫管理系統（RDBMS）的例子？",
    options: { A: "Apache", B: "Java", C: "MySQL", D: "Python" },
    answer: "C",
    explanation: "MySQL 是常見的開源關聯式資料庫管理系統（RDBMS，另有 PostgreSQL、Oracle、SQL Server）。Apache 是網頁伺服器軟體，Java 與 Python 則是程式語言。",
    keyPoint: "常見 RDBMS：MySQL、PostgreSQL、Oracle、MS SQL Server、SQLite。"
  },
  {
    id: 43,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "作業系統｜磁碟重組",
    question: "什麼是「磁碟重組」的目的？",
    options: {
      A: "修復硬體損壞",
      B: "增加儲存容量",
      C: "清理病毒",
      D: "提高檔案存取速度"
    },
    answer: "D",
    explanation: "傳統機械硬碟（HDD）在反覆讀寫刪除後，同一個檔案可能被分散儲存在不同磁區（碎片化）。磁碟重組（Defragmentation）將分散的檔案區塊重新排列成連續空間，減少磁頭尋軌時間，進而「提高檔案存取速度」。",
    keyPoint: "磁碟重組＝將分散碎片整理為連續區塊 → 縮短磁頭搜尋時間、提高存取速度（SSD 不需重組）。"
  },
  {
    id: 44,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機結構｜超執行緒 Hyper-Threading",
    question: "什麼是「超執行緒」（Hyper-Threading）？",
    options: {
      A: "提高 CPU 多工處理能力",
      B: "增加硬碟容量",
      C: "加速網絡傳輸",
      D: "提升顯示解析度"
    },
    answer: "A",
    explanation: "超執行緒（Hyper-Threading, HT）是 Intel 提出的同步多執行緒（SMT）技術，讓單一實體 CPU 核心能模擬成兩個邏輯核心，同時排程處理兩個執行緒，以充分運用核心閒置資源並提高 CPU 多工處理能力。",
    keyPoint: "Hyper-Threading（超執行緒）＝單實體核心模擬多邏輯核心 → 提升 CPU 多工效能。"
  },
  {
    id: 45,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "雲端與系統｜容器虛擬化 Docker",
    question: "下列哪個是用於虛擬化的技術？",
    options: { A: "Nginx", B: "MySQL", C: "Apache", D: "Docker" },
    answer: "D",
    explanation: "Docker 是作業系統層級的「容器虛擬化（Containerization）」技術，能將應用程式及其相依環境打包在輕量級容器中隔離執行。Nginx 與 Apache 為網頁伺服器，MySQL 為資料庫。",
    keyPoint: "Docker＝容器虛擬化技術；VMware / VirtualBox / KVM＝硬體層級虛擬機技術。"
  },
  {
    id: 46,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜生成對抗網路 GAN",
    question: "什麼是生成對抗網路（GAN）的應用？",
    options: { A: "檔案管理", B: "硬體維護", C: "圖像生成", D: "網路配置" },
    answer: "C",
    explanation: "GAN（Generative Adversarial Network，生成對抗網路）由「生成器（Generator）」與「判別器（Discriminator）」互相博弈訓練而成，最經典的應用就是高度逼真的「圖像生成」、風格轉換與影像修復。",
    keyPoint: "GAN（生成器 vs 判別器）→ 經典生成式 AI 架構，廣泛用於圖像生成。"
  },
  {
    id: 47,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機概論｜二進位系統",
    question: "什麼是數位科技的核心基礎？",
    options: { A: "區塊鏈技術", B: "雲端運算", C: "人工智慧", D: "二進位系統" },
    answer: "D",
    explanation: "所有數位電子裝置底層皆以高／低電位代表 1 與 0 的「二進位系統」（Binary System）進行資料表示、邏輯運算與儲存，是現代數位科技最根本的核心基礎。",
    keyPoint: "數位科技的底層核心基礎＝二進位系統（0 與 1）。"
  },
  {
    id: 48,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "數位邏輯｜二進位減法",
    question: "一個 4 位元二進位減法器，若輸入 A = 1010，B = 0011，輸出是什麼（二進位）？",
    options: { A: "1001", B: "1011", C: "1100", D: "0111" },
    answer: "D",
    explanation: "轉成十進位驗算最快速：A = (1010)₂ = 10，B = (0011)₂ = 3。A − B = 10 − 3 = 7，將 7 轉回 4 位元二進位即為 `(0111)₂`。",
    keyPoint: "(1010)₂ − (0011)₂ = 10 − 3 = 7 = (0111)₂。"
  },
  {
    id: 49,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C 語言字元指標",
    question: "以下 C 程式碼的輸出結果為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int main() {
    char str[]="Test";
    char* p =str;
    char* q=p+1;
    *q='a';
    p+=2;
    *p='r';
    printf("%s\\n", str);
    return 0;
}`,
    options: { A: "Test", B: "Tart", C: "Tert", D: "Terr" },
    answer: "B",
    explanation: "初始 `str` 為 `['T', 'e', 's', 't', '\\0']`。`p` 指向 `str[0]`，`q = p + 1` 指向 `str[1]`。執行 `*q = 'a'` 將 `str[1]` 改為 `'a'`（變為 `\"Tast\"`）。接著 `p += 2` 使 `p` 指向 `str[2]`，`*p = 'r'` 將 `str[2]` 改為 `'r'`（變為 `\"Tart\"`）。最後輸出 `Tart`。",
    keyPoint: "追蹤指標位移：q = p+1 改 str[1]='a'，p += 2 改 str[2]='r' → Tart。"
  },
  {
    id: 50,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C 語言位元運算",
    question: "以下 C 程式碼的輸出結果為何？",
    codeLang: "c",
    code: `#include <stdio.h>
int main() {
    int x=16,y=2;
    int z=(x>>1)|(y<<1);
    printf("%d\\n", z);
    return 0;
}`,
    options: { A: "13", B: "10", C: "8", D: "12" },
    answer: "D",
    explanation: "`x >> 1`（右移 1 位＝除以 2）= 16 / 2 = 8 = `(1000)₂`；`y << 1`（左移 1 位＝乘以 2）= 2 × 2 = 4 = `(0100)₂`。位元 OR 運算 `(1000)₂ | (0100)₂ = (1100)₂ = 12`。故輸出 `12`。",
    keyPoint: "右移 1 位＝÷2（16>>1=8）；左移 1 位＝×2（2<<1=4）；8 | 4 = 12。"
  },
  {
    id: 51,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Java void 關鍵字",
    question: "Java 中的「void」關鍵字表示什麼？",
    options: {
      A: "方法是靜態的",
      B: "方法沒有參數",
      C: "方法是抽象的",
      D: "方法沒有回傳值"
    },
    answer: "D",
    explanation: "在 Java（與 C/C++/C#）中，`void` 作為方法的回傳型態宣告，代表該方法執行完畢後「沒有回傳值」。靜態為 `static`，抽象為 `abstract`。",
    keyPoint: "void＝無回傳值；static＝靜態；abstract＝抽象。"
  },
  {
    id: 52,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Java ArrayList 操作",
    question: "以下 Java 程式碼的輸出結果為何？",
    codeLang: "java",
    code: `import java.util.ArrayList;
import java.util.List;
public class S52 {
    public static void main(String[] args) {
        List<String> list=new ArrayList<>();
        list.add("T");
        list.add(0, "A");
        list.remove(1);
        System.out.println(list);
    }
}`,
    options: { A: "[T]", B: "[A, T]", C: "[T, A]", D: "[A]" },
    answer: "D",
    explanation: "逐步追蹤 `list`：(1) `list.add(\"T\")` → `[\"T\"]`；(2) `list.add(0, \"A\")` 在索引 0 插入 `\"A\"` → `[\"A\", \"T\"]`；(3) `list.remove(1)` 移除索引 1 的 `\"T\"` → `[\"A\"]`。最後印出 `[A]`。",
    keyPoint: "ArrayList.add(0, x) 會將元素插在最前面並把原元素後移，索引從 0 算起。"
  },
  {
    id: 53,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 資料型態特性",
    question: "Python 中哪個資料型態是有序且可變的？",
    options: {
      A: "字典 (dict)",
      B: "列表 (list)",
      C: "元組 (tuple)",
      D: "集合 (set)"
    },
    answer: "B",
    explanation: "Python 列表（`list`）最經典的特性就是「有序（可透過索引存取）」且「可變（Mutable，可增刪修改元素）」。`tuple` 有序但不可變；`set` 無序且不可重複；`dict` 為鍵值對結構（雖自 3.7 起保留插入順序，但在傳統考試定義中，序列型有序且可變代表為 `list`）。",
    keyPoint: "list＝有序、可變；tuple＝有序、不可變；set＝無序、不重複。"
  },
  {
    id: 54,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 變數命名規則",
    question: "以下哪個是 Python 的合法變數名稱？",
    options: {
      A: "variable-name",
      B: "2variable_name",
      C: "variable_name",
      D: "class"
    },
    answer: "C",
    explanation: "Python 變數命名規則：只能包含字母、數字與底線 `_`，不可由數字開頭，且不可使用保留字（Keywords）。(A) 含減號 `-` 不合法；(B) 數字開頭不合法；(D) `class` 是保留字；僅 (C) `variable_name` 合法。",
    keyPoint: "變數命名禁「數字開頭、減號/空白等符號、保留字」。"
  },
  {
    id: 55,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 函式與串列",
    question: "以下 Python 程式碼的輸出結果為何？",
    codeLang: "python",
    code: `def S55(a, b):
    return a + b
x = [1, 2, 3, 4]
x[2] = S55(3, 4)
x.append(5)
print(x)`,
    options: {
      A: "[1, 2, 7, 4, 5]",
      B: "[1, 2, 3, 4, 5]",
      C: "[1, 7, 3, 4, 5]",
      D: "[5, 2, 7, 4, 5]"
    },
    answer: "A",
    explanation: "`S55(3, 4)` 回傳 `7`。`x[2] = 7` 將索引 2（第 3 個元素 `3`）改為 `7`，串列變為 `[1, 2, 7, 4]`。接著 `x.append(5)` 在尾端加入 `5`，最終輸出 `[1, 2, 7, 4, 5]`。",
    keyPoint: "Python 串列索引從 0 開始，x[2] 是第 3 個元素。"
  },
  {
    id: 56,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python nonlocal 與切片複製",
    question: "以下 Python 程式碼的輸出結果為何？",
    codeLang: "python",
    code: `def S56O():
    x = [1, 2, 3]
    y = x[:]
    def S56I():
        nonlocal x
        y[0] = 4
        x[2] += y[0]
    S56I()
    return x
print(S56O())`,
    options: {
      A: "[1, 2, 3]",
      B: "[1, 2, 7]",
      C: "[4, 2, 3]",
      D: "[4, 2, 7]"
    },
    answer: "B",
    explanation: "`y = x[:]` 複製出一份獨立的一維串列 `[1, 2, 3]`，因此 `y[0] = 4` 只改變 `y`（變 `[4, 2, 3]`），不會影響 `x[0]`（仍為 1）。接著 `x[2] += y[0]` 讓 `x[2] = 3 + 4 = 7`。最後回傳 `x` 為 `[1, 2, 7]`。",
    keyPoint: "一維串列切片 y = x[:] 會建立獨立複本，改 y[0] 不影響 x[0]。"
  },
  {
    id: 57,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python filter 與 lambda",
    question: "以下 Python 程式碼的輸出結果為何？",
    codeLang: "python",
    code: `x = [5, 4, 3, 2, 1]
y = list(filter(lambda a: a > 2, x))
z = list(filter(lambda a: a < 3, x))
print(y, z)`,
    options: {
      A: "[5, 4, 3, 2, 1]",
      B: "[2, 1] [5, 4, 3]",
      C: "[5, 4, 3] [2, 1]",
      D: "[2, 1, 5, 4, 3]"
    },
    answer: "C",
    explanation: "`filter()` 會保留原本串列的順序並篩選出符合條件的元素：`y` 篩選大於 2 者得 `[5, 4, 3]`；`z` 篩選小於 3 者得 `[2, 1]`。`print(y, z)` 以空白隔開輸出 `[5, 4, 3] [2, 1]`。",
    keyPoint: "filter(條件函式, 序列) 會依原順序保留回傳 True 的元素。"
  },
  {
    id: 58,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜C# Dictionary 操作",
    question: "以下 C# 程式碼的輸出結果為何？",
    codeLang: "csharp",
    code: `static void Main(string[] args){
    var d = new Dictionary<int, string> { { 1, "x" }, { 2, "y" }, { 3, "z" } };
    d[1]="z"; d[3]="x";
    Console.Write(d[2]);
    Console.Write(d[3]);
    Console.WriteLine(d[1]);
}`,
    options: { A: "xyz", B: "zyx", C: "yzx", D: "yxz" },
    answer: "D",
    explanation: "初始 `d = {1:\"x\", 2:\"y\", 3:\"z\"}`。修改後 `d[1] = \"z\"`、`d[3] = \"x\"`，`d[2]` 仍為 `\"y\"`。依序不換行印出 `d[2]`(`y`)、`d[3]`(`x`)、`d[1]`(`z`)，合併輸出為 `yxz`。",
    keyPoint: "Console.Write 不換行；依序查字典鍵 2→y、3→x、1→z 得 yxz。"
  },
  {
    id: 59,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "數位邏輯｜進位轉換（二進位轉三進位）",
    question: "將二進位 “00111010” 轉成三進位後，請問是下列哪一個？",
    options: { A: "58", B: "2011", C: "322", D: "72" },
    answer: "B",
    explanation: "先將二進位轉成十進位：`(00111010)₂` = 32 + 16 + 8 + 2 = 58。再以短除法轉成三進位：58 ÷ 3 = 19 餘 1；19 ÷ 3 = 6 餘 1；6 ÷ 3 = 2 餘 0；2 ÷ 3 = 0 餘 2。由下往上讀取餘數得 `(2011)₃`。（速解：三進位只會出現 0, 1, 2，選項中只有 B 合法！）",
    keyPoint: "三進位數字僅含 0、1、2；(00111010)₂ = 58 = 2×27 + 0×9 + 1×3 + 1×1 = (2011)₃。"
  },
  {
    id: 60,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜生成式 AI 工具應用",
    question: "請問下列那一個 AI 平台主要功能是文字生成音樂？",
    options: { A: "Sora", B: "Suno", C: "Gemini", D: "Gamma" },
    answer: "B",
    explanation: "各 AI 工具主要功能：Sora（OpenAI 文字生成影片）、Suno（文字生成音樂與人聲歌曲）、Gemini（Google 多模態大型語言模型）、Gamma（AI 簡報與網頁生成）。",
    keyPoint: "Suno＝AI 音樂；Sora＝AI 影片；Gamma＝AI 簡報；Gemini＝多模態對話模型。"
  },
  {
    id: 61,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "演算法｜排序時間複雜度",
    question: "哪一種排序演算法的平均時間複雜度是 O(n log n)？",
    options: {
      A: "氣泡排序",
      B: "插入排序",
      C: "合併排序",
      D: "選擇排序"
    },
    answer: "C",
    explanation: "氣泡排序（Bubble）、插入排序（Insertion）、選擇排序（Selection）的平均時間複雜度皆為 O(n²)；合併排序（Merge Sort）無論最佳、平均或最差時間複雜度皆穩定為 O(n log n)。",
    keyPoint: "O(n log n) 常見排序：合併排序（Merge）、快速排序（Quick 平均）、堆積排序（Heap）。"
  },
  {
    id: 62,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "演算法｜霍夫曼編碼 Huffman Coding",
    question: "假設有五個字元 A，B，C，D，E，其出現頻率分別為 A:10，B:20，C:5，D:35，E:30。使用霍夫曼編碼為這些字元編碼，下列哪個字元的編碼長度最長？",
    options: { A: "A", B: "B", C: "C", D: "D" },
    answer: "C",
    explanation: "霍夫曼編碼（Huffman Coding）採貪婪法，出現頻率越低的字元越早合併、距離樹根越遠，因此編碼位元長度越長。合併順序：C(5)+A(10)=15 → 15+B(20)=35 → E(30)+D(35)=65 → 35+65=100。頻率最低的 C（與 A 並列最深 3 位元）頻率最小為 5，故選 (C)。",
    keyPoint: "霍夫曼編碼原則：頻率越高→編碼越短；頻率越低→編碼越長。"
  },
  {
    id: 63,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "作業系統｜死結四個必要條件",
    question: "「死結」（Deadlock）是指在多個行程競爭資源時，產生的一種互相等待對方釋放資源而導致所有行程都無法繼續執行的情況。下列何者不是發生死結的必要條件？",
    options: {
      A: "互斥（Mutual Exclusion）",
      B: "佔用並等待（Hold and Wait）",
      C: "不可搶佔（No Preemption）",
      D: "優先權繼承（Priority Inheritance）"
    },
    answer: "D",
    explanation: "死結四個必要條件（Coffman 條件）：(1) 互斥（Mutual Exclusion）、(2) 佔用並等待（Hold and Wait）、(3) 不可搶佔（No Preemption）、(4) 循環等待（Circular Wait）。「優先權繼承」是用來解決「優先權反轉（Priority Inversion）」的機制，並非死結條件。",
    keyPoint: "死結四條件：互斥、佔用並等待、不可搶佔、循環等待（缺一不可）。"
  },
  {
    id: 64,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "演算法｜分治法 Divide and Conquer",
    question: "下列何者是典型的「分治法」(Divide and Conquer) 演算法？",
    options: {
      A: "循序搜尋（Sequential Search）",
      B: "快速排序（Quick Sort）",
      C: "堆疊操作（Stack Operation）",
      D: "貪婪演算法（Greedy Algorithm）"
    },
    answer: "B",
    explanation: "分治法（Divide and Conquer）將大問題拆解成規模較小的獨立子問題遞迴求解再合併結果，典型代表包括「快速排序（Quick Sort）」、「合併排序（Merge Sort）」與「二元搜尋（Binary Search）」。",
    keyPoint: "分治法經典代表：Quick Sort、Merge Sort、Binary Search。"
  },
  {
    id: 65,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "電腦網路｜私有 IP 位址分類（官方釋疑更正題）",
    question: "IP 位址 192.168.1.10 屬於哪一類私有 IP 位址範圍？",
    options: { A: "Class A", B: "Class B", C: "Class C", D: "Class D" },
    answer: "C",
    explanation: "RFC 1918 定義三類私有 IP 位址範圍：Class A 為 `10.0.0.0 – 10.255.255.255`；Class B 為 `172.16.0.0 – 172.31.255.255`；Class C 為 `192.168.0.0 – 192.168.255.255`。因此 `192.168.1.10` 屬於 Class C。（註：臺北市 114 年初試原公告參考答案誤植為 B，經筆試試題釋疑後已正式更正答案為 C。）",
    keyPoint: "三大私有 IP：10.x.x.x (Class A)、172.16–31.x.x (Class B)、192.168.x.x (Class C)。【本題官方釋疑已改為 C】"
  },
  {
    id: 66,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "電腦網路｜子網路遮罩 Subnet Mask",
    question: "在網路規劃中，子網路遮罩（Subnet Mask）的主要用途是下列何者？",
    options: {
      A: "加快網路傳輸速度",
      B: "區分 IP 位址中的網路位址和主機位址",
      C: "增加網路的安全性",
      D: "提供域名解析服務"
    },
    answer: "B",
    explanation: "子網路遮罩透過與 IP 位址進行位元 AND 運算，將 IP 位址劃分為「網路位址（Network ID）」與「主機位址（Host ID）」兩部分，以便路由器判斷目的地是否位於同一子網路。",
    keyPoint: "子網路遮罩功能＝區分 IP 中的網路位址（1 對應）與主機位址（0 對應）。"
  },
  {
    id: 67,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "電腦網路｜TCP/IP 傳輸層",
    question: "TCP/IP 模型中，哪一層負責資料的可靠傳輸，並進行流量控制與錯誤檢測？",
    options: {
      A: "應用層（Application Layer）",
      B: "傳輸層（Transport Layer）",
      C: "網路層（Network Layer）",
      D: "網路介面層（Network Interface Layer）"
    },
    answer: "B",
    explanation: "TCP/IP 四層架構中，「傳輸層」（Transport Layer，代表協定 TCP/UDP）負責端對端（End-to-End）連線，其中 TCP 提供可靠傳輸、封包排序、重傳機制、流量控制（Sliding Window）與錯誤檢測。",
    keyPoint: "可靠傳輸、流量控制、埠號（Port）定址 → 傳輸層（TCP）。"
  },
  {
    id: 68,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "雲端運算｜IaaS 實例",
    question: "下列何者屬於雲端運算服務模型中的 IaaS（Infrastructure as a Service）？",
    options: {
      A: "Gmail",
      B: "Google App Engine",
      C: "Amazon EC2（Elastic Compute Cloud）",
      D: "Microsoft Office 365"
    },
    answer: "C",
    explanation: "Amazon EC2 提供可彈性租用的虛擬伺服器主機，屬於典型的 IaaS（基礎設施即服務）。Google App Engine 屬於 PaaS（平台即服務）；Gmail 與 Microsoft Office 365 屬於 SaaS（軟體即服務）。",
    keyPoint: "AWS EC2＝IaaS；Google App Engine＝PaaS；Gmail / Office 365＝SaaS。"
  },
  {
    id: 69,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "雲端與系統｜虛擬化技術特性",
    question: "「虛擬化」（Virtualization）技術的主要優勢不包含下列何者？",
    options: {
      A: "提高硬體資源利用率",
      B: "簡化系統管理",
      C: "降低硬體採購成本",
      D: "大幅提升單一應用程式的執行效能"
    },
    answer: "D",
    explanation: "虛擬化（透過 Hypervisor 在單一實體機上運行多台 VM）可大幅提升硬體資源利用率、節省實體機採購與維運成本、簡化快照備份與遷移管理；但因多了虛擬化抽象層的額外開銷（Overhead），並不會「大幅提升單一應用程式的執行效能」（甚至略低於裸機直跑）。",
    keyPoint: "虛擬化優勢：提升資源利用率、降成本、易管理與隔離；不會大幅提升單一程式效能。"
  },
  {
    id: 70,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊安全｜釣魚郵件 Phishing",
    question: "「釣魚郵件」（Phishing Email）的主要目的是下列何者？",
    options: {
      A: "傳送有趣的笑話",
      B: "騙取使用者的個人敏感資訊（如帳號密碼）",
      C: "暗藏電腦病毒讓開啟的使用者中毒",
      D: "提供免費軟體下載"
    },
    answer: "B",
    explanation: "網路釣魚（Phishing）屬於社交工程攻擊，透過偽裝成銀行、官方機關或常用服務的電子郵件與假網站，誘騙受害者主動輸入帳號密碼、信用卡號等個人敏感資訊。",
    keyPoint: "Phishing（釣魚郵件）＝偽裝可信機構，騙取個資、帳密或金融資訊。"
  },
  {
    id: 71,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊安全｜兩步驟驗證 2FA",
    question: "「兩步驟驗證」（Two-Factor Authentication, 2FA）是指下列何者？",
    options: {
      A: "需輸入兩次不同密碼的驗證",
      B: "除了密碼外，還需要第二種驗證方式（如手機驗證碼）",
      C: "需要先輸入密碼，再輸入自己的手機號碼才可以登入",
      D: "密碼必須包含兩種不同類型的字元"
    },
    answer: "B",
    explanation: "雙因素／兩步驟驗證（2FA）結合至少兩種不同類別的驗證因子：(1) 你知道的（密碼）、(2) 你擁有的（手機 OTP 驗證碼、硬體金鑰）、(3) 你的生物特徵（指紋、臉部），大幅降低密碼外洩即被盜用的風險。",
    keyPoint: "2FA＝密碼（所知）＋第二種獨立驗證因子（如手機 OTP／驗證器 App／生物辨識）。"
  },
  {
    id: 72,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資訊安全｜DDoS 分散式阻斷服務攻擊",
    question: "DDoS（Distributed Denial of Service）攻擊的主要目的是下列何者？",
    options: {
      A: "竊取伺服器上的資料",
      B: "癱瘓目標伺服器或網路，使其無法提供正常服務",
      C: "植入勒索軟體",
      D: "竄改網站內容"
    },
    answer: "B",
    explanation: "DDoS（分散式阻斷服務攻擊）操縱大量殭屍電腦（Botnet）同時向目標伺服器發送海量無效請求，耗盡其頻寬、CPU 或連線數資源，破壞資訊安全的「可用性（Availability）」，使合法使用者無法存取正常服務。",
    keyPoint: "DDoS 攻擊目標＝破壞「可用性」，癱瘓伺服器或網路服務。"
  },
  {
    id: 73,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "資料結構｜中序轉後序運算式",
    question: "將中序運算式 A + B * C − D / E 轉換為後序運算式，結果為何？",
    options: {
      A: "A B C * + D E / −",
      B: "A B + C * D E / −",
      C: "A B C * D E / + −",
      D: "A B C + * D E − /"
    },
    answer: "A",
    explanation: "依運算子優先順序加上括號：`((A + (B * C)) − (D / E))`。將每組括號內的運算子移至右括號處並去括號：`B*C` → `BC*`；`A + (BC*)` → `ABC*+`；`D/E` → `DE/`；最後減法置尾得 `A B C * + D E / −`。",
    keyPoint: "先乘除後加減、同優先序由左至右：`((A + (B*C)) − (D/E))` → `A B C * + D E / −`。"
  },
  {
    id: 74,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "演算法｜二分搜尋法比對次數",
    question: "假設在一個已排序的資料 [2, 5, 7, 8, 11, 12, 18, 24, 31, 45, 39] 中使用二分搜尋法尋找數字 31。請問要經過幾次的比對才找到？",
    options: { A: "2次", B: "3次", C: "4次", D: "5次" },
    answer: "A",
    explanation: "陣列共 11 筆資料（索引 0～10，註：原題尾端 45, 39 應為命題排印誤植，不影響搜尋 31 過程）：\n第 1 次比對：low=0, high=10 → mid = (0+10)//2 = 5，值為 `12`（12 < 31，往右半部找，low = 6）。\n第 2 次比對：low=6, high=10 → mid = (6+10)//2 = 8，值為 `31`（命中！）。\n因此僅需 **2 次**比對即找到 31。",
    keyPoint: "mid = (low + high) // 2：第 1 次看索引 5 (12)，第 2 次看索引 8 (31) → 共 2 次。"
  },
  {
    id: 75,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜過度擬合 Overfitting",
    question: "在深度學習模型訓練過程中，若模型在訓練集上表現良好，但在未見過的測試集上表現較差，這種現象稱為下列何者？",
    options: {
      A: "欠擬合（Underfitting）",
      B: "過度擬合（Overfitting）",
      C: "梯度爆炸（Gradient Exploding）",
      D: "數據洩漏（Data Leakage）"
    },
    answer: "B",
    explanation: "訓練集表現好、測試集表現差，代表模型死背訓練資料與雜訊、缺乏泛化能力，稱為「過度擬合 / 過適」（Overfitting）。若訓練集與測試集表現都很差則是「欠擬合」（Underfitting）。",
    keyPoint: "訓練好、測試差 → Overfitting（114、115 年連續必考！）。"
  },
  {
    id: 76,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜CNN 池化層 Pooling",
    question: "卷積神經網路（CNN）中的哪一層，常被用來減少影像大小，同時保留重要特徵？",
    options: {
      A: "全連接層",
      B: "池化層",
      C: "輸出層",
      D: "批次正規化層"
    },
    answer: "B",
    explanation: "在 CNN 中，「卷積層（Convolutional Layer）」負責擷取局部特徵；「池化層（Pooling Layer，如 Max Pooling）」負責降採樣（Downsampling），縮小特徵圖尺寸、減少參數量與運算量，同時保留最顯著的重要特徵並提升平移不變性。",
    keyPoint: "CNN 縮小特徵圖大小、保留重要特徵 → 池化層（Pooling Layer）。"
  },
  {
    id: 77,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "程式設計｜Python 遞迴執行追蹤",
    question: "考慮以下 Python 遞迴函數，請問執行 count(3) 後的輸出結果是什麼？",
    codeLang: "python",
    code: `def count(n):
    if n <= 0:
        print("Go!")
    else:
        print(n)
        count(n - 1)`,
    options: {
      A: "Go! / 1 / 2 / 3",
      B: "3 / 2 / 1 / Go!",
      C: "3 / 2 / 1",
      D: "1 / 2 / 3 / Go!"
    },
    answer: "B",
    explanation: "因為 `print(n)` 在遞迴呼叫 `count(n - 1)` 之前，所以會先印出當前數字再往下遞迴：count(3) 印 3 → count(2) 印 2 → count(1) 印 1 → count(0) 觸發 `n <= 0` 印 `Go!`。依序輸出 `3`、`2`、`1`、`Go!`。",
    keyPoint: "print 在遞迴前 → 遞減印出 3, 2, 1, Go!；若 print 在遞迴後才會先印 Go! 再印 1, 2, 3。"
  },
  {
    id: 78,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "計算機結構｜NPU 神經處理單元",
    question: "NPU（Neural Processing Unit）的主要功能為何？",
    options: {
      A: "儲存大量資料",
      B: "執行影像轉檔",
      C: "加速神經網路推論與 AI 計算",
      D: "控制作業系統啟動"
    },
    answer: "C",
    explanation: "NPU（Neural Processing Unit，神經網路處理單元）是專為人工智慧深度學習中的矩陣與張量運算設計的專用處理器，能以高效率、低功耗加速神經網路推論與裝置端 AI（Edge AI）計算。",
    keyPoint: "NPU＝專為加速神經網路推論與 AI 矩陣運算設計的晶片。"
  },
  {
    id: 79,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "電腦網路｜子網路切割 CIDR",
    question: "如果你有一個 IP 網段為 192.168.1.0/24，將它分成兩個相等的子網路，下列哪一個是其中一個子網路的網路位址？",
    options: {
      A: "192.168.1.128/25",
      B: "192.168.1.0/26",
      C: "192.168.2.0/24",
      D: "192.168.1.255/25"
    },
    answer: "A",
    explanation: "將 `/24`（256 個 IP）平分成 2 個子網路，需向主機位元借 1 位元，遮罩變為 `/25`（每個子網路 128 個 IP）。兩個子網路的網路位址分別為：`192.168.1.0/25`（範圍 .0~.127）與 `192.168.1.128/25`（範圍 .128~.255）。(D) 的 .255 是廣播位址而非網路位址。",
    keyPoint: "/24 切 2 個子網路 → /25，網路位址為 .0/25 與 .128/25。"
  },
  {
    id: 80,
    section: "cs",
    sectionName: "資訊科技專業科目",
    points: 1.75,
    topic: "人工智慧｜KNN 演算法",
    question: "機器學習中的 KNN 演算法在分類時的核心原則是什麼？",
    options: {
      A: "訓練模型來預測未來的資料走勢",
      B: "建立決策樹來進行分類",
      C: "根據距離選出鄰近的 K 個資料點決定分類",
      D: "使用隨機抽樣的方式進行分類"
    },
    answer: "C",
    explanation: "KNN（K-Nearest Neighbors，K 最近鄰演算法）屬於監督式學習中的懶惰學習（Lazy Learning），在分類未知資料點時，會計算它與訓練資料間的距離（如歐幾里得距離），選出距離最近的 K 個鄰居，以「多數決」決定其類別。",
    keyPoint: "KNN 分類核心：計算距離 → 找最近的 K 個鄰居 → 多數決投票決定分類。"
  }
];
