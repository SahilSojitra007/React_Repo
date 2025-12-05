import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  PermissionsAndroid,
  Alert,
  Keyboard,
} from 'react-native';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import Header from '@components/header';
import useNavigationHook from '@navigation/hooks/useNavigation';
import FormInputController from '@components/form-Input-controller';
import {countryCodes} from '@utils/countryCodes';
import CountryPicker from '@components/country-picker';
import Contacts from 'react-native-contacts';
import {logger} from '@utils/logger';
import {addContact, ContactType} from '@store/contactsSlice';
import {useDispatch, useSelector} from 'react-redux';
import {setGlobalLoader} from '@store/loaderSlice';
import RNText from '@components/text';
import colors from '@constants/colors';
import {RootState} from '@store/index';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string(),
  phoneNumber: yup
    .string()
    .required('Phone number is required')
    .matches(/^\d{8,15}$/, 'Must be 8–15 digits'),
  email: yup
    .string()
    .email('Invalid email address')
    .notRequired()
    .nullable()
    .transform(value => (value === '' ? '' : value)),
});

type FormValues = yup.InferType<typeof schema>;

async function requestContactPermission() {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
      {
        title: 'Contacts Permission',
        message: 'This app needs access to your contacts to add people.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true;
}

const AddToContactScreen = () => {
  const navigation = useNavigationHook();
  const dispatch = useDispatch();
  const {bottom} = useSafeAreaInsets();

  const currentFont = useSelector((state: RootState) => state.font.currentFont);

  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [openCountryCodePicker, setOpenCountryCodePicker] = useState(false);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phoneNumber: '',
      email: '',
    },
  });

  const onSubmit = async (data: FormValues) => {
    dispatch(setGlobalLoader(true));
    try {
      console.log('onSubmit Form Data:', data);
      const newPerson = {
        givenName: data.firstName,
        familyName: data.lastName || '',
        phoneNumbers: [
          {
            label: 'mobile',
            number: selectedCountry.dial_code + ' ' + data.phoneNumber,
          },
        ],

        emailAddresses: [
          {
            label: 'work',
            email: data.email || '',
          },
        ],
      };
      const hasPermission = await requestContactPermission();
      if (!hasPermission) {
        dispatch(setGlobalLoader(false));
        Alert.alert(
          'Permission denied',
          'Cannot add contact without permission',
        );
        return;
      }
      const newContact = await Contacts.addContact(newPerson);
      logger.log('newContact', newContact);
      const cleanedPhoneNumber =
        newContact?.phoneNumbers?.[0]?.number?.replace(/(?!^\+)[^\d]/g, '') ||
        '';
      const fullName = `${newContact.givenName || ''} ${newContact.familyName}`;
      const contact: ContactType = {
        id: newContact.recordID || '',
        name: fullName,
        firstName: newContact.givenName || '',
        lastName: newContact.familyName || '',
        phone: cleanedPhoneNumber,
        profileImage: newContact?.thumbnailPath || '',
      };
      logger.log('contact', contact);
      dispatch(addContact(contact));
      dispatch(setGlobalLoader(false));
      navigation.goBack();
    } catch (error) {
      console.log('newContact', error);
      dispatch(setGlobalLoader(false));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        label="Add Contact"
        showBackArrow
        onBackPress={navigation.goBack}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : Number(Platform.Version) <= 34
            ? undefined
            : 'height'
        }
        keyboardVerticalOffset={Platform.select({
          android:
            Number(Platform.Version) <= 34
              ? 0
              : Keyboard.isVisible()
              ? 0
              : -bottom,
        })}>
        <View style={{flex: 1}}>
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled">
            <FormInputController
              control={control}
              name="firstName"
              title="First name"
              placeholder="First Name"
              error={errors.firstName}
              optional={false}
            />

            <FormInputController
              control={control}
              name="lastName"
              title="Last name"
              placeholder="Last name (Optional)"
              marginTop={10}
            />

            <FormInputController
              control={control}
              name="phoneNumber"
              title="Phone"
              placeholder="Phone Number"
              keyboardType="phone-pad"
              error={errors.phoneNumber}
              optional={false}
              countryCode={selectedCountry.dial_code}
              onCountryCodePress={() => setOpenCountryCodePicker(true)}
              marginTop={10}
            />

            <FormInputController
              control={control}
              name="email"
              title="Email"
              placeholder="Email address (Optional)"
              keyboardType="email-address"
              error={errors.email}
              marginTop={10}
            />
          </ScrollView>
          <CountryPicker
            openCountryCodePicker={openCountryCodePicker}
            setOpenCountryCodePicker={setOpenCountryCodePicker}
            selectedCountryCode={selectedCountry}
            setSelectedCountryCode={setSelectedCountry}
          />
          {/* Add Contact Button */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleSubmit(onSubmit)}>
              <RNText
                label={'Add Contact'}
                fontSize={16}
                color={colors.white}
                fontFamily={currentFont.variants.medium}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddToContactScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  flex: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  inputContainer: {
    marginTop: 16,
  },
  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#000',
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#007E33',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
