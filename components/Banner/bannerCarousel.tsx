import React, { useState } from "react";
import { Image, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { styles } from "./style";

export default function BannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const data = [
    { id: "1", image: require("@/assets/images/banner/banner0.png") },
    { id: "2", image: require("@/assets/images/banner/banner1.png") },
    { id: "3", image: require("@/assets/images/banner/banner2.png") },
    { id: "4", image: require("@/assets/images/banner/banner3.png") },
  ];

  return (
    <View 
      style={styles.container} 
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      {containerWidth > 0 && (
        <Carousel
          key={containerWidth}
          loop
          autoPlay
          autoPlayInterval={4000}
          width={containerWidth * 0.9} 
          height={160}
          data={data}
          onSnapToItem={(index) => setActiveIndex(index)}
          mode="parallax"
          modeConfig={{
            parallaxScrollingScale: 0.9,
            parallaxScrollingOffset: 50,
          }}
          renderItem={({ item }) => (
            <View style={styles.itemContainer}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode="cover"
              />
            </View>
          )}
        />
      )}

      <View style={styles.paginationContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              activeIndex === index && styles.dotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}