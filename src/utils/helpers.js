// apiClient.js or apiClient.ts

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const baseUrl = "http://192.168.1.239:3000";


async function getAuthToken() {
    return await AsyncStorage.getItem('token');
}


export const apiClient = axios.create({
  baseURL: 'http://192.168.1.239:3000/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});


export const getImageUrl = (item) => {
    if (item && item.image && Array.isArray(item.image) && item.image.length > 0) {
        return `${baseUrl}${item.image[0]}`;
    }
    return null; // Return null if no image available
};

export const getImageUrls = (item) => {
    if (item && item.images && Array.isArray(item.images) && item.images.length > 0) {
        return `${baseUrl}${item.images[0]}`;
    }
    return null; // Return null if no image available
};

export const removeDuplicatesKeepHighest = (bidsArray) => {
    const groupedByProduct = bidsArray.reduce((acc, currentBid) => {
        const productId = currentBid.productDetails.id;
        const currentAmount = parseFloat(currentBid.amount);
        
        if (!acc[productId] || parseFloat(acc[productId].amount) < currentAmount) {
            acc[productId] = currentBid;
        }
        
        return acc;
    }, {});
    
    return Object.values(groupedByProduct);
};

// Add this function to your component or create a utils file
export const formatRelativeTime = (dateString) => {
    const now = new Date();
    const targetDate = new Date(dateString);
    const diffInMs = targetDate - now;
    const diffInSeconds = Math.floor(Math.abs(diffInMs) / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);
    const diffInMonths = Math.floor(diffInDays / 30);

    const isPast = diffInMs < 0;
    
    if (isPast) {
        if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        if (diffInHours < 24) return `${diffInHours}h ago`;
        if (diffInDays < 30) return `${diffInDays}d ago`;
        return `${diffInMonths}mo ago`;
    } else {
        // For future dates (auction end time)
        if (diffInDays > 0) return `${diffInDays}d left`;
        if (diffInHours > 0) return `${diffInHours}h left`;
        if (diffInMinutes > 0) return `${diffInMinutes}m left`;
        return `${diffInSeconds}s left`;
    }
};



