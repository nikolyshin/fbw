import { Button, Form, Input, Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import { fetchGetCompaniesWbKeys, fetchUsersList } from '../../api';
import CustomLoading from '../CustomLoading';
import style from './LkPage.module.scss';

const LkPage = ({ user }) => {
  console.log(user);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [companiesWbKeys, setCompaniesWbKeys] = useState([]);
  const [usersList, setUsersList] = useState([]);

  const getCabinets = async () => {
    try {
      setLoading(true);
      const res = await fetchGetCompaniesWbKeys();
      if (res.status === 200) {
        setCompaniesWbKeys(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getUsersList = async () => {
    try {
      setLoading(true);
      const res = await fetchUsersList();
      if (res.status === 200) {
        setUsersList(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCabinets();
    getUsersList();
  }, []);

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinish = async ({ email, password }) => {
    try {
      setLoading(true);
      // const res = await fetchToken({
      //   email,
      //   password
      // });
      // if (res.status === 200) {
      //   setCookie('token', res.data?.access, { maxAge: 86400 });
      // } else {
      //   setError(res.data?.detail);
      // }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className={style.title}>Личный кабинет</h1>

      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
          <Form
            className={style.form}
            name="user"
            initialValues={user}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
          >
            <div className={style.contentWrapper}>
              <div>
                <span className={style.label}>Роль</span>
                <Form.Item name="role">
                  <Input disabled className="inputLogin" />
                </Form.Item>
              </div>
              <div>
                <span className={style.label}>Компания</span>
                <Form.Item name="cabinet">
                  <Input disabled className="inputLogin" />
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
                <span className={style.label}>username</span>
                <Form.Item name="username">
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
              <Button className={style.button} type="primary" htmlType="submit">
                Сохранить изменения
              </Button>
            </Form.Item>
          </Form>

          <Form onFinish={onFinish} onFinishFailed={onFinishFailed}>
            <h2 className={style.subtitle}>Кабинеты</h2>
            <div className={style.cabinetsWrapper}>
              {companiesWbKeys.map((cabinet) => {
                return (
                  <Form
                    className={style.form}
                    name="cabinets"
                    initialValues={cabinet}
                    autoComplete="off"
                  >
                    <div className={style.contentWrapper}>
                      <div>
                        <span className={style.label}>Имя</span>
                        <Form.Item
                          name="name"
                          rules={[
                            {
                              required: true,
                              message: 'Введите Имя!'
                            }
                          ]}
                        >
                          <Input className="inputLogin" />
                        </Form.Item>
                      </div>
                      <div>
                        <span className={style.label}>API_KEY</span>
                        <Form.Item
                          name="api_key"
                          rules={[
                            {
                              required: true,
                              message: 'Введите API_KEY!'
                            }
                          ]}
                        >
                          <Input className="inputLogin" />
                        </Form.Item>
                      </div>

                      <div>
                        <span className={style.label}>STAT_KEY</span>
                        <Form.Item
                          name="stat_key"
                          rules={[
                            {
                              required: true,
                              message: 'Введите STAT_KEY!'
                            }
                          ]}
                        >
                          <Input className="inputLogin" />
                        </Form.Item>
                      </div>
                    </div>
                  </Form>
                );
              })}
            </div>

            <Form.Item>
              <Button className={style.button} type="primary" htmlType="submit">
                Сохранить кабинеты
              </Button>
            </Form.Item>
          </Form>

          <Form onFinish={onFinish} onFinishFailed={onFinishFailed}>
            <h2 className={style.subtitle}>Менеджеры</h2>
            <div className={style.cabinetsWrapper}>
              {usersList.map((user) => {
                return (
                  <Form
                    className={style.form}
                    name="users"
                    initialValues={user}
                    autoComplete="off"
                  >
                    <div className={style.managerWrapper}>
                      <div>
                        <span className={style.label}>Логин</span>
                        <Form.Item name="username">
                          <Input className="inputLogin" />
                        </Form.Item>
                      </div>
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
                        <span className={style.label}>Доступные кабинеты</span>
                        <Form.Item name="cabinet">
                          <Input disabled className="inputLogin" />
                        </Form.Item>
                      </div>
                    </div>
                  </Form>
                );
              })}
              
            </div>

            <Form.Item>
              <Button className={style.button} type="primary" htmlType="submit">
                Сохранить менеджеров
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Spin>
    </>
  );
};

export default LkPage;
