import {View,Text,Image,TouchableOpacity,Alert,Modal} from  'react-native';
import React,{useState,useEffect} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {themes} from "../../styles/themes"
import {me} from "../../utils/data"
import {styles} from './Profile.styles'
import arrow from "../../assets/arrow.png"
import security from "../../assets/security.png"
import help from "../../assets/help.png"
import text from "../../assets/text.png"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CustomInput } from '../../components/elements/Input';
import CustomButton from '../../components/elements/Button';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {updateUser,bidWonByUser} from "../../services/apiServices"
import { useIsFocused } from '@react-navigation/native';

const Profile = () => {
    const {colors,typography} = themes;
    const navigation = useNavigation();
    const [user, setUser] = useState("");
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [userBid,setUserBid] = useState(0);
    const isFocused = useIsFocused();
    
    // Edit modal states
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [editForm, setEditForm] = useState({
        firstName: '',
        lastName: '',
        address: ''
    });
    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const storedUser = await AsyncStorage.getItem('user');
                if (storedUser) {
                    const userData = JSON.parse(storedUser);
                    setUser(userData);
                    setEditForm({
                        firstName: userData.firstName || '',
                        lastName: userData.lastName || '',
                        address: userData.address || ''
                    });
                }
            } catch (error) {
                console.error('Error loading user from storage', error);
            }
        };

        fetchUser();
        bidWon();
    }, [user,isFocused]);


    const handleEditProfile = () => {
        setEditForm({
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            address: user.address || ''
        });
        setIsEditModalVisible(true);
    };

    const handleInputChange = (field, value) => {
        setEditForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleUpdateProfile = async () => {
        try {
            setIsUpdating(true);

            if (!editForm.firstName.trim()) {
                Alert.alert("Error", "First name is required");
                return;
            }
            if (!editForm.lastName.trim()) {
                Alert.alert("Error", "Last name is required");
                return;
            }

            const updateData = {
                firstName: editForm.firstName.trim(),
                lastName: editForm.lastName.trim(),
                address: editForm.address.trim()
            };

            const response = await updateUser(user.id, updateData, user.token);
            
            if (response?.success) {
                const {firstName:usrFirstName,lastName:usrLastName,address:usrAddress} = response.data
                const newUserDetails = {...user,
                    firstName:usrFirstName?usrFirstName:user.firstName,
                    lastName:usrLastName?usrLastName:user.lastName,
                    address:usrAddress?usrAddress:user.address
                }
                setUser(newUserDetails);
                
                await AsyncStorage.setItem('user', JSON.stringify(newUserDetails));
                
                setIsEditModalVisible(false);
                Alert.alert("Success", "Profile updated successfully!");
                
            } else {
                throw new Error(response?.message || "Failed to update profile");
            }
            
        } catch (error) {
            Alert.alert(
                "Update Failed", 
                error.message || "Failed to update profile. Please try again."
            );
        } finally {
            setIsUpdating(false);
        }
    };

    // Handle closing modal
    const handleCloseModal = () => {
        if (isUpdating) return; // Prevent closing while updating
        setIsEditModalVisible(false);
        // Reset form to original values
        setEditForm({
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            address: user.address || ''
        });
    };

    const handleLogout = () => {
        Alert.alert(
            "Logout Confirmation",
            "Are you sure you want to logout?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: performLogout
                }
            ]
        );
    }

    const performLogout = async () => {
        try {
            setIsLoggingOut(true);            
            await AsyncStorage.multiRemove(['user', 'userToken', 'userSession']);
            setUser(null);
            navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }], 
            });
        } catch (error) {
            setIsLoggingOut(false);            
            Alert.alert(
                "Logout Error",
                "Failed to logout. Please try again.",
                [{ text: "OK" }]
            );
        }
    }

    async function bidWon() {
        try{
            const res = await bidWonByUser(user.id,user.token);
            if(res.success){
                setUserBid(res?.data?.data?.totalWon)
            }
        }catch(error){
            console.log(error);
        }
    }

    

    return (
        <SafeAreaView style={{backgroundColor:"#F9FAFB",flex:1,paddingLeft:20,paddingRight:20}}>
            <Text style={[typography.fontSection,{textAlign:"center",marginTop:10,marginBottom:45}]}>Profile</Text>
            
            {/* Profile Section with Edit Icon */}
            <View style={styles.profileSection}>
                <View style={{position: 'relative'}}>
                    <Image source={me.image} alt="profile_image" style={{width:98,height:98}}/>
                    {/* Edit Icon */}
                    <TouchableOpacity 
                        onPress={handleEditProfile}
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            backgroundColor: colors.colorPrimaryBlue || '#4F46E5',
                            borderRadius: 15,
                            width: 30,
                            height: 30,
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderWidth: 2,
                            borderColor: '#fff'
                        }}
                    >
                        <Text style={{color: 'white', fontSize: 16, fontWeight: 'bold'}}>✏️</Text>
                    </TouchableOpacity>
                </View>
                <Text style={[typography.fontHeader,{color:colors.colorPrimaryText,textTransform:"capitalize"}]}>
                    {user?.firstName} {user?.lastName}
                </Text>
            </View>

            {/* User Info Section */}
            <View style={styles.profileMain}>
                <View style={styles.section}>
                    <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>Email</Text>
                    <Text style={[typography.fontMainRegular,{color:"#374151"}]}>{user?.email}</Text>
                </View>
                <View style={styles.section}>
                    <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>Username</Text>
                    <Text style={[typography.fontMainRegular,{color:"#374151"}]}>{user?.username}</Text>
                </View>
                <View style={styles.section}>
                    <Text style={[typography.fontMainSmall,{color:"#6B7280"}]}>Address</Text>
                    <Text style={[typography.fontMainRegular,{color:"#374151"}]}>{user?.address??"No address on file"}</Text>
                </View>
                <View>
                    <Text style={[typography.fontMainSmall,{color:"#6B7280",marginBottom:5}]}>Total Bid Won</Text>
                    <Text style={[typography.fontMainRegular,{color:"#374151"}]}>{userBid}</Text>
                </View>
            </View>

            {/* Menu Options */}
            <View style={styles.profileMain}>
                <TouchableOpacity style={styles.profileWithImage}>
                    <View style={styles.profileGroup}>
                        <Image source={security} alt="security" style={{width:32,height:32}} />
                        <Text style={[typography.fontRegular,{color:"#374151"}]}>Security tips</Text>
                    </View>
                    <Image source={arrow} alt="arrow" style={{width:20,height:20}}  />
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.profileWithImage}>
                    <View style={styles.profileGroup}>
                        <Image source={help} alt="Help" style={{width:32,height:32}} />
                        <Text style={[typography.fontRegular,{color:"#374151"}]}>Help</Text>
                    </View>
                    <Image source={arrow} alt="arrow" style={{width:20,height:20}}  />
                </TouchableOpacity>
                
                <TouchableOpacity 
                    onPress={handleLogout} 
                    style={[styles.profileWithImage, isLoggingOut && {opacity: 0.6}]}
                    disabled={isLoggingOut}
                >
                    <View style={styles.profileGroup}>
                        <Image source={text} alt="Text" style={{width:32,height:32}} />
                        <Text style={[typography.fontRegular,{color:"#374151"}]}>
                            {isLoggingOut ? "Logging out..." : "Log out"}
                        </Text>
                    </View>
                    <Image source={arrow} alt="arrow" style={{width:20,height:20}}  />
                </TouchableOpacity>
            </View>

            {/* Edit Profile Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isEditModalVisible}
                onRequestClose={handleCloseModal}
            >
                 <KeyboardAwareScrollView
                    enableOnAndroid={true}
                    extraScrollHeight={20}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{justifyContent: 'flex-start', flex: 1}}
                >
                <View style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)'
                }}>
                    <View style={{
                        backgroundColor: 'white',
                        borderRadius: 20,
                        padding: 25,
                        width: '90%',
                        maxWidth: 400,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.25,
                        shadowRadius: 4,
                        elevation: 5
                    }}>
                        {/* Modal Header */}
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 25
                        }}>
                            <Text style={[typography.fontHeader, {fontSize: 20}]}>Edit Profile</Text>
                            <TouchableOpacity 
                                onPress={handleCloseModal}
                                disabled={isUpdating}
                                style={{padding: 5}}
                            >
                                <Text style={{fontSize: 24, color: '#666'}}>×</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Form Fields */}
                        <View style={{marginBottom: 20}}>
                            <Text style={[typography.fontRegular, {marginBottom: 8, color: '#374151'}]}>First Name</Text>
                            <CustomInput
                                value={editForm.firstName}
                                placeholder="Enter first name"
                                handleChange={(text) => handleInputChange('firstName', text)}
                                keyboardType="default"
                            />
                        </View>

                        <View style={{marginBottom: 20}}>
                            <Text style={[typography.fontRegular, {marginBottom: 8, color: '#374151'}]}>Last Name</Text>
                            <CustomInput
                                value={editForm.lastName}
                                placeholder="Enter last name"
                                handleChange={(text) => handleInputChange('lastName', text)}
                                keyboardType="default"
                            />
                        </View>

                        <View style={{marginBottom: 25}}>
                            <Text style={[typography.fontRegular, {marginBottom: 8, color: '#374151'}]}>Address</Text>
                            <CustomInput
                                value={editForm.address}
                                placeholder="Enter your address"
                                handleChange={(text) => handleInputChange('address', text)}
                                keyboardType="default"
                                multiline={true}
                                numberOfLines={3}
                            />
                        </View>

                        {/* Action Buttons */}
                        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                            <CustomButton
                                text="Cancel"
                                handleSubmit={handleCloseModal}
                                disabled={isUpdating}
                                customStyle={{
                                    backgroundColor: '#E5E7EB',
                                    flex: 1,
                                    marginRight: 10,
                                    opacity: isUpdating ? 0.6 : 1
                                }}
                                customTextStyle={[typography.fontRegular, {color: '#374151'}]}
                            />
                            <CustomButton
                                text={isUpdating ? "Updating..." : "Update Profile"}
                                handleSubmit={handleUpdateProfile}
                                disabled={isUpdating}
                                customStyle={{
                                    flex: 1,
                                    marginLeft: 10,
                                    opacity: isUpdating ? 0.6 : 1
                                }}
                                customTextStyle={[typography.fontRegular, {color: '#4F46E5'}]}
                            />
                        </View>
                    </View>
                </View>
                </KeyboardAwareScrollView>
            </Modal>
        </SafeAreaView>
    )
}

export default Profile;