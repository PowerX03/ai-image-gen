import { HashRouter, Navigate, Route, Routes } from 'react-router'
import AppLayout from './components/layout/AppLayout.jsx'
import AuthLayout from './components/layout/AuthLayout.jsx'
import RouteFocus from './components/layout/RouteFocus.jsx'
import SessionProvider from './context/SessionProvider.jsx'
import ToastProvider from './context/ToastProvider.jsx'
import GeneratePage from './pages/GeneratePage.jsx'
import ImageToTextPage from './pages/ImageToTextPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'

// HashRouter keeps deep links working on static hosts that cannot rewrite URLs,
// such as GitHub Pages.
export default function App() {
  return (
    <HashRouter>
      <SessionProvider>
        <ToastProvider>
          <RouteFocus />
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<GeneratePage key="txt2img" mode="txt2img" />} />
              <Route path="img2img" element={<GeneratePage key="img2img" mode="img2img" />} />
              <Route path="img2text" element={<ImageToTextPage />} />
            </Route>
            <Route element={<AuthLayout />}>
              <Route path="login" element={<LoginPage />} />
              <Route path="signup" element={<SignupPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </SessionProvider>
    </HashRouter>
  )
}
