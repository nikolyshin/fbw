import style from './ModalSuccess.module.scss';
import { ReactComponent as LogoSuccess } from './img/logoSuccess.svg';
import { ReactComponent as LogoError } from './img/logoError.svg';
import { Modal } from 'antd';

const ModalSuccess = ({
  show,
  setShow,
  type = 'success',
  title = '',
  subtitle = ''
}) => {
  const handleOk = () => {
    setShow(false);
  };

  const handleCancel = () => {
    setShow(false);
  };

  return (
    <Modal
      footer={false}
      visible={show}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <div className={style.main}>
        {type === 'success' ? <LogoSuccess /> : <LogoError />}
        <p className={style.title}>{title}</p>
        <p className={style.subtitle}>{subtitle}</p>
      </div>
    </Modal>
  );
};

export default ModalSuccess;
