# GitHub Pages 部署與 Google Sheet 串接流程

本專案使用 Next.js 靜態輸出，部署目標為 GitHub Pages。

## 一、部署到 GitHub Pages

### 1. 初始化 Git

如果專案還不是 Git repository，先執行：

```bash
git init
git add .
git commit -m "Initial foundation landing page"
```

### 2. 建立 GitHub Repository

到 GitHub 建立一個新 repository，例如：

```txt
foundation-website
```

### 3. 綁定遠端 Repository

```bash
git branch -M main
git remote add origin https://github.com/你的帳號/foundation-website.git
git push -u origin main
```

### 4. 啟用 GitHub Pages

進入 GitHub repository：

```txt
Settings → Pages
```

設定：

```txt
Source: GitHub Actions
```

本專案已內建：

```txt
.github/workflows/deploy.yml
```

推送到 `main` 後會自動執行部署。

### 5. 設定 GitHub Repository Variables

進入：

```txt
Settings → Secrets and variables → Actions → Variables
```

如果你的網址是：

```txt
https://你的帳號.github.io/foundation-website/
```

新增：

```txt
NEXT_PUBLIC_BASE_PATH=/foundation-website
```

如果你使用自訂網域或部署在帳號根目錄，可不設定此變數。

## 二、串接 Google Sheet

### 1. 建立 Google Sheet

建立一份試算表，第一列建議欄位：

```txt
Timestamp
姓名
手機
Email
年齡
居住地區
目前職業
是否有相關經驗
想學習的課程
備註
```

工作表名稱建議使用：

```txt
表單資料
```

### 2. 建立 Apps Script

在 Google Sheet 中點：

```txt
擴充功能 → Apps Script
```

貼上本專案提供的範例：

```txt
docs/google-apps-script.js
```

確認程式中的工作表名稱與你的 Google Sheet 分頁一致：

```js
const SHEET_NAME = "表單資料";
```

### 3. 部署 Apps Script Web App

在 Apps Script 點：

```txt
部署 → 新增部署作業
```

設定：

```txt
類型：網頁應用程式
執行身分：我
誰可以存取：任何人
```

部署後複製 Web App URL，格式類似：

```txt
https://script.google.com/macros/s/xxxx/exec
```

### 4. 設定 Google Script URL

回到 GitHub repository：

```txt
Settings → Secrets and variables → Actions → Variables
```

新增：

```txt
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/xxxx/exec
```

### 5. 重新部署

修改 Variables 後，重新執行 GitHub Actions：

```txt
Actions → Deploy to GitHub Pages → Run workflow
```

或重新 push 一次：

```bash
git commit --allow-empty -m "Redeploy with form endpoint"
git push
```

## 三、上線前檢查

本機檢查：

```bash
npm run lint
npm run build
npm audit --audit-level=moderate
```

確認：

```txt
lint 通過
build 通過
0 vulnerabilities
out/ 已產生
```

## 四、常見問題

### 表單送出後沒有資料

優先檢查：

```txt
1. GitHub Variables 是否有設定 NEXT_PUBLIC_GOOGLE_SCRIPT_URL
2. Apps Script 是否已部署為 Web App
3. Apps Script 存取權限是否為「任何人」
4. SHEET_NAME 是否與 Google Sheet 分頁名稱一致
5. 修改 Apps Script 後是否重新部署新版
```

### GitHub Pages 畫面沒有 CSS

通常是 `NEXT_PUBLIC_BASE_PATH` 沒設定。

如果網址是：

```txt
https://帳號.github.io/repo-name/
```

就要設定：

```txt
NEXT_PUBLIC_BASE_PATH=/repo-name
```

如果網址是：

```txt
https://帳號.github.io/
```

則不用設定。
