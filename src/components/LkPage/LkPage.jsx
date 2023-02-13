import { Button, Divider, Form, Input, Select, Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import { fetchGetCompaniesWbKeys, fetchUsersList } from '../../api';
import CustomLoading from '../CustomLoading';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import style from './LkPage.module.scss';

const LkPage = ({ user }) => {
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

  const onFinish = async (data) => {
    console.log(data, '1111111');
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
            name="lk"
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

          {companiesWbKeys?.length && (
            <Form
              onFinish={onFinish}
              className={style.form}
              name="users"
              autoComplete="off"
              onFinishFailed={onFinishFailed}
            >
              <h2 className={style.subtitle}>Кабинеты</h2>
              <Form.List name="fields" initialValue={companiesWbKeys}>
                {(fields, { add, remove }) => (
                  <div className={style.cabinetsWrapper}>
                    {fields.map((field, index) => (
                      <div className={style.contentWrapper} key={field.key}>
                        <div>
                          <span className={style.label}>Имя</span>
                          <Form.Item
                            {...field}
                            name={[field.name, 'name']}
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
                            {...field}
                            name={[field.name, 'api_key']}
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
                            {...field}
                            name={[field.name, 'stat_key']}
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
                        <div className={style.buttonDeleteWrapper}>
                          <Form.Item>
                            <button
                              className={style.buttonDelete}
                              onClick={() => remove()}
                            >
                              -
                            </button>
                          </Form.Item>
                        </div>
                      </div>
                    ))}

                    <Form.Item>
                      <Button type="dashed" onClick={() => add()}>
                        + кабинет
                      </Button>
                    </Form.Item>
                  </div>
                )}
              </Form.List>

              <Form.Item>
                <Button
                  className={style.button}
                  type="primary"
                  htmlType="submit"
                >
                  Сохранить кабинеты
                </Button>
              </Form.Item>
            </Form>
          )}

          {usersList?.length && (
            <Form
              onFinish={onFinish}
              className={style.form}
              name="users"
              onFinishFailed={onFinishFailed}
            >
              <h2 className={style.subtitle}>Менеджеры</h2>
              <div className={style.cabinetsWrapper}>
                <Form.List name="fields" initialValue={usersList}>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map((field, index) => (
                        <div className={style.managerWrapper} key={field.key}>
                          <div>
                            <span className={style.label}>Логин</span>
                            <Form.Item
                              {...field}
                              name={[field.name, 'username']}
                            >
                              <Input className="inputLogin" />
                            </Form.Item>
                          </div>
                          <div>
                            <span className={style.label}>Email</span>
                            <Form.Item
                              {...field}
                              name={[field.name, 'email']}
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
                              {...field}
                              name={[field.name, 'last_name']}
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
                              {...field}
                              name={[field.name, 'first_name']}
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
                            <Form.Item
                              {...field}
                              name={[field.name, 'middle_name']}
                            >
                              <Input className="inputLogin" />
                            </Form.Item>
                          </div>
                          <div>
                            <span className={style.label}>
                              Доступные кабинеты
                            </span>
                            <Form.Item
                              {...field}
                              name={[field.name, 'cabinet']}
                            >
                              <Input disabled className="inputLogin" />
                            </Form.Item>
                          </div>
                          <div className={style.buttonDeleteWrapper}>
                            <Form.Item>
                              <button
                                className={style.buttonDelete}
                                onClick={() => remove()}
                              >
                                -
                              </button>
                            </Form.Item>
                          </div>
                        </div>
                      ))}

                      <Form.Item>
                        <Button type="dashed" onClick={() => add()}>
                          + менеджер
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </div>

              <Form.Item>
                <Button
                  className={style.button}
                  type="primary"
                  htmlType="submit"
                >
                  Сохранить менеджеров
                </Button>
              </Form.Item>
            </Form>
          )}
        </div>
      </Spin>
    </>
  );
};

export default LkPage;
