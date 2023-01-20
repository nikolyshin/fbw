import Icon from '@ant-design/icons';
import { ReactComponent as Loading } from './img/loading.svg';

const CustomLoading = () => {
  return (
    <Icon
      spin
      style={{
        color: 'transparent',
        fontSize: 34
      }}
      component={Loading}
    />
  );
};

export default CustomLoading;
