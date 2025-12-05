import {StyleSheet} from 'react-native';
import {textProps} from './index';
import colors from '../../constants/colors';
import {fonts} from '../../constants/fonts';

const useMergedStyle = (props: textProps) => {
  const {
    color,
    fontFamily,
    fontSize,
    paddingHorizontal,
    backgroundColor,
    textAlign,
    textDecorationLine,
    marginTop,
    width,
    opacity,
    maxWidth,
    fontWeight,
    marginVertical,
    paddingVertical,
    transform,
  } = props;
  const styles = StyleSheet.create({
    text: {
      fontFamily: fontFamily ?? fonts.poppins.regular,
      color: color ?? colors.secondary,
      fontSize: fontSize ?? 15,
      paddingHorizontal: paddingHorizontal,
      backgroundColor: backgroundColor ?? colors.transparent,
      textAlign: textAlign,
      textDecorationLine: textDecorationLine,
      marginTop: marginTop,
      width: width,
      opacity: opacity,
      maxWidth: maxWidth,
      fontWeight: fontWeight,
      marginVertical: marginVertical,
      paddingVertical: paddingVertical,
      transform,
    },
  });
  return {styles};
};

export default useMergedStyle;
