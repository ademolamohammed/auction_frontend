import { CustomInput } from '../elements/Input';
import CustomButton from '../elements/Button'
import {View,} from 'react-native'
import {styles} from './LoginForm.styles'

const LoginForm = ({handleSubmit,handleEmail, handlePassword,emailValue,passwordValue}) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.mainContent}>
        <CustomInput
          value={emailValue}
          placeholder={'Email'}
          handleChange={handleEmail}
          keyboardType="text"
          secureTextEntry={false}
        />
        <CustomInput
          value={passwordValue}
          placeholder={'Password'}
          handleChange={handlePassword}
          keyboardType="text"
          secureTextEntry={true}
        />
      </View>
      <CustomButton
       handleSubmit={handleSubmit}
       text="Sign In"
       customStyle={styles.buttonStyles}
       customTextStyle={styles.buttonTextStyle}
      />
    </View>
  );
};

export default LoginForm;
