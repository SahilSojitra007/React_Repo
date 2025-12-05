import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Pressable,
  KeyboardTypeOptions,
  Platform,
} from 'react-native';
import {Controller} from 'react-hook-form';
import {fonts} from '@constants/fonts';
import colors from '@constants/colors';
import RNText from '@components/text';
import {useSelector} from 'react-redux';
import {RootState} from '@store/index';

interface Props {
  control: any;
  name: string;
  placeholder: string;
  title?: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  error?: any;
  optional?: boolean;
  countryCode?: string;
  onCountryCodePress?: () => void;
  marginTop?: number;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

const FormInputController = (props: Props) => {
  const {
    control,
    name,
    placeholder,
    title,
    keyboardType = 'default',
    secureTextEntry = false,
    error,
    countryCode,
    onCountryCodePress,
    optional = true,
    marginTop,
    autoCapitalize = 'sentences',
  } = props;

  const currentFont = useSelector((state: RootState) => state.font.currentFont);

  return (
    <Controller
      control={control}
      name={name}
      render={({field: {onChange, value}}) => (
        <View style={[styles.inputContainer, {marginTop}]}>
          {title && (
            <Text
              style={[styles.title, {fontFamily: currentFont.variants.medium}]}>
              {title}
              <Text
                style={[
                  styles.required,
                  {fontFamily: currentFont.variants.regular},
                ]}>
                {optional ? '' : ' *'}
              </Text>
            </Text>
          )}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            {countryCode ? (
              <Pressable
                disabled={!onCountryCodePress}
                onPress={onCountryCodePress}
                style={{
                  width: 50,
                  height: 50,
                  backgroundColor: colors.whitesmoke,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 5,
                  marginRight: 10,
                  paddingLeft: 8,
                  paddingRight: 10,
                }}>
                <RNText
                  label={countryCode}
                  fontSize={14}
                  fontFamily={currentFont.variants.medium}
                  color={colors.black}
                  top={Platform.select({android: 2, ios: 1})}
                />
              </Pressable>
            ) : null}
            <View style={{flex: 1}}>
              <TextInput
                placeholder={placeholder}
                placeholderTextColor="#888"
                style={[
                  styles.input,
                  {fontFamily: currentFont.variants.regular},
                ]}
                keyboardType={keyboardType}
                secureTextEntry={secureTextEntry}
                value={value}
                onChangeText={
                  autoCapitalize === 'none'
                    ? text => onChange(text.toLowerCase())
                    : onChange
                }
                autoCapitalize={autoCapitalize}
              />
            </View>
          </View>
          {!!error && (
            <RNText
              label={error?.message}
              fontSize={12}
              color={colors.red}
              marginTop={4}
            />
          )}
        </View>
      )}
    />
  );
};

export default FormInputController;

const styles = StyleSheet.create({
  inputContainer: {},
  title: {
    fontSize: 14,
    color: '#333',
    // marginBottom: 6,
    fontWeight: '600',
    fontFamily: fonts.poppins.medium,
  },
  required: {
    color: colors.red,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
  },
  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 0,
    height: 50,
    fontSize: 14,
    color: colors.black,
    fontFamily: fonts.poppins.medium,
  },
});
