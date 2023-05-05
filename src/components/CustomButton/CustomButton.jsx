import style from './CustomButton.module.scss';
import { Button } from 'antd';

const CustomButton = ({
  type = 'default',
  danger,
  color = '',
  text,
  onClick,
  icon,
  htmlType,
  className = ''
}) => (
  <Button
    className={`${color && style[color]} ${className}`}
    type={type}
    danger={danger}
    onClick={onClick}
    icon={icon}
    htmlType={htmlType}
  >
    {text}
  </Button>
);

export default CustomButton;
