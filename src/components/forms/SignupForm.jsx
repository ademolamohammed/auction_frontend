import { CustomInput } from '../elements/Input';
import CustomButton from '../elements/Button'
import {View,} from 'react-native'
import {styles} from './LoginForm.styles'

const SignupForm = ({handleSubmit,handleFirstNameChange,
                      handleLastNameChange,
                      handleUsernameChange,
                      handleEmailChange,
                      handlePasswordChange,
                      firstName,
                      lastName,username,
                      email,
                      password}) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.mainContent}>
        <CustomInput
          value={firstName}
          placeholder="First Name"
          handleChange={handleFirstNameChange}
          keyboardType="text"
          secureTextEntry={false}
        />
        <CustomInput
          value={lastName}
          placeholder="Last Name"
          handleChange={handleLastNameChange}
          keyboardType="text"
          secureTextEntry={false}
        />
        <CustomInput
          value={username}
          placeholder='Username'
          handleChange={handleUsernameChange}
          keyboardType="text"
        />
        <CustomInput
          value={email}
          placeholder='Email'
          handleChange={handleEmailChange}
          keyboardType="text"
          secureTextEntry={false}
        />
         <CustomInput
          value={password}
          placeholder='Password'
          handleChange={handlePasswordChange}
          keyboardType="text"
          secureTextEntry={true}
        />
      </View>
      <CustomButton
       handleSubmit={handleSubmit}
       text="Sign Up"
       customStyle={styles.buttonStyles}
       customTextStyle={styles.buttonTextStyle}
      />
    </View>
  );
};

export default SignupForm;
