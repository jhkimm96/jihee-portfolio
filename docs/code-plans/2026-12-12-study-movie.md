---
status: approved
approved_at: 2026-12-12T00:52
files:
  - public/study-movie/player.js
  - lib/study-roadmap.ts
  - lib/study-movie.test.ts
tests_first:
  - impl: public/study-movie/player.js
    test: lib/study-movie.test.ts
---

# 공부 글을 움직이는 그림으로 시작하기

1. 파일: player.js·player.css(모든 편이 같이 쓰는 재생기와 로봇), ai-finds-danger/index.html(첫 편), ai-finds-danger.mdx(글), study-roadmap.ts(순서), study-movie.test.ts(검사).
2. 흐름: startMovie → 장면 그리기 → 목소리 → 다음 장면. 목소리가 없으면 자막만 나온다. fitFrameToPage가 높이와 밝기를 사이트에 맞춘다.
3. 연관: 글 안에 iframe으로 끼워 넣어 화면 코드와 기존 글은 그대로 둔다.
4. 빼는 것: 새 라이브러리, React 부품, 편집 화면.
5. 읽히는 코드: 영상은 movie, 장면은 scene, 자막은 line으로만 쓴다.
6. 루브릭: 서버 항목 해당 없음. 재생기를 함께 써서 중복 없음. 편마다 장면 코드가 길어질 위험은 있다.
7. 테스트: 파일·목소리가 빠지지 않았는지 먼저 쓴다. 재생은 화면에서 확인한다.
