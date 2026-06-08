import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="font-poppins-bold text-h1 text-neutral-primary">muolingo</Text>
        <TouchableOpacity
          className="btn--primary mt-8 w-full"
          onPress={() => router.push('/onboarding')}
          activeOpacity={0.85}
        >
          <Text className="btn__label text-white">Start App</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
