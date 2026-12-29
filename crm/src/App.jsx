import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';
import Onboarding from './pages/onboarding/Onboarding';
import { ToastContainer } from 'react-toastify';
import DashboardLayout from './components/layouts/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';

const App = () => {
  return (
    <div>
      {/* routes */}
      <Routes>
        {/* signup and login*/}
        <Route path='/' element={<Login />} /> 
        <Route path='/sign-up' element = {<SignUp />} /> 
        {/* onboarding  */}
        <Route path='/onboarding' element={<Onboarding />} />
        {/* dashboard */}
        <Route path='/dashboard' element={<DashboardLayout />}> 
          <Route index element={<DashboardHome />} />

        </Route>
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
