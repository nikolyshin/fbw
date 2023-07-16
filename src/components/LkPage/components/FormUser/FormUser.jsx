import { Form, Input, Popover } from 'antd';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUsersPatch } from '../../../../api';
import { updateUser } from '../../../../app/slices/userReducer';
import CustomButton from '../../../CustomButton/CustomButton';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './FormUser.module.scss';

const FormUser = ({ user, setLoading, setError }) => {
  const [openModal, setOpenModal] = useState(false);
  const dispatch = useDispatch();
  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onFinish = async ({
    email,
    social_name,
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
          ...(email !== user.email && {
            email
          }),
          social_name,
          first_name,
          last_name,
          middle_name,
          ...(!!password && {
            password
          })
        }
      });
      if (res.status === 200) {
        setOpenModal(true);
        dispatch(updateUser(res.data));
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
                initialValue={user.first_name}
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

              <Form.Item name="middle_name" initialValue={user.middle_name}>
                <Input className="inputLogin" />
              </Form.Item>
            </div>
            <div>
              <span className={style.label}>E-mail</span>
              <Form.Item
                name="email"
                initialValue={user.email}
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
              <span className={style.label}>
                Telegram/Whatsapp
                <Popover
                  content="Оставьте контактные данные для оперативной связи по возникающим вопросам"
                  title="Telegram/Whatsapp"
                >
                  <div className={style.question}>?</div>
                </Popover>
              </span>
              <Form.Item name="social_name" initialValue={user.social_name}>
                <Input className="inputLogin" />
              </Form.Item>
            </div>
            <div>
              <span className={style.label}>Промокод</span>
              <Form.Item initialValue={user?.promocode} name="promocode">
                <Input disabled className="inputLogin" />
              </Form.Item>
            </div>
            <div>
              <span className={style.label}>Пароль</span>
              <Form.Item name="password">
                <Input.Password className="inputLogin" />
              </Form.Item>
            </div>
          </div>

          <Form.Item>
            <CustomButton
              type="primary"
              className={style.button}
              color="green"
              text="Сохранить изменения"
              htmlType="submit"
            />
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
