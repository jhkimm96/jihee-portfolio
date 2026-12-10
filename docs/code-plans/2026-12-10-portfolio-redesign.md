---
status: approved
approved_at: 2026-12-10T21:19
files:
  - app/page.tsx
  - app/projects/**
  - app/resume/**
  - app/about/page.tsx
  - app/study/**
  - app/engineering/page.tsx
  - app/globals.css
  - components/*.tsx
  - lib/*.ts
  - content/schemas.ts
  - content/**/*.mdx
  - velite.config.ts
tests_first:
  - impl: lib/content.ts
    test: lib/content.test.ts
  - impl: lib/study-roadmap.ts
    test: lib/study-roadmap.test.ts
---

# 포트폴리오 개편

1. 파일: 첫 화면, 프로젝트 목록·상세, 이력서, 소개, 공부, 기록 화면과 공용 부품, 분류 규칙, 글.
2. 함수: groupProjectsBySection(대표·실무·게임·그 밖), getAdjacentProjects(이전·다음),
   placeStudyPosts(새 글을 단계에 배치, 나머지는 순서 미정), getProjectRecords(프로젝트 기록을 최신순으로 합침).
3. 연관: featured를 section으로 교체. 상세 화면이 이력서 사례를 쓰므로 기존 이력서 파일은 유지하고 메뉴에서만 뺀다.
4. 뺀 것: 새 라이브러리, 로그인, 기기 간 읽음 동기화, 카드 넘기기 버튼, 이력서 안내 화면.
5. 이름: 화면 이름은 프로젝트·기록·공부·이력서·소개로 통일.
6. 위험: controller-thin(상세 화면), dead-code(탭·넘기기), duplication-semantic(카드 사진). 나머지는 괜찮음 또는 해당 없음.
7. 테스트 먼저: 묶음 순서와 빈 묶음, 첫·마지막 프로젝트, 새 글 배치 3가지, 기록 최신순.
   구현 후: 빌드, 주요 주소, 컴퓨터·휴대폰 화면, PDF.

추가 승인: 7단계 "AI 이해와 활용", 안 읽음·다 읽었어요·내용 추가됨 표시,
publish·publish-study가 자리를 함께 정하고 새 단계는 먼저 묻기.
