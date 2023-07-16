import React from 'react';
import ReactDOM from 'react-dom/client';
import * as Sentry from '@sentry/react';
import './index.css';
import App from './App';
import {
  BrowserRouter,
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigate,
  useNavigationType,
  useParams,
  useSearchParams
} from 'react-router-dom';
import { CookiesProvider } from 'react-cookie';
import { ConfigProvider } from 'antd';
import locale from 'antd/locale/ru_RU';
import { Provider } from 'react-redux';
import { store } from './app/store';

// Sentry.init({
//   dsn: 'https://ef05dde594414733ab9b152f19bfc8ab@o4505362899009536.ingest.sentry.io/4505363166855168',
//   integrations: [
//     new Sentry.BrowserTracing({
//       // Set `tracePropagationTargets` to control for which URLs distributed tracing should be enabled
//       tracePropagationTargets: [
//         'localhost',
//         'app.mp-log.ru',
//         'fbw.webashim.site',
//         /^\//
//       ],
//       routingInstrumentation: Sentry.reactRouterV6Instrumentation(
//         React.useEffect,
//         useLocation,
//         useNavigate,
//         useParams,
//         useNavigationType,
//         createRoutesFromChildren,
//         matchRoutes,
//         useSearchParams
//       )
//     }),
//     new Sentry.Replay()
//   ],
//   environment: process.env.NODE_ENV,
//   // Performance Monitoring
//   tracesSampleRate: process.env.NODE_ENV === 'production' ? 1.0 : 0, // Capture 100% of the transactions, reduce in production!
//   // Session Replay
//   replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
//   replaysOnErrorSampleRate: 1.0 // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
// });

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
    <CookiesProvider>
      <BrowserRouter>
        <ConfigProvider
          locale={locale}
          theme={{
            components: {
              Select: { colorBorder: 'transparent' },
              InputNumber: { colorBorder: 'transparent' },
              DatePicker: { colorBorder: 'transparent' },
              Table: { fontSize: 10 }
            },
            token: {
              fontFamily: 'Inter',
              colorPrimary: '#48566A',
              borderRadius: 8,
              colorPrimaryHover: '#D4D19D',
              colorBgTextHover: '#272B32',
              controlHeight: 38,
              colorError: 'rgba(215, 39, 28, 0.15)'
            }
          }}
        >
          <App />
        </ConfigProvider>
      </BrowserRouter>
    </CookiesProvider>
    </Provider>
   
  </React.StrictMode>
);
