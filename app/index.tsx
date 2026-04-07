import { ScrollView, View, Text, Image, StyleSheet, Pressable, Linking, Platform, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Layout } from '@/constants/colors';

function openLink(url: string) {
  if (Platform.OS === 'web') {
    window.open(url, '_blank', 'noopener');
  } else {
    Linking.openURL(url);
  }
}

function LinkBtn({ href, children, variant = 'outline' }: { href: string; children: string; variant?: 'primary' | 'outline' }) {
  return (
    <Pressable
      onPress={() => openLink(href)}
      style={({ hovered }: any) => [
        styles.linkBtn,
        variant === 'primary' ? styles.linkBtnPrimary : styles.linkBtnOutline,
        hovered && (variant === 'primary' ? styles.linkBtnPrimaryHover : styles.linkBtnOutlineHover),
      ]}
    >
      <Text style={[styles.linkBtnText, variant === 'primary' ? { color: '#fff' } : { color: Colors.primary }]}>
        {children}
      </Text>
    </Pressable>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ProjectCard({ title, tagline, description, tech, onPress }: {
  title: string; tagline: string; description: string; tech: string[]; onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ hovered }: any) => [styles.projectCard, hovered && styles.projectCardHover]}>
      <Text style={styles.projectTitle}>{title}</Text>
      <Text style={styles.projectTagline}>{tagline}</Text>
      <Text style={styles.projectDesc}>{description}</Text>
      <View style={styles.techRow}>
        {tech.map(t => (
          <View key={t} style={styles.techChip}>
            <Text style={styles.techChipText}>{t}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.readMore}>Learn more &rarr;</Text>
    </Pressable>
  );
}

function PubRow({ title, venue, doi }: { title: string; venue: string; doi: string }) {
  return (
    <Pressable onPress={() => openLink(doi)} style={({ hovered }: any) => [styles.pubRow, hovered && styles.pubRowHover]}>
      <Text style={styles.pubTitle}>{title}</Text>
      <Text style={styles.pubVenue}>{venue}</Text>
    </Pressable>
  );
}

export default function LandingPage() {
  const { width } = useWindowDimensions();
  const compact = width < 700;
  const router = useRouter();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      {/* ---- Hero ---- */}
      <View style={styles.hero}>
        <View style={[styles.container, styles.heroInner, compact && { flexDirection: 'column-reverse', paddingVertical: 48 }, !compact && { paddingVertical: 80 }]}>
          <View style={[styles.heroText, compact && { alignItems: 'center' }]}>
            <Text style={[styles.heroName, compact && { fontSize: 36, textAlign: 'center' }]}>J. Zach McMichael</Text>
            <Text style={[styles.heroTagline, compact && { textAlign: 'center' }]}>
              Systems researcher building tools that give applications direct control over physical memory.
            </Text>

            <View style={[styles.btnRow, compact && { justifyContent: 'center' }]}>
              <LinkBtn href="https://github.com/mickidymick" variant="outline">GitHub</LinkBtn>
              <LinkBtn href="https://gitlab.com/mickidymick" variant="outline">GitLab</LinkBtn>
              <LinkBtn href="https://linkedin.com/in/jeffmcmichael" variant="outline">LinkedIn</LinkBtn>
              <LinkBtn href="mailto:utbigmac41@gmail.com" variant="outline">Email</LinkBtn>
            </View>

            <View style={[styles.btnRow, { marginTop: 12 }, compact && { justifyContent: 'center' }]}>
              <LinkBtn href="/resume.pdf" variant="primary">Resume (PDF)</LinkBtn>
              <LinkBtn href="/cv.pdf" variant="primary">CV (PDF)</LinkBtn>
            </View>
          </View>

          <View style={[styles.heroImageWrap, compact && { marginBottom: 24 }]}>
            <Image
              source={{ uri: '/hero.jpg' }}
              style={[styles.heroImage, compact && { width: 180, height: 180, borderRadius: 90 }]}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>

      {/* ---- At a Glance ---- */}
      <View style={styles.container}>
        <View style={[styles.statsRow, compact && { flexDirection: 'column' }]}>
          <StatCard value="800x" label="Faster memory remapping with VMem" />
          <StatCard value="3" label="ACM publications" />
          <StatCard value="60K+" label="Lines of C in yed ecosystem" />
          <StatCard value="4 yrs" label="USAF veteran" />
        </View>
      </View>

      {/* ---- About ---- */}
      <View style={styles.container}>
        <Text style={styles.aboutText}>
          PhD candidate at UT-Knoxville and incoming ORNL research intern. I build userspace runtimes and kernel mechanisms that let applications manage their own physical memory across DRAM, NVRAM, HBM, and CXL. Before grad school, I spent four years as an avionics technician in the Air Force. I also co-maintain a terminal text editor with a plugin ecosystem of 60K+ lines of C.
        </Text>
      </View>

      {/* ---- Projects ---- */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Projects</Text>
        <View style={[styles.projectsGrid, compact && { flexDirection: 'column' }]}>
          <ProjectCard
            title="VMem"
            tagline="Application-controlled physical memory"
            description="A Linux userspace runtime that gives applications direct control over page fault handling, memory recycling, and data migration across heterogeneous memory types - without kernel modifications."
            tech={['C', 'Linux Kernel', 'userfaultfd', 'NUMA', 'CXL']}
            onPress={() => router.push('/vmem')}
          />
          <ProjectCard
            title="yed"
            tagline="Your Editor"
            description="A fast, dependency-free, plugin-based terminal text editor. 106 GitHub stars, 17 releases, and a plugin package manager powering 20+ community plugins."
            tech={['C', 'Plugin Architecture', 'LSP', 'Terminal UI']}
            onPress={() => router.push('/yed')}
          />
        </View>
      </View>

      {/* ---- Publications ---- */}
      <View style={styles.container}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Publications</Text>
          <Pressable onPress={() => router.push('/publications')}>
            {({ hovered }: any) => (
              <Text style={[styles.viewAll, hovered && styles.viewAllHover]}>View all &rarr;</Text>
            )}
          </Pressable>
        </View>
        <PubRow
          title="VMem: Enabling Application Management of Physical Memory Resources"
          venue="MEMSYS '25 (First Author)"
          doi="https://doi.org/10.1145/3767110.3767116"
        />
        <PubRow
          title="Flexible and Effective Object Tiering for Heterogeneous Memory Systems"
          venue="ISMM '23 / ACM TACO '25"
          doi="https://doi.org/10.1145/3591195.3595277"
        />
      </View>

      {/* ---- Footer ---- */}
      <View style={styles.footer}>
        <View style={[styles.container, { marginBottom: 0 }]}>
          <View style={[styles.footerLinks, compact && { flexDirection: 'column', gap: 8 }]}>
            <Pressable onPress={() => openLink('mailto:utbigmac41@gmail.com')}>
              <Text style={styles.footerLink}>utbigmac41@gmail.com</Text>
            </Pressable>
            <Pressable onPress={() => openLink('https://github.com/mickidymick')}>
              <Text style={styles.footerLink}>GitHub</Text>
            </Pressable>
            <Pressable onPress={() => openLink('https://gitlab.com/mickidymick')}>
              <Text style={styles.footerLink}>GitLab</Text>
            </Pressable>
            <Pressable onPress={() => openLink('https://linkedin.com/in/jeffmcmichael')}>
              <Text style={styles.footerLink}>LinkedIn</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1 },

  container: {
    width: '100%',
    maxWidth: Layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
    marginBottom: Layout.sectionGap,
  },

  // Hero
  hero: {
    backgroundColor: '#0f172a',
    marginBottom: Layout.sectionGap,
  },
  heroInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 40,
  },
  heroText: {
    flex: 1,
  },
  heroImageWrap: {
    alignItems: 'center',
  },
  heroImage: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 3,
    borderColor: 'rgba(148,163,184,0.3)',
  },
  heroName: {
    fontSize: 52,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  heroTagline: {
    fontSize: 20,
    fontFamily: 'Inter_400Regular',
    color: '#94a3b8',
    lineHeight: 30,
    marginBottom: 32,
    maxWidth: 600,
  },

  // Buttons
  btnRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  linkBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  linkBtnPrimary: { backgroundColor: Colors.primary },
  linkBtnPrimaryHover: { opacity: 0.85 },
  linkBtnOutline: {
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.4)',
  },
  linkBtnOutlineHover: {
    borderColor: '#fff',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  linkBtnText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
  },

  // Stats
  statsRow: { flexDirection: 'row', gap: 16 },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  // About
  aboutText: {
    fontSize: 17,
    lineHeight: 28,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  },

  // Section
  sectionTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  viewAll: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
  },
  viewAllHover: {
    textDecorationLine: 'underline',
  },

  // Projects
  projectsGrid: { flexDirection: 'row', gap: 20 },
  projectCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 24,
  },
  projectCardHover: {
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  projectTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 4,
  },
  projectTagline: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
    marginBottom: 10,
  },
  projectDesc: {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    marginBottom: 14,
  },
  techRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  techChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
  },
  techChipText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
  },
  readMore: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
  },

  // Publications
  pubRow: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 20,
    marginBottom: 12,
  },
  pubRowHover: {
    borderColor: Colors.primary,
  },
  pubTitle: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.text,
    marginBottom: 4,
  },
  pubVenue: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  },

  // Footer
  footer: {
    backgroundColor: '#0f172a',
    paddingVertical: 32,
    marginTop: 'auto' as any,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    flexWrap: 'wrap',
  },
  footerLink: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#94a3b8',
  },
});
