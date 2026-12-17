// 프로젝트 카드와 상세 화면이 함께 쓰는 사진 자료.
// 기존 화면, 시연용 데이터와 공개 설명용 개념도는 이미지 설명에서 구분한다.

export type ShowcaseMedia = { src: string; label: string; description?: string }

export type CaseVideo = {
  src: string
  poster: string
  length: string
  customer: string
  summary: string
  counselor: string
  steps: string[]
}

export type ProjectShowcase = {
  // 목록 카드 사진. 휴대폰 화면 세 장은 바탕색 위에 나란히 놓는다.
  cover: { images: string[]; tone?: 'blue' | 'sand' }
  media: ShowcaseMedia[]
  caseVideos?: CaseVideo[]
}

export const projectShowcases: Record<string, ProjectShowcase> = {
  prompthub: {
    cover: { images: ['/prompthub/images/cover.png'] },
    media: [
      { src: '/prompthub/images/products-screen.png', label: '기존 화면 / 전체 상품과 개인화 추천', description: '기존에 보관된 실제 상품 화면입니다. 본인 담당은 product-service와 ai-service입니다.' },
      { src: '/prompthub/videos/search-flow.gif', label: '기존 검색 시연 GIF', description: '팀 저장소 README의 검색 시연 원본입니다. 400×225 해상도의 기존 자료입니다.' },
      { src: '/prompthub/images/product-detail-screen.png', label: '기존 화면 / 상품 상세', description: '기존에 보관된 실제 상품 상세 화면입니다.' },
      { src: '/prompthub/images/similar-products-screen.png', label: '상품 상세 / 비슷한 상품', description: '기존 프론트엔드에 시연용 API 응답을 채운 보충 화면입니다. 실제 추천 알고리즘 결과를 검증한 자료는 아닙니다.' },
      { src: '/prompthub/images/search-recommendation/00-overview.png', label: '서비스 흐름 개요' },
      { src: '/prompthub/images/search-recommendation/01-indexing.png', label: '상품 변경과 증분 색인' },
      { src: '/prompthub/images/search-recommendation/02-search.png', label: '하이브리드 검색' },
      { src: '/prompthub/images/search-recommendation/03-ranking.png', label: '검색 결과 정렬' },
      { src: '/prompthub/images/search-recommendation/04-recommendation.png', label: '개인화 추천' }
    ]
  },
  'doc-ai': {
    cover: { images: ['/doc-ai/images/home.png', '/doc-ai/images/result.png', '/doc-ai/images/clause.png'], tone: 'blue' },
    media: [
      { src: '/doc-ai/images/home.png', label: '첫 화면 / 계약서 고르기' },
      { src: '/doc-ai/images/result.png', label: '분석 결과 / 확인할 조항' },
      { src: '/doc-ai/images/clause.png', label: '조항 상세 / 원문과 쉬운 설명' }
    ]
  },
  'career-link': {
    cover: { images: ['/career-link/images/cover.png'] },
    media: [
      { src: '/career-link/images/main.png', label: '메인 / 채용공고 탐색', description: '시연용 기업과 공고 데이터로 실행한 기존 UI입니다. 팀 서비스 전체의 진입 화면입니다.' },
      { src: '/career-link/images/applicant-resumes.png', label: '지원자 / 이력서 목록', description: '기존 UI에 시연용 데이터를 사용했습니다. 본인 담당 지원자 이력서 CRUD와 연결됩니다.' },
      { src: '/career-link/images/applicant-resume-form.png', label: '지원자 / 이력서 작성', description: '경력과 스킬 입력을 보여주는 시연 화면입니다. 실제 지원서나 저장 완료 기록이 아닙니다.' },
      { src: '/career-link/images/applicant-cover-letter-form.png', label: '지원자 / 자기소개서 작성', description: '항목 추가와 입력을 보여주는 시연 화면입니다. 본인 담당 지원자 자소서 CRUD와 연결됩니다.' },
      { src: '/career-link/images/applicant-scraps.png', label: '지원자 / 관심 공고 스크랩', description: '기존 UI에 시연용 공고를 표시했습니다. 본인 담당 공고 스크랩 기능과 연결됩니다.' },
      { src: '/career-link/images/employer-jobs.png', label: '기업 / 채용공고 관리', description: '시연용 데이터로 확인한 팀 전체 기능입니다. 기업 화면 전체를 개인 기여로 주장하지 않습니다.' },
      { src: '/career-link/images/employer-applications.png', label: '기업 / 지원자 관리', description: '시연용 지원자 데이터를 표시한 팀 전체 기능입니다.' },
      { src: '/career-link/images/employer-dashboard.png', label: '기업 / 통계 대시보드', description: '기존 차트 UI를 실행한 팀 전체 기능입니다. 수치는 화면 설명을 위한 시연용 값입니다.' },
      { src: '/career-link/images/employer-members.png', label: '기업 / 소속회원 관리', description: '시연용 회원 데이터로 확인한 팀 전체 기능입니다.' },
      { src: '/career-link/images/admin-menu.png', label: '관리자 / 권한별 메뉴 관리', description: '기존 UI에 시연용 메뉴를 표시했습니다. 본인 담당 권한별 메뉴 관리와 연결됩니다.' },
      { src: '/career-link/images/admin-common-code.png', label: '관리자 / 공통코드 관리', description: '기존 UI에 시연용 코드를 표시했습니다. 본인 담당 어드민 공통 기반과 연결됩니다.' },
      { src: '/career-link/images/admin-users.png', label: '관리자 / 사용자 관리', description: '시연용 회원 데이터를 표시한 팀 전체 기능입니다.' },
      { src: '/career-link/images/service-overview.png', label: '서비스 흐름과 본인 담당 범위', description: '확인된 개인 기여를 요약한 개념도입니다. 기업 기능과 인증 전체는 팀 작업과 구분합니다.' }
    ]
  },
  'help-desk': {
    cover: { images: ['/help-desk/images/service-overview.png'] },
    media: [
      { src: '/help-desk/images/service-overview.png', label: '역할과 권한 처리 흐름', description: '공개 설명용 개념도입니다. 실제 사내 화면과 고객 데이터를 포함하지 않았습니다.' }
    ]
  },
  'student-portfolio': {
    cover: { images: ['/student-portfolio/images/service-overview.png'] },
    media: [
      { src: '/student-portfolio/images/service-overview.png', label: '이수 데이터에서 포트폴리오 PDF까지', description: '공개 설명용 개념도입니다. 실제 교육기관 화면과 학생 데이터를 포함하지 않았습니다.' }
    ]
  },
  'competency-education': {
    cover: { images: ['/competency-education/images/service-overview.png'] },
    media: [
      { src: '/competency-education/images/service-overview.png', label: '서비스 흐름과 본인 담당 범위', description: '공개 설명용 개념도입니다. 실제 내부 시스템 화면과 업무 데이터를 포함하지 않았습니다.' }
    ]
  },
  'admission-system': {
    cover: { images: ['/admission-system/images/service-overview.png'] },
    media: [
      { src: '/admission-system/images/service-overview.png', label: '서비스 흐름과 본인 담당 범위', description: '공개 설명용 개념도입니다. 실제 내부 시스템 화면과 업무 데이터를 포함하지 않았습니다.' }
    ]
  },
  'erp-inventory': {
    cover: { images: ['/erp-inventory/images/service-overview.png'] },
    media: [
      { src: '/erp-inventory/images/service-overview.png', label: '서비스 흐름과 본인 담당 범위', description: '공개 설명용 개념도입니다. 실제 내부 시스템 화면과 업무 데이터를 포함하지 않았습니다.' }
    ]
  },
  'id-verify-friction': {
    cover: { images: ['/id-verify-friction/videos/normal.jpg', '/id-verify-friction/videos/phone-changed.jpg', '/id-verify-friction/videos/scam-call.jpg'], tone: 'sand' },
    caseVideos: [
      {
        src: '/id-verify-friction/videos/normal.mp4',
        poster: '/id-verify-friction/videos/normal.jpg',
        length: '0:34',
        customer: '정상 고객',
        summary: '위험 신호 없음',
        counselor: '상담원 없음',
        steps: ['신분증·얼굴 촬영', 'ARS 전화']
      },
      {
        src: '/id-verify-friction/videos/phone-changed.mp4',
        poster: '/id-verify-friction/videos/phone-changed.jpg',
        length: '0:37',
        customer: '휴대폰을 막 바꾼 고객',
        summary: '휴대폰 대신 다른 방법으로 확인',
        counselor: '상담원 없음',
        steps: ['신분증·얼굴 촬영', '1원 보내기', '인증서']
      },
      {
        src: '/id-verify-friction/videos/scam-call.mp4',
        poster: '/id-verify-friction/videos/scam-call.jpg',
        length: '0:41',
        customer: '보이스피싱 의심 통화 중인 고객',
        summary: '통화를 끊고 상담원이 직접 확인',
        counselor: '상담원 연결',
        steps: ['신분증·얼굴 촬영', 'ARS 전화', '상담원 영상통화']
      }
    ],
    media: [
      { src: '/id-verify-friction/images/normal.png', label: '시연 화면 / 신호 없는 고객', description: '공개 시연 화면입니다. 위험 신호가 없으면 기본과 같은 2단계로 끝납니다.' },
      { src: '/id-verify-friction/images/phone-changed.png', label: '시연 화면 / 휴대폰을 막 바꾼 고객', description: '휴대폰을 의심하는 신호 두 개를 확인 하나로 묶고, 휴대폰이 아닌 경로로 확인합니다. 상담원까지 가지 않습니다.' },
      { src: '/id-verify-friction/images/pasted-again.png', label: '시연 화면 / 주민등록번호를 다시 붙여넣은 고객', description: '도용 의심 신호라 이유를 밝히지 않고 보호 문구만 보여 주며, 같은 행동을 반복하면 상담원 영상통화로 갑니다.' }
    ]
  },
  'shelter-survival': {
    cover: { images: ['/shelter-survival/images/cover.png'] },
    media: [
      { src: '/shelter-survival/images/house.png', label: '낡은 쉼터 앞' },
      { src: '/shelter-survival/images/storm.png', label: '태풍을 만난 첫 장면' },
      { src: '/shelter-survival/images/forest.png', label: '숲에서 나무 베기' },
      { src: '/shelter-survival/images/fishing.png', label: '낚시' },
      { src: '/shelter-survival/images/monster.png', label: '밤에 나온 괴물 막기' }
    ]
  },
  'ai-mmorpg-world': {
    cover: { images: ['/ai-mmorpg-world/images/cover.png'] },
    media: [
      { src: '/ai-mmorpg-world/images/rabbit.png', label: '주민 후보 / 섬에서 만난 토끼', description: '쉼터 서바이벌에 쓰는 그림입니다. 이 게임의 실제 화면은 아직 없습니다.' },
      { src: '/ai-mmorpg-world/images/deer.png', label: '주민 후보 / 섬에서 만난 사슴', description: '쉼터 서바이벌에 쓰는 그림입니다. 이 게임의 실제 화면은 아직 없습니다.' }
    ]
  },
  'zone-survival': {
    cover: { images: ['/zone-survival/images/cover.png'] },
    media: [
      { src: '/zone-survival/images/late.png', label: '기존 플레이 화면 / 후반 생존', description: '고정 시드 시뮬레이션 장면입니다. 체력과 효과 시간은 캡처용 값입니다.' },
      { src: '/zone-survival/images/start.png', label: '기존 시작 화면', description: '규칙과 아이템 안내 및 닉네임 입력 화면입니다.' },
      { src: '/zone-survival/images/warning.png', label: '기존 플레이 화면 / 폭격 예고', description: '고정 시드 시뮬레이션으로 재현한 장면입니다.' },
      { src: '/zone-survival/images/result.png', label: '기존 결과 화면', description: '결과 화면의 숫자는 화면 구성을 보여주기 위한 예시 값입니다.' }
    ]
  }
}
