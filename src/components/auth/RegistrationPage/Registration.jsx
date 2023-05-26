import { Button, Form, Input, Spin, Alert } from 'antd';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import { fetchRegistration } from '../../../api';
import CustomLoading from '../../CustomLoading';
import style from './Registration.module.scss';

const Registration = ({ setStep }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cookies, setCookie] = useCookies();
  const navigate = useNavigate();

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinish = async ({
    email,
    username,
    first_name,
    last_name,
    middle_name,
    company,
    password
  }) => {
    try {
      setLoading(true);
      const res = await fetchRegistration({
        email,
        username,
        first_name,
        last_name,
        middle_name,
        company,
        password
      });
      if (res.status === 201) {
        setCookie('token', res.data?.access, { maxAge: 86400 });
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
              <Form.Item>
                <div className={style.buttonsWrapper}>
                  <Button htmlType="submit" onClick={() => setStep('login')}>
                    Войти
                  </Button>
                </div>
              </Form.Item>

              <div>
                <span className={style.label}>Email</span>
                <Form.Item
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: 'Введите Email!'
                    }
                  ]}
                >
                  <Input className="inputLogin" />
                </Form.Item>
              </div>
              <div>
                <span className={style.label}>Компания</span>
                <Form.Item
                  name="company"
                  rules={[
                    {
                      required: true,
                      message: 'Введите название компании!'
                    }
                  ]}
                >
                  <Input className="inputLogin" />
                </Form.Item>
              </div>
              <div>
                <span className={style.label}>username</span>
                <Form.Item name="username">
                  <Input className="inputLogin" />
                </Form.Item>
              </div>
              <div>
                <span className={style.label}>Фамилия</span>
                <Form.Item
                  name="last_name"
                  rules={[
                    {
                      required: true,
                      message: 'Введите фамилию!'
                    }
                  ]}
                >
                  <Input className="inputLogin" />
                </Form.Item>
              </div>
              <div>
                <span className={style.label}>Имя</span>
                <Form.Item
                  name="first_name"
                  rules={[
                    {
                      required: true,
                      message: 'Введите имя!'
                    }
                  ]}
                >
                  <Input className="inputLogin" />
                </Form.Item>
              </div>
              <div>
                <span className={style.label}>Отчество</span>
                <Form.Item name="middle_name">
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
                      message: 'Введите пароль!'
                    }
                  ]}
                >
                  <Input.Password className="inputLogin" />
                </Form.Item>
              </div>
            </div>

            <Form.Item>
              <div className={style.buttonsWrapper}>
                <Button htmlType="submit" type="primary">
                  Зарегистрироваться
                </Button>
              </div>
            </Form.Item>
          </Form>
          {!!error && <Alert closable message={error} type="error" />}
        </Spin>
      </div>
    </>
  );
};

export default Registration;
