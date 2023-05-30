import { Button, Form, Input, Spin, Alert } from 'antd';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import { fetchToken } from '../../../api';
import CustomLoading from '../../CustomLoading';
import style from './Login.module.scss';

const Login = ({ setStep }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cookies, setCookie] = useCookies();
  const navigate = useNavigate();

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinish = async ({ email, password }) => {
    try {
      setLoading(true);
      const res = await fetchToken({
        email,
        password
      });
      if (res.status === 200) {
        setCookie('token', res.data?.access, { maxAge: 86400, path: '/' });
        navigate('/');
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className={style.title}>Войдите в аккаунт</h1>
      <div className={style.container}>
        <div className={style.wrapper}>
          <Spin indicator={<CustomLoading />} spinning={loading}>
            <Form
              className={style.form}
              name="login"
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
            >
              <div className={style.contentWrapper}>
                <div>
                  <span className={style.label}>E-mail</span>
                  <Form.Item
                    name="email"
                    rules={[
                      {
                        required: true,
                        message: 'Введите E-mail'
                      }
                    ]}
                  >
                    <Input className="inputLogin" />
                  </Form.Item>
                </div>

                <div>
                  <span className={style.label}>Пароль</span>
                  <Form.Item
                    name="password"
                    rules={[
                      {
                        required: true,
                        message: 'Введите пароль'
                      }
                    ]}
                  >
                    <Input.Password className="inputLogin" />
                  </Form.Item>
                </div>
              </div>

              <Form.Item>
                <div className={style.buttonsWrapper}>
                  <Button type="primary" htmlType="submit">
                    Войти
                  </Button>
                </div>
              </Form.Item>
              {!!error && <Alert closable message={error} type="error" />}
            </Form>
          </Spin>
        </div>
        <div className={style.wrapperBottom}>
          <span className={style.bottomText}>
            Еще нет аккаунта? Зарегистрируйтесь и получите{' '}
            <p className={style.extraText}>доступ на 14 дней бесплатно</p>
          </span>
          <Button htmlType="submit" onClick={() => setStep('registration')}>
            Зарегистрироваться
          </Button>
        </div>
      </div>
    </>
  );
};

export default Login;
