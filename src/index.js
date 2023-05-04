import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CookiesProvider } from 'react-cookie';
import { ConfigProvider } from 'antd';
import locale from 'antd/locale/ru_RU';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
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
  </React.StrictMode>
);
