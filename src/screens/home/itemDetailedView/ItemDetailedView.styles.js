import { View, Image, StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;


export const styles = StyleSheet.create({
     mainContent:{
        backgroundColor:"#F9FAFB",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginBottom:27,
        marginTop:-20,
        paddingLeft:21,
        paddingRight:21,
        paddingTop:25,
        gap:16,
    },
    slide:{
        width:screenWidth,
        height:300,
    },
     detailSection:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginBottom:1,
        backgroundColor:"#FFFFFF",
        padding:12,
        borderRadius:10
    },
    buttonStyles:{
        backgroundColor:"#4F46E5"
    },
    bidersSection:{
        paddingTop:20,
        paddingLeft:12,
        paddingRight:12,
        paddingBottom:20,
        backgroundColor:"#FFFFFF",
        marginBottom:10
    },
    biddersMain:{
        flexDirection:"row",
        justifyContent:"space-between",
        width:screenWidth - 70
    },
       modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
    modalContent: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 22,
    },
    imageText:{
        marginTop:16,
        marginBottom:12,
        fontSize:16,
        lineHight:24,
        fontWeight:600,
        color:"#1F2937"
    },
    modalMain:{
        paddingTop:16,
        paddingBottom:16,
        paddingLeft:20,
        paddingRight:20,
        backgroundColor:"#D97706",
        borderRadius:15,
        marginTop:18,
        marginBottom:32
    },
    modalDetails:{
        flexDirection:"row",
        justifyContent:"space-between"
    },
    buttonStyles:{
        backgroundColor:"#4F46E5"
    },
    cancel:{
        position:'absolute',
        right:"7%",
        top:"5%",
    },
    cancelButton:{
        fontSize:18,
        fontWeight:500
    }

})