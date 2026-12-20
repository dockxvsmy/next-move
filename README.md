# NEXT MOVE V1.0

[Play on GitHub Pages](https://dockxvsmy.github.io/next-move/) · Use STEM to decide what happens next.

Created by Muhsin bin Norizam, MRSM Mersing. Powered by VoiTYM alongside Maktable. An independent student-led educational initiative. Not an official MARA or Ministry of Education platform.

## How it works

Four daily situations rotate at 00:00 MYT. The 104 core missions have three checked inputs each. Three two-stage operations reuse a core challenge and feed the result to another subject. Progress is local to the browser. Clearing site data removes it. These classroom models and fictional decision limits are for learning only.

## Update the site

1. Create a branch from main. Edit bank.js for content, game.js for interactions, engine.js for calculations or style.css for appearance. No build is required.
2. Each row in bank.js uses ten pipe-separated fields. They are subject/form/chapter code, title, story, result name, unit, three inputs, working, three answers, decision and inclusive min or max rule. Use @ for the changing input. P, C, B and M represent Physics, Chemistry, Biology and Additional Mathematics. P52 means Physics Form 5 Chapter 2.
3. Keep existing row order for local history. Append the corresponding explanation before the three mixed explanations. For a larger bank update daily selection, mixed IDs and test counts together. Migrate existing mixed history IDs if they change. Review formulas, units, ambiguity and topic alignment before merging.
4. Run node test.cjs. To preview run python -m http.server 8051 and open http://localhost:8051. Install Python Playwright and the desired browser for python browser_test.py. BROWSER may be chromium, webkit or firefox. Check the Game checks workflow for results.
5. Merge tested changes to main. GitHub Pages publishes from main at the repository root. Check the Pages deployment and refresh the live game. Revert a faulty commit to restore the prior version.

## Chapter references

Selected KSSM topics are indexed against Pandai. These are original exercises, not official examination items or a complete syllabus course.

| Subject | Form 4 | Form 5 |
|---|---|---|
|Physics|[Chapters](https://app.pandai.org/app/learn/kssm-f4/kssm-ph)|[Chapters](https://app.pandai.org/app/learn/kssm-f5/kssm-ph)|
|Chemistry|[Chapters](https://app.pandai.org/app/learn/kssm-f4/kssm-ch)|[Chapters](https://app.pandai.org/app/learn/kssm-f5/kssm-ch)|
|Biology|[Chapters](https://app.pandai.org/app/learn/kssm-f4/kssm-bg)|[Chapters](https://app.pandai.org/app/learn/kssm-f5/kssm-bg)|
|Additional Mathematics|[Chapters](https://app.pandai.org/app/learn/kssm-f4/kssm-am)|[Chapters](https://app.pandai.org/app/learn/kssm-f5/kssm-am)|
