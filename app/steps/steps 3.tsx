import { Collapsible } from "@/components/Collapsible";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Image, StyleSheet } from "react-native";

export default function step3 (){
    return(
       <ParallaxScrollView
         headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
         headerImage={
          <Image
            source={require('@/assets/images/d3.png')}
            style={styles.xlogo}  
           />
          }>
         <ThemedView>
             <ThemedText type="title">Welcome in the Steps 3</ThemedText>
          </ThemedView>

                      <ThemedView style={styles.stepContainer}>
                        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
                        <ThemedText>
                          {`When you're ready, run `}
                          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
                          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
                          <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
                          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
                        </ThemedText>
                      </ThemedView>
                      
                      <Collapsible title="Entre">
                      <ThemedText type="title">Welcome in Collapsible</ThemedText>
                      <ThemedText>In the Collapsible, there is Me, my Mother, my Sisters and my Father</ThemedText>
                      </Collapsible>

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