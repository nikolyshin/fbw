import * as Sentry from '@sentry/react';
import { Route, Routes } from 'react-router-dom';
import './App.scss';
import AppHeader from './components/AppHeader/AppHeader';
import { fetchUsers } from './api';
import { useState, useEffect } from 'react';
import { useCookies } from 'react-cookie';

import PageNotFound from './components/PageNotFound/PageNotFound';
import Delivery from './components/Delivery';
import GoodList from './components/GoodList';
import Plane from './components/PlanePage/Plane';
import Statistic from './components/Statistic';

import Footer from './components/Footer/Footer';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import Payment from './components/Payment';
import ProtectedRoute from './components/ProtectedRoute';
import PersonalDataPage from './components/LkPage/pages/PersonalDataPage/PersonalDataPage';
import CabinetsPage from './components/LkPage/pages/CabinetsPage/CabinetsPage';
import ManagersPage from './components/LkPage/pages/ManagersPage/ManagersPage';
import TarifsPage from './components/LkPage/pages/TarifsPage/TarifsPage';
import Confirm from './components/Confirm';
import Login from './components/auth/LoginPage/Login';
import Registration from './components/auth/RegistrationPage/Registration';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentError from './components/PaymentError';

dayjs.locale('ru');

const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);

const App = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [date, setDate] = useState([
    dayjs().subtract(1, 'days'),
    dayjs().subtract(1, 'days')
  ]);
  const [user, setUser] = useState(null);
  const [cookie] = useCookies(['token']);

  const getUsers = async () => {
    try {
      setLoading(true);
      const res = await fetchUsers({});
      if (res.status === 200) {
        setUser(res.data);
      } else {
        setError(res.data.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cookie.token) {
      getUsers();
    }
  }, [cookie]);

  return (
    <section className="layout">
      <header className="header">
        {cookie.token ? (
          <AppHeader user={user} />
        ) : (
          <img src="/logo.svg" alt="main logo" width={200} />
        )}
      </header>

      <main className="content">
        <SentryRoutes>
          <Route path="login" element={<Login />} />
          <Route path="registration" element={<Registration />} />
          <Route element={<ProtectedRoute user={cookie.token} />}>
            <Route path="goodlist" element={<GoodList user={user} />} />
            <Route
              path="stats"
              element={<Plane date={date} setDate={setDate} user={user} />}
            />
            <Route path="delivery" element={<Delivery />} />
            <Route
              path="/"
              element={<Statistic date={date} setDate={setDate} />}
            />
            <Route
              path="personal"
              element={<PersonalDataPage user={user} setUser={setUser} />}
            />
            <Route path="subscription" element={<TarifsPage user={user} />} />
            <Route path="cabinets" element={<CabinetsPage user={user} />} />
            <Route
              path="managers"
              element={<ManagersPage user={user} setUser={setUser} />}
            />
          </Route>

          <Route path="payment-result" element={<Payment />} />
          <Route path="payment-success" element={<PaymentSuccess />} />
          <Route path="payment-fail" element={<PaymentError />} />
          <Route path="confirm/:id" element={<Confirm />} />

          <Route path="*" element={<PageNotFound />} />
        </SentryRoutes>
      </main>
      <Footer />
    </section>
  );
};

export default App;
