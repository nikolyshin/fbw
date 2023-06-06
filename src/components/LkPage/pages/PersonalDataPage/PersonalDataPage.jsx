import { Spin } from 'antd';
import { useState } from 'react';
import { titleStyle } from '../../../helpers';
import CustomLoading from '../../../CustomLoading';
import FormUser from '../../components/FormUser/FormUser';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './PersonalDataPage.module.scss';
import LKLayout from '../LKLayout/LKLayout';

const PersonalDataPage = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  return (
    <LKLayout user={user}>
      <h1 style={{ ...titleStyle, marginBottom: '30px' }}>Мои данные</h1>

      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
          {!!user && (
            <FormUser
              user={user}
              setLoading={setLoading}
              setError={setError}
              setUser={setUser}
            />
          )}
        </div>
      </Spin>
      <ModalSuccess
        type="error"
        show={!!error}
        setShow={setError}
        title="Произошла ошибка"
        subtitle={error}
      />
    </LKLayout>
  );
};

export default PersonalDataPage;
