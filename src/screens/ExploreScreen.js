// src/screens/ExploreScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  TextInput,
  ActivityIndicator 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { collection, getDocs } from 'firebase/firestore';
import { firestore } from '../../firebase';

// Sample hotel data (fallback if Firebase is empty)
const sampleHotels = [
  {
    id: '1',
    name: 'Luxury Resort & Spa',
    location: 'Bali, Indonesia',
    price: 299,
    rating: 4.8,
    image: require('../../assets/images/image-1-3.png'),
    description: 'Beautiful beachfront resort with spa and infinity pool',
  },
  {
    id: '2',
    name: 'City View Hotel',
    location: 'New York, USA',
    price: 189,
    rating: 4.5,
    image: require('../../assets/images/image-1.png'),
    description: 'Modern hotel in the heart of Manhattan',
  },
  {
    id: '3',
    name: 'Mountain Retreat',
    location: 'Swiss Alps, Switzerland',
    price: 349,
    rating: 4.9,
    image: require('../../assets/images/hotel3.jpg'),
    description: 'Cozy retreat with stunning mountain views',
  },
];

export default function ExploreScreen() {
  const navigation = useNavigation();
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    fetchHotels();
  }, []);

  useEffect(() => {
    filterAndSortHotels();
  }, [hotels, searchQuery, sortBy]);

  const fetchHotels = async () => {
    try {
      const hotelsCollection = collection(firestore, 'hotels');
      const hotelSnapshot = await getDocs(hotelsCollection);
      const hotelList = hotelSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      if (hotelList.length > 0) {
        setHotels(hotelList);
      } else {
        setHotels(sampleHotels);
      }
    } catch (error) {
      console.error('Error fetching hotels:', error);
      setHotels(sampleHotels);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortHotels = () => {
    let filtered = hotels.filter(hotel =>
      hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Sort hotels
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredHotels(filtered);
  };

  const renderHotelCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.hotelCard}
      onPress={() => navigation.navigate('HotelDetail', { hotel: item })}
    >
      <Image source={item.image} style={styles.hotelImage} />
      <View style={styles.hotelInfo}>
        <Text style={styles.hotelName}>{item.name}</Text>
        <Text style={styles.hotelLocation}>{item.location}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>⭐ {item.rating}</Text>
          <Text style={styles.price}>${item.price}/night</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF5A5F" />
        <Text>Loading hotels...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Find Your Perfect Stay</Text>
        
        <TextInput
          style={styles.searchInput}
          placeholder="Search hotels or locations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <View style={styles.filterContainer}>
          <Text style={styles.filterLabel}>Sort by:</Text>
          <TouchableOpacity 
            style={[styles.filterButton, sortBy === 'name' && styles.activeFilter]}
            onPress={() => setSortBy('name')}
          >
            <Text style={styles.filterText}>Name</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, sortBy === 'price-low' && styles.activeFilter]}
            onPress={() => setSortBy('price-low')}
          >
            <Text style={styles.filterText}>Price Low</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, sortBy === 'price-high' && styles.activeFilter]}
            onPress={() => setSortBy('price-high')}
          >
            <Text style={styles.filterText}>Price High</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, sortBy === 'rating' && styles.activeFilter]}
            onPress={() => setSortBy('rating')}
          >
            <Text style={styles.filterText}>Rating</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredHotels}
        renderItem={renderHotelCard}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.hotelList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hotels found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  filterLabel: {
    marginRight: 8,
    color: '#666',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    marginBottom: 8,
  },
  activeFilter: {
    backgroundColor: '#FF5A5F',
  },
  filterText: {
    fontSize: 12,
    color: '#333',
  },
  hotelList: {
    paddingBottom: 20,
  },
  hotelCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hotelImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  hotelInfo: {
    padding: 16,
  },
  hotelName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  hotelLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    color: '#333',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF5A5F',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});