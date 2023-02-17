import { Button, Form, Input, Modal } from 'antd';
import { useState } from 'react';

import { CloseCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import style from './FormWbKeys.module.scss';
import { useForm } from 'antd/lib/form/Form';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import {
  fetchChangeCompaniesWbKeys,
  fetchCreateCompaniesWbKeys,
  fetchDeleteCompaniesWbKeys
} from '../../../../api';
import { useEffect } from 'react';

const FormWbKeys = ({
  user,
  companiesWbKeys,
  setError,
  setLoading,
  setCompaniesWbKeys
}) => {
  const [form] = useForm();
  const [openModal, setOpenModal] = useState(false);
  const [openModalDeleteWbKeys, setOpenModalDeleteWbKeys] = useState(false);

  useEffect(() => {
    form.setFieldsValue(companiesWbKeys);
  }, [form, companiesWbKeys]);

  const deleteWbKeys = async ({ wbkey_id }) => {
    try {
      setLoading(true);
      const res = await fetchDeleteCompaniesWbKeys({
        company_id: user.company?.id,
        wbkey_id
      });
      if (res.status === 204) {
        console.log(form.setFieldsValue());
        console.log(wbkey_id);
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

  const createWbKeys = async ({ data }) => {
    try {
      setLoading(true);

      const res = await fetchCreateCompaniesWbKeys({
        company_id: user.company?.id,
        data
      });
      if (res.status === 201) {
        setCompaniesWbKeys((prev) => [...prev, res.data]);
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

  const changeWbKeys = async ({ data }) => {
    try {
      setLoading(true);

      const res = await fetchChangeCompaniesWbKeys({
        company_id: user.company?.id,
        wbkey_id: data.id,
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
                  <div className={style.buttonsWrapper}>
                    <CloseCircleOutlined
                      style={{
                        color: '#D7271C',
                        fontSize: 23
                      }}
                      onClick={() => {
                        deleteWbKeys({
                          wbkey_id: form.getFieldsValue(name).fields[name].id
                        });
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
                            if ('id' in values.fields[name]) {
                              changeWbKeys({
                                data: values.fields[name]
                              });
                            } else {
                              createWbKeys({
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
        title="Удаление кабинета"
        visible={openModalDeleteWbKeys}
        onOk={deleteWbKeys}
        onCancel={() => setOpenModalDeleteWbKeys(false)}
      >
        <p>Вы действительно хотите удалить кабинет?</p>
      </Modal>
    </>
  );
};

export default FormWbKeys;
