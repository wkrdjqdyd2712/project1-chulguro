import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import Amenity from '@/pages/Amenity'
import logo from './images/logo.png'
import Home from '@/pages/Home'
import { Route, Routes, useNavigate } from 'react-router-dom'
import useUserStore from '@/store/useUserSore'
import RouteFinder from '@/pages/RouteFinder'
import ErrorReport from '@/pages/ErrorReport'
import MyPage from '@/pages/MyPage'

function App() {
  const navigate = useNavigate()
  const user = useUserStore((state) => state.user)

  async function handleLogin() {
    await supabase.auth.signInWithOAuth({ provider: 'google' })
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <div>
      <header
        className="sticky top-0 z-10 flex items-center gap-4 px-6 py-3 text-black
      border-b-4 border-indigo-600"
      >
        {/* 로고 */}
        <span>
          <img
            src={logo}
            alt="출구로 로고"
            style={{ width: '120px', height: 'auto' }}
          />

          {/* 중앙 */}
        </span>
        <nav
          className=" absolute left-1/2 -translate-x-1/2
        flex gap-1 [&_button]:text-lg [&_button]:font-bold"
        >
          <Button
            variant="ghost"
            onClick={() => {
              navigate('/')
            }}
          >
            홈
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate('/route_finder')
            }}
          >
            길찾기
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate('/amenity')
            }}
          >
            편의시설 지도
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate('/error_report')
            }}
          >
            오류 제보
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate('/mypage')
            }}
          >
            마이페이지
          </Button>
        </nav>

        {/* 우측 */}
        <div className="ml-auto flex items-center gap-2 text-sm">
          {user ? (
            <>
              <img
                src={user.user_metadata.avatar_url}
                alt={user.user_metadata.full_name}
                className="h-8 w-8 rounded-full"
              />

              <span>환영합니다! {user.user_metadata.full_name} 님</span>

              <Button variant="secondary" size="sm" onClick={handleLogout}>
                로그아웃
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" size="lg" onClick={handleLogin}>
                로그인
              </Button>

              <Button variant="default" size="lg">
                회원가입
              </Button>
            </>
          )}
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/route_finder" element={<RouteFinder />} />
        <Route path="/amenity" element={<Amenity />} />
        <Route path="/error_report" element={<ErrorReport />} />
        <Route path="/mypage" element={<MyPage />} />
      </Routes>
    </div>
  )
}

export default App
