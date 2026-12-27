name: Calcula els anys
on:
  push:
    paths: [config.js, genera-anys.mjs, .github/workflows/anys.yml]
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
permissions:
  contents: write
  pages: write
concurrency: anys
jobs:
  anys:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.ref_name }} # la versió més nova, no la del moment de llançar-la
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: node genera-anys.mjs
      - name: Guarda i publica
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          git config user.name "github-actions"
          git config user.email "github-actions@users.noreply.github.com"
          cp anys-llistes.js /tmp/nous.js
          git fetch origin "$GITHUB_REF_NAME"
          git reset --hard "origin/$GITHUB_REF_NAME"
          # Unix els anys acabats de calcular amb els que ja hi ha al repositori
          node -e '
            const fs = require("fs");
            const llig = f => { const m = fs.existsSync(f) && fs.readFileSync(f, "utf8").match(/=\s*(\{[\s\S]*\})/); return m ? JSON.parse(m[1]) : {}; };
            const t = llig("anys-llistes.js");
            for (const [k, v] of Object.entries(llig("/tmp/nous.js"))) if (!t[k]) t[k] = v;
            fs.writeFileSync("anys-llistes.js", "const ANYS_PISTA = " + JSON.stringify(t, null, 1) + "\n");
          '
          git add anys-llistes.js
          git diff --cached --quiet && exit 0
          git commit -m "Actualitza els anys"
          git push
          gh api -X POST "repos/$GITHUB_REPOSITORY/pages/builds"
