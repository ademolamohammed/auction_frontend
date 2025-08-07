import React from 'react';
import {styles} from "./ItemDetails.styles"
import {View,Image,Text,Dimensions} from "react-native"
import { themes } from '../../../styles/themes';
import CustomButton from "../../elements/Button"

const ItemDetails = ({itemImage,itemName,startingPrice,endTime,completed=false,winningBid="",handleViewDetails,handleBid,firstButtonText,secondButtonText}) => {

    const {colors,typography} = themes;
    const screenWidth = Dimensions.get('window').width;

    return(
        <>
            <View>
                <View style={[styles.imageWrapper,{width: screenWidth-40}]}>
                    <Image style={styles.itemImg} source={{uri:itemImage}} alt="default Image logo" />
                </View>
                <Text style={styles.imageText}>{itemName}</Text>
                <View style={styles.detailSection}>
                    <View>
                        <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>Starting Price</Text>
                        <Text style={[typography.fontMainRegular,{marginTop:4,color:colors.colorPrimaryBlue}]}>{startingPrice}</Text>
                    </View>
                    <View>
                        <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>{completed?"Final Amount":"End Time"}</Text>
                        <Text style={[typography.fontMainRegular,{marginTop:4,color:colors.colorPrimaryGreen}]}>{completed?winningBid:endTime}</Text>
                    </View>
                </View>
                <View style={styles.actionButtons}>
                    <CustomButton
                    handleSubmit={handleViewDetails}
                    text={firstButtonText}
                    customStyle={[styles.buttonStyles,{backgroundColor:"#FFFFFF"}]}
                    customTextStyle={[typography.fontRegular,{color:"#374151"}]}
                    />
                    <CustomButton
                        handleSubmit={handleBid}
                        text={secondButtonText}
                        customStyle={[styles.buttonStyles,{backgroundColor:colors.colorPrimaryBlue}]}
                        customTextStyle={[typography.fontRegular,{color:"#EEF2FF"}]}                            
                    />
                </View>
            </View>

            
        </>
    )
}


export default ItemDetails;


