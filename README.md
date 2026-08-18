# dames-site

「ダメ人間監視」アプリのマーケティングLPとサポートページ（Next.js, App Router, static export）。

- 公開先: https://ryosukesakakibara718.github.io/dames-site/
- サポート: https://ryosukesakakibara718.github.io/dames-site/support/

アプリ本体（`jp.dames.app`）のソースは別リポジトリ（Private）で管理しており、このリポジトリには含まれない。

## 開発

```bash
npm install
npm run dev
```

`basePath`/`assetPrefix` を `/dames-site` に固定しているため、開発時も `http://localhost:3000/dames-site/` を開くこと。

## ビルド・デプロイ

`main` に push すると `.github/workflows/deploy.yml` が `next build`（`output: "export"`）で `out/` を生成し、GitHub Pages に自動デプロイする。
