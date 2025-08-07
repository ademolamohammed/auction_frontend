import { View, Image, StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;


export const styles = StyleSheet.create({
    profileSection:{
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        gap:16,
        marginBottom:25
    },
    profileMain:{
        padding:20,
        borderRadius:20,
        backgroundColor:"#FFFFFF",
        marginBottom:22
    },
    section:{
        marginBottom:24,
        gap:5
    },
    profileWithImage:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        marginBottom:30
    },
    profileGroup:{
        flexDirection:"row",
        gap:12,
        alignItems:"center"
    }

})