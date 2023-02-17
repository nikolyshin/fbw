import { Button, Form, Input } from 'antd';
import { useState } from 'react';
import { fetchUsersPatch } from '../../../../api';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './FormUser.module.scss';

const FormUser = ({ user, setLoading, setError }) => {
  const [openModal, setOpenModal] = useState(false);

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinish = async ({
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
        setOpenModal(true);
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
      {!!user && (
        <Form
          className={style.form}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <div className={style.contentWrapper}>
            <div>
              <span className={style.label}>Роль</span>
              <Form.Item name="role" initialValue={user.role}>
                <Input disabled className="inputLogin" />
              </Form.Item>
            </div>
            <div>
              <span className={style.label}>Компания</span>
              <Form.Item name="company" initialValue={user.company?.name}>
                <Input disabled className="inputLogin" />
              </Form.Item>
            </div>
            <div>
              <span className={style.label}>Фамилия</span>
              <Form.Item
                name="last_name"
                initialValue={user.last_name}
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
                initialValue={user.first_name}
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

              <Form.Item name="middle_name" initialValue={user.middle_name}>
                <Input className="inputLogin" />
              </Form.Item>
            </div>
            <div>
              <span className={style.label}>Email</span>
              <Form.Item
                name="email"
                initialValue={user.email}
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
              <Form.Item name="username" initialValue={user.username}>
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
      )}

      <ModalSuccess
        show={openModal}
        setShow={setOpenModal}
        title="Данные успешно изменены"
      />
    </>
  );
};

export default FormUser;
