# 공부 영상 만드는 법

공부 글은 긴 글이 아니라 **1분 영상**으로 시작한다. 글을 많이 읽지 않아도 핵심 답을 알 수 있어야 한다.
기준 예시는 `public/study-movie/ai-finds-danger/index.html`이다. 새로 만들기 전에 먼저 읽는다.

아래의 `{slug}`는 글 파일 이름이다(`content/study/ai/ai-finds-danger.mdx`면 `ai-finds-danger`). 같은 질문의 글이
이미 있으면 새로 만들지 않고 그 글을 고친다. 제목·날짜 같은 항목은 `content/schemas.ts`의
`studyFrontmatterSchema`를 따른다.

## 화면 순서

1. **영상**: 장면 8~10개, 장면마다 5초
2. **눌러 보기**: 버튼이나 막대로 값을 바꾸면 결과가 바로 바뀌는 것 2~5개. 하나마다 핵심 한 줄(`.one`)로 끝낸다
3. **퀴즈**: 5개. 틀려도 이유를 알려 준다
4. **더 알고 싶으면**: 글은 모두 `<details>`에 접어 둔다. 면접 준비와 근거 확인에 쓸 만큼 자세히 쓴다
5. **스스로 답해 보기**: 조건을 바꾼 질문 2개

## 1단계: 만화 콘티

코드를 쓰기 전에 콘티 표를 보여 주고 승인받는다.

| 장면 | 큰 제목 (14자 안) | 대사 한 줄 (45자 안) | 그림에서 움직이는 것 |
|---|---|---|---|

표 아래에 눌러 보기와 퀴즈 질문도 한 줄씩 적는다. 장면은 이 흐름을 따른다.

```text
문제가 생김 → 일이 벌어짐 → 왜 그런지 → 틀림·실패 → 고치는 방법 → 조심할 것 → 정리
```

- 한 장면에는 변화 하나만 넣는다. 정상·실패·해결을 한 장면에 섞지 않는다.
- 같은 캐릭터와 물건이 끝까지 나온다. 빵 가게, 공사장처럼 눈에 보이는 장면을 쓴다.
- 기술 이름은 쉬운 말로 먼저 보여 준 뒤에 나온다. 대사는 신나게 말 거는 반말이다.
- 눌러 보기와 퀴즈는 존댓말("~해 보세요")로 쓴다.
- 여러 개념이 있으면 개념 하나에 장면 하나씩 쓴다.
- 예시로 만든 숫자는 화면에 "예시"라고 적는다.

## 2단계: 영상

`public/study-movie/{slug}/index.html`을 만든다. 재생 버튼·장면 번호·목소리·밝기 맞춤은 `player.js`가
하므로 다시 만들지 않는다. `player.js`와 `player.css`는 모든 편이 함께 쓰니 한 편을 위해 고치지 않는다.

```html
<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>글 제목</title>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;600&display=swap" rel="stylesheet">
<link href="../player.css" rel="stylesheet">
<style>/* 이 편에만 필요한 모양 */</style></head><body>
<section class="band hero" id="movie"><div class="in">
<div class="head"><h1>글 제목</h1><nav><a href="#try">눌러 보기</a><a href="#quiz">퀴즈</a></nav></div>
<div id="player"></div>
</div></section>
<section class="band" id="try"><div class="in"><h2>직접 눌러 보기</h2> … <p class="one">핵심 한 줄</p></div></section>
<section class="band" id="quiz" style="background:var(--soft)"><div class="in"><h2>스스로 확인하기</h2><div id="qs"></div><p id="score" aria-live="polite" class="one"></p></div></section>
<script src="../player.js"></script>
<script>
const SCENES=[
{title:'큰 제목',
 line:'대사 한 줄',
 draw:p=>eyeBot(200,350,1,1)+talk(500,150,'말풍선')},
];
startMovie({ scenes: SCENES, voice: false });
makeQuiz([{ask:'질문',choices:['가','나'],answer:1,why:'이유'}]);
</script></body></html>
```

`draw(p)`는 진행도 `p`(0에서 1)를 받아 960×540 화면에 놓을 SVG 글자를 돌려준다. `title:`, `line:`, `draw:`는
줄을 나눠 적는다(검사가 `line:`으로 시작하는 줄을 센다). 중요한 그림은 x 40~920, y 40~460 안에 둔다. 땅은
y 470부터고, 로봇은 크기 1일 때 가운데에서 좌우 74·위 115·아래 114를 차지해 `y`를 350쯤 두면 땅에 선다.
그림 속 글자는 **44 이상**으로 크게, 한 장면에 두 덩이까지만 쓴다. Black Han Sans에 없는 글자(예: 섞)는 가늘게
깨져 보이니 다른 말로 바꾼다. `draw`는 `p=>{ … return … }`처럼 여러 줄로 써도 된다.

| 도구 | 하는 일 |
|---|---|
| `seg(p, 시작, 끝)` | 그 구간에서 0→1로 부드럽게 |
| `pop(p, 시작)` | 뿅 하고 커지는 크기 |
| `chat(p)` | 말하는 입 크기 |
| `at(x, y, 크기, 그림)` | 그림을 그 자리에 놓기 |
| `word(x, y, 글자, 크기, 색)` | 굵은 글자 |
| `talk(x, y, 글자, 꼬리방향)` | 말풍선. 8자 안 |
| `sign(x, y, 크기, 글자)` | 노란 정답 표지판. 4자 안 |
| `eyeBot(x, y, 크기, 눈방향)`, `mouthBot(x, y, 크기, 입크기, 안경)` | 파란 눈 로봇, 주황 입 로봇. 눈방향 -1(왼쪽)~1, 입크기 0~1, 안경은 0이면 쓴 모습·`null`이면 없음 |
| `makeButtons(상자, 이름들, 고르면)`, `markPressed(상자, 번호)` | 눌러 보기 버튼 |
| `makeQuiz([...])` | 퀴즈 |
| 모양 이름 | `.half` 반반 나누기, `.pic` 그림 상자, `.board` 카드, `.say` 말 상자, `.bar`+`.tr`+`.fl`+`.num` 막대그래프, `.res` 큰 결과 숫자 |

두 로봇은 모든 편의 안내자다. 주제에 맞는 물건(빵, 창고, 줄 선 손님)만 새로 그린다.

## 3단계: 글

`content/study/{category}/{slug}.mdx`를 이 틀로 쓴다. 기존 글을 바꿀 때는 원래 본문을 지우지 않고
접어 두며 `updatedAt`을 바꾼다. 다만 원래 글의 회상 질문은 퀴즈나 "스스로 답해 보기"와 겹치면 접지 않고
지운다. 겹치지 않는 것만 "스스로 답해 보기"로 옮기고 "답 확인하기"를 붙인다(답이 없는 질문은 두지 않는다).
상품 이름이 많은 글은 이름을 영상·눌러 보기에 쓰지 않고 접은 글의 비교표에 모은다.

```mdx
<iframe class="study-movie" src="/study-movie/{slug}/index.html" title="글 제목 1분 영상과 눌러 보기"></iframe>

[큰 화면으로 보기](/study-movie/{slug}/index.html)

## 더 알고 싶으면

<details>
<summary>질문 모양의 제목</summary>

본문

</details>

## 스스로 답해 보기

1. …
```

## 4단계: 화면 확인

1. `npx vitest run lib/study-movie.test.ts`, 그리고 모든 `draw(p)`를 p 0~1에서 돌려 오류·`NaN`·`undefined`가 없는지 node로 본다.
2. 사이트를 켜서 글을 열고 처음부터 끝까지 재생한다. **장면마다 화면을 찍어** 글자 겹침, 잘림, 빈 화면을 본다.
3. 눌러 보기와 퀴즈를 모두 눌러 본다. 폰 너비(375)와 어두운 화면도 본다.
4. **그림 누르기와 링크 누르기는 마우스로 직접 눌러 본다.** 재생 중에 그림을 눌러 멈추는지, 다시 눌러 이어서 재생되는지 본다(가운데 큰 재생 단추가 아닌 곳). 코드로 `.click()`을 부르면 잡히지 않는 오류가 있다(그림을 프레임마다
   새로 그려서, 실제로 누르면 "클릭"이 오지 않던 일이 있었다). 위의 "눌러 보기·퀴즈" 링크로 이동했을 때 제목이 사이트의
   고정 머리글에 가려지지 않는지도 본다.
5. 눌러 보기에서 고르는 조합마다 결과가 달라지는지(모든 조합을 코드로 돌려 서로 다른 글이 나오는지) 확인한다.

## 5단계: 목소리

자막만 있는 영상을 사용자가 좋다고 한 다음에 만든다. 대사를 고치면 다시 녹음해야 해서다. 기다리게 하지 않도록
뒤에서 돌린다(문장마다 1분쯤). 목소리는 사용자가 고른 **8번 목소리**로 통일한다.

1. `C:/cowork/voice-maker/{slug}.json`을 만든다. 맨 앞은 따라 할 목소리, 나머지는 장면 대사다. `LoRA` 같은 영어는
   "로라"처럼 들리는 대로 적는다.

   ```json
   [{"name": "voice8", "text": "쉿, 비밀을 알려 줄게. 안경만 바꾸면 돼! 이 안경 이름이 로라야."},
    {"name": "01", "text": "첫 장면 대사"}]
   ```

2. `C:/cowork/voice-maker`에서 `.venv/Scripts/python copy_voice.py {slug}.json voice8 {slug}`
3. 파일마다 1.3배로 빠르게 바꿔 `public/study-movie/{slug}/voice/01.mp3`부터 넣는다.

   ```bash
   ffmpeg -nostdin -y -i in.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.25:stop_threshold=-45dB,atempo=1.3,loudnorm=I=-16:TP=-1.5" -ar 44100 -b:a 96k out.mp3
   ```

4. `voice: false`를 `voice: true`로 바꾸고 다시 재생해 본다. 소리를 들을 수 없으면 그렇다고 사용자에게 말한다.

실제 사람의 목소리는 허락 없이 따라 하지 않는다.
