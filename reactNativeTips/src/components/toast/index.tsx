import {Animated} from 'react-native';
import {useContext, useEffect, useRef, useState} from 'react';
import {styles} from './styles';
import SloopContext from '@context/index';
import RNText from '@components/text';
import colors from '@constants/colors';

const Toast = () => {
  const {toastMsg, setToastMsg} = useContext(SloopContext);
  const [showToast, setShowToast] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  fadeAnim.addListener(() => {
    return;
  });

  useEffect(() => {
    const toast = () => {
      if (!showToast) {
        setShowToast(true);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
        setTimeout(() => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }).start(() => {
            setShowToast(false);
            setToastMsg('');
          });
        }, 3000);
      }
    };
    if (toastMsg !== '') {
      toast();
    }
  }, [toastMsg]); // eslint-disable-line

  return showToast ? (
    <Animated.View
      style={[
        styles.toastContainer,
        {opacity: fadeAnim, backgroundColor: colors?.secondary},
      ]}>
      <RNText
        label={toastMsg}
        color={colors?.whitesmoke}
        textAlign="center"
        fontSize={14}
      />
    </Animated.View>
  ) : null;
};
export default Toast;
