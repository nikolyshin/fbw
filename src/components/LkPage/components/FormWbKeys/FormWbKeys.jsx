import { Form, Input, Modal, Popover, Tooltip } from 'antd';
import { useRef, useState } from 'react';

import {
  CloseOutlined,
  CheckOutlined,
  PlusOutlined,
  CheckSquareFilled,
  WarningFilled
} from '@ant-design/icons';
import style from './FormWbKeys.module.scss';
import { useForm } from 'antd/lib/form/Form';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import {
  fetchChangeCompaniesWbKeys,
  fetchCreateCompaniesWbKeys,
  fetchDeleteCompaniesWbKeys
} from '../../../../api';
import { useEffect } from 'react';
import CreateWbKey from '../Create/CreateWbKey/CreateWbKey';
import CustomButton from '../../../CustomButton/CustomButton';

const FormWbKeys = ({
  user,
  companiesWbKeys,
  setError,
  setLoading,
  setCompaniesWbKeys
}) => {
  const [form] = useForm();
  const currentWbKeyRef = useRef(null);
  const [openModal, setOpenModal] = useState(false);
  const [openModalopenModalDelete, setOpenModalDelete] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  useEffect(() => {
    form.setFieldsValue({ wbKeys: companiesWbKeys });
  }, [form, companiesWbKeys]);

  const openModalDelete = async () => {
    const wbkey_id = currentWbKeyRef.current;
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

  const createWbKeys = async (data) => {
    try {
      setLoading(true);

      const res = await fetchCreateCompaniesWbKeys({
        company_id: user.company?.id,
        data
      });
      if (res.status === 201) {
        setCompaniesWbKeys((prev) => [...prev, res.data]);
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
      <Form
        initialValues={companiesWbKeys}
        className={style.form}
        form={form}
        autoComplete="off"
      >
        <h2 className={style.subtitle}>Кабинеты</h2>
        <a
                href={`https://disk.yandex.ru/i/PkES4ru01t1aTg`}
                target="_blank"
                rel="noreferrer"
                className={style.instructionLink}
        >
                {'Инструкция по добавлению'}
        </a>
        <Form.List name="wbKeys">
          {(fields) => (
            <div className={style.cabinetsWrapper}>
              {fields.map((field) => (
                <div className={style.line}>
                  {form.getFieldsValue(field.name).wbKeys[field.name]
                    .success ? (
                    <CheckSquareFilled
                      style={{
                        color: 'green',
                        fontSize: '20px',
                        marginBottom: '10px'
                      }}
                    />
                  ) : (
                    <Popover
                      content={
                        <>
                          <p>{`Товары-${
                            form.getFieldsValue(field.name).wbKeys[field.name]
                              .goods
                              ? 'Загружены'
                              : 'В процессе'
                          }`}</p>
                          <p>{`Заказы-${
                            form.getFieldsValue(field.name).wbKeys[field.name]
                              .orders
                              ? 'Загружены'
                              : 'В процессе'
                          }`}</p>
                          <p>{`Продажи-${
                            form.getFieldsValue(field.name).wbKeys[field.name]
                              .sales
                              ? 'Загружены'
                              : 'В процессе'
                          }`}</p>
                          <p>{`Остатки-${
                            form.getFieldsValue(field.name).wbKeys[field.name]
                              .stocks
                              ? 'Загружены'
                              : 'В процессе'
                          }`}</p>
                        </>
                      }
                    >
                      <WarningFilled
                        style={{
                          color: 'orange',
                          fontSize: '20px',
                          marginBottom: '10px'
                        }}
                      />
                    </Popover>
                  )}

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
                    <div className={style.buttonsWrapper}>
                      <CustomButton
                        color="red"
                        text="Удалить"
                        onClick={() => {
                          setOpenModalDelete(true);
                          currentWbKeyRef.current = form.getFieldsValue(
                            field.name
                          ).wbKeys[field.name].id;
                        }}
                        icon={
                          <CloseOutlined
                            style={{
                              color: '#D7271C'
                            }}
                          />
                        }
                      />
                      <CustomButton
                        icon={<CheckOutlined />}
                        color="green"
                        type="primary"
                        text="Сохранить"
                        onClick={() => {
                          form
                            .validateFields()
                            .then((values) => {
                              if ('id' in values.wbKeys[field.name]) {
                                changeWbKeys({
                                  data: values.wbKeys[field.name]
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
                </div>
              ))}

              <Form.Item>
                <CustomButton
                  text="Добавить кабинет"
                  icon={<PlusOutlined />}
                  onClick={() => setOpenCreate(true)}
                />
              </Form.Item>
            </div>
          )}
        </Form.List>
      </Form>
      <CreateWbKey
        open={openCreate}
        onCreate={createWbKeys}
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
        title="Удаление кабинета"
        open={openModalopenModalDelete}
        onOk={openModalDelete}
        onCancel={() => setOpenModalDelete(false)}
      >
        <p>Вы действительно хотите удалить кабинет?</p>
      </Modal>
    </>
  );
};

export default FormWbKeys;
