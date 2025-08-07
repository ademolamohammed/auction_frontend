import {StyleSheet} from 'react-native'

export const styles = StyleSheet.create({

    imageWrapper:{
        width:"100%",
        height:205
    },
    itemImg:{
        width:"100%",
        height:"100%",
        objectFit:"cover"
    },
    imageText:{
        marginTop:16,
        marginBottom:12,
        fontSize:16,
        lineHight:24,
        fontWeight:600,
        color:"#1F2937"
    },
    detailSection:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginBottom:'20'
    },
    actionButtons:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginBottom:50,
        marginTop:20
    },
    buttonStyles:{
        paddingBottom:16,
        paddingTop:16,
        paddingLeft:44.5,
        paddingRight:44.5
    }


})