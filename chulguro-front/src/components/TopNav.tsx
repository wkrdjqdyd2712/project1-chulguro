// 출구로 메인 홈페이지 최상단바
// 길찾기/편의시설 지도/오류 제보/마이페이지는 비로그인 시
// /login으로 연결

interface TopNavProps {
  currentPath: string
  isLoggedIn: boolean
  onNavigate: (path: string) => void
  onLoginClick: () => void
  onLogoutClick: () => void
}

const NAV_ITEMS = [
  { label: '홈', path: '/', requiresAuth: false },
  { label: '길찾기', path: '/route', requiresAuth: true },
  { label: '편의시설 지도', path: '/facilities', requiresAuth: true },
  { label: '오류 제보', path: '/reports', requiresAuth: true },
  { label: '마이페이지', path: '/mypage', requiresAuth: true },
]

// [1번] 최상단 메뉴바
export function TopNav({
  currentPath,
  isLoggedIn,
  onNavigate,
  onLoginClick,
  onLogoutClick,
}: TopNavProps) {
  const handleNavClick = (path: string, requiresAuth: boolean) => {
    if (requiresAuth && !isLoggedIn) {
      onNavigate('/login')
      return
    }
    onNavigate(path)
  }

  return (
    <header>
      <button type="button" onClick={() => onNavigate('/')}>
        출구로
      </button>

      <nav aria-label="최상단 메뉴">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.path}
            type="button"
            onClick={() => handleNavClick(item.path, item.requiresAuth)}
            aria-current={currentPath === item.path ? 'page' : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div>
        {isLoggedIn ? (
          <button type="button" onClick={onLogoutClick}>
            로그아웃
          </button>
        ) : (
          <>
            <button type="button" onClick={onLoginClick}>
              로그인
            </button>
            <button type="button" onClick={() => onNavigate('/signup')}>
              회원가입
            </button>
          </>
        )}
      </div>
    </header>
  )
}
