import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, TouchableOpacity, Alert} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from "../../components/elements/Button"
import { CustomSearch2 } from '../../components/elements/Input';
import {themes} from "../../styles/themes"
import {styles} from './ViewAll.style'
import {getImageUrl} from "../../utils/helpers"
import AsyncStorage from '@react-native-async-storage/async-storage';
import ItemDetails from "../../components/cards/itemDetails/ItemDetails"
import { getProducts } from "../../services/apiServices";
import { useNavigation } from '@react-navigation/native';

const ViewAll = ({route}) => {
    const {colors, typography} = themes;
    const navigation = useNavigation();
    
    // State management
    const [allProducts, setAllProducts] = useState([]); // Store all products
    const [productList, setProductList] = useState([]); // Display filtered products
    const [user, setUser] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSearching, setIsSearching] = useState(false);

    // Fetch user from AsyncStorage
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const storedUser = await AsyncStorage.getItem('user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser)); 
                }
            } catch (error) {
                console.error('Error loading user from storage', error);
                setError('Failed to load user data');
            }
        };

        fetchUser();
    }, []);

    // Fetch all products
    const getAllProducts = async() => {
        console.log("🔍 Fetching products...");
        setLoading(true);
        setError(null);
        
        try {
            const res = await getProducts(user?.token || "");
            console.log("📡 API Response:", res);
            
            if (res?.success) {
                console.log("✅ Products loaded:", res.data?.length || 0);
                setAllProducts(res?.data || []); // Store all products
                setProductList(res?.data || []); // Display all products initially
            } else {
                setError("Failed to load products");
                console.log("❌ API unsuccessful:", res);
            }
        } catch(error) {
            console.error("🚨 Error:", error);
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    // Load products when user is available
    useEffect(() => {
        if (user?.token) {
            getAllProducts();
        } else if (user !== null) {
            setLoading(false);
            setError("No authentication token found");
        }
    }, [user])

    // Handle search input change
    const handleChange = (text) => {
        setSearch(text);
        console.log("🔍 Search text changed:", text);
    }

    // Handle search functionality
    const handleSearch = () => {
        console.log("🔍 Searching for:", search);
        setIsSearching(true);
        
        try {
            if (search.trim() === "") {
                // If search is empty, show all products
                console.log("📋 Showing all products");
                setProductList(allProducts);
            } else {
                // Filter products by name (case-insensitive, partial match)
                const filteredProducts = allProducts.filter(product => 
                    product.name?.toLowerCase().includes(search.toLowerCase().trim())
                );
                
                console.log(`📋 Found ${filteredProducts.length} products matching "${search}"`);
                setProductList(filteredProducts);
            }
        } catch (error) {
            console.error("🚨 Search error:", error);
            Alert.alert("Error", "Failed to search products");
        } finally {
            setIsSearching(false);
        }
    }

    // Clear search and show all products
    const handleClearSearch = () => {
        setSearch("");
        setProductList(allProducts);
        console.log("🧹 Search cleared, showing all products");
    }

    // Navigation handlers
    const handleViewDetails = (id) => {
        navigation.navigate("ItemDetailedView", {id, from: "viewall"});
    }

    const handleBid = (item) => {
        console.log("💰 Bidding on:", item.name);
        // Add your bid logic here
    }

    // Loading state
    if (loading) {
        return (
            <SafeAreaView style={{backgroundColor:"#F9FAFB", flex:1, padding:20}}>
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <Text style={[typography.fontRegular, {fontSize: 16}]}>Loading products...</Text>
                </View>
            </SafeAreaView>
        );
    }

    // Error state
    if (error) {
        return (
            <SafeAreaView style={{backgroundColor:"#F9FAFB", flex:1, padding:20}}>
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <Text style={[typography.fontRegular, {fontSize: 16, color: 'red', textAlign: 'center', marginBottom: 20}]}>
                        Error: {error}
                    </Text>
                    <CustomButton 
                        text="Retry" 
                        handleSubmit={getAllProducts}
                        customStyle={[styles.buttonStyles, {marginTop: 10}]}
                        customTextStyle={[typography.fontRegular, {color:"#FFFFFF"}]}
                    />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{backgroundColor:"#F9FAFB", flex:1, padding:20}}>
            {/* Search Section */}
            <View style={styles.searchComponent}>
                <CustomSearch2
                    placeholder="Enter product name"
                    value={search}
                    stylesWidth="65%"
                    handleChange={handleChange}
                />
                <CustomButton
                    handleSubmit={handleSearch}
                    text={isSearching ? "..." : "Search"}
                    customStyle={[styles.buttonStyles, isSearching && {opacity: 0.7}]}
                    customTextStyle={[typography.fontRegular, {color:"#FFFFFF"}]}
                    disabled={isSearching}
                />
            </View>

            {/* Clear Search Button (shown when there's search text) */}
            {search.length > 0 && (
                <View style={{marginBottom: 10}}>
                    <TouchableOpacity onPress={handleClearSearch} style={{alignSelf: 'flex-end'}}>
                        <Text style={[typography.fontRegular, {color: colors.colorPrimaryBlue, fontSize: 14}]}>
                            Clear Search
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Search Results Info */}
            <View style={{marginBottom: 15}}>
                {search.trim() !== "" ? (
                    <Text style={[typography.fontRegular, {fontSize: 14, color: '#666'}]}>
                        {productList.length} result{productList.length !== 1 ? 's' : ''} for "{search}"
                    </Text>
                ) : (
                    <Text style={[typography.fontRegular, {fontSize: 14, color: '#666'}]}>
                        Showing all {productList.length} product{productList.length !== 1 ? 's' : ''}
                    </Text>
                )}
            </View>

            {/* Products List */}
            {productList.length === 0 ? (
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <Text style={[typography.fontRegular, {fontSize: 16, textAlign: 'center'}]}>
                        {search.trim() !== "" 
                            ? `No products found matching "${search}"`
                            : "No products available"
                        }
                    </Text>
                    {search.trim() !== "" && (
                        <TouchableOpacity onPress={handleClearSearch} style={{marginTop: 15}}>
                            <Text style={[typography.fontRegular, {color: colors.colorPrimaryBlue}]}>
                                Show all products
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            ) : (
                <FlatList
                    data={productList}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                    renderItem={({ item }) => (
                        <ItemDetails
                            itemImage={getImageUrl(item)} 
                            itemName={item.name}
                            startingPrice={item.startingPrice}
                            endTime={item.endTime}
                            firstButtonText="View Details"
                            secondButtonText="Place a Bid"
                            handleViewDetails={() => handleViewDetails(item.id)}
                            handleBid={() => handleBid(item)}
                        />
                    )}
                    contentContainerStyle={{paddingBottom: 20}}
                />
            )}
        </SafeAreaView>
    )
}

export default ViewAll;