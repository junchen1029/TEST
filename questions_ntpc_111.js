window.NTPC_111_QUESTIONS = [
  {
    id: 1, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜BST 插入節點",
    question: "二元搜尋樹根節點為 10，左子節點 6（左 2 [左 0、右 4]、右 8），右子節點 14（左 12、右 16 [右 18]）。如果現在要加入數字 7 的話，7 的親代節點（parent node）會是哪一個數字的節點？",
    options: { A: "6", B: "2", C: "8", D: "4" },
    answer: "C",
    explanation: "依 BST 規則從根節點比較：`7 < 10` 往左到 `6` → `7 > 6` 往右到 `8` → `7 < 8` 放入 `8` 的左子節點。故 7 的親代節點為 `8`。",
    keyPoint: "7 < 10 → 7 > 6 → 7 < 8，掛在 8 的左邊，親代節點為 8。"
  },
  {
    id: 2, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜動態規劃 DP 特性",
    question: "動態規劃（dynamic programming）演算法讓我們可以節省計算的時間，應用在許多實務問題。以下關於動態規劃演算法的敘述何者正確？",
    options: {
      A: "即使計算省時，在適當條件之下，仍保證會找到最佳答案",
      B: "因為技術特殊，所以必須特殊程式語言才能實踐",
      C: "為了節省計算時間，演算法所找到的答案無法保證是最佳答案",
      D: "以上 A、B 和 C 都是錯誤的敘述"
    },
    answer: "A",
    explanation: "動態規劃在問題具備「最佳子結構（Optimal Substructure）」與「重疊子問題（Overlapping Subproblems）」條件下，透過記憶化儲存子問題解避免重複計算，不僅省時且「保證能找到全域最佳解」。",
    keyPoint: "動態規劃（DP）：滿足最佳子結構時，省時且保證求得最佳解。"
  },
  {
    id: 3, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "演算法｜函數成長速率排序",
    question: "當 n 夠大時，下列時間複雜度成長大小排序何者正確？",
    options: {
      A: "n³ > 2ⁿ > n² > n log n > n > log n",
      B: "2ⁿ > n³ > n² > n log n > n > log n",
      C: "2ⁿ > n³ > n² > n log n > log n > n",
      D: "2ⁿ > n³ > n² > n log n > n! > log n"
    },
    answer: "B",
    explanation: "漸進成長速率由大到小：`n! > 2ⁿ > n³ > n² > n log n > n > log n > 1`。故選 (B)。",
    keyPoint: "成長速率：n! > 2ⁿ > n³ > n² > n log n > n > log n。"
  },
  {
    id: 4, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機概論｜機器語言與組合語言",
    question: "下列敘述何者不正確？",
    options: {
      A: "使用機器碼替代文字符號撰寫程式的語言，稱為組合語言",
      B: "機器語言的缺點，就是每種電腦的中央處理器其機器語言並不相同",
      C: "組合語言的缺點，就是每種電腦的中央處理器其機器語言並不相同",
      D: "對於電腦來說，它真正所懂得的語言只有一種，就是機器語言"
    },
    answer: "A",
    explanation: "組合語言（Assembly Language）剛好相反：是用易讀的「助記文字符號（Mnemonics，如 ADD、MOV）」來替代 0/1 機器碼！故 (A) 寫反了，不正確。",
    keyPoint: "組合語言＝用文字符號（助記碼）替代機器碼，而非用機器碼替代文字符號。"
  },
  {
    id: 5, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 負索引與切片",
    question: "令 `astr = 'nicetaipei'` 是一個 Python 字串；令 `blist = list(astr)`。下列何者錯誤？",
    options: {
      A: "blist[3] == 'e'",
      B: "blist[-3] == 'p'",
      C: "blist[-1:] == 'ei'",
      D: "type(blist[-1:-2]) 是一個 list"
    },
    answer: "C",
    explanation: "`blist` 為 `['n','i','c','e','t','a','i','p','e','i']`。`blist[-1:]` 是對 list 做切片，從最後一個元素切到尾端，結果是單元素串列 `['i']`，絕非字串 `'ei'`！故 (C) 錯誤。",
    keyPoint: "對 list 切片結果仍是 list；blist[-1:] 為 ['i']。"
  },
  {
    id: 6, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料結構｜優先佇列 Priority Queue",
    question: "依序對於一個 priority queue 執行 push(4)、push(8)、push(3)、push(5)、push(2)，下列哪一個由 top 往下的排列最能反映其優先順序內容？",
    options: {
      A: "top → [8, 5, 4, 3, 2]",
      B: "top → [2, 5, 3, 8, 4]",
      C: "top → [2, 4, 8, 3, 5]",
      D: "top → [4, 8, 3, 5, 2]"
    },
    answer: "A",
    explanation: "優先佇列（預設為 Max Priority Queue）會依優先權由大到小排列，最大元素永遠位於頂端（top），故依序為 `8, 5, 4, 3, 2`。",
    keyPoint: "Priority Queue 依優先權排序（預設由大到小），top 必為最大值 8。"
  },
  {
    id: 7, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "編譯器原理｜語法分析階段",
    question: "以 C 語言為例，假設變數 i 已經適當宣告，則 `for (i=0, i<10, i++)` 仍然是一道錯誤指令。這是屬於編譯器下列哪一階段分析所發現的錯誤？",
    options: {
      A: "lexical analysis",
      B: "procedural analysis",
      C: "semantic analysis",
      D: "syntactic analysis"
    },
    answer: "D",
    explanation: "C 語言的 `for` 迴圈三個區段必須用分號 `;` 分隔，誤寫成逗號 `,` 違反程式語言的文法規則（Grammar），會在「語法分析（Syntactic Analysis / Parsing）」階段被抓出錯誤。",
    keyPoint: "編譯器三分析：詞法（字元／Token 拼法）→ 語法（文法結構如少分號）→ 語意（型態不符／未宣告）。"
  },
  {
    id: 8, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言指標變數本質",
    question: "宣告 `int *t;` 下列何者錯誤？",
    options: {
      A: "宣告一個「變數」，「變數名稱」叫做 t",
      B: "t 代表一塊記憶體空間之「地址」",
      C: "t 對應的「記憶體空間」「可」存放一個「整數」",
      D: "「變數 t 之值」目前為 garbage"
    },
    answer: "C",
    explanation: "`t` 本身是指標變數，`t` 自己的記憶體空間存放的是「指向 int 的記憶體位址（Address）」，而不是直接存放整數（`*t` 所指向的空間才存放整數）。故 (C) 錯誤。",
    keyPoint: "指標變數 t 存的是「位址」，*t 指向的空間才存整數值。"
  },
  {
    id: 9, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言懸空 else (Dangling Else)",
    question: "執行以下 C 語言程式指令，會列印什麼？",
    codeLang: "c",
    code: `int num=3, me=6;
if (num>=5)
    if (num>10)
        me = 10;
else
    me = 12;
printf("%d", me);`,
    options: { A: "3", B: "6", C: "10", D: "12" },
    answer: "B",
    explanation: "C 語言沒有大括號時，縮排不影響語意，`else` 永遠與「最近」且尚未配對的 `if`（即 `if (num > 10)`）配對！因為外層 `num >= 5`（3 >= 5）為假，整個內層 `if-else` 都不會執行，`me` 保持原值 `6`。",
    keyPoint: "C 語言 Dangling Else 原則：else 永遠配對最近的 if，不受縮排影響！"
  },
  {
    id: 10, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜C 語言函式指標",
    question: "以下 C 程式在「填入乙」的位置應該選哪一選項，才能在執行完成時得到 200？",
    codeLang: "c",
    code: `#include <stdio.h>
#include <stdlib.h>
typedef int (*item15)(int, int*);
int abc(int a, int* b) { return a + *b; }
int main(){
    int *a, b=100;
    item15 c;
    a = &b;
    c = &abc;
    printf("%d", 填入乙);
}`,
    options: { A: "c(a,b)", B: "abc(a,&b)", C: "c(*a,&b)", D: "abc(*a,b)" },
    answer: "C",
    explanation: "`c` 是指向 `abc(int, int*)` 的函式指標，第 1 參數要 `int`（可用 `*a` 取值 100），第 2 參數要 `int*`（可用 `&b` 取位址）。呼叫 `c(*a, &b)` 計算 `100 + 100 = 200`。",
    keyPoint: "核對參數型態：(int, int*) → *a 是 int，&b 是 int* → c(*a, &b)。"
  },
  {
    id: 11, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python Lambda 條件運算式",
    question: "完成以下 Python lambda function 定義：`item14 = lambda x, y: 填入甲`，使呼叫 `item14(2, 3)` 得到 3，應填入何者？",
    options: { A: "x if x>y else y", B: "if x>y x else y", C: "x if x>y else: y", D: "if x>y: x else: y" },
    answer: "A",
    explanation: "Python 單行三元條件運算式（Conditional Expression）標準語法為 `值1 if 條件 else 值2`（不加冒號），故為 `x if x > y else y`。",
    keyPoint: "Python 三元運算子語法：A if cond else B（無冒號）。"
  },
  {
    id: 12, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 字典走訪加總",
    question: "執行以下 Python 程式，會看到什麼數字？",
    codeLang: "python",
    code: `dict16 = dict()
for i in range(5):
    dict16[i] = 2*i + 1
print(sum([key+value for key, value in dict16.items()]))`,
    options: { A: "52", B: "22", C: "35", D: "51" },
    answer: "C",
    explanation: "`dict16 = {0:1, 1:3, 2:5, 3:7, 4:9}`。每對 `key + value` 依序為 `1, 4, 7, 10, 13`，總和為 `1 + 4 + 7 + 10 + 13 = 35`。",
    keyPoint: "1 + 4 + 7 + 10 + 13 = 35。"
  },
  {
    id: 13, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 類別與方法",
    question: "執行以下 Python 程式，會看到什麼數字？",
    codeLang: "python",
    code: `class Item17:
    def __init__(self, a, b):
        self.aa = a
        self.bb = b
    def ask(self):
        if self.aa < self.bb:
            return self.aa
        else:
            return self.bb
print(max(Item17(3,5).ask(), Item17(8,2).ask()))`,
    options: { A: "2", B: "3", C: "5", D: "8" },
    answer: "B",
    explanation: "`ask()` 回傳兩數較小值：`Item17(3,5).ask() = 3`、`Item17(8,2).ask() = 2`。再取 `max(3, 2) = 3`。",
    keyPoint: "max(min(3,5), min(8,2)) = max(3, 2) = 3。"
  },
  {
    id: 14, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "程式設計｜Python 正規表達式 re.findall",
    question: "執行以下 Python 程式，會看到哪一個數字？",
    codeLang: "python",
    code: `import re
pattern = re.compile(r'[ok]+')
astr = "This book is great. That one is just ok."
print(len(re.findall(pattern, astr)))`,
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "B",
    explanation: "`[ok]+` 比對連續出現 1 次以上的 `'o'` 或 `'k'` 字元。在字串中依序找到：`book` 裡的 `'ook'`、`one` 裡的 `'o'`、結尾的 `'ok'`，共 **3** 筆！",
    keyPoint: "[ok]+ 匹配連續的 o 或 k：'ook'、'o'、'ok' → 共 3 筆。"
  },
  {
    id: 15, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機概論｜儲存容量與中文字數",
    question: "1 GB 磁碟可以存放多少個中文字？（以常見 2 Bytes／中文字計）",
    options: { A: "512,000,000 個字", B: "256,000,000 個字", C: "536,870,912 個字", D: "以上皆非" },
    answer: "C",
    explanation: "`1 GB = 2³⁰ Bytes = 1,073,741,824 Bytes`。傳統 Big5 /雙位元組中文字每字佔 2 Bytes，可存放 `2³⁰ ÷ 2 = 2²⁹ = 536,870,912` 個中文字。",
    keyPoint: "1 GB = 2³⁰ Bytes；每中文字 2 Bytes → 2²⁹ = 536,870,912 字。"
  },
  {
    id: 16, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "計算機結構｜五大單元功能",
    question: "下列敘述何者正確？",
    options: {
      A: "控制單元可說是電腦的核心，將資料讀入此單元進行運算後送回記憶單元",
      B: "電腦藉由控制單元將運算的結果顯示或列印出來",
      C: "控制單元是電腦輸出資料的管道",
      D: "算術與邏輯單元可說是電腦的核心，當資料由輸入單元送至記憶單元後，再將資料讀入此單元進行運算，最後才將運算的結果送回記憶單元"
    },
    answer: "D",
    explanation: "負責實際執行加減乘除與邏輯運算的是「算術與邏輯單元（ALU）」，輸出顯示由輸出單元負責，控制單元（CU）則負責解碼指令與協調各單元運作。故 (D) 正確。",
    keyPoint: "ALU 負責運算；CU 負責控制協調；輸出單元負責顯示列印。"
  },
  {
    id: 17, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "軟體工程｜軟體開發生命週期 SDLC",
    question: "軟體系統的開發有許多可能的模式，下列何者不屬於 software development life cycle？",
    options: { A: "waterfall model", B: "incremental model", C: "iterative model", D: "translation model" },
    answer: "D",
    explanation: "常見 SDLC 模型包含瀑布模式（Waterfall）、漸進模式（Incremental）、迭代模式（Iterative）、螺旋模式（Spiral）、敏捷開發（Agile）等，不包含 `translation model`。",
    keyPoint: "SDLC 模型無 translation model。"
  },
  {
    id: 18, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜密碼學相關名詞",
    question: "下列何者技術與加密（cryptosystem）最不相關？",
    options: { A: "symmetric-key schemes", B: "public-key encryption", C: "RSA", D: "context switch" },
    answer: "D",
    explanation: "`context switch`（內容切換）是作業系統 CPU 排程在切換不同行程時保存與載入暫存器狀態的機制，與加密系統無關。",
    keyPoint: "Context Switch＝作業系統 CPU 切換行程的動作，非密碼學技術。"
  },
  {
    id: 19, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜CPU 排程 vs 記憶體分頁",
    question: "下列何者不是作業系統中管理計算程序（process）使用計算單元（processing unit）的相關技術？",
    options: { A: "CPU scheduler", B: "paging", C: "queueing models", D: "load balancing" },
    answer: "B",
    explanation: "CPU scheduler、queueing models、load balancing 皆與處理器排程及多核負載平衡有關；`paging`（分頁）則是「記憶體管理」技術。",
    keyPoint: "Paging 屬記憶體管理，非處理器排程技術。"
  },
  {
    id: 20, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "大數據｜資料探勘應用辨別",
    question: "下列何者不是資料探勘的典型應用例子？",
    options: {
      A: "在圖書館館藏中找出類別屬於資訊科技的圖書",
      B: "找出潛在的讀者名單",
      C: "了解讀者族群的屬性",
      D: "預測目前哪些讀者可能流失"
    },
    answer: "A",
    explanation: "資料探勘（Data Mining）是從大量資料中發掘隱藏模式、分群與預測未來（如潛在客群、分群屬性、流失預測）。單純依明確欄位條件查詢「類別＝資訊科技」只是基本資料庫檢索（SQL Query），並非資料探勘。",
    keyPoint: "明確條件查詢＝資料庫檢索；發掘隱藏規律、分群與預測＝資料探勘。"
  },
  {
    id: 21, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料科學｜資料前置處理",
    question: "下列何者不是資料前置處理事項？",
    options: { A: "資料的淨化", B: "資料探勘", C: "格式轉換", D: "表格的連結" },
    answer: "B",
    explanation: "資料前置處理（Data Preprocessing）包含資料清理／淨化、整合（表格連結）、格式轉換與歸約；「資料探勘（Data Mining）」則是前置處理完成後的下一個分析建模階段。",
    keyPoint: "前置處理（清理、整合、轉換）完成後，才進入「資料探勘」階段。"
  },
  {
    id: 22, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜深度學習特性",
    question: "下列何者不是深度學習網路的優點？",
    options: { A: "結構簡單", B: "高速的運算功能", C: "有記憶能力", D: "有學習、容錯能力" },
    answer: "A",
    explanation: "深度學習網路包含大量隱藏層與數百萬至數千億個參數權重，網路「結構非常複雜」且常具黑箱特性（不易解釋），絕非「結構簡單」。故選 (A)。",
    keyPoint: "深度學習網路層數深、參數龐大 → 結構複雜（非結構簡單）。"
  },
  {
    id: 23, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "物聯網資安｜韌體更新機制",
    question: "一般而言，物聯網裝置多因缺乏下列哪一種機制導致發現漏洞時，被攻擊的風險將持續存在？",
    options: { A: "無法與防火牆整合", B: "預設帳戶密碼無法修改", C: "無法執行弱點掃描", D: "韌體更新機制" },
    answer: "D",
    explanation: "許多廉價或早期物聯網（IoT）裝置出廠後未設計 OTA 遠端「韌體更新機制（Firmware Update）」，導致安全漏洞曝光後無法修補，成為永久暴露的資安破口（如 Mirai 殭屍網路）。",
    keyPoint: "IoT 裝置長期漏洞難修補主因＝缺乏安全「韌體更新機制」。"
  },
  {
    id: 24, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "嵌入式系統｜即時性與穩定度",
    question: "關於嵌入式系統下列何者敘述錯誤？",
    options: {
      A: "通常執行特定功能",
      B: "不需要嚴格的時序與穩定度要求",
      C: "全自動操作循環",
      D: "以微電腦與周邊構成核心"
    },
    answer: "B",
    explanation: "嵌入式系統廣泛應用於汽車煞車 ABS、醫療儀器、航太與工業控制，往往對「即時時序（Real-time）與高穩定可靠度」有極為嚴格的要求。故 (B) 錯誤。",
    keyPoint: "嵌入式系統特色：專用特定功能、資源受限、常具嚴格即時性與高穩定度要求。"
  },
  {
    id: 25, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "數位邏輯｜六進位加法",
    question: "把兩個六進位的數字 0431 和 1234 相加，下列敘述何者正確？",
    options: { A: "是十進位的 1665", B: "是四進位的 13120", C: "是六進位的 2105", D: "是五進位的 3333" },
    answer: "C",
    explanation: "直接以六進位直式相加（逢 6 進 1）：\n- 個位：1 + 4 = `5`\n- 六位：3 + 3 = 6 → 寫 `0` 進 1\n- 36位：4 + 2 + 1 = 7 → 寫 `1` 進 1\n- 216位：0 + 1 + 1 = `2`\n結果為六進位的 **`2105`**！",
    keyPoint: "六進位加法逢 6 進 1：0431₆ + 1234₆ = 2105₆。"
  },
  {
    id: 26, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "多媒體｜無失真與破壞性壓縮",
    question: "以下關於壓縮資料的技術的敘述何者有誤？",
    options: {
      A: "統計技術可以應用於壓縮資料",
      B: "壓縮資料總是會讓資料失真，但是不會有礙後續資料處理",
      C: "我們可以壓縮資料並且可以完整還原資料（不會失真）",
      D: "rar 和 zip 都是壓縮檔案的類型"
    },
    answer: "B",
    explanation: "資料壓縮分為「無失真壓縮（Lossless，如 ZIP、PNG、Huffman，可 100% 完整還原）」與「破壞性壓縮（Lossy，如 JPEG、MP3）」，並非「總是會讓資料失真」。故 (B) 有誤。",
    keyPoint: "無失真壓縮（ZIP/RAR/PNG/FLAC）可完整還原不失真。"
  },
  {
    id: 27, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料科學｜資料蒐集術語",
    question: "數據分析工作經常需要先獲得原始數據然後把資料轉換成電腦可分析的形式，以下相關敘述何者不正確？",
    options: {
      A: "從電腦網路上的網頁自動下載資料的程式叫做 crawler",
      B: "把田野調查所得的錄音檔案內容逐字繕打成文字檔案叫做 transcribe",
      C: "optical character recognition 是辨識紙本書籍上的文字並且轉換成電腦文字檔案",
      D: "以文字形式（字母或者音標）把錄音資料內容的聲音記錄下來稱為 transform"
    },
    answer: "D",
    explanation: "將錄音聲音轉寫為文字或音標的動作稱為「轉錄（Transcribe / Transcription）」，而非 `transform`（轉換資料型態／結構）。故 (D) 不正確。",
    keyPoint: "爬蟲＝crawler；語音轉文字＝transcribe；圖片文字辨識＝OCR。"
  },
  {
    id: 28, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "物聯網｜感測器節點設計",
    question: "規劃物聯網中的感測器節點，首要的考慮要素為何？",
    options: { A: "低功耗", B: "高資料傳輸率", C: "高度加密", D: "搭配高效能處理器" },
    answer: "A",
    explanation: "物聯網感測器節點多部署在偏遠或無外接電源環境，仰賴電池長期運作數月甚至數年，因此「低功耗（Low Power Consumption）」是硬體與通訊協定規劃的首要考量。",
    keyPoint: "IoT 感測器節點首要設計考量＝低功耗（延長電池壽命）。"
  },
  {
    id: 29, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "機率統計｜獨立事件聯集機率",
    question: "設 A、B 是兩個獨立事件，若 P(A) = 0.4，P(B) = 0.5，則 P(A ∪ B) 為何？",
    options: { A: "0.6", B: "0.7", C: "0.8", D: "0.9" },
    answer: "B",
    explanation: "A、B 獨立，故 `P(A ∩ B) = P(A) × P(B) = 0.4 × 0.5 = 0.2`。依排容原理：`P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.4 + 0.5 − 0.2 = 0.7`。",
    keyPoint: "獨立事件：P(A∪B) = P(A) + P(B) − P(A)P(B) = 0.4 + 0.5 − 0.2 = 0.7。"
  },
  {
    id: 30, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "大數據｜結構化資料實例",
    question: "下列資料何者為結構化資料（Structured data）？",
    options: { A: "照片分享資料", B: "網路影音資料", C: "客戶交易資料表", D: "社群討論文章資料" },
    answer: "C",
    explanation: "「客戶交易資料表」具有固定欄位定義與二維表格格式（可存於關聯式資料庫），屬於結構化資料；照片、影音與自由文字貼文皆為非結構化資料。",
    keyPoint: "固定欄位表格（關聯式資料表）＝結構化資料。"
  },
  {
    id: 31, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料通訊｜訊號雜訊比 SNR",
    question: "訊號雜訊比（Signal-to-Noise Ratio, SNR），通常在網路系統中的何處測量？",
    options: { A: "發送端", B: "傳輸中繼站", C: "交換中心", D: "接收端" },
    answer: "D",
    explanation: "訊號在經過傳輸媒介後會產生衰減並混入環境雜訊，因此在「接收端（Receiver）」測量 SNR 最能真實反映訊號品質與可解調程度。",
    keyPoint: "SNR（訊雜比）於「接收端」測量以評估傳輸品質。"
  },
  {
    id: 32, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料通訊｜漢明距離 Hamming Distance",
    question: "已知 A = (10101)₂、B = (11110)₂，則其漢明距離（Hamming distance）為何？",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "B",
    explanation: "漢明距離為兩組等長位元串中「對應位置數值不同」的位元個數（即 `A XOR B` 中 `1` 的個數）：`10101 XOR 11110 = 01011`，共有 **3** 個 1，故漢明距離為 `3`。",
    keyPoint: "漢明距離＝兩串 XOR 後 1 的個數：10101 ⊕ 11110 = 01011 → 3。"
  },
  {
    id: 33, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "電腦網路｜VPN 通訊協定",
    question: "下列何者不是應用在「虛擬私有網路」（VPN）上的通訊協定？",
    options: { A: "TFTP", B: "PPTP", C: "IPsec", D: "SSL" },
    answer: "A",
    explanation: "PPTP、L2TP、IPsec、SSL/TLS（如 OpenVPN）與 WireGuard 皆為 VPN 通道協定；`TFTP`（Trivial File Transfer Protocol）是基於 UDP 的簡易檔案傳輸協定，與 VPN 無關。",
    keyPoint: "TFTP＝簡易檔案傳輸協定（UDP 69），非 VPN 協定。"
  },
  {
    id: 34, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "作業系統｜死結 Deadlock",
    question: "系統中存在一組程序，陷入互相等待對方所擁有資源的情況，造成所有的程序無法往下執行，使得 CPU 利用度大幅降低。下列何者屬之？",
    options: { A: "死結（Deadlock）", B: "碰撞（Collision）", C: "佇列（Queue）", D: "迴歸（Regression）" },
    answer: "A",
    explanation: "多個行程互相佔用並等待對方資源而永久停滯的現象即為「死結（Deadlock）」。",
    keyPoint: "互相等待資源無法前進 → 死結（Deadlock）。"
  },
  {
    id: 35, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜替換式加密反函數解密",
    question: "發信者使用 `def prob35(msg, key): return [key[x] for x in msg]` 加密訊息，使用密鑰 `{'a':'b', 'b':'c', 'c':'a'}`。收訊人要使用以下哪一個 key 透過同一函式才能還原原本訊息？",
    codeLang: "python",
    code: `def prob35(msg, key):
    return [key[x] for x in msg]`,
    options: {
      A: "{'a': 'b', 'b': 'c', 'c': 'a'}",
      B: "{'a': 'a', 'b': 'b', 'c': 'c'}",
      C: "{'a': 'a', 'b': 'c', 'c': 'b'}",
      D: "{'a': 'c', 'b': 'a', 'c': 'b'}"
    },
    answer: "D",
    explanation: "加密對應為 `a→b, b→c, c→a`；解密須為其「反函數」將鍵值對調：`b→a, c→b, a→c`，即 `{'a':'c', 'b':'a', 'c':'b'}`。故選 (D)。",
    keyPoint: "替換密碼解密金鑰＝加密字典的鍵值對調（反映射）。"
  },
  {
    id: 36, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "人工智慧｜Deepfake 技術範疇",
    question: "以下關於人工智慧應用的敘述何者有誤？",
    options: {
      A: "機器學習是人工智慧的重要領域之一",
      B: "深度學習底層技術牽涉微積分等高深數學",
      C: "影像辨識技術可能應用於武器研發",
      D: "Deepfake 技術的使用範圍是偽造文本"
    },
    answer: "D",
    explanation: "Deepfake（深度偽造）主要利用生成式深度學習（如 GAN、擴散模型）合成或替換逼真的「人臉影像、影片與擬真語音」，並非以偽造純文本為主要範疇。故 (D) 有誤。",
    keyPoint: "Deepfake 主要應用於偽造「影音與人臉換臉／語音合成」，非偽造純文字。"
  },
  {
    id: 37, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜資安縱深防禦觀念",
    question: "以下關於資訊安全的敘述何者不正確？",
    options: {
      A: "電腦安裝了防毒軟體之後就不必再擔心資訊安全的相關問題",
      B: "病毒軟體可能透過個人的電腦竊取公司電腦系統的資料，藉以勒索贖金",
      C: "不隨意點選網址連結是避免電腦被植入惡意程式的基本原則",
      D: "入侵電腦的惡意軟體可能把電腦上的檔案加密，使得我們無法取得自己的資料"
    },
    answer: "A",
    explanation: "防毒軟體無法防範所有攻擊（例如零時差漏洞、社交工程釣魚、弱密碼外洩），資訊安全需採「縱深防禦」、定期更新修補、備份與人員資安意識並行。故 (A) 不正確。",
    keyPoint: "沒有單一工具能 100% 防禦所有資安威脅，須採多層次縱深防禦。"
  },
  {
    id: 38, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊倫理｜著作權法共有著作",
    question: "以下關於著作合理使用的敘述何者不正確？",
    options: {
      A: "依法設立之各級學校及其擔任教學之人，為學校授課需要，在合理範圍內，得重製他人已公開發表之著作",
      B: "圖書館於保存資料之必要者得就其收藏之著作重製之",
      C: "某甲與某乙為著作財產權的共有人，兩人都可以自行利用該作品，不須先行知會對方",
      D: "針對自然人，我國智慧財產權的保護年限是到自然人死亡之後 50 年"
    },
    answer: "C",
    explanation: "依我國《著作權法》第 40-1 條規定，共有之著作財產權，非經著作財產權人「全體同意」，不得行使之（各共有人無正當理由不得拒絕同意），絕非「可自行利用不須知會對方」。故 (C) 不正確。",
    keyPoint: "共有著作財產權之行使，依法須經全體共有人同意（著作權法第 40-1 條）。"
  },
  {
    id: 39, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資訊安全｜零時差攻擊 Zero-day Attack",
    question: "未修補的漏洞在廠商釋出修補更新之前，就是一場駭客與廠商之間的競賽。下列何者就是利用尚未修補的漏洞進行攻擊？",
    options: {
      A: "釣魚（Phishing）",
      B: "中間人攻擊（Man in the middle attack）",
      C: "零時差攻擊（Zero day attack）",
      D: "阻斷服務攻擊（Denial of service attack）"
    },
    answer: "C",
    explanation: "趁軟體廠商尚未發現或尚未釋出修補程式（修補天數為 0 天）前，搶先利用該未知漏洞發動的攻擊，稱為「零時差攻擊（Zero-day Attack）」。",
    keyPoint: "利用尚未公開或尚未修補的漏洞攻擊 → Zero-day Attack（零時差攻擊）。"
  },
  {
    id: 40, section: "cs", sectionName: "新北市資訊科技科", points: 2.5,
    topic: "資料庫｜資料庫管理師 DBA 職責",
    question: "下列何者不是資料庫管理師（DBA）的職責？",
    options: {
      A: "決定資料庫的架構與資訊內容",
      B: "決定儲存結構和存取策略",
      C: "使用權的檢驗和核准程序",
      D: "開發前端應用程式"
    },
    answer: "D",
    explanation: "DBA（Database Administrator）負責資料庫架構規劃、效能調校、儲存與備份策略、帳號權限控管與資安稽核；「開發前端應用程式」屬於前端工程師（Frontend Developer）的職責。",
    keyPoint: "DBA 管資料庫架構、效能、備份與權限；前端 App 開發屬前端工程師。"
  }
];
