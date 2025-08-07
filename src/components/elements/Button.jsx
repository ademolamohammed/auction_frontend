import {StyleSheet,TouchableOpacity,Text,Image} from 'react-native'
import {themes} from '../../styles/themes'

 const CustomButton = ({handleSubmit,customStyle,customTextStyle,text,imgSrc}) => {

    return(
        <TouchableOpacity 
            style={[styles.myButton,customStyle]}
            onPress={handleSubmit}
        >
        <Text style={[styles.buttonText,customTextStyle]}>
          {text}
        </Text>
        {imgSrc&&<Image source={imgSrc} alt="social icons" resizeMode="contain" style={{width:30,height:30}}/>}
      </TouchableOpacity>
    )
}

export default CustomButton;

const styles = StyleSheet.create({

  myButton: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    backgroundColor: '#fff',
    flexDirection:"row-reverse",
    justifyContent:"center",
    gap:12
  },
  buttonText: {
    fontSize: 14,
    lineHeight:20,
  }
})

