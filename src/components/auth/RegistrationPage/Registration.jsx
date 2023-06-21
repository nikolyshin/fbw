import {
  Button,
  Form,
  Input,
  Spin,
  Alert,
  Checkbox,
  Popover,
  Modal
} from 'antd';
import { useForm } from 'antd/lib/form/Form';
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchRegistration } from '../../../api';
import CustomLoading from '../../CustomLoading';
import style from './Registration.module.scss';
import { useCookies } from 'react-cookie';

const Registration = () => {
  let [searchParams] = useSearchParams();
  const [cookie] = useCookies();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openModalSuccess, setOpenModalSuccess] = useState(false);
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();
  const [form] = useForm();

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinish = async ({
    email,
    social_name,
    first_name,
    last_name,
    middle_name,
    company,
    password,
    promocode
  }) => {
    try {
      setLoading(true);
      const res = await fetchRegistration({
        email,
        ...(!!social_name && {
          social_name
        }),
        first_name,
        last_name,
        ...(!!middle_name && {
          middle_name
        }),
        ...(!!promocode && {
          promocode
        }),
        company,
        password
      });
      if (res.status === 201) {
        setOpenModalSuccess(true);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={style.container}>
        <div className={style.left}>
          <h1 className={style.title}>Войдите в аккаунт</h1>
          <div className={style.wrapper}>
            <Spin indicator={<CustomLoading />} spinning={loading}>
              <Form
                form={form}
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
                    <span className={style.label}>Компания</span>
                    <Form.Item
                      name="company"
                      rules={[
                        {
                          required: true,
                          message: 'Введите название компании'
                        }
                      ]}
                    >
                      <Input className="inputLogin" />
                    </Form.Item>
                  </div>
                  <div>
                    <span className={style.label}>
                      Telegram/Whatsapp
                      <Popover
                        content="Оставьте контактные данные для оперативной связи по возникающим вопросам"
                        title="Telegram/Whatsapp"
                      >
                        <div className={style.question}>?</div>
                      </Popover>
                    </span>
                    <Form.Item name="social_name">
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
                          message: 'Введите фамилию'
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
                          message: 'Введите имя'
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
                    <span className={style.label}>Промокод</span>
                    <Form.Item
                      initialValue={searchParams.get('promo') || cookie?.promo}
                      name="promocode"
                    >
                      <Input
                        autoComplete=""
                        disabled={
                          !!searchParams.get('promo') || !!cookie?.promo
                        }
                        className="inputLogin"
                      />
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
                  <div>
                    <span className={style.label}>Повторите пароль</span>
                    <Form.Item
                      name="repeat_password"
                      dependencies={['password']}
                      hasFeedback
                      rules={[
                        {
                          required: true,
                          message: 'Повторите пароль'
                        },
                        ({ getFieldValue }) => ({
                          validator(_, value) {
                            if (!value || getFieldValue('password') === value) {
                              return Promise.resolve();
                            }
                            return Promise.reject(
                              new Error('Пароли не совпадают')
                            );
                          }
                        })
                      ]}
                    >
                      <Input.Password className="inputLogin" />
                    </Form.Item>
                  </div>
                </div>

                <Form.Item>
                  <div className={style.checkboxWrapper}>
                    <Checkbox
                      checked={checked}
                      onChange={(e) => {
                        setChecked(e.target.checked);
                      }}
                    >
                      Я соглашаюсь с{' '}
                      <a
                        target="_blank"
                        href="https://mp-log.ru/policy"
                        rel="noreferrer"
                      >
                        политикой конфиденциальности
                      </a>
                    </Checkbox>
                  </div>
                </Form.Item>

                <Form.Item>
                  <div className={style.buttonsWrapper}>
                    <Button
                      disabled={!checked}
                      htmlType="submit"
                      type="primary"
                    >
                      Зарегистрироваться
                    </Button>
                  </div>
                  {!!error && (
                    <Alert
                      className={style.alert}
                      closable
                      message={error}
                      type="error"
                    />
                  )}
                </Form.Item>
              </Form>
            </Spin>
            <div className={style.wrapperBottom}>
              <p className={style.bottomText}>Уже есть аккаунт?</p>
              <div className={style.buttonsWrapper}>
                <Button onClick={() => navigate('/login')}>Войти</Button>
              </div>
            </div>
          </div>
        </div>

        <img src="/registration.png" alt="registration promo" />
      </div>
      <Modal
        title="Cпасибо за регистрацию!"
        open={openModalSuccess}
        cancelButtonProps={{ style: { display: 'none' } }}
        onOk={() => {
          navigate('/');
        }}
        onCancel={() => {
          setOpenModalSuccess(false);
          navigate('/');
        }}
        okText={'Спасибо, иду проверять почту'}
        cancelText={false}
      >
        <p>
          Мы отправили ссылку для подтверждения аккаунта на вашу почту{' '}
          {form.getFieldValue('email')}. Если письмо не пришло в течение 5
          минут, проверьте папку спам. Если вы неверно указали email, отправьте
          форму повторно.
        </p>
      </Modal>
    </>
  );
};

export default Registration;
