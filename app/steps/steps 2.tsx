import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Image, StyleSheet } from "react-native";

export default function step2 (){
    return(
       <ParallaxScrollView
         headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
         headerImage={
          <Image
            source={require('@/assets/images/d2.jpg')}
            style={styles.xlogo}  
           />
          }>
         <ThemedView>
             <ThemedText type="title">Welcome in the Steps 2</ThemedText>
          </ThemedView>

                <ThemedView style={styles.stepContainer}>
                    <ThemedText type="subtitle">Step 2: Explore</ThemedText>
                    <ThemedText>
                      {`Tap the Explore tab to learn more about what's included in this starter app.`}
                    </ThemedText>
                </ThemedView>
       </ParallaxScrollView>
    )
}

const styles = StyleSheet.create({
  xlogo: {
   height: 300,
    width: 1550,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  titleContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  stepContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});