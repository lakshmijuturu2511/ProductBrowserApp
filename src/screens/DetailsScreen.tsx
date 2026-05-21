import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';

const DetailsScreen = ({route}: any) => {
  const {product} = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{uri: product.thumbnail}} style={styles.image} />

      <Text style={styles.title}>{product.title}</Text>

      <Text style={styles.price}>${product.price}</Text>

      <Text style={styles.description}>
        {product.description}
      </Text>
    </ScrollView>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  image: {
    width: '100%',
    height: 300,
    borderRadius: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
  },

  price: {
    fontSize: 22,
    color: 'green',
    marginTop: 10,
    fontWeight: 'bold',
  },

  description: {
    fontSize: 16,
    marginTop: 15,
    lineHeight: 24,
    color: '#444',
  },
});