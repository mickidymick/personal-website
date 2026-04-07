import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Colors, Layout } from '@/constants/colors';
import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'VMem', path: '/vmem' },
  { label: 'yed', path: '/yed' },
  { label: 'Publications', path: '/publications' },
];

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const compact = width < 700;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={styles.outer}>
      <View style={[styles.inner, { maxWidth: Layout.maxWidth }]}>
        <Pressable onPress={() => router.push('/')} style={styles.brand}>
          <Text style={styles.brandText}>ZM</Text>
        </Pressable>

        {compact ? (
          <>
            <Pressable onPress={() => setMenuOpen(!menuOpen)} style={styles.hamburger}>
              <Text style={styles.hamburgerText}>{menuOpen ? '\u2715' : '\u2630'}</Text>
            </Pressable>
            {menuOpen && (
              <View style={styles.mobileMenu}>
                {NAV_ITEMS.map((item) => (
                  <Pressable
                    key={item.path}
                    onPress={() => { router.push(item.path as any); setMenuOpen(false); }}
                    style={styles.mobileItem}
                  >
                    <Text style={[
                      styles.mobileItemText,
                      pathname === item.path && styles.activeText,
                    ]}>
                      {item.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          </>
        ) : (
          <View style={styles.links}>
            {NAV_ITEMS.map((item) => (
              <Pressable
                key={item.path}
                onPress={() => router.push(item.path as any)}
              >
                {({ hovered }: any) => (
                  <View style={styles.navItem}>
                    <Text style={[
                      styles.navText,
                      pathname === item.path && styles.activeText,
                      hovered && styles.hoverText,
                    ]}>
                      {item.label}
                    </Text>
                    {pathname === item.path && <View style={styles.activeBar} />}
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    position: 'sticky' as any,
    top: 0,
    zIndex: 100,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 24,
    height: 56,
  },
  brand: {
    backgroundColor: Colors.primary,
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    color: '#fff',
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
  links: {
    flexDirection: 'row',
    gap: 32,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.textSecondary,
  },
  activeText: {
    color: Colors.primary,
  },
  hoverText: {
    color: Colors.text,
  },
  activeBar: {
    height: 2,
    width: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 1,
    marginTop: 2,
  },
  hamburger: {
    padding: 8,
  },
  hamburgerText: {
    fontSize: 22,
    color: Colors.text,
  },
  mobileMenu: {
    position: 'absolute',
    top: 56,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: 8,
    zIndex: 101,
  },
  mobileItem: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  mobileItemText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.textSecondary,
  },
});
