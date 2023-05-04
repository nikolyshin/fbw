import { Button, Modal, Result } from 'antd';
import React from 'react';

const ModalError = ({ show, setShow, title = '', subtitle = '' }) => {
  const handleOk = () => {
    setShow(false);
  };

  const handleCancel = () => {
    setShow(false);
  };

  return (
    <>
      <Modal footer={null} open={show} onOk={handleOk} onCancel={handleCancel}>
        <Result
          status="error"
          title={title}
          subTitle={subtitle}
        />
      </Modal>
    </>
  );
};

export default ModalError;
