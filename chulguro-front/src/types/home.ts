// 출구로 홈 페이지 데이터 타입 정의

// 실시간 시설 공지 진행 상태코드
export type NoticeStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'RESOLVED'
// 실시간 시설 공지,점검 코드
export type NoticeType = 'ESCALATOR_CHECK' | 'RESTROOM_REPAIR' | 'EXIT_CLOSED'
export interface PopularFavoriteItem {
  id: number
  label: string // 예: "강남역지하상가" 또는
  origin?: string // 경로 즐겨찾기일 때 출발지
  destination?: string // 경로 즐겨찾기일 때 도착지
  routeId?: number
  updatedAt?: string
  favoriteCount: number // 전체 회원이 즐겨찾기한 총 횟수
}
// 실시간 시설 공지·점검 알림 항목 1개
export interface ReportNoticeItem {
  id: number
  source: 'REPORT' | 'NOTICE' // 오류 제보 기반인지 공지 기반인지 구분
  type: NoticeType
  stationName: string
  floor?: string // 예: "B1"
  title: string // 예: "에스컬레이터 점검"
  status: NoticeStatus
  reportCount?: number // 동일 오류 제보 누적 건수
  updatedAt: string
}
