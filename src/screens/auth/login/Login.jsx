import React,{useEffect, useState} from 'react'
import { Text,View,TouchableOpacity,ScrollView,Alert} from "react-native"; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { themes } from "../../../styles/themes";
import { styles } from "./Login.styles";
import LoginForm from '../../../components/forms/LoginForm'
import SignupForm from '../../../components/forms/SignupForm'
import CustomButton from '../../../components/elements/Button'
import google from "../../../assets/google.png"
import facebook from "../../../assets/facebook.png"
import apple from "../../../assets/apple.png"
import { useNavigation } from '@react-navigation/native';
import {createUser} from "../../../services/apiServices" 
import ToastModal from "../../../components/elements/ToastModals"
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {

    const [emailValue,setEmailValue] = useState("");
    const [passwordValue,setPasswordValue] = useState("")
      const [toastVisible, setToastVisible] = useState(false);
    const [authSuccess,setAuthSuccess] = useState(true)
    const [signupdate,setSignupDate] = useState({firstName:"",lastName:"",username:"",email:"",password:""})

    const [loginPage,setLoginPage] = useState(true)
    const [errorMessage,setErrorMessage] = useState({message:"",data:""})
    const navigation = useNavigation();

    const handleFirstNameChange = (e) => {
        console.log(e)
        setSignupDate((prev) => ({
            ...prev,
            firstName:e
        }))
    }

    const handleLastNameChange = (e) => {
        setSignupDate((prev) => ({
            ...prev,
            lastName:e
        }))
    }

    const handleUsernameChange = (e) => {
        setSignupDate((prev) => ({
            ...prev,
            username:e
        }))
    }

    const handleEmailChange = (e) => {
        setSignupDate((prev) => ({
            ...prev,
            email:e
        }))
    }

    const handlePasswordChange = (e) => {
        setSignupDate((prev) => ({
            ...prev,
            password:e
        }))
    }

    const handleSubmit = async() => {
        try{
            const res = await createUser(signupdate,null);
            console.log(res);

        }catch(error){
            throw new Error(error);
        }
    }


    const handleEmail = (e) => {
        setEmailValue(e)
    }

    const handlePassword = (e) => {
        setPasswordValue(e)
    }

const handleSignup = async () => {
  try {
    const response = await axios.post('http://192.168.1.239:3000/api/auth/signup', signupdate, {
      headers: {
        'Content-Type': 'application/json',
      }
    });
    console.log('Test response data:', response.data);
  
    if(response.data.success){
    
        setAuthSuccess(true)
          Alert.alert(
            "Signup Sucessful !!!", 
            "Kindly login to countinue on the platform",
            [{ text: "Ok" }]
        );
        setTimeout(() => {
            setLoginPage(!loginPage);
        },[3000])
    }
  } catch (error) {
    setErrorMessage({message:error?.response?.data?.message,data:Object.keys(error?.response?.data?.error).length > 0? error?.response?.data?.error?.message[0]:""})
      Alert.alert(
            "Error !!!", 
            `${error?.response?.data?.message}`,
            [{ text: "Ok" }]
        );
    setToastVisible(true)
    setAuthSuccess(false)
  }
}

const handleLogin = async () => {
  try {
    const response = await axios.post('http://192.168.1.239:3000/api/auth/signin', {username:emailValue,password:passwordValue}, {
      headers: {
        'Content-Type': 'application/json',
      }
    });
  
    if(response.data.success){
        const {id,firstName,lastName,email,username,address,access_token} = response?.data?.data
        const value = {
            id,firstName,lastName,email,username,address,token:access_token
        }

        await AsyncStorage.setItem('user',JSON.stringify(value));
        setAuthSuccess(true);
        navigation.navigate("Dashboard");
    }
  } catch (error) {
    setErrorMessage({message:error?.response?.data?.message,data:Object.keys(error?.response?.data?.error).length > 0? error?.response?.data?.error?.message[0]:""})
    setToastVisible(true)
    setAuthSuccess(false)
  }
}


    const handleChangePage = () => {
        console.log("clicke");
        setLoginPage(!loginPage);
    }

    return (
        <ScrollView style={styles.mainWrapper}>
        <View >
            <SafeAreaView style={{backgroundColor: themes.colors.colorSafeArea }}>
                <View style={styles.wrapper}>
                    <Text style={styles.headerHeading}>{loginPage?"Sign In":"Create an Account"}</Text>
                    <Text style={styles.mainText}>{`Welcome to Auction, ${loginPage? "Sign in into your account":"Create an account to get started"}`}</Text>
                </View>
            </SafeAreaView>
            <View style={[styles.mainContent]}>
               {loginPage&&<LoginForm
                    emailValue={emailValue}
                    passwordValue={passwordValue}
                    handleEmail={(e)=>handleEmail(e)}
                    handlePassword={(e)=>handlePassword(e)}
                    handleSubmit={handleLogin}
               />}
               {!loginPage&&<SignupForm
                    firstName={signupdate.firstName}
                    lastName={signupdate.lastName}
                    username={signupdate.username}
                    email={signupdate.email}
                    password={signupdate.password}
                    passwordValue={passwordValue}
                    handleFirstNameChange={(e)=>handleFirstNameChange(e)}
                    handleLastNameChange={(e)=>handleLastNameChange(e)}
                    handleUsernameChange={(e)=>handleUsernameChange(e)}
                    handleEmailChange={(e)=>handleEmailChange(e)}
                    handlePasswordChange={(e)=>handlePasswordChange(e)}
                    handleSubmit={handleSignup}
               />}

               <View style={styles.horizontalContainer}>
                    <View style={styles.horizontalRule}></View>
                    <Text style={{color:"#6B7280",fontSize:14}}>OR</Text>
                    <View style={styles.horizontalRule}></View>
                </View>

                <View style={styles.socials}>
                    <CustomButton
                        handleSubmit={handleSubmit}
                        customStyle={[styles.buttonStyle, { marginBottom: 16 }]}
                        text="Sign in with Google"
                        imgSrc={google}
                        customTextStyle={styles.buttonTextStyle}
                    />
                    <CustomButton
                        handleSubmit={handleSubmit}
                          customStyle={[styles.buttonStyle, { marginBottom: 16 }]}
                        text="Sign in with Facebook"
                        imgSrc={facebook}
                        customTextStyle={styles.buttonTextStyle}
                    />
                    <CustomButton
                        handleSubmit={handleSubmit}
                        customStyle={[styles.buttonStyle, { marginBottom: loginPage?20:"10" }]}
                        text="Sign in with Apple"
                        imgSrc={apple}
                        customTextStyle={styles.buttonTextStyle}
                    />
                </View>

                <View style={styles.options}>
                    <Text style={styles.mainText2}>{loginPage?"Don’t have an account?":"Already have an account?"}</Text>
                    <TouchableOpacity onPress={() => handleChangePage()}>
                        <Text style={styles.signinText}>{loginPage?"Sign Up":"Sign In"}</Text>
                    </TouchableOpacity>
                </View>
            </View>            
        </View>

            <ToastModal
            visible={toastVisible}
            message={authSuccess?"Sign up successfull !!!" :errorMessage.message}
            data={errorMessage.data}
            handleTryAgain={()=>setToastVisible(false)}
            />
        </ScrollView>
    )
}

export default Login;