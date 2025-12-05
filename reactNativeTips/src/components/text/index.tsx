import {Text} from 'react-native';
import React from 'react';
import useMergedStyle from './style';
import {useSelector} from 'react-redux';
import {RootState} from '@store/index';

export interface textProps {
  label?: string;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  paddingHorizontal?: number;
  backgroundColor?: string;
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  textDecorationLine?:
    | 'none'
    | 'underline'
    | 'line-through'
    | 'underline line-through';
  marginTop?: number;
  width?: any;
  maxWidth?: any;
  opacity?: number;
  numberOfLines?: number;
  paddingVertical?: number;
  marginVertical?: any;
  marginRight?: any;
  fontWeight?: any;
  alignSelf?: any;
  lineHeight?: number;
  marginHorizontal?: number;
  height?: number;
  marginLeft?: number;
  marginBottom?: number;
  top?: number;
  bottom?: number;
  transform?: any;
}

const RNText = (props: textProps) => {
  const {styles} = useMergedStyle(props);
  const currentFont = useSelector((state: RootState) => state.font.currentFont);
  const {
    label,
    numberOfLines,
    alignSelf,
    marginBottom,
    lineHeight,
    marginRight,
    marginLeft,
    marginHorizontal,
    height,
    top,
    bottom,
    fontFamily = currentFont.variants.regular,
  } = props;

  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.text,
        {
          alignSelf: alignSelf,
          lineHeight: lineHeight,
          marginRight: marginRight,
          marginHorizontal: marginHorizontal,
          height: height,
          marginLeft: marginLeft,
          marginBottom: marginBottom,
          top,
          bottom,
          fontFamily,
        },
      ]}>
      {label}
    </Text>
  );
};
export default RNText;
