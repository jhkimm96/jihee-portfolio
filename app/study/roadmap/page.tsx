import { redirect } from 'next/navigation'

// 학습 순서는 공부 첫 화면으로 합쳤다. 예전 주소만 이어 준다.
export default function StudyRoadmapPage() {
  redirect('/study')
}
