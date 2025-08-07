import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    mainWrapper:{
        backgroundColor:"#F9FAFB",
        flex:1
    },
    wrapper:{
        paddingLeft:21,
        paddingRight:21,
        paddingTop:26,
        paddingBottom:20,
    },
    headerHeading:{
        color:"#FFFFFF",
        fontWeight:600,
        fontSize:20,
        marginBottom:14,
    },
    scrollContainer: {
    paddingBottom: 40, 
    },
    mainText:{
        color:"#E0E7FF",
        fontWeight:400,
        fontSize:14,
    },
     mainText2:{
        color:"#6B7280",
        fontWeight:400,
        fontSize:14,
    },
    mainContent:{
        backgroundColor:"#F9FAFB",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginBottom:27,
        marginTop:-20,
        paddingLeft:21,
        paddingRight:21,
        paddingTop:44,
        gap:16,
    },
    horizontalContainer:{
        flexDirection:"row",
        gap:10,
        color:"#6B7280",
        alignItems: "center",
        justifyContent: "center",
    },
    horizontalRule:{
        width:"45%",
        borderTopColor:"#E5E7EB",
        borderTopWidth:1,
        height:1
    },
    buttonStyles:{
        backgroundColor:"transparent"
    },
     buttonTextStyle:{
        color: '#374151',
        fontWeight: 500,
  },
  options:{
    textAlign:"center",
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
    gap:5,
    marginTop:15
  },
  signinText:{
    color:"#4F46E5",
    fontSize:12,
    fontWeight:600
  }

})