# 部署宣傳官網至 Vercel 操作說明

## 1. 修改下載連結與官方 LINE 群組帳號
打開 `web/src/config/site.ts`：
- `windowsDownloadUrl`：填入你的 Windows 版壓縮檔下載連結（或將壓縮檔直接放進 `web/public/downloads/`）。
- `macDownloadUrl`：填入你的 Mac 版壓縮檔下載連結。
- `lineSupportId` 與 `lineSupportUrl`：填入你的正式 LINE 官方帳號或社群邀請連結。

## 2. 補上 7 張挖空截圖
將挖空後的 7 張圖片放入 `web/public/screenshots/`（檔名請對照該資料夾內的 `README.md`：`01-hero-main.png` ～ `07-feature-vpn.png`）。

## 3. 一鍵發布至 Vercel
1. 將分支推送至你的 GitHub 儲存庫。
2. 登入 [Vercel](https://vercel.com) 點擊 **Add New... -> Project**，選擇此 GitHub Repo。
3. **關鍵設定**：在 **Root Directory** 點擊 `Edit`，選擇 **`web`** 資料夾！
4. Framework Preset 會自動識別為 **Next.js**，直接點擊 **Deploy**，約 40 秒即可上線完成！
