import { useLocation, useNavigate } from 'react-router-dom';
import style from './ButtonHeader.module.scss';
import cn from 'classnames';

const ButtonHeader = ({ text, link = null, img, onClick }) => {
  let navigate = useNavigate();
  let router = useLocation();
  return (
    <button
      className={cn(style.button, {
        [style.active]: router.pathname === link
      })}
      onClick={() => {
        link ? navigate(link) : onClick();
      }}
    >
      <div className={style.content}>
        {img}
        <span> {text}</span>
      </div>
    </button>
  );
};

export default ButtonHeader;
