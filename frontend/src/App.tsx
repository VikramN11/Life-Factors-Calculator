import { Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { GuestRoute } from './components/auth/GuestRoute'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { RootRedirect } from './components/routing/RootRedirect'
import { CalculatorPage } from './pages/CalculatorPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import './App.scss'

function App() {
  return (
    <ErrorBoundary title="Application error">
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={
              <ErrorBoundary title="Calculator error">
                <CalculatorPage />
              </ErrorBoundary>
            }
          />
        </Route>

        <Route
          path="/login"
          element={
            <GuestRoute>
              <ErrorBoundary title="Login page error">
                <LoginPage />
              </ErrorBoundary>
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <ErrorBoundary title="Registration page error">
                <RegisterPage />
              </ErrorBoundary>
            </GuestRoute>
          }
        />

        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
