import react, { useEffect, useState } from "react"
 import { SafeAreaView } from 'react-native-safe-area-context';
 import {  useNavigation} from '@react-navigation/native';
import  {itemList} from "../../../utils/data"
import {View,Text,Image,FlatList, Dimensions, TouchableOpacity,ScrollView,Alert} from 'react-native';
import {styles} from "./ItemDetailedView.styles"
import {themes} from "../../../styles/themes"
import CustomButton from "../../../components/elements/Button"
import {getProduct,placeBid} from "../../../services/apiServices"
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getImageUrl} from "../../../utils/helpers"
import Modal from 'react-native-modal';
import {CustomInput} from "../../../components/elements/Input"

const ItemDetailedView = ({route}) => {

      const { id,from } = route.params;
      const {colors,typography} = themes;
      const [user, setUser] = useState(null);
      const [isModalVisible, setIsModalVisible] = useState(false);
      const [bidValue,setBidValue] = useState("");
          const screenHeight = Dimensions.get('window').height;
      const [itemDetail,setItemDetail] = useState([]);

      const fetchUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('user');
            if (storedUser) {
            setUser(JSON.parse(storedUser)); 
            }
        } catch (error) {
            console.error('Error loading user from storage', error);
        }
        };

    
      const handlePlaceBid = () => {
        setIsModalVisible(true);
      }

    const  getSingleProduct = async() => {
        try{
            const res = await getProduct(user?.token?user?.token:"",id);
            if(res?.success){
                setItemDetail(res?.data);
            }
        }catch(error){
            console.log(error);
        }
    }

      useEffect(() =>{
      getSingleProduct();
      },[id,user?.token])

      useEffect(() => {
        fetchUser()
      },[])

       const handleBidChange = (e) => {
        setBidValue(e);
    }

    const handleSubmitbid = async() => {
            if (!bidValue || bidValue.trim() === "") {
                setShowMessageModal(true);
                setBidError({error: true, message: "Please enter a bid amount"});
                return;
            }
    
            const data = {
                productId: itemDetail.id,
                amount: parseFloat(bidValue), 
                userId: user.id
            }
             
            try {
                const res = await placeBid(user?.token || "", data);
                console.log("Bid response:", res); 
                
                if (res?.success) {
                    setIsModalVisible(false);
                    setBidValue(""); 
                    
                    setBidError({error: false, message: ""});
                    
                    await getAllProducts();
                    setBidValue("")
                    Alert.alert(
                        "Success", 
                        "Bid placed successfully !!!",
                        [{ text: "OK" }]
                    );
                    
                }
            } catch(error) {
                console.log("Bid error:", error.response.data); 
                Alert.alert(
                "Error", 
                error?.response?.data?.message || "Failed to place bid",
                [{ text: "Close" }]
            );
            }
        }


    return(
    <>
            <View>
                {itemDetail?.image && itemDetail.image.length > 0 ? (
                <FlatList
                    horizontal
                    data={itemDetail.image}
                    keyExtractor={(item, index) => `image-${index}`}
                    showsHorizontalScrollIndicator={false}
                    removeClippedSubviews={false}
                    initialNumToRender={3}
                    maxToRenderPerBatch={5}
                    renderItem={({ item }) => (
                        <View style={styles.slide}>
                            <Image 
                                source={{ uri: `http://192.168.1.239:3000${item}` }}
                                alt="Product image"
                                resizeMode="cover"
                                style={{ width: '100%', height: "100%" }}
                                onError={() => console.log('Image failed to load:', item)}
                            />
                        </View>
                    )}
                    ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
                />
                ) : (
                    <View style={[styles.slide, { backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center' }]}>
                        <Text>No images available</Text>
                    </View>
                )}
                <View style={[styles.mainContent]}>
                    <Text style={[typography.fontMainRegular,{color:"#1F2937"}]}>{itemDetail.name}</Text>
                    <Text style={{marginBottom:16,marginTop:14}}>{itemDetail.description}</Text>
                    <View style={styles.detailSection}>
                        <View>
                            <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>Starting Price</Text>
                            <Text style={[typography.fontMainRegular,{marginTop:4,color:colors.colorPrimaryBlue}]}>{itemDetail.startingPrice}</Text>
                        </View>
                        <View>
                            <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>End Time</Text>
                            <Text style={[typography.fontMainRegular,{marginTop:4,color:colors.colorPrimaryGreen}]}>{itemDetail.endTime}</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={[typography.fontSection,{marginBottom:16}]}>Top Biders</Text>
                         <View style={styles.bidersSection}>
                            {itemDetail?.bidders?.length >0?<FlatList
                                vertical
                                data={itemDetail?.bidders?.slice(0,3)}
                                keyExtractor={(item, index) => index.toString()}
                                showsHorizontalScrollIndicator={true}
                                // style={styles.categoryIcons}
                                renderItem={({ item }) => (
                                    <View style={{marginBottom:20}}>
                                        <View style={styles.biddersMain}>
                                            <Text style={[typography.fontMainRegular,{marginBottom:5,textTransform:"capitalize"}]}>{item.name}</Text>
                                            <Text style={[typography.fontMainRegular]}>{item.amount}</Text>
                                        </View>
                                        <Text style={[typography.fontMain]}>{item.dateTime}</Text>
                                    </View>
                                )}
                                ItemSeparatorComponent={() => <View style={{ width: 38 }} />}
                            />:<Text style={{textAlign:"center",fontWeight:"600"}}>No active bid for product !!</Text>}
                        </View>


                         <CustomButton
                            handleSubmit={handlePlaceBid}
                            text={
                                    from === "checkout" 
                                        ? "Pay Now" 
                                        : (itemDetail?.bidders?.some(item => item.name === user?.firstName) 
                                            ? "Increase bid" 
                                            : "Place a bid")
                            }                            customStyle={[styles.buttonStyles,{marginBottom:60}]}
                            customTextStyle={[typography.fontRegular,{color:"#FFFFFF"}]}
                        />
                    </View>
                </View>
                
                
            </View>
            
         <Modal
            isVisible={isModalVisible}
            onBackdropPress={() => setIsModalVisible(false)}
            style={styles.modal}>
            <View style={[styles.modalContent, { height: screenHeight * 0.4,position:'relative'}]}>
                <View>
                    <Text style={styles.imageText}>{itemDetail?.name}</Text>
                    <View style={styles.modalMain}>
                        <Text style={[typography.fontNotRegular,{marginBottom:12}]}>Highest Bidder</Text>
                        {itemDetail?.bidders?.length>0?<View style={[styles.modalDetails]}>
                            <Text style={[typography.fontRegular,{textTransform:"capitalize"}]}>{itemDetail?.bidders? itemDetail?.bidders[0]?.name :""}</Text>
                            <Text style={[typography.fontRegular]}>{itemDetail?.bidders? itemDetail?.bidders[0]?.amount :""}</Text>
                        </View>:<Text>No active bids, Kindly place bid </Text>}
                    </View>
                    <View style={{marginBottom:23}}>
                        <CustomInput
                            value={bidValue}
                            placeholder="$ Insert bid here"
                            handleChange={(e)=>handleBidChange(e)}
                            keyboardType="text"
                            secureTextEntry={false}
                        />
                    </View>
                    <View style={{marginBottom:20}}>
                        <CustomButton
                        handleSubmit={handleSubmitbid}
                        text="Submit Bid"
                        customStyle={styles.buttonStyles}
                        customTextStyle={[typography.fontRegular,{color:"#FFFFFF"}]}
                        />
                    </View>
                    
                </View>
                <TouchableOpacity 
                    style={styles.cancel}
                    onPress={() => {
                        setIsModalVisible(false);
                        setBidValue("");
                    }}
                >
                    <Text style={styles.cancelButton} > X </Text>
                </TouchableOpacity>
                </View>
            </Modal>
    </>
    )
}


export default ItemDetailedView;