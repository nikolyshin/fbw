import { Route, Routes } from 'react-router-dom';

// import 'antd/dist/antd.css';


import AppHeader from './components/AppHeader/AppHeader';
import { fetchUsers } from './api';
import { useState, useEffect } from 'react';
import { useCookies } from 'react-cookie';
import moment from 'moment';
import Auth from './components/auth/Auth';

import PageNotFound from './components/PageNotFound/PageNotFound';
import Delivery from './components/DeliveryPage/Delivery';
import GoodList from './components/GoodListPage/GoodList';
import DashBoard from './components/DashBoardPage/DashBoard';
import LkPage from './components/LkPage/LkPage';
import Plane from './components/PlanePage/Plane';

import './App.scss';
import 'moment/locale/ru';
import Footer from './components/Footer/Footer';

moment.locale('ru');

const App = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentWbKey, setCurrentWbKey] = useState([]);
  const [date, setDate] = useState([
    moment().subtract(1, 'days'),
    moment().subtract(1, 'days')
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
          <img src="/logo.png" alt="main logo" width={200} />
        )}
      </header>

      <main className="content">
        {!cookie.token ? (
          <Auth />
        ) : (
          <Routes>
            <Route
              path="/goodlist"
              element={
                <GoodList
                  currentWbKey={currentWbKey}
                  setCurrentWbKey={setCurrentWbKey}
                  wbKeys={user?.wb_keys}
                  date={date}
                  setDate={setDate}
                />
              }
            />
            <Route
              path="/stats"
              element={
                <Plane
                  date={date}
                  setCurrentWbKey={setCurrentWbKey}
                  wbKeys={user?.wb_keys}
                  currentWbKey={currentWbKey}
                  setDate={setDate}
                />
              }
            />
            <Route
              path="/delivery"
              element={
                <Delivery
                  setCurrentWbKey={setCurrentWbKey}
                  currentWbKey={currentWbKey}
                  wbKeys={user?.wb_keys}
                  date={date}
                  setDate={setDate}
                />
              }
            />
            <Route
              path="/"
              element={
                <DashBoard
                  setCurrentWbKey={setCurrentWbKey}
                  wbKeys={user?.wb_keys}
                  currentWbKey={currentWbKey}
                  date={date}
                  setDate={setDate}
                />
              }
            />
            <Route
              path="/lk"
              element={<LkPage user={user} setUser={setUser} />}
            />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        )}
      </main>
      <Footer currentWbKey={currentWbKey} />
    </section>
  );
};

export default App;
