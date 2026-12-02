import React from "react";
import { siteConfig } from "@/config/site";
import { ScreenshotSlot } from "@/components/ScreenshotSlot";

const PAIN_POINTS = [
  {
    icon: "⏱️",
    problem: "一直跳出「疑似商業使用」讀秒倒數，甚至幾分鐘就被踢斷線！",
    why: "只要常連固定幾台電腦或連線時間稍微長一點，很容易被系統誤判，強制跳出倒數視窗甚至直接切斷畫面。",
    solution:
      "使用「一鍵解除連線限制」10 秒恢復全新乾淨狀態，或開啟「會員專屬高速直連通道」徹底繞開倒數干擾，想連多久就連多久！",
  },
  {
    icon: "🛡️",
    problem: "電腦一開 VPN（或人在機房網路），AnyDesk 馬上被鎖定連不上！",
    why: "市面上的 VPN 與雲端機房網路位址常被列在管制名單中，一開著 VPN 連線就會立刻觸發限制警告。",
    solution:
      "開啟「開著 VPN 照樣順暢連」模式，讓你的瀏覽器與其他軟體繼續保持 VPN 保護，單獨幫 AnyDesk 自動走乾淨的一般網路，互不影響！",
  },
  {
    icon: "🔄",
    problem: "把 AnyDesk 移除重灌也沒用，一打開還是認出舊紀錄繼續鎖！",
    why: "單純刪除軟體並不會清掉藏在電腦系統深處的舊識別檔與關聯紀錄，重新安裝後一打開馬上又被系統認出來。",
    solution:
      "工具會自動深度清理所有殘留標記，還貼心提供「保留常用連線紀錄」勾選功能，重整後不用重新背對方的電腦號碼！",
  },
  {
    icon: "🚀",
    problem: "跨網路連遠端機房或公司電腦，畫面又頓又糊、動不動掉線！",
    why: "一般連線必須繞遠路經過外部公開中轉站，尖峰時段人多就會嚴重塞車、延遲高又容易斷開。",
    solution:
      "「會員專屬高速直連通道」直接在你的兩台電腦之間拉一條私人專屬直線通道，低延遲、畫質清晰，斷網重開還會自動接回！",
  },
];

const FAQS = [
  {
    q: "我不懂電腦網路設定，這個工具會很難用嗎？",
    a: "完全不會！介面全部都是中文大按鈕，不用改路由器、也不用記任何密碼。跟著本頁上方的「4 步驟看圖照做教學」，1 分鐘內就能連上遠端電腦。",
  },
  {
    q: "一個會員信箱可以同時連幾台電腦？",
    a: "每個開通的 Email 信箱支援「同時 2 台電腦在線互連」（剛好就是 1 台遠端被控制的電腦 ＋ 1 台你手邊操作的電腦）。如果換了另一台筆電要連，只要把原本筆電上的通道按「斷開」就會立刻釋放名額！",
  },
  {
    q: "為什麼「手邊這台電腦」按連線時會提示需要系統管理員權限？",
    a: "因為手邊操作的電腦在直連時，工具會自動幫你啟動防倒數保護並重開一次乾淨的 AnyDesk（斷開後也會自動幫你恢復原狀）。Windows 用戶只需對工具按右鍵選「以系統管理員身分執行」即可；遠端被控制的那台電腦則連管理員權限都不需要！",
  },
  {
    q: "萬一電腦突然當機或直接關掉視窗，原本的 AnyDesk 網路會不會壞掉？",
    a: "請完全放心！工具內建「四層自動恢復保護」，就算直接關閉視窗、甚至用工作管理員強制結束程式，系統也會在 0.5 秒內自動幫你把網路設定恢復成原本的狀態。",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 頂部導覽列 */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow">
              AD
            </span>
            <span className="font-bold text-base sm:text-lg tracking-tight text-white">
              {siteConfig.productName}
            </span>
            <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
              {siteConfig.version}
            </span>
          </div>

          <nav className="flex items-center gap-3 sm:gap-6 text-sm">
            <a
              href="#problems"
              className="hidden md:inline text-slate-300 hover:text-white transition"
            >
              解決什麼問題
            </a>
            <a
              href="#tutorial"
              className="text-slate-300 hover:text-white transition"
            >
              新手教學
            </a>
            <a
              href="#download"
              className="text-slate-300 hover:text-white transition"
            >
              軟體下載
            </a>
            <a
              href={siteConfig.lineSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition shadow-sm"
            >
              官方 LINE 客服
            </a>
          </nav>
        </div>
      </header>

      {/* 1. 首屏主視覺與雙系統下載區 */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/25 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs sm:text-sm mb-5">
              <span>✨ 支援 Windows 10/11 與 Mac (Apple M系列 / Intel) 雙系統</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-6">
              AnyDesk 老是跳商業倒數、連幾分鐘就斷線、開 VPN 連不上？
              <span className="block mt-2 bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                一套小工具幫你徹底解決！
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              專為遠端工作、跨地顧機與機房操控設計的 AnyDesk 連線輔助工具。
              不用懂複雜的電腦設定，點一下即可排除連線限制、建立穩定不跳倒數的專屬高速直連通道！
            </p>

            {/* Windows & Mac 下載按鈕群 */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={siteConfig.windowsDownloadUrl}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-base shadow-lg shadow-sky-500/20 transition flex items-center justify-center gap-2"
              >
                <span>🪟</span>
                <span>下載 Windows 版本</span>
              </a>
              <a
                href={siteConfig.macDownloadUrl}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-base transition flex items-center justify-center gap-2"
              >
                <span>🍎</span>
                <span>下載 Mac 版本</span>
              </a>
              <a
                href={siteConfig.lineSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-base transition flex items-center justify-center gap-2"
              >
                <span>💬</span>
                <span>加入 LINE 開通直連 ({siteConfig.lineSupportId})</span>
              </a>
            </div>
          </div>

          {/* 截圖槽位 #1：工具完整主畫面 */}
          <div className="max-w-4xl mx-auto">
            <ScreenshotSlot
              slotNumber={1}
              filename="01-hero-main.png"
              title="輔助工具完整中文主介面總覽"
              caption="介面簡單直覺：右上角輸入購買 Email 即可解鎖專屬高速直連通道，所有狀態一目了然"
            />
          </div>
        </div>
      </section>

      {/* 2. 重點說明：這套工具幫你解決哪 4 大問題？ */}
      <section id="problems" className="py-20 bg-slate-950 border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sky-400 font-semibold text-sm uppercase tracking-wider">
              為什麼你需要這套工具？
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2 mb-4">
              你是不是也遇到這些崩潰狀況？
            </h2>
            <p className="text-slate-400 text-base">
              我們針對遠端連線最常碰到的 4 個真實痛點，直接做成一鍵式解決方案：
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-7 hover:border-sky-500/40 transition"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl shrink-0">{item.icon}</span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {item.problem}
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base">
                  <p className="text-slate-400 leading-relaxed">
                    <strong className="text-rose-400">問題原因：</strong>
                    {item.why}
                  </p>
                  <p className="text-slate-200 leading-relaxed bg-sky-500/10 border border-sky-500/20 rounded-xl p-3.5">
                    <strong className="text-sky-300">✔ 工具怎麼幫你解決：</strong>
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 電腦小白專用：4 步驟看圖照做教學 */}
      <section id="tutorial" className="py-20 bg-slate-900/40 border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">
              電腦新手 1 分鐘看圖照做就會用
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2 mb-4">
              專屬高速直連通道：超白話 4 步驟教學
            </h2>
            <p className="text-slate-300 text-base">
              開始之前，先花 5 秒鐘分清楚你的兩台電腦是哪一台（按鈕才不會按錯喔！）：
            </p>
          </div>

          {/* 兩台電腦角色白話圖解卡 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            <div className="rounded-2xl border border-indigo-500/40 bg-indigo-950/30 p-6">
              <div className="text-2xl mb-2">🏠 遠端那台電腦（軟體上寫：被控端）</div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                就是放在<strong className="text-white">機房、公司或家裡，準備讓別人連進去控制</strong>的那台電腦。
                這台電腦開好之後會給你一串「連線位址」。
              </p>
            </div>
            <div className="rounded-2xl border border-sky-500/40 bg-sky-950/30 p-6">
              <div className="text-2xl mb-2">💻 你手邊這台電腦（軟體上寫：主控端）</div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                就是<strong className="text-white">你現在人坐在前面、手握滑鼠正在操作</strong>的這台筆電或桌機。
                （提醒：Windows 用戶在這台電腦請按右鍵選「以系統管理員身分執行」打開工具！）
              </p>
            </div>
          </div>

          {/* 4 個步驟圖文詳解 */}
          <div className="space-y-16">
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs">
                  步驟 1 / 4（兩台電腦都先登入同一個信箱）
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  點右上角「會員登入」，輸入你的購買 Email
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  打開工具後，點擊視窗右上角的「會員登入」按鈕，輸入你跟客服登記開通的
                  Email 信箱按下「立即驗證」。不用背任何密碼，而且電腦會自動記住你的信箱，下次打開直接就能用！
                </p>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotSlot
                  slotNumber={2}
                  filename="02-step1-login-email.png"
                  title="步驟 1：輸入購買登記的 Email 驗證登入"
                  caption="只需輸入 Email 並勾選記住信箱，一鍵解鎖直連功能"
                  windowLabel="會員 Email 驗證視窗"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-xs">
                  步驟 2 / 4（在 🏠 遠端那台電腦 操作）
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  在遠端電腦按下「開啟機房連線模式」，點複製位址
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  在機房或公司那台要被控制的電腦上，按下「開啟機房連線模式
                  (被控端)」。幾秒鐘亮綠燈後，點旁邊的「📋
                  複製位址」按鈕，把這串專屬號碼傳回你手邊的電腦（這串號碼重開機也會固定不變，記一次就能一直用！）。
                </p>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotSlot
                  slotNumber={3}
                  filename="03-step2-remote-pc-copy.png"
                  title="步驟 2：遠端電腦開啟被控模式並複製專屬位址"
                  caption="亮綠燈後點一下「複製位址」，把這串位址貼給你手邊操作的電腦"
                  windowLabel="遠端那台電腦 (被控端)"
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs">
                  步驟 3 / 4（回到 💻 你手邊這台電腦 操作）
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  在手邊電腦貼上位址，按下「建立連線通道」
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  回到你正在操作的電腦（Windows 請用右鍵「以系統管理員身分執行」開啟，Mac 請用
                  系統會跳出詢問是否輸入管理員身份 開啟），在「遠端機房位址」格子貼上第三步複製的資料，按下「建立連線通道
                  (主控端)」。工具會自動啟動防倒數保護、自動幫你重開好乾淨的
                  AnyDesk，並顯示一組 <code className="text-sky-300">127.0.0.1:xxxxx</code>{" "}
                  入口號碼，點一下「📋 複製入口」！
                </p>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotSlot
                  slotNumber={4}
                  filename="04-step3-my-pc-connect.png"
                  title="步驟 3：手邊電腦建立連線通道並複製入口號碼"
                  caption="通道接通後，點「複製入口」把 127.0.0.1:xxxxx 複製起來"
                  windowLabel="你手邊這台電腦 (主控端)"
                />
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                  步驟 4 / 4（大功告成！）
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  在 AnyDesk 上方格子貼上 127.0.0.1:xxxxx 直接連入！
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  切到剛剛自動打開的 AnyDesk 視窗，在最上方的連線欄位直接貼上{" "}
                  <code className="text-emerald-300">127.0.0.1:xxxxx</code>{" "}
                  按下連線，輸入遠端電腦密碼就順利連進去囉！全程直線對連，完全不會跳出讀秒倒數視窗；用完按下「斷開通道」，工具就會自動幫你恢復原本的網路設定！
                </p>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotSlot
                  slotNumber={5}
                  filename="05-step4-anydesk-paste.png"
                  title="步驟 4：貼進 AnyDesk 連線欄位直接高速連入"
                  caption="在 AnyDesk 頂部貼上 127.0.0.1:xxxxx 按 Enter，享受零倒數順暢操控"
                  windowLabel="AnyDesk 連線視窗"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 另外兩大實用功能展示（一鍵解除限制 & 開 VPN 順暢連） */}
      <section className="py-20 bg-slate-950 border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
              更多內建實用功能：日常連線問題一鍵搞定
            </h2>
            <p className="text-slate-400">
              除了專屬高速直連通道外，工具還內建兩大日常救援利器：
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">
                🧹 一鍵解除連線限制（支援保留常用名單）
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                當你用一般方式連線遇到商業警告或秒數限制時，只要點擊工具右上方的「Run
                Reset」，10 秒內自動清理深層殘留標記並重新啟動。若想留住平常連過的電腦清單，只要先勾選「保留連線紀錄」再按即可！
              </p>
              <ScreenshotSlot
                slotNumber={6}
                filename="06-feature-reset.png"
                title="一鍵解除連線限制（Run Reset）執行完成畫面"
                caption="點一下自動重整環境，下方即時顯示執行進度"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">
                🌐 開著 VPN 照樣順暢連（自動避開 VPN 誤判）
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                工作需要整天掛著 VPN，但一開 VPN 就導致 AnyDesk 被鎖？只要在下拉選單選好標有「自動推薦」的一般網卡，按下「啟用
                VPN 分離」，AnyDesk 就會自動繞開 VPN 順暢連線，而你的網頁與其他程式依然維持原本的 VPN 保護！
              </p>
              <ScreenshotSlot
                slotNumber={7}
                filename="07-feature-vpn.png"
                title="開著 VPN 順暢連線（VPN 分離模式）運作畫面"
                caption="自動推薦最佳實體網路出口，不影響電腦上其他軟體的 VPN"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 常見問題 Q&A */}
      <section className="py-20 bg-slate-900/30 border-b border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
            新手常見問題 Q&amp;A
          </h2>
          <div className="space-y-4">
            {FAQS.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <h3 className="text-base sm:text-lg font-bold text-sky-300 mb-2">
                  Q：{item.q}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  A：{item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 底部雙系統下載專區與 LINE 客服導流 */}
      <section id="download" className="py-20 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
            立即下載體驗順暢無阻的遠端連線
          </h2>
          <p className="text-slate-300 mb-10 max-w-2xl mx-auto">
            請依您的電腦系統選擇對應版本下載。如需開通會員專屬高速直連通道或有任何操作疑問，歡迎隨時加入官方
            LINE 溝通群組！
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 text-left">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
              <div>
                <div className="text-2xl mb-2">🪟 Windows 電腦版</div>
                <p className="text-sm text-slate-400 mb-6">
                  支援 Windows 10 / Windows 11（64 位元）。解壓縮後打開資料夾即可直接執行，免安裝額外套件。
                </p>
              </div>
              <a
                href={siteConfig.windowsDownloadUrl}
                className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-center transition block"
              >
                下載 Windows 版本 ({siteConfig.version})
              </a>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
              <div>
                <div className="text-2xl mb-2">🍎 Mac 電腦版</div>
                <p className="text-sm text-slate-400 mb-6">
                  Universal 通用版本，同時支援 Apple Silicon (M1/M2/M3/M4) 與 Intel 處理器之 macOS 12 以上系統。
                </p>
              </div>
              <a
                href={siteConfig.macDownloadUrl}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-center transition block"
              >
                下載 Mac 版本 ({siteConfig.version})
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              需要開通會員信箱授權，或遇到操作問題嗎？
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mb-5">
              官方 LINE 溝通群組帳號：
              <span className="font-mono text-emerald-300 ml-1 font-semibold">
                {siteConfig.lineSupportId}
              </span>
            </p>
            <a
              href={siteConfig.lineSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-lg"
            >
              <span>💬 點此加入官方 LINE 溝通群組</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t border-slate-900 text-center text-xs text-slate-500 px-4">
        <p>
          © {new Date().getFullYear()} {siteConfig.productName}. 本工具為獨立網路環境與連線輔助軟體，與 AnyDesk 官方無隸屬關係。
        </p>
      </footer>
    </div>
  );
}
