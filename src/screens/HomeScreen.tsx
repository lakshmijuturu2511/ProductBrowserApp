import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Image,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  AppState,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';

import {
  addFavorite,
  removeFavorite,
  setProducts,
} from '../redux/productSlice';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {getProducts} from '../services/api';

function HomeScreen() {
  const navigation = useNavigation();

  const dispatch = useDispatch();

  const products = useSelector(
    (state: any) => state.products.products,
  );

  const favorites = useSelector(
    (state: any) => state.products.favorites,
  );

  const [loading, setLoading] =
    useState(false);

  const [search, setSearch] =
    useState('');

  const [refreshing, setRefreshing] =
    useState(false);

  const [page, setPage] =
    useState(1);

  const [
    displayedProducts,
    setDisplayedProducts,
  ] = useState<any[]>([]);

  useEffect(() => {
    loadProducts();

    const subscription =
      AppState.addEventListener(
        'change',
        nextAppState => {
          console.log(
            'App State:',
            nextAppState,
          );
        },
      );

    return () => {
      subscription.remove();
    };
  }, []);

  const loadProducts = async (
    currentPage = 1,
  ) => {
    try {
      setLoading(true);

      const limit = 10;

      const skip =
        (currentPage - 1) * limit;

      const data =
        await getProducts(
          limit,
          skip,
        );

      if (currentPage === 1) {
        dispatch(setProducts(data));

        setDisplayedProducts(data);
      } else {
        setDisplayedProducts(prev => [
          ...prev,
          ...data,
        ]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);

    setPage(1);

    await loadProducts(1);

    setRefreshing(false);
  };

  const loadMoreProducts = () => {
    const nextPage = page + 1;

    setPage(nextPage);

    loadProducts(nextPage);
  };

  const filteredProducts =
    displayedProducts.filter(
      (item: any) =>
        item.title
          .toLowerCase()
          .includes(
            search.toLowerCase(),
          ),
    );

  const renderItem = ({item}: any) => {
    const isFavorite =
      favorites.some(
        (fav: any) =>
          fav.id === item.id,
      );

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
  (navigation as any).navigate(
    'Details',
    {
      product: item,
    },
  )
}>
        <Image
          source={{
            uri: item.thumbnail,
          }}
          style={styles.image}
        />

        <Text style={styles.title}>
          {item.title}
        </Text>

        <Text style={styles.price}>
          ${item.price}
        </Text>

        <TouchableOpacity
          style={
            styles.favoriteButton
          }
          onPress={() => {
            if (isFavorite) {
              dispatch(
                removeFavorite(
                  item.id,
                ),
              );
            } else {
              dispatch(
                addFavorite(item),
              );
            }
          }}>
          <Text
            style={
              styles.favoriteText
            }>
            {isFavorite
              ? '❤️ Remove'
              : '🤍 Favorite'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  if (loading && page === 1) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="black"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Product Browser
      </Text>

      <TextInput
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <FlatList
        data={
          search
            ? filteredProducts
            : displayedProducts
        }
        keyExtractor={item =>
          item.id.toString()
        }
        renderItem={renderItem}
        contentContainerStyle={
          styles.list
        }
        showsVerticalScrollIndicator={
          false
        }
        refreshControl={
          <RefreshControl
            refreshing={
              refreshing
            }
            onRefresh={
              onRefresh
            }
          />
        }
        onEndReached={
          loadMoreProducts
        }
        onEndReachedThreshold={
          0.5
        }
        ListFooterComponent={
          loading ? (
            <ActivityIndicator
              size="small"
              color="black"
            />
          ) : null
        }
      />
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10,
  },

  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },

  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    resizeMode: 'cover',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginTop: 5,
  },

  favoriteButton: {
    marginTop: 10,
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 8,
  },

  favoriteText: {
    color: '#fff',
    textAlign: 'center',
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});