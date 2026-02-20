import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Car, Briefcase, CalendarCheck, Phone, Sun, Moon } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import Colors from '@/constants/Colors';
import { FONT_HEADER, FONT_BODY } from '@/constants/Fonts';

const MLN_LOGO = require('../../assets/images/mln-logo.png');

function TabBarIcon({
  Icon,
  color,
  focused,
}: {
  Icon: React.ComponentType<{ size: number; color: string }>;
  color: string;
  focused: boolean;
}) {
  return <Icon size={22} color={color} />;
}

function HeaderRight() {
  const { theme, toggleTheme } = useTheme();
  const colors = Colors[theme];
  return (
    <Pressable
      onPress={toggleTheme}
      style={({ pressed }) => ({ padding: 8, opacity: pressed ? 0.7 : 1 })}
      accessibilityLabel="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={22} color={colors.text} />
      ) : (
        <Moon size={22} color={colors.text} />
      )}
    </Pressable>
  );
}

function HeaderTitle() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Image
        source={MLN_LOGO}
        style={{ height: 32, width: 32, resizeMode: 'contain', tintColor: colors.text }}
        accessibilityLabel="Miami Limo Network"
      />
      <Text style={{ fontFamily: FONT_HEADER, fontSize: 18, color: colors.text }}>
        Miami Limo Network
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabIconDefault,
        tabBarLabelStyle: { fontFamily: FONT_BODY, fontSize: 10 },
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          paddingTop: 8,
        },
        headerStyle: { backgroundColor: colors.card, borderBottomColor: colors.border },
        headerTintColor: colors.text,
        headerTitle: () => <HeaderTitle />,
        headerRight: () => <HeaderRight />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => <TabBarIcon Icon={Home} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="fleet"
        options={{
          title: 'Fleet',
          tabBarIcon: ({ color, focused }) => <TabBarIcon Icon={Car} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          title: 'Services',
          tabBarIcon: ({ color, focused }) => <TabBarIcon Icon={Briefcase} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="book"
        options={{
          title: 'Book',
          tabBarIcon: ({ color, focused }) => <TabBarIcon Icon={CalendarCheck} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Contact',
          tabBarIcon: ({ color, focused }) => <TabBarIcon Icon={Phone} color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
