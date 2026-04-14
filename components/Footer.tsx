import { View, Text, StyleSheet, Pressable, Linking, Platform, useWindowDimensions } from 'react-native';
import { Colors, Layout } from '@/constants/colors';

function openLink(url: string) {
  if (Platform.OS === 'web') {
    window.open(url, '_blank', 'noopener');
  } else {
    Linking.openURL(url);
  }
}

export default function Footer() {
  const { width } = useWindowDimensions();
  const compact = width < 700;

  return (
    <View style={styles.footer}>
      <View style={[styles.container, { maxWidth: Layout.maxWidth }]}>
        <View style={[styles.links, compact && { flexDirection: 'column', gap: 8 }]}>
          <Pressable onPress={() => openLink('mailto:utbigmac41@gmail.com')}>
            <Text style={styles.link}>utbigmac41@gmail.com</Text>
          </Pressable>
          <Pressable onPress={() => openLink('https://github.com/mickidymick')}>
            <Text style={styles.link}>GitHub</Text>
          </Pressable>
          <Pressable onPress={() => openLink('https://gitlab.com/mickidymick')}>
            <Text style={styles.link}>GitLab</Text>
          </Pressable>
          <Pressable onPress={() => openLink('https://linkedin.com/in/jeffmcmichael')}>
            <Text style={styles.link}>LinkedIn</Text>
          </Pressable>
        </View>
        <Text style={styles.copyright}>J. Zach McMichael · {new Date().getFullYear()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#0f172a',
    paddingVertical: 32,
    marginTop: 'auto' as any,
  },
  container: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  links: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  link: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#94a3b8',
  },
  copyright: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#64748b',
    textAlign: 'center',
  },
});
