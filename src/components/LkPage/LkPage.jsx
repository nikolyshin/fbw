import { Button, Form, Input, Modal, Select, Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import {
  fetchCreateCompaniesWbKeys,
  fetchDeleteCompaniesUsers,
  fetchDeleteCompaniesWbKeys,
  fetchGetCompaniesWbKeys,
  fetchUsersList,
  fetchUsersPatch
} from '../../api';
import CustomLoading from '../CustomLoading';
import { CloseCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import style from './LkPage.module.scss';
import ModalSuccess from '../ModalSuccess/ModalSuccess';
import { useForm } from 'antd/lib/form/Form';

const { Option } = Select;

const LkPage = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form] = useForm();
  const [companiesWbKeys, setCompaniesWbKeys] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [openModalDeleteWbKeys, setOpenModalDeleteWbKeys] = useState(false);
  const [openModalDeleteUser, setOpenModalDeleteUser] = useState(false);

  const getCabinets = async (company_id) => {
    try {
      setLoading(true);
      const res = await fetchGetCompaniesWbKeys({
        company_id
      });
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

  const getUsersList = async (company_id) => {
    try {
      setLoading(true);
      const res = await fetchUsersList({ company_id });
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
    if (user?.company?.id) {
      getCabinets(user.company?.id);
      getUsersList(user.company?.id);
    }
  }, [user]);

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinishUser = async ({
    email,
    username,
    first_name,
    last_name,
    middle_name,
    password
  }) => {
    try {
      setLoading(true);
      const res = await fetchUsersPatch({
        id: user.id,
        data: {
          // email,
          username,
          first_name,
          last_name,
          middle_name,
          password
        }
      });
      if (res.status === 200) {
        setUser(res.data);
        setOpenModal(true);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onFinishWbKeys = async (data) => {
    console.log(data);
    try {
      setLoading(true);
      const res = null;
      // = await fetchUsersPatch({
      //   id: user.company?.id
      // });
      if (res.status === 200) {
        setUser(res.data);
        setOpenModal(true);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onFinishUsersList = async (data) => {
    console.log(data, '111111');
    // try {
    //   setLoading(true);
    //   const res = await fetchUsersPatch({
    //     id: user.company?.id
    //   });
    //   if (res.status === 200) {
    //     setUser(res.data);
    //     setOpenModal(true);
    //   } else {
    //     setError(res.data?.detail);
    //   }
    // } catch (error) {
    //   console.log(error);
    // } finally {
    //   setLoading(false);
    // }
  };

  const deleteWbKeys = async ({ wbkey_id }) => {
    try {
      setLoading(true);
      const res = await fetchDeleteCompaniesWbKeys({
        company_id: user.company?.id,
        wbkey_id
      });
      if (res.status === 204) {
        setCompaniesWbKeys((prev) =>
          prev.filter((item) => item.id !== wbkey_id)
        );
        setOpenModalDeleteWbKeys(false);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUsers = async ({ data }) => {
    console.log(data);
    try {
      setLoading(true);
      const res = await fetchDeleteCompaniesUsers({
        company_id: user.company?.id,
        id: data
      });
      if (res.status === 200) {
        setOpenModalDeleteUser(false);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const createWbKeys = async ({ data }) => {
    try {
      setLoading(true);

      const res = await fetchCreateCompaniesWbKeys({
        company_id: user.company?.id,
        data
      });
      if (res.status === 201) {
        setOpenModal(true);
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
      <h1 className={style.title}>Личный кабинет</h1>

      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
          {!!user && (
            <Form
              className={style.form}
              name="lk"
              initialValues={user}
              onFinish={onFinishUser}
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
                  <Form.Item name="company.name">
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
                <Button
                  className={style.button}
                  type="primary"
                  htmlType="submit"
                >
                  Сохранить изменения
                </Button>
              </Form.Item>
            </Form>
          )}

          {!!companiesWbKeys?.length && (
            <Form
              onFinish={onFinishWbKeys}
              className={style.form}
              form={form}
              name="users"
              autoComplete="off"
              onFinishFailed={onFinishFailed}
            >
              <h2 className={style.subtitle}>Кабинеты</h2>
              <Form.List name="fields" initialValue={companiesWbKeys}>
                {(fields, { add, remove }) => (
                  <div className={style.cabinetsWrapper}>
                    {fields.map(({ key, name, ...restField }) => (
                      <div className={style.contentWrapper} key={key}>
                        <div>
                          <span className={style.label}>Имя</span>
                          <Form.Item
                            {...restField}
                            name={[name, 'name']}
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
                            {...restField}
                            name={[name, 'api_key']}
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
                            {...restField}
                            name={[name, 'stat_key']}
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
                        <CloseCircleOutlined
                          style={{
                            color: '#D7271C',
                            fontSize: 23
                          }}
                          onClick={() => {
                            deleteWbKeys({
                              wbkey_id:
                                form.getFieldsValue(name).fields[name].id
                            });
                          }}
                          className={style.buttonDelete}
                        />
                        <CheckCircleOutlined
                          style={{
                            color: '#D7271C',
                            fontSize: 23
                          }}
                          onClick={() => {
                            form
                              .validateFields()
                              .then((values) => {
                                createWbKeys({
                                  data: values.fields[name]
                                });
                              })
                              .catch((info) => {
                                console.log('Validate Failed:', info);
                              });
                          }}
                        />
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
            </Form>
          )}

          {!!usersList?.length && (
            <Form
              onFinish={onFinishUsersList}
              className={style.form}
              name="users"
              onFinishFailed={onFinishFailed}
            >
              <h2 className={style.subtitle}>Менеджеры</h2>
              <div className={style.cabinetsWrapper}>
                <Form.List name="fields" initialValue={usersList}>
                  {(fields, { add }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <div className={style.managerWrapper} key={key}>
                          <div>
                            <span className={style.label}>Логин</span>
                            <Form.Item {...restField} name={[name, 'username']}>
                              <Input className="inputLogin" />
                            </Form.Item>
                          </div>
                          <div>
                            <span className={style.label}>Email</span>
                            <Form.Item
                              {...restField}
                              name={[name, 'email']}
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
                              {...restField}
                              name={[name, 'last_name']}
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
                              {...restField}
                              name={[name, 'first_name']}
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
                              {...restField}
                              name={[name, 'middle_name']}
                            >
                              <Input className="inputLogin" />
                            </Form.Item>
                          </div>
                          <div>
                            <span className={style.label}>
                              Доступные кабинеты
                            </span>
                            <Form.Item {...restField} name={[name, 'wb_keys']}>
                              <Select
                                mode="multiple"
                                maxTagCount={0}
                                maxTagPlaceholder={(data) => {
                                  return `Выбрано: ${data.length}`;
                                }}
                                showArrow
                                showSearch={false}
                                bordered={false}
                                className="customSelect"
                                defaultValue={{ ...restField }}
                                placeholder="Выберите из списка"
                                style={{
                                  width: 200
                                }}
                                // onChange={setCurrentWbKey}
                              >
                                {companiesWbKeys.map((item) => (
                                  <Option key={item.id} value={item.id}>
                                    {item.name}
                                  </Option>
                                ))}
                              </Select>
                            </Form.Item>
                          </div>

                          <CloseCircleOutlined
                            style={{
                              color: '#D7271C',
                              fontSize: 23
                            }}
                            onClick={() => setOpenModalDeleteUser(true)}
                            className={style.buttonDeleteUsersList}
                          />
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
            </Form>
          )}
        </div>
      </Spin>
      <ModalSuccess
        show={openModal}
        setShow={setOpenModal}
        title="Данные успешно изменены"
      />
      <Modal
        title="Удаление кабинета"
        visible={openModalDeleteWbKeys}
        onOk={deleteWbKeys}
        onCancel={() => setOpenModalDeleteWbKeys(false)}
      >
        <p>Вы действительно хотите удалить кабинет?</p>
      </Modal>
      <Modal
        title="Удаление пользователя"
        visible={openModalDeleteUser}
        onOk={deleteUsers}
        onCancel={() => setOpenModalDeleteUser(false)}
      >
        <p>Вы действительно хотите удалить пользователя?</p>
      </Modal>
    </>
  );
};

export default LkPage;
