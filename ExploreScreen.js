import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, ScrollView, 
  Image, Dimensions, TouchableOpacity 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, ShoppingBag, ShoppingCart, Heart, User } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const categories = [
  { name: 'Frash Fruits\n& Vegetable', image: require('./assets/raucu.png'), color: '#EEF8F2', border: '#53B175' },
  { name: 'Cooking Oil\n& Ghee', image: require('./assets/dau.png'), color: '#FFF6EE', border: '#F8A44C' },
  { name: 'Meat & Fish', image: require('./assets/thit.png'), color: '#FDE9E7', border: '#F7A593' },
  { name: 'Bakery & Snacks', image: require('./assets/banh_mi.png'), color: '#F4EBF7', border: '#D3B0E0' },
  { name: 'Dairy & Eggs', image: require('./assets/trung.png'), color: '#FFF9E5', border: '#FDE598' },
  { name: 'Beverages', image: require('./assets/nuoc_ngot.png'), color: '#EDF7FC', border: '#B7DFF5' },
];

const ExploreScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Explore');

  const MenuItem = ({ name, IconComponent, destination }) => {
    const isActive = activeTab === name;
    const color = isActive ? '#53B175' : '#181725';

    return (
      <TouchableOpacity 
        style={styles.menuItem} 
        onPress={() => {
          setActiveTab(name);
          if (destination) navigation.navigate(destination);
        }}
      >
        <IconComponent color={color} size={24} strokeWidth={isActive ? 2.5 : 2} />
        <Text style={[styles.txtMenu, { color }]}>{name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Text style={styles.headerTitle}>Find Products</Text>
        
        <View style={styles.searchWrapper}>
          <View style={styles.searchBox}>
            <Search color="#181725" size={20} />
            <TextInput 
              placeholder="Search Store" 
              placeholderTextColor="#7C7C7C"
              style={styles.searchInput} 
            />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {categories.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.card, { backgroundColor: item.color, borderColor: item.border }]}
              onPress={() => {
                // Khi bấm vào Beverages thì chuyển sang màn hình danh sách nước ngọt
                if (item.name === 'Beverages') {
                  navigation.navigate('Beverages');
                }
              }}
            >
              <Image source={item.image} style={styles.catImage} resizeMode="contain" />
              <Text style={styles.catName}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>

      <View style={styles.bottomMenu}>
        <MenuItem name="Shop" IconComponent={ShoppingBag} destination="Home" />
        <MenuItem name="Explore" IconComponent={Search} destination="Explore" />
        <MenuItem name="Cart" IconComponent={ShoppingCart} />
        <MenuItem name="Favourite" IconComponent={Heart} />
        <MenuItem name="Account" IconComponent={User} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFF' },
  safeArea: { flex: 1 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 15, color: '#181725' },
  searchWrapper: { paddingHorizontal: 25, marginTop: 15 },
  searchBox: { height: 52, backgroundColor: '#F2F3F2', borderRadius: 15, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14 },
  grid: { paddingHorizontal: 25, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingTop: 20, paddingBottom: 110 },
  card: { width: (width - 65) / 2, height: 190, borderRadius: 18, borderWidth: 1, padding: 15, marginBottom: 15, alignItems: 'center', justifyContent: 'center' },
  catImage: { width: 95, height: 75, marginBottom: 15 },
  catName: { fontSize: 16, fontWeight: 'bold', color: '#181725', textAlign: 'center' },
  bottomMenu: { position: 'absolute', bottom: 0, width: '100%', height: 90, backgroundColor: '#FFF', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F2F3F2', paddingBottom: 20 },
  menuItem: { alignItems: 'center' },
  txtMenu: { fontSize: 12, marginTop: 4, fontWeight: '600' }
});

export default ExploreScreen;