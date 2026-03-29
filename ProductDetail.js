import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, Image, TouchableOpacity, 
  ScrollView, Dimensions, StatusBar 
} from 'react-native';
// Sửa lỗi Deprecated: Sử dụng SafeAreaView từ thư viện context
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { 
  ChevronLeft, Share, Heart, Minus, Plus, 
  ChevronRight, Star, ChevronDown 
} from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const ProductDetail = ({ navigation, route }) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavourite, setIsFavourite] = useState(false);

  // Lấy dữ liệu truyền từ HomeScreen sang
  const { name, price, image } = route.params || {
    name: "Naturel Red Apple",
    price: "$4.99",
    image: require('./assets/tao.png')
  };

  return (
    <View style={styles.container}>
      {/* Giúp thanh trạng thái hiển thị tốt trên iPhone có "tai thỏ" hoặc Dynamic Island */}
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* Vùng Ảnh Sản Phẩm */}
        <View style={styles.imageContainer}>
          <SafeAreaView edges={['top']} style={styles.headerAction}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <ChevronLeft color="#181725" size={28} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Share color="#181725" size={24} />
            </TouchableOpacity>
          </SafeAreaView>
          
          <Image source={image} style={styles.productImg} resizeMode="contain" />
          
          <View style={styles.pagination}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Vùng Thông Tin Chi Tiết */}
        <View style={styles.contentSection}>
          <View style={styles.contentPadding}>
            
            <View style={styles.titleRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.txtTitle}>{name}</Text>
                <Text style={styles.txtWeight}>1kg, Price</Text>
              </View>
              <TouchableOpacity onPress={() => setIsFavourite(!isFavourite)}>
                {/* FIX: Đã thay isActive bằng isFavourite */}
                <Heart 
                  color={isFavourite ? "#F3603F" : "#7C7C7C"} 
                  fill={isFavourite ? "#F3603F" : "none"} 
                  size={24} 
                />
              </TouchableOpacity>
            </View>

            <View style={styles.priceQuantityRow}>
              <View style={styles.quantityControl}>
                <TouchableOpacity onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
                  <Minus color={quantity > 1 ? "#53B175" : "#B3B3B3"} size={28} />
                </TouchableOpacity>
                <View style={styles.quantityBox}>
                  <Text style={styles.quantityNum}>{quantity}</Text>
                </View>
                <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                  <Plus color="#53B175" size={28} />
                </TouchableOpacity>
              </View>
              <Text style={styles.txtPrice}>{price}</Text>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.accordionHeader}>
              <Text style={styles.sectionTitle}>Product Detail</Text>
              <ChevronDown color="#181725" size={20} />
            </TouchableOpacity>
            <Text style={styles.description}>
              Apples are nutritious. Apples may be good for weight loss. Apples may be good for your heart. As part of a healthful and varied diet.
            </Text>

            <TouchableOpacity style={styles.accordionHeader}>
              <Text style={styles.sectionTitle}>Nutritions</Text>
              <View style={styles.rowCenter}>
                <View style={styles.tagNutrition}><Text style={styles.txtTag}>100gr</Text></View>
                <ChevronRight color="#181725" size={20} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.accordionHeader, { borderBottomWidth: 0 }]}>
              <Text style={styles.sectionTitle}>Review</Text>
              <View style={styles.rowCenter}>
                <View style={styles.stars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} color="#F3603F" fill="#F3603F" />
                  ))}
                </View>
                <ChevronRight color="#181725" size={20} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnBasket}>
              <Text style={styles.txtBasket}>Add To Basket</Text>
            </TouchableOpacity>
            
            <View style={{ height: 40 }} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  imageContainer: {
    width: width,
    height: height * 0.4,
    backgroundColor: '#F2F3F2',
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerAction: {
    position: 'absolute',
    top: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  iconBtn: { padding: 10 },
  productImg: { width: width * 0.8, height: '60%', marginTop: 20 },
  pagination: { flexDirection: 'row', position: 'absolute', bottom: 30 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#B3B3B3', marginHorizontal: 3 },
  activeDot: { width: 15, backgroundColor: '#53B175' },
  contentSection: { 
    flex: 1, 
    backgroundColor: '#FFF',
    marginTop: -25, 
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 5,
  },
  contentPadding: { paddingHorizontal: 25, paddingTop: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txtTitle: { fontSize: 24, fontWeight: 'bold', color: '#181725' },
  txtWeight: { fontSize: 16, fontWeight: '600', color: '#7C7C7C', marginTop: 5 },
  priceQuantityRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  quantityControl: { flexDirection: 'row', alignItems: 'center' },
  quantityBox: { 
    width: 45, height: 45, borderWidth: 1, borderColor: '#E2E2E2', 
    borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginHorizontal: 15 
  },
  quantityNum: { fontSize: 18, fontWeight: '600' },
  txtPrice: { fontSize: 24, fontWeight: 'bold', color: '#181725' },
  divider: { height: 1, backgroundColor: '#E2E2E2', marginVertical: 20 },
  accordionHeader: { 
    flexDirection: 'row', justifyContent: 'space-between', 
    alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#E2E2E2' 
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#181725' },
  description: { fontSize: 13, color: '#7C7C7C', lineHeight: 20, marginTop: 10 },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  tagNutrition: { backgroundColor: '#EBEBEB', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5, marginRight: 10 },
  txtTag: { fontSize: 10, color: '#7C7C7C', fontWeight: '600' },
  stars: { flexDirection: 'row', marginRight: 10 },
  btnBasket: {
    width: '100%',
    height: 67,
    backgroundColor: '#53B175',
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  txtBasket: { color: '#FFF', fontSize: 18, fontWeight: '600' }
});

export default ProductDetail;
