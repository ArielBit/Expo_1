import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useRouter } from 'expo-router';
import { Button, Image, StyleSheet } from 'react-native';

export default function mm(){
    const router = useRouter();
    return(
        <ParallaxScrollView
            headerBackgroundColor={{light:'#A1CEDC',dark:'#1D3D47'}}
            headerImage={
                <Image
                    source={require('@/assets/images/d3.png')}
                    style={styles.xlogo}
                />
            }>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">Welcome in me</ThemedText>
            </ThemedView>
            <ThemedText >
                      <Button
                        title="Go in ppp"
                        onPress={() => router.push('/ppp/shu')}
                      />
                    </ThemedText>
        </ParallaxScrollView>
    )
}

const styles = StyleSheet.create({
    xlogo:{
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


});