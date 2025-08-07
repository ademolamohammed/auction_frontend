import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    searchComponent:{
      flexDirection:"row",
      marginBottom:40
    },
    containerWrapper:{
        padding:20
    },
    infoSection:{
        flexDirection:"row",
        marginBottom:10
    },
    fontHeader:{
        textTransform:"capitalize"
    },
    profile:{
        flexDirection:"row",
        alignItems:"center",
        gap:20
    },
    profileImage:{
        width:64,
        height:64
    },
    categorSection:{
        // marginTop:5,
        marginBottom:20
    },
    categorSection2:{
        marginTop:5,
        marginBottom:10
    },
    slide:{
        alignItems:"center",
        justifyContent:"center",
        gap:8
    },
    categoryIcons:{
        paddingTop:16,
        paddingBottom:16,
        paddingLeft:21,
        paddingRight:21,
        backgroundColor:"#ffffff",
        borderRadius:12,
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
        backgroundColor:"#4F46E5",
        width:"30%"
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