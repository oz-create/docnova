import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';

import Login from '../pages/Login';
import InvoiceList from '../pages/InvoiceList';
import type { RootState } from '../redux/store';
import { setProfileData } from '../redux/slices/profileSlice';
import InvoiceDetails from '../pages/InvoiceDetails';

const AppRouter = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile);
  const isLoggedIn = profile.jwt || localStorage.getItem('jwt');

  useEffect(() => {
    const jwt = localStorage.getItem('jwt');
    if (jwt && !profile.jwt) {
      dispatch(setProfileData({ ...profile, jwt }));
    }
  }, [dispatch, profile]);

  const ProtectedAuth = ({ children }: { children: React.ReactNode }) => {
    if (!isLoggedIn) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedAuth>
            <InvoiceList />
          </ProtectedAuth>
        }
      />
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/" replace /> : <Login />}
      />
      
      <Route path='/details' element={ <ProtectedAuth><InvoiceDetails /></ProtectedAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
