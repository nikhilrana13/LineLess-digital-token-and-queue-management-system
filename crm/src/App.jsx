import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';
import Onboarding from './pages/onboarding/Onboarding';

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

      </Routes>
    </div>
  );
}

export default App;
