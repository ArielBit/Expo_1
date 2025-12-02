import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Image, Platform, StyleSheet } from "react-native";

export default function step1 (){
    return(
       <ParallaxScrollView
         headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
         headerImage={
          <Image
            source={require('@/assets/images/d1.png')}
            style={styles.xlogo}  
           />
          }>
         <ThemedView>
             <ThemedText type="title">Welcome in the Steps 1</ThemedText>
          </ThemedView>

            <ThemedView>
                <ThemedText type="subtitle">Step 1: Try it</ThemedText>
                <ThemedText>
                      Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
                      Press{' '}
                      <ThemedText type="defaultSemiBold">
                         {Platform.select({
                          ios: 'cmd + d',
                          android: 'cmd + m',
                          web: 'F12',
                         })}
                      </ThemedText>{' '}
                      to open developer tools.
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