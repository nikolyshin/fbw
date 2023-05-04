import { Button, Form, Input, Modal, Select } from 'antd';
import { useRef, useState } from 'react';

import { CloseOutlined, CheckOutlined, PlusOutlined } from '@ant-design/icons';
import style from './FormManagers.module.scss';
import { useForm } from 'antd/lib/form/Form';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import {
  fetchChangeCompaniesUsers,
  fetchCreateCompaniesUsers,
  fetchDeleteCompaniesUsers
} from '../../../../api';
import { useEffect } from 'react';
import CreateManager from '../Create/CreateManager/CreateManager';

const { Option } = Select;

const FormManagers = ({
  usersList,
  user,
  setError,
  setLoading,
  setUsersList,
  companiesWbKeys
}) => {
  const [form] = useForm();
  const currentManagerRef = useRef(null);
  const [openModal, setOpenModal] = useState(false);
  const [openModalDelete, setOpenModalDelete] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  useEffect(() => {
    form.setFieldsValue({ usersList });
  }, [form, usersList]);

  const deleteManager = async () => {
    const id = currentManagerRef.current;
    try {
      setLoading(true);
      const res = await fetchDeleteCompaniesUsers({
        company_id: user.company?.id,
        id: currentManagerRef.current
      });
      if (res.status === 204) {
        setUsersList((prev) => prev.filter((item) => item.id !== id));
        setOpenModalDelete(false);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const createManager = async (data) => {
    try {
      setLoading(true);

      const res = await fetchCreateCompaniesUsers({
        company_id: user.company?.id,
        data
      });
      if (res.status === 201) {
        setUsersList((prev) => [...prev, res.data]);
        setOpenCreate(false);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const changeManager = async ({ data }) => {
    try {
      setLoading(true);

      const res = await fetchChangeCompaniesUsers({
        company_id: user.company?.id,
        id: data.id,
        data
      });
      if (res.status === 200) {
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
      <Form
        initialValues={usersList}
        className={style.form}
        form={form}
        autoComplete="off"
      >
        <h2 className={style.subtitle}>Менеджеры</h2>
        <Form.List name="usersList">
          {(fields) => (
            <div className={style.cabinetsWrapper}>
              {fields.map((field) => (
                <div className={style.managerWrapper} key={field.key}>
                  <div>
                    <span className={style.label}>Логин</span>
                    <Form.Item {...field} name={[field.name, 'username']}>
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
                    <Form.Item {...field} name={[field.name, 'middle_name']}>
                      <Input className="inputLogin" />
                    </Form.Item>
                  </div>
                  <div>
                    <span className={style.label}>Доступные кабинеты</span>
                    <Form.Item
                      {...field}
                      name={[field.name, 'wb_keys']}
                      shouldUpdate
                    >
                      <Select
                        mode="multiple"
                        maxTagCount={0}
                        maxTagPlaceholder={(data) => {
                          return `Выбрано: ${data.length}`;
                        }}
                        showArrow
                        showSearch={false}
                        placeholder="Выберите из списка"
                        style={{
                          width: 200
                        }}
                      >
                        {companiesWbKeys.map((item) => (
                          <Option key={item.id} value={item.id}>
                            {item.name}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </div>

                  <div className={style.buttonsWrapper}>
                    <Button
                      danger
                      onClick={() => {
                        setOpenModalDelete(true);
                        currentManagerRef.current = form.getFieldsValue(
                          field.name
                        ).usersList[field.name].id;
                      }}
                      icon={
                        <CloseOutlined
                          style={{
                            color: '#D7271C'
                          }}
                        />
                      }
                    >
                      Удалить
                    </Button>
                    <Button
                      icon={
                        <CheckOutlined
                        // style={{
                        //   color: 'white'
                        // }}
                        />
                      }
                      onClick={() => {
                        form
                          .validateFields()
                          .then((values) => {
                            if ('id' in values.usersList[field.name]) {
                              changeManager({
                                data: values.usersList[field.name]
                              });
                            }
                          })
                          .catch((info) => {
                            console.log('Validate Failed:', info);
                          });
                      }}
                    >
                      Сохранить
                    </Button>
                  </div>
                </div>
              ))}
              <Form.Item>
                <Button
                  icon={<PlusOutlined />}
                  onClick={() => setOpenCreate(true)}
                >
                  Добавить менеджера
                </Button>
              </Form.Item>
            </div>
          )}
        </Form.List>
      </Form>
      <CreateManager
        open={openCreate}
        onCreate={createManager}
        companiesWbKeys={companiesWbKeys}
        onCancel={() => {
          setOpenCreate(false);
        }}
      />
      <ModalSuccess
        show={openModal}
        setShow={setOpenModal}
        title="Данные успешно изменены"
      />
      <Modal
        title="Удаление пользователя"
        open={openModalDelete}
        onOk={deleteManager}
        onCancel={() => setOpenModalDelete(false)}
      >
        <p>Вы действительно хотите удалить пользователя?</p>
      </Modal>
    </>
  );
};

export default FormManagers;
