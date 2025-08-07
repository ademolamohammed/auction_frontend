import { TextInput, View, TouchableOpacity, Text, StyleSheet, Keyboard,Image} from 'react-native'
import search from "../../assets/search.png"


export const CustomInput = ({value,defaultValue,handleChange,KeyboardType="text",placeholder,secureTextEntry=false}) => {

    return(
        <>
            <TextInput
            style={styles.inputField}
            placeholder={placeholder}
            defaultValue={defaultValue}
            value={value}
            onChangeText={handleChange}
            keyboardType={KeyboardType}
            autoCapitalize="none"
            secureTextEntry={secureTextEntry}
            autoCorrect={false}
            placeholderTextColor="#6B7280"
          />
        </>
    )
}


export const CustomSearch = ({stylesWidth="100%",value,handleChange,KeyboardType="text",placeholder,secureTextEntry=false}) => {

    return(
        <>
            <TextInput
            style={[styles.inputField2,{width:stylesWidth}]}
            placeholder={placeholder}
            value={value}
            onChangeText={handleChange}
            keyboardType={KeyboardType}
            autoCapitalize="none"
            secureTextEntry={secureTextEntry}
            autoCorrect={false}
            placeholderTextColor="#6B7280"
          />

          <Image style={styles.image}  source={search} alt="search icon" />
        </>
    )
}

export const CustomSearch2 = ({stylesWidth="100%",value,handleChange,KeyboardType="text",placeholder,secureTextEntry=false}) => {

    return(
        <>
            <TextInput
            style={[styles.inputField2,{width:stylesWidth}]}
            placeholder={placeholder}
            value={value}
            onChangeText={handleChange}
            keyboardType={KeyboardType}
            autoCapitalize="none"
            secureTextEntry={secureTextEntry}
            autoCorrect={false}
            placeholderTextColor="#6B7280"
          />

          <Image style={styles.image2}  source={search} alt="search icon" />
        </>
    )
}

const styles = StyleSheet.create({
  inputField: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
    inputField2: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    position:"relative",
    paddingLeft:50
  },
  image:{
    top:-33,
    left:14,
    width:20,
    height:20
  },
   image2:{
    top:18,
    left:-215,
    width:20,
    height:20
  }
})