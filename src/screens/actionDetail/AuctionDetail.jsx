import React,{useState,useEffect} from 'react';
import {View,Text,FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, HeaderTitle } from '@react-navigation/elements';
import {themes} from "../../styles/themes"
import {itemList} from "../../utils/data";
import ItemDetails from "../../components/cards/itemDetails/ItemDetails"
import {getBidsByUser} from "../../services/apiServices"
import {getImageUrls,removeDuplicatesKeepHighest,formatRelativeTime} from "../../utils/helpers"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
 import {  useNavigation} from '@react-navigation/native';


const AuctionDetails = ({route}) => {
    const [productList,setProductList] = useState([])
    const [user, setUser] = useState(null);
    const isFocused = useIsFocused();
    const navigation = useNavigation();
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


    const  getUserBids = async() => {
            try{
              const res = await getBidsByUser(user?.token?user.token:"",user?.id);
              console.log(res.data)
              if(res?.success){

                  setProductList(removeDuplicatesKeepHighest(res?.data))
              }
          }catch(error){
            console.log(error.response);
              console.log("error");
          }
      }
  
      useEffect(() => {
        getUserBids();
      },[user,isFocused])


        const {colors,typography} = themes;

       
    const handleViewDetails = (id) =>{
        navigation.navigate("ItemDetailedView",{id,from:"home"})
    }

        const handleBid = () => {

        }

        console.log(productList)

    return (
            <SafeAreaView style={{backgroundColor:"#F9FAFB",flex:1,paddingLeft:20,paddingRight:20}}>
                <Text style={[typography.fontSection,{textAlign:"center",marginTop:24,marginBottom:45}]}>Active Bids</Text>
                 {productList?.length >0?<FlatList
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
                            itemImage={getImageUrls(item?.productDetails)}
                            itemName={item?.productDetails?.name}
                            startingPrice={item?.productDetails?.startingPrice}
                            endTime={formatRelativeTime(item?.productDetails?.endTime)}
                            firstButtonText="View Details"
                            secondButtonText="Increase Bid"
                            handleViewDetails={()=>handleViewDetails(item?.productDetails?.id)}
                            handleBid={()=>handleBid(item)}
                            />
                        </View>
                    )}
                />
                :
                <Text style={{textAlign:"center",marginTop:100}}>You do not have an active bid, start bidding!!</Text>
                }
            </SafeAreaView>
    )
}


export default AuctionDetails;