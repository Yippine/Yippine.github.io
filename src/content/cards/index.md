---
title: "概念卡總表：每個做法怎麼誕生、上下限在哪、為什麼被下一個取代"
---
# 概念卡總表

這裡是全站的概念卡庫：每寫一篇，用到的概念卡就併進來，卡片會一直累積。

主文講故事，卡片放細節：每張卡記一個做法的誕生、用途、上下限、邊界，和它為什麼被下一張取代。

出處欄只放讀者查得到的公開來源；「作者自述／作者筆記／作者實測」是作者本人的紀錄，目前沒有公開版本，數字可對照[系列總覽文](/fos/00-overview/)。

## FOS 演化：從一句話交付到公式（13 張）

照順序讀，就是 FOS 從「一句話交付」走到「公式是 DNA」的路線。

這條路線的完整故事，寫在〈[Spec、圖表、契約全都爆了](/fos/02-e1-explosion-loop/)〉。

其中分類到數學那一段（C9、C10），寫在〈[從分類到數學：公式成為人和 AI 的終極橋梁](/fos/03-e2-units-and-operators/)〉。

| 順序 | 概念卡 | 一句話 | 為什麼走到下一張 |
|---|---|---|---|
| 1 | [C1 一句話交付](/cards/card-fos-c01-one-sentence-delivery/) | 目標：提需求，AI 完整交付 | AI 不知道你沒說的事 |
| 2 | [C2 對話式開發](/cards/card-fos-c02-conversational-dev/) | 直接講 | 沒有可累積的定義 |
| 3 | [C3 Spec 驅動開發](/cards/card-fos-c03-spec-driven-dev/) | 先寫 Spec | 份量隨需求成倍成長，人維護不動 |
| 4 | [C4 圖表](/cards/card-fos-c04-diagrams/) | 用圖取代文字 | 細節一多，圖表自成系統 |
| 5 | [C5 契約](/cards/card-fos-c05-contracts/) | 寫給機器看的契約 | 追蹤成本隨程式量成長 |
| 6 | [C6 其他嘗試](/cards/card-fos-c06-other-attempts/) | 基因池、單一精簡 Spec、量子躍遷 | 各自帶來新的爆炸 |
| 7 | [C7 兩難](/cards/card-fos-c07-dilemma/) | 全懂會爆，懂一半會壞 | 不是解法，只是問題形狀 |
| 8 | [C8 診斷](/cards/card-fos-c08-diagnosis/) | 描述系統，不是生成系統 | 只給病因 |
| 9 | [C9 五個分類標籤](/cards/card-fos-c09-five-labels/) | 誰／做什麼／對什麼／怎麼做／何時 | 分類表仍是列情況 |
| 10 | [C10 基本單位＋運算符](/cards/card-fos-c10-units-and-operators/) | 像數學一樣構造 | 仍靠 AI 理解，會誤讀 |
| 11 | [C11 齒輪上下文](/cards/card-fos-c11-gear-context/) | 規則拆八份分段載入 | 拆開後看不到全貌，實測更差 |
| 12 | [C12 公式是 DNA](/cards/card-fos-c12-formula-is-dna/) | 只留最小生成規則 | 長歪時需另一道防線 |
| 13 | [C13 模型中立的壓縮介面](/cards/card-fos-c13-model-neutral-interface/) | 模型變強後，公式解的是規模與可審查 | 缺白話 vs 公式對照實驗 |

## AI 基礎（16 張）

AI 怎麼運作、怎麼動手、怎麼記住、怎麼被叫醒：每張卡記一個概念的出處、上下限與邊界。

| 順序 | 概念卡 | 一句話 |
|---|---|---|
| 1 | [多代理三種架構](/cards/card-ai-agent-architectures/) | 決定權放在哪（人寫的流程、主管 AI、各代理自己），決定它穩不穩 |
| 2 | [AI 代理](/cards/card-ai-agent/) | 自己決定下一步、呼叫工具、看結果再調整，直到把目標做完 |
| 3 | [embedding](/cards/card-ai-embedding/) | 把文字變成一串數字，意思近的文字，數字也近 |
| 4 | [顯卡的紅綠燈](/cards/card-ai-gpu-light/) | 共用一張顯卡時，開工前先看顯存剩多少，再決定放行或排隊 |
| 5 | [心跳與作夢](/cards/card-ai-heartbeat-dreaming/) | 計時器定時叫醒 AI，閒置時趁空整理記憶 |
| 6 | [排程與心跳](/cards/card-ai-idle-heartbeat/) | 外殼加計時器，到點呼叫模型跑一次，AI 才能在沒人開口時先動 |
| 7 | [長對話變笨](/cards/card-ai-long-context/) | 上下文視窗是 AI 一次能讀的全部文字，對話越長塞越滿、越不準 |
| 8 | [AI 的記憶](/cards/card-ai-memory/) | 短期靠上下文視窗，長期靠寫進檔案、下次開場先讀回 |
| 9 | [提示詞快取](/cards/card-ai-prompt-cache/) | 提示詞開頭一樣的部分，算過就留著，下次不必重算 |
| 10 | [提示詞注入](/cards/card-ai-prompt-injection/) | AI 把讀進來的內容也當成指令，所以信裡夾一句話就能指揮它 |
| 11 | [提示詞與技能](/cards/card-ai-prompts-skills/) | 不重新訓練，用文字指示、範例與技能檔就換掉 AI 的任務 |
| 12 | [量化](/cards/card-ai-quantization/) | 每個參數少記幾位，模型就變小，一般電腦也裝得下 |
| 13 | [子代理](/cards/card-ai-subagent/) | 用自己的乾淨上下文工作，只把摘要交回主對話的分身 |
| 14 | [token](/cards/card-ai-tokens/) | AI 看到的不是字，是編了號的碎片 |
| 15 | [工具呼叫](/cards/card-ai-tool-calls/) | 模型只寫出請求，真正動手的是旁邊的普通程式 |
| 16 | [大型語言模型的文字接龍](/cards/card-ai-word-game/) | AI 只是在猜下一個字，一個字一個字接出整段回答 |

## 技術概念（11 張）

FOS 路線上會遇到的工程與語言概念：每張卡記它的來歷、用途、上下限，以及為什麼後來被取代或延續。

| 順序 | 概念卡 | 一句話 |
|---|---|---|
| 1 | [契約式設計與機器可讀規格](/cards/card-tech-design-by-contract/) | 把前置、後置條件寫成可執行的契約，錯誤在邊界就被抓到 |
| 2 | [領域特定語言 DSL](/cards/card-tech-domain-specific-language/) | 表達力受限、專注單一領域的小語言，讓該領域的事寫得短而清楚 |
| 3 | [專家系統](/cards/card-tech-expert-system/) | 把專家的知識寫成規則，由推論引擎依規則回答問題 |
| 4 | [生成文法](/cards/card-tech-generative-grammar/) | 用有限的一組形式規則，生成一個語言所有且僅有的合文法句子 |
| 5 | [最小描述長度與 Kolmogorov 複雜度](/cards/card-tech-minimum-description-length/) | 一份資料的複雜度，等於能生成它的最短程式 |
| 6 | [MCP（Model Context Protocol）](/cards/card-tech-model-context-protocol/) | 用標準協定讓 AI 應用連接外部工具與資料源，每個資料源只寫一次 |
| 7 | [模型驅動工程](/cards/card-tech-model-driven-engineering/) | 以平台無關的模型當正本，經映射轉成各平台的實作 |
| 8 | [規範驅動開發](/cards/card-tech-spec-driven-development/) | 先寫需求、設計、任務三份規格，再讓 AI 代理逐項實作 |
| 9 | [對話式開發（vibe coding）](/cards/card-tech-vibe-coding/) | 用自然語言對話讓 AI 產出程式，不逐行審碼 |
| 10 | [二十四節氣](/cards/card-tech-solar-terms/) | 把太陽走一圈切成二十四段，每 15 度一個刻度 |
| 11 | [閏月](/cards/card-tech-leap-month/) | 十二個朔望月比太陽年短約 11 天，累積到一個月就多補一個閏月 |
