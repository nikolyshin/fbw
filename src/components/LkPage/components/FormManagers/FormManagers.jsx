import { Button, Form, Input, Modal, Select } from 'antd';
import { useState } from 'react';

import { CloseCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import style from './FormManagers.module.scss';
import { useForm } from 'antd/lib/form/Form';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import {
  fetchChangeCompaniesUsers,
  fetchCreateCompaniesUsers,
  fetchDeleteCompaniesUsers
} from '../../../../api';
import { useEffect } from 'react';

const { Option } = Select;

const FormManagers = ({
  usersList,
  user,
  setError,
  setLoading,
  setUsersList
}) => {
  const [form] = useForm();
  const [openModal, setOpenModal] = useState(false);
  const [data, setData] = useState(usersList);
  const [openModalDeleteWbKeys, setOpenModalDeleteWbKeys] = useState(false);

  useEffect(() => {
    setData(usersList);
  }, [usersList]);

  useEffect(() => {
    console.log(data, '333');
    form.setFieldsValue(data);
  }, [form, data]);

  const deleteManager = async (id) => {
    try {
      setLoading(true);
      const res = await fetchDeleteCompaniesUsers({
        company_id: user.company?.id,
        id
      });
      if (res.status === 204) {
        setData((prev) => prev.filter((item) => item.id !== id));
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

  const createManager = async ({ data }) => {
    try {
      setLoading(true);

      const res = await fetchCreateCompaniesUsers({
        company_id: user.company?.id,
        data
      });
      if (res.status === 201) {
        setData((prev) => [...prev, res.data]);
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

  const changeManager = async ({ data }) => {
    console.log(data);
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
      <Form className={style.form} form={form} autoComplete="off">
        <h2 className={style.subtitle}>Кабинеты</h2>
        <Form.List name="fields" initialValue={data}>
          {(fields, { add, remove }) => (
            <div className={style.cabinetsWrapper}>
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
                    <Form.Item {...restField} name={[name, 'middle_name']}>
                      <Input className="inputLogin" />
                    </Form.Item>
                  </div>
                  <div>
                    <span className={style.label}>Доступные кабинеты</span>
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
                        // defaultValue={{ ...restField }}
                        placeholder="Выберите из списка"
                        style={{
                          width: 200
                        }}
                        // onChange={setCurrentWbKey}
                      >
                        {data?.wb_keys?.map((item) => (
                          <Option key={item.id} value={item.id}>
                            {item.name}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </div>

                  <div className={style.buttonsWrapper}>
                    <CloseCircleOutlined
                      style={{
                        color: '#D7271C',
                        fontSize: 23
                      }}
                      onClick={() => {
                        deleteManager(
                          form.getFieldsValue(name).fields[name].id
                        );
                      }}
                    />
                    <CheckCircleOutlined
                      style={{
                        color: 'green',
                        fontSize: 23
                      }}
                      onClick={() => {
                        form
                          .validateFields()
                          .then((values) => {
                            console.log(values, name);
                            if ('id' in values.fields[name]) {
                              changeManager({
                                data: values.fields[name]
                              });
                            } else {
                              createManager({
                                data: values.fields[name]
                              });
                            }
                          })
                          .catch((info) => {
                            console.log('Validate Failed:', info);
                          });
                      }}
                    />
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
      </Form>

      <ModalSuccess
        show={openModal}
        setShow={setOpenModal}
        title="Данные успешно изменены"
      />
      <Modal
        title="Удаление пользователя"
        visible={openModalDeleteWbKeys}
        onOk={deleteManager}
        onCancel={() => setOpenModalDeleteWbKeys(false)}
      >
        <p>Вы действительно хотите удалить пользователя?</p>
      </Modal>
    </>
  );
};

export default FormManagers;
