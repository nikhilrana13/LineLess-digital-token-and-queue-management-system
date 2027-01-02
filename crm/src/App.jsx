import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './components/auth/Login'
import SignUp from './components/auth/SignUp'
import Onboarding from './pages/onboarding/Onboarding'
import { ToastContainer } from 'react-toastify'
import DashboardLayout from './components/layouts/DashboardLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import PlaceholderPage from './pages/PlaceholderPage'
import QueueMangement from './pages/dashboard/QueueMangement'
import TokenManagement from './pages/dashboard/TokenMangement'
import SocketProvider from './providers/SocketProvider'

const App = () => {
  return (
    <div>
      {/* routes */}
      <Routes>
        {/* signup and login*/}
        <Route path='/' element={<Login />} />
        <Route path='/sign-up' element={<SignUp />} />
        {/* onboarding  */}
        <Route path='/onboarding' element={<Onboarding />} />
        {/* dashboard */}
        <Route path='/dashboard' element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route
            path='queue'
            element={<QueueMangement />}
          />
          <Route
            path='tokens'
            element={<TokenManagement />}
          />
          <Route
            path='profile'
            element={<PlaceholderPage title='Business Profile' />}
          />
          <Route
            path='settings'
            element={<PlaceholderPage title='Business Settings' />}
          />
          <Route
            path='help'
            element={<PlaceholderPage title='Help & Support' />}
          />
        </Route>
      </Routes>
      <ToastContainer />
      <SocketProvider />
    </div>
  )
}
export default App
