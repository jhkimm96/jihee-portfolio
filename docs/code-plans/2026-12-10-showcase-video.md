---
status: approved
approved_at: 2026-12-10T18:30
files:
  - lib/project-showcase.ts
  - lib/project-showcase.test.ts
  - components/project-case-videos.tsx
  - app/projects/[slug]/page.tsx
  - app/globals.css
tests_first:
  - impl: lib/project-showcase.ts
    test: lib/project-showcase.test.ts
---

# 프로젝트 소개에 케이스 영상 세 개를 나란히 보여 주기

1. 파일: lib/project-showcase.ts(영상 세 개의 글과 주소), components/project-case-videos.tsx(나란히 놓는 영상 카드), 상세 페이지(제목 바로 아래에 놓기), globals.css(모양).
2. 흐름: 소개 자료에 caseVideos가 있으면 제목 → 영상 카드 → 기존 소개 순서로 보여 준다. 영상을 누르면 다른 영상은 멈춘다. 좁은 화면에서는 옆으로 넘긴다.
3. 연관: 기존 그림과 소개 패널은 그대로 둔다. 영상이 없는 프로젝트는 달라지지 않는다.
4. 빼는 것: 새 라이브러리, 자동 재생.
5. 읽히는 코드: 영상 글과 주소는 project-showcase.ts에만 둔다.
6. 루브릭: 서버 관련 항목 해당 없음, 나머지 괜찮음.
7. 테스트: 영상과 대표 그림 파일이 실제로 있는지(구현 전). 재생은 화면에서 확인.
