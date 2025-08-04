# 読解トレーニングアプリ（Dokkai Training App）

子どもの読解力を楽しく鍛えるための Web アプリです📚  
React（Vite）ベースで作成し、GitHub Pages でデプロイしています。

---

## 🔧 開発環境での起動方法

**必要条件:** Node.js がインストールされていること

1. 依存パッケージをインストール：

   ```bash
   npm install
   ```

2. （任意）`.env.local` に環境変数を設定（Gemini APIなど使う場合）：

   ```env
   GEMINI_API_KEY=ここに自分のキーを入れる
   ```

3. アプリをローカルで起動：

   ```bash
   npm run dev
   ```

---

## 🚀 本番デプロイ手順（GitHub Pages）

### Vite 対応設定

- `vite.config.ts` に `base` を追加：

   ```ts
   export default defineConfig({
     base: '/dokkai-training-app/',
     plugins: [react()],
   })
   ```

### GitHub Pages への公開手順：

```bash
npm run build
npm run deploy
```

- 公開URL:  
  👉 https://naru18vr.github.io/dokkai-training-app/

---

## 📁 主なファイル構成

```plaintext
├─ components/           # コンポーネント（UI部品）
├─ data/                 # 問題データなど
├─ index.tsx             # アプリ起動エントリーポイント
├─ vite.config.ts        # Vite設定（baseパス重要！）
├─ package.json          # スクリプト・依存設定
├─ .env.local            # APIキーなど（※Gitには含めない）
```

---

## 🧠 メモ（やったことまとめ）

- GitHubに `dokkai-training-app` というリポジトリを作成
- Viteアプリを初期化・設定しなおして再構築
- `gh-pages` で公開
- 公開確認済み（動作OK💮）

---

## ✅ 今後のTODO（やる予定リスト）

- [ ] PWA対応（ホーム画面に追加）
- [ ] 保護者用の管理画面
- [ ] 問題の出題バリエーション追加
