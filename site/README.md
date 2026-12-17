# 站点

`node scripts/build-site.mjs` 生成 `site/dist/`，由 `pages.yml` 部署到
https://cvocaloid-community.github.io/awesome-cvocaloid/

不要手改 `site/dist/`：它是构建产物。要改外观改 `scripts/build-site.mjs`，
要改数据改各角色分卷的 `data/entries/listed.json`。
