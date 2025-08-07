import React,{useState,useEffect} from 'react';
import {View,Text,Image,FlatList, Dimensions, TouchableOpacity,ScrollView,Alert} from 'react-native';
import Modal from 'react-native-modal';
 import {  useNavigation} from '@react-navigation/native';
 import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@react-navigation/elements';
import {styles} from './Home.styles'
import avater from "../../assets/avatar.png"
import {themes} from "../../styles/themes"
import { CustomSearch } from '../../components/elements/Input';
import {categoriesItem,itemList} from "../../utils/data"
import ItemDetails from "../../components/cards/itemDetails/ItemDetails"
import {CustomInput} from "../../components/elements/Input"
import CustomButton from "../../components/elements/Button"
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getProducts,placeBid} from "../../services/apiServices"
import {getImageUrl} from "../../utils/helpers"
import ToastModal from "../../components/elements/ToastModals"
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const Home = ({route}) => {
     const [user, setUser] = useState(null);

  useEffect(() => {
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

    fetchUser();
  }, []);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [search,setSearch] = useState("");
    const [bidValue,setBidValue] = useState("");
    const [item,setItem] = useState("");
    const [productList,setProductList] = useState([])
    const {colors,typography} = themes;
    const [showMessageModal,setShowMessageModal] = useState(false);
    const [bidError,setBidError] = useState({error:false,message:""});

    const navigation = useNavigation();


    const handleChange = () => {

    }

    const handleSubmit = () => {
      navigation.navigate("Home");
    }

    const handleChangePage = () => {
        console.log("clicke");
        setLoginPage(!loginPage);
    }

    const handleBid = (item) => {
        setItem(item)
        setIsModalVisible(true);
    }

    const handleViewDetails = (id) =>{
        navigation.navigate("ItemDetailedView",{id,from:"home"})
    }

    const handleBidChange = (e) => {
        setBidValue(e);
    }


    const handleSubmitbid = async() => {
        if (!bidValue || bidValue.trim() === "") {
            setShowMessageModal(true);
            setBidError({error: true, message: "Please enter a bid amount"});
            return;
        }

        if (!user?.id || !item?.id) {
            setShowMessageModal(true);
            setBidError({error: true, message: "Missing user or item information"});
            return;
        }

        const data = {
            productId: item.id,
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
            setIsModalVisible(false);
            
            setBidError({
                error: true, 
                message: error?.response?.data?.message || "Failed to place bid. Please try again."
            });
            Alert.alert(
            "Error", 
            error?.response?.data?.message || "Failed to place bid",
            [{ text: "Close" }]
        );
        }
    }

    const { width } = Dimensions.get('window');
    const screenHeight = Dimensions.get('window').height;

   const  getAllProducts = async() => {
          try{
            const res = await getProducts(user.token?user.token:"");
            if(res?.success){
                setProductList(res?.data)
            }
        }catch(error){
            console.log("error");
        }
    }

    useEffect(() => {
      getAllProducts();
    },[user])

    const handleViewAll = () => {
        navigation.navigate("ViewAll");
    }


    return (
      <>
       <SafeAreaView style={{backgroundColor:"#F9FAFB",flex:1}}>
            <View style={styles.containerWrapper}>
                <View style={styles.infoSection}>
                    <View style={styles.profile}>
                        <Image style={styles.profileImage} source={avater} alt="profile_image" />
                        <View>
                            <Text style={[typography.fontHeader,styles.fontHeader,{color:colors.colorPrimaryText}]}>Hi {user?.firstName || 'Guest'}</Text>
                            <Text style={[typography.fontMain,{color:"#374151",marginTop:4}]}>Lets start the auction</Text>
                        </View>
                    </View>
                </View>
                <View>
                    <CustomSearch
                        placeholder="Search"
                        View={search}
                        handleChange={handleChange}
                    />
                </View>
                <ScrollView>
                    <View style={styles.categorSection}>
                        <Text style={[typography.fontSection,{marginBottom:16}]}>Categories</Text>
                        <FlatList
                            horizontal
                            data={categoriesItem}
                            keyExtractor={(item, index) => index.toString()}
                            showsHorizontalScrollIndicator={false}
                            style={styles.categoryIcons}
                            renderItem={({ item }) => (
                                <View style={styles.slide}>
                                    <Image source={item?.image} alt="Category icons" style={{width:68,height:68}} />
                                    <Text styke={[typography.fontRegular]}>{item.name}</Text>
                                </View>
                            )}
                            ItemSeparatorComponent={() => <View style={{ width: 38 }} />}
                        />
                    </View>
                    <View style={styles.categorSection2}>
                        <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:'center'}}>
                            <Text style={[typography.fontSection,{marginBottom:16}]}>Popular Listings</Text>
                            <TouchableOpacity onPress={() => handleViewAll()}><Text style={[typography.fontRegular,{color:colors.colorPrimaryBlue}]}>View All</Text></TouchableOpacity>
                        </View>              
                    </View>
                    <FlatList
                        data={productList.slice(0,3)}
                        horizontal
                        pagingEnabled   
                        snapToAlignment="center"
                        decelerationRate="fast"
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item, index) => index.toString()}
                        
                        renderItem={({ item}) => (
                            <ItemDetails
                            itemImage={getImageUrl(item)} 
                            itemName={item.name}
                            startingPrice={item.startingPrice}
                            endTime={item.endTime}
                            firstButtonText="View Details"
                            secondButtonText="Place a Bid"
                            handleViewDetails={()=>handleViewDetails(item.id)}
                            handleBid={()=>handleBid(item)}
                            />
                        )}
                    />

                </ScrollView>
            </View>

             <Modal
                    isVisible={isModalVisible}
                    onBackdropPress={() => setIsModalVisible(false)}
                    style={styles.modal}>

                      <KeyboardAwareScrollView
                        enableOnAndroid={true}
                        extraScrollHeight={20}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{justifyContent: 'flex-end', flex: 1}}
                    >
                        <View style={[styles.modalContent, { height: screenHeight * 0.4,position:'relative'}]}>
                            <View>
                                <Text style={styles.imageText}>{item?.name}</Text>
                                <View style={styles.modalMain}>
                                    <Text style={[typography.fontNotRegular,{marginBottom:12}]}>Highest Bidder</Text>
                                    {item?.bidders?.length>0?<View style={[styles.modalDetails]}>
                                        <Text style={[typography.fontRegular,{textTransform:"capitalize"}]}>{item?.bidders? item?.bidders[0]?.name :""}</Text>
                                        <Text style={[typography.fontRegular]}>{item?.bidders? item?.bidders[0]?.amount :""}</Text>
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
                    </KeyboardAwareScrollView>
            </Modal>

            <ToastModal
                visible={showMessageModal}
                message={bidError?.error?bidError?.message:"Bid placed successfully !!"}
                handleTryAgain={()=>setShowMessageModal(false)}
            />
            
        </SafeAreaView>
      
      </>
       
    )
}


export default Home;


                               