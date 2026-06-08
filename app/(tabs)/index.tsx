import { ScrollView, View, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function SectionTitle({ label }: { label: string }) {
  return (
    <View className="mb-4 mt-8">
      <Text className="font-poppins-bold text-caption tracking-widest text-brand-purple uppercase">
        {label}
      </Text>
      <View className="divider mt-2" />
    </View>
  );
}

function ColorSwatch({ hex, name }: { hex: string; name: string }) {
  return (
    <View className="items-center mr-3 mb-4">
      <View
        className="w-14 h-14 rounded-2xl border border-neutral-border"
        style={{ backgroundColor: hex }}
      />
      <Text className="font-poppins text-caption text-neutral-primary mt-1 text-center w-16" numberOfLines={1}>
        {name}
      </Text>
      <Text className="font-poppins text-caption text-neutral-secondary text-center">
        {hex}
      </Text>
    </View>
  );
}

export default function DesignSystemScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mt-6 mb-2">
          <Text className="heading--h1">Design System</Text>
          <Text className="body--md mt-1">Lingua · Visual Language Reference</Text>
        </View>

        {/* ── COLORS ─────────────────────────────── */}
        <SectionTitle label="Colors · Primary" />
        <View className="flex-row flex-wrap">
          <ColorSwatch hex="#6C4EF5" name="Purple" />
          <ColorSwatch hex="#5B3BF6" name="Deep Purple" />
          <ColorSwatch hex="#4D88FF" name="Blue" />
          <ColorSwatch hex="#21C168" name="Green" />
        </View>

        <SectionTitle label="Colors · Semantic" />
        <View className="flex-row flex-wrap">
          <ColorSwatch hex="#21C168" name="Success" />
          <ColorSwatch hex="#FFCB00" name="Warning" />
          <ColorSwatch hex="#FF8A00" name="Streak" />
          <ColorSwatch hex="#FF4D4F" name="Error" />
          <ColorSwatch hex="#4D88FF" name="Info" />
        </View>

        <SectionTitle label="Colors · Neutrals" />
        <View className="flex-row flex-wrap">
          <ColorSwatch hex="#001132" name="Primary" />
          <ColorSwatch hex="#6B7280" name="Secondary" />
          <ColorSwatch hex="#E5E7EB" name="Border" />
          <ColorSwatch hex="#F6F7FB" name="Surface" />
          <ColorSwatch hex="#FFFFFF" name="Background" />
        </View>

        {/* ── TYPOGRAPHY ──────────────────────────── */}
        <SectionTitle label="Typography · Poppins" />

        <View className="gap-4">
          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">H1 · 32px Bold · Screen Title</Text>
            <Text className="heading--h1">Hello, Lingua!</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">H2 · 24px SemiBold · Section Title</Text>
            <Text className="heading--h2">Choose a Language</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">H3 · 20px SemiBold · Card Title</Text>
            <Text className="heading--h3">Spanish Basics</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">H4 · 16px Medium · Subheading</Text>
            <Text className="heading--h4">Lesson 1: Greetings</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">Body Large · 16px Regular</Text>
            <Text className="body--lg">Learn Spanish in just 5 minutes a day.</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">Body Medium · 14px Regular</Text>
            <Text className="body--md">Practice vocabulary, grammar, and pronunciation with our AI tutor.</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">Body Small · 13px Regular</Text>
            <Text className="body--sm">Complete daily lessons to maintain your streak.</Text>
          </View>

          <View className="card--surface">
            <Text className="body--caption text-neutral-secondary mb-1">Caption · 11px Regular</Text>
            <Text className="body--caption">Last practiced 2 hours ago</Text>
          </View>
        </View>

        {/* ── BUTTONS ─────────────────────────────── */}
        <SectionTitle label="Buttons" />

        <View className="gap-3">
          <View className="btn--primary">
            <Text className="btn__label text-white">Start Learning</Text>
          </View>

          <View className="btn--secondary">
            <Text className="btn__label text-neutral-primary">Continue Later</Text>
          </View>

          <View className="btn--outline">
            <Text className="btn__label text-brand-purple">View All Lessons</Text>
          </View>

          <View className="btn--success">
            <Text className="btn__label text-white">Lesson Complete!</Text>
          </View>

          <View className="btn--danger">
            <Text className="btn__label text-white">Reset Progress</Text>
          </View>

          <View className="btn--ghost">
            <Text className="btn__label text-neutral-secondary">Skip for Now</Text>
          </View>
        </View>

        {/* ── BADGES ──────────────────────────────── */}
        <SectionTitle label="Badges" />

        <View className="flex-row flex-wrap gap-2">
          <View className="badge--success">
            <Text className="badge__label">Correct</Text>
          </View>
          <View className="badge--warning">
            <Text className="badge__label text-neutral-primary">Almost!</Text>
          </View>
          <View className="badge--error">
            <Text className="badge__label">Wrong</Text>
          </View>
          <View className="badge--info">
            <Text className="badge__label">Hint</Text>
          </View>
          <View className="badge--streak">
            <Text className="badge__label">🔥 Streak</Text>
          </View>
          <View className="badge--brand">
            <Text className="badge__label">New</Text>
          </View>
        </View>

        {/* ── XP & STREAK CHIPS ───────────────────── */}
        <SectionTitle label="Chips" />

        <View className="flex-row gap-3">
          <View className="xp-chip">
            <Text className="xp-chip__label">⚡ 120 XP</Text>
          </View>
          <View className="streak-chip">
            <Text className="streak-chip__label">🔥 7 days</Text>
          </View>
        </View>

        {/* ── CARDS ───────────────────────────────── */}
        <SectionTitle label="Cards" />

        <View className="gap-3">
          <View className="card--elevated">
            <Text className="card__title">Spanish</Text>
            <Text className="card__subtitle">Intermediate · 14 lessons</Text>
          </View>

          <View className="card--surface">
            <Text className="card__title">French</Text>
            <Text className="card__subtitle">Beginner · 8 lessons</Text>
          </View>
        </View>

        {/* ── PROGRESS BARS ───────────────────────── */}
        <SectionTitle label="Progress Bars" />

        <View className="gap-4">
          <View>
            <Text className="body--sm mb-2">Primary (75%)</Text>
            <View className="progress">
              <View className="progress__fill--primary" style={{ width: '75%' }} />
            </View>
          </View>

          <View>
            <Text className="body--sm mb-2">Success (50%)</Text>
            <View className="progress">
              <View className="progress__fill--success" style={{ width: '50%' }} />
            </View>
          </View>

          <View>
            <Text className="body--sm mb-2">Streak (90%)</Text>
            <View className="progress">
              <View className="progress__fill--streak" style={{ width: '90%' }} />
            </View>
          </View>
        </View>

        {/* ── INPUTS ──────────────────────────────── */}
        <SectionTitle label="Inputs" />

        <View className="gap-4">
          <View>
            <Text className="input__label">Default</Text>
            <TextInput
              className="input"
              placeholder="Type your answer..."
              placeholderTextColor="#6B7280"
            />
          </View>

          <View>
            <Text className="input__label">Focused (brand border)</Text>
            <TextInput
              className="input input--focused"
              placeholder="¿Cómo te llamas?"
              placeholderTextColor="#6B7280"
            />
            <Text className="input__hint">Type the Spanish phrase you hear</Text>
          </View>

          <View>
            <Text className="input__label">Error state</Text>
            <TextInput
              className="input input--error"
              placeholder="Incorrect answer"
              placeholderTextColor="#FF4D4F"
            />
            <Text className="input__error-text">That's not quite right. Try again!</Text>
          </View>
        </View>

        {/* ── AVATARS ─────────────────────────────── */}
        <SectionTitle label="Avatars" />

        <View className="flex-row items-end gap-4">
          <View>
            <Text className="body--caption text-center mb-1">SM</Text>
            <View className="avatar--sm bg-brand-purple items-center justify-center">
              <Text className="font-poppins-bold text-caption text-white">H</Text>
            </View>
          </View>
          <View>
            <Text className="body--caption text-center mb-1">MD</Text>
            <View className="avatar--md bg-brand-purple items-center justify-center">
              <Text className="font-poppins-bold text-body-md text-white">H</Text>
            </View>
          </View>
          <View>
            <Text className="body--caption text-center mb-1">LG</Text>
            <View className="avatar--lg bg-brand-purple items-center justify-center">
              <Text className="font-poppins-bold text-h4 text-white">H</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
