import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { images } from '@/constants/images';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View className="flex-1 px-6">

        {/* Logo row */}
        <TouchableOpacity
          className="flex-row items-center justify-center gap-2 mt-4"
          onPress={() => router.push('/(tabs)')}
          activeOpacity={0.7}
        >
          <Image source={images.mascotLogo} style={styles.logoImage} resizeMode="contain" />
          <Text className="font-poppins-bold text-h3 text-neutral-primary">muolingo</Text>
        </TouchableOpacity>

        {/* Headline */}
        <View className="mt-8">
          <Text className="font-poppins-bold text-h1 text-neutral-primary">Your AI language</Text>
          <Text className="font-poppins-bold text-h1 text-brand-purple">teacher.</Text>
        </View>

        {/* Subtitle */}
        <Text className="body--md mt-3 leading-6">
          Real conversations, personalized{'\n'}lessons, anytime, anywhere.
        </Text>

        {/* Mascot + speech bubbles */}
        <View style={styles.mascotContainer}>
          <Image source={images.mascotWelcome} style={styles.mascotImage} resizeMode="contain" />

          <View style={[styles.bubble, styles.bubbleHello]}>
            <Text style={styles.bubbleText}>Hello!</Text>
          </View>

          <View style={[styles.bubble, styles.bubbleHola]}>
            <Text style={[styles.bubbleText, styles.bubbleTextLg]}>¡Hola!</Text>
          </View>

          <View style={[styles.bubble, styles.bubbleChinese]}>
            <Text style={[styles.bubbleText, styles.bubbleTextChinese]}>你好!</Text>
          </View>
        </View>

      </View>

      {/* Get Started button */}
      <View className="px-6 pb-6">
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.replace('/(tabs)')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaLabel}>Get Started</Text>
          <Text style={styles.ctaArrow}>›</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  logoImage: {
    width: 40,
    height: 40,
  },
  mascotContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0,
    position: 'relative',
  },
  mascotImage: {
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_WIDTH * 0.95,
  },
  bubble: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  bubbleHello: {
    left: 4,
    bottom: '26%',
  },
  bubbleHola: {
    right: 4,
    top: '6%',
  },
  bubbleChinese: {
    right: 16,
    bottom: '36%',
  },
  bubbleText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#001132',
  },
  bubbleTextLg: {
    fontSize: 20,
  },
  bubbleTextChinese: {
    color: '#FF4D4F',
  },
  ctaButton: {
    backgroundColor: '#6C4EF5',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  ctaLabel: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  ctaArrow: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    color: '#FFFFFF',
    lineHeight: 24,
  },
});
