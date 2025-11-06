import React, { useState } from 'react';
import { View, Image, StyleSheet, StatusBar, TouchableWithoutFeedback, ImageSourcePropType } from 'react-native';
import { registerRootComponent } from 'expo';

import { Asset } from 'expo-asset';

const img1 = Asset.fromModule(require('@/assets/images/Anela_fall25_ADP_0431_bw.jpg')).uri;
const img2 = Asset.fromModule(require('@/assets/images/Anela_fall25_ADP_0471.jpg')).uri;
const img3 = Asset.fromModule(require('@/assets/images/Anela_fall25_ADP_0484_bw.jpg')).uri;

const images: ImageSourcePropType[] = [
  { uri: img1 },
  { uri: img2 },
  { uri: img3 },
];

function App() {
  const [index, setIndex] = useState(0);
  const nextImage = () => {
    setIndex((i) => (i + 1) % images.length);
  };

  return (
    <TouchableWithoutFeedback onPress={nextImage}>
      <View style={styles.container}>
        <StatusBar hidden />
        <Image source={images[index]} style={styles.image} resizeMode="cover" />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

registerRootComponent(App);