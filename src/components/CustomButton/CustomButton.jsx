import style from './CustomButton.module.scss';
import { Button } from 'antd';

const CustomButton = ({
  type = 'default',
  danger,
  color = '',
  text,
  onClick,
  target,
  icon,
  htmlType,
  className = '',
  href
}) => (
  <Button
    className={`${color && style[color]} ${className}`}
    type={type}
    target={target}
    danger={danger}
    onClick={onClick}
    icon={icon}
    htmlType={htmlType}
    href={href}
  >
    {text}
  </Button>
);

export default CustomButton;
