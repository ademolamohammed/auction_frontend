import {View,Text,FlatList,Alert} from  'react-native';
import React,{useState,useEffect} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {themes} from "../../styles/themes"
import {itemList} from "../../utils/data";
import ItemDetails from "../../components/cards/itemDetails/ItemDetails"
import {  useNavigation} from '@react-navigation/native';
import {getWonBidsByUser} from "../../services/apiServices"
import {getImageUrls} from "../../utils/helpers"
import AsyncStorage from '@react-native-async-storage/async-storage';

const Checkout = () => {
    const {colors,typography} = themes;
    const navigation = useNavigation();

    const [user, setUser] = useState(null);
    const [productList,setProductList] = useState([])
    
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

      const  getAllProducts = async() => {
                try{
                const res = await getWonBidsByUser(user.token?user.token:"",user?.id);
                console.log(res.data)
                if(res?.success){
                    setProductList(res?.data?.data?.wonAuctions)
                }
            }catch(error){
                console.log(error.response);
            }
       }
      
          useEffect(() => {
            getAllProducts();
          },[user])

    
     const handleViewDetails = (id) => {
        navigation.navigate("Home")
        }

        const handleBid = (id) => {
            Alert.alert(
                "Congratulations !!!", 
                "Proceed to payment",
                [{ text: "Continue" }]
            );
        }

    
        return (
           <SafeAreaView style={{backgroundColor:"#F9FAFB",flex:1,paddingLeft:20,paddingRight:20}}>
                <Text style={[typography.fontSection,{textAlign:"center",marginTop:24,marginBottom:45}]}>Successful Bids</Text>
                {productList.length>0?<FlatList
                    data={productList}
                    vartical
                    pagingEnabled   
                    snapToAlignment="center"
                    decelerationRate="fast"
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item}) => (
                        <View style={{marginBottom:25}}>
                            <ItemDetails
                            itemImage={getImageUrls(item)}
                            itemName={item.productName}
                            startingPrice={item.startingPrice}
                            endTime={item.endTime}
                            completed={true}
                            winningBid={item?.winningBid?.formattedAmount}
                            firstButtonText="Cont. auction"
                            secondButtonText="Pay Now"
                            handleViewDetails={()=>handleViewDetails(item.id)}
                            handleBid={()=>handleBid(item)}
                            />
                        </View>
                    )}
                />
                :
                <Text style={{textAlign:"center",marginTop:100}}>No Successful bid available</Text>
                }
            </SafeAreaView> 
        )
    
}
getWonBidsByUser

export default Checkout