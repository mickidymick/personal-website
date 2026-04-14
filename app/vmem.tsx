import { ScrollView, View, Text, Image, StyleSheet, Pressable, Linking, Platform, useWindowDimensions } from 'react-native';
import { Stack } from 'expo-router';
import { Colors, Layout } from '@/constants/colors';
import Footer from '@/components/Footer';

function openLink(url: string) {
  if (Platform.OS === 'web') {
    window.open(url, '_blank', 'noopener');
  } else {
    Linking.openURL(url);
  }
}

function Link({ href, children }: { href: string; children: string }) {
  return (
    <Pressable onPress={() => openLink(href)}>
      {({ hovered }: any) => (
        <Text style={[styles.link, hovered && styles.linkHover]}>{children}</Text>
      )}
    </Pressable>
  );
}

function LinkBtn({ href, children, variant = 'primary' }: { href: string; children: string; variant?: 'primary' | 'outline' }) {
  return (
    <Pressable
      onPress={() => openLink(href)}
      style={({ hovered }: any) => [
        styles.btn,
        variant === 'primary' ? styles.btnPrimary : styles.btnOutline,
        hovered && { opacity: 0.85 },
      ]}
    >
      <Text style={[styles.btnText, variant === 'outline' && { color: Colors.primary }]}>{children}</Text>
    </Pressable>
  );
}

function ResultCard({ value, label, detail }: { value: string; label: string; detail: string }) {
  return (
    <View style={styles.resultCard}>
      <Text style={styles.resultValue}>{value}</Text>
      <Text style={styles.resultLabel}>{label}</Text>
      <Text style={styles.resultDetail}>{detail}</Text>
    </View>
  );
}

export default function VMemPage() {
  const { width } = useWindowDimensions();
  const compact = width < 700;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      <Stack.Screen options={{ title: 'VMem - J. Zach McMichael' }} />
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.container, { paddingVertical: compact ? 40 : 64 }]}>
          <Text style={styles.label}>Research Project · Published MEMSYS '25</Text>
          <Text style={[styles.title, compact && { fontSize: 32 }]}>VMem</Text>
          <Text style={styles.subtitle}>
            A Linux userspace runtime that lets applications manage physical memory directly — no kernel patches, no custom hardware.
          </Text>
          <Text style={styles.coauthors}>
            With Jacob Malloy, Brandon Kammerdiener, Michael R. Jantz (UTK) · Terry Jones (ORNL) · Kshitij A. Doshi (Intel)
          </Text>
          <View style={[styles.btnRow, compact && { flexDirection: 'column' }]}>
            <LinkBtn href="https://gitlab.com/corsys/vmem">Source Code (GitLab)</LinkBtn>
            <LinkBtn href="https://doi.org/10.1145/3767110.3767116" variant="outline">Read the Paper (DOI)</LinkBtn>
            <LinkBtn href="/papers/2025_MEMSYS.pdf" variant="outline">Paper PDF</LinkBtn>
          </View>
        </View>
      </View>

      {/* Problem */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>The Problem</Text>
        <Text style={styles.body}>
          Modern systems increasingly mix memory types — DRAM, NVRAM, HBM, CXL — each with different bandwidth, latency, and capacity. But Linux manages all of it through a single opaque subsystem. Applications have no say in which tier their data lives on, when pages migrate, or how faults are resolved, so the OS makes placement decisions blind to application semantics.
        </Text>
      </View>

      {/* Architecture Diagram */}
      <View style={styles.container}>
        <View style={styles.figureCard}>
          <Image
            source={{ uri: '/images/vmem_architecture.png' }}
            style={styles.figureImage}
            resizeMode="contain"
          />
          <Text style={styles.figureCaption}>
            Design overview of the VMem framework. The runtime intercepts page faults via userfaultfd and routes pages across high-performance RAM and conventional DRAM tiers without kernel modifications. (From McMichael et al., MEMSYS '25.)
          </Text>
        </View>
      </View>

      {/* Solution */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>The Solution</Text>
        <Text style={styles.body}>
          VMem is a Linux userspace runtime that delegates physical memory management to application software. It lets applications directly control:
        </Text>
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>{'\u2022'}</Text>
            <Text style={styles.featureText}>
              <Text style={styles.bold}>Page fault handling</Text> - Applications define custom fault handlers that decide which physical memory tier to allocate from and how to initialize pages.
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>{'\u2022'}</Text>
            <Text style={styles.featureText}>
              <Text style={styles.bold}>Memory recycling</Text> - Applications implement their own page reclamation policies rather than relying on the kernel's LRU-based approach.
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>{'\u2022'}</Text>
            <Text style={styles.featureText}>
              <Text style={styles.bold}>Data migration</Text> - Applications can move data between memory tiers (DRAM, NVRAM, CXL) with dramatically lower overhead than kernel-based migration.
            </Text>
          </View>
        </View>
        <Text style={[styles.body, { marginTop: 12 }]}>
          Critically, VMem requires <Text style={styles.bold}>no kernel modifications and no custom hardware</Text>. It works on stock Linux using existing interfaces (userfaultfd, mmap, madvise) composed in novel ways to achieve application-level memory control.
        </Text>
      </View>

      {/* Performance Graph */}
      <View style={styles.container}>
        <View style={styles.figureCard}>
          <Image
            source={{ uri: '/images/vmem_throughput.png' }}
            style={styles.figureImageWide}
            resizeMode="contain"
          />
          <Text style={styles.figureCaption}>
            Throughput of memory migration operations with VMem (GB/s, log scale). VMem's page table updates reach up to 800x the throughput of Linux's default mbind-based migration. (From McMichael et al., MEMSYS '25.)
          </Text>
        </View>
      </View>

      {/* Results */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Key Results</Text>
        <View style={[styles.resultsRow, compact && { flexDirection: 'column' }]}>
          <ResultCard
            value="800x"
            label="Faster memory remapping"
            detail="vs. Linux mmap/munmap for write-infrequent mappings"
          />
          <ResultCard
            value="20-295x"
            label="Higher migration throughput"
            detail="Data movement between memory tiers vs. Linux move_pages()"
          />
          <ResultCard
            value="~0%"
            label="Overhead on standard workloads"
            detail="Validated on SPEC CPU 2017 benchmarks"
          />
        </View>
      </View>

      {/* Tech */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Technical Details</Text>
        <View style={styles.techGrid}>
          {[
            { label: 'Language', value: 'C' },
            { label: 'Platform', value: 'Linux (stock kernel)' },
            { label: 'Key APIs', value: 'userfaultfd, mmap, madvise, NUMA APIs' },
            { label: 'Hardware', value: 'Intel Optane, DRAM, HBM, CXL' },
            { label: 'Benchmarks', value: 'SPEC CPU 2017' },
            { label: 'Published', value: 'ACM MEMSYS \'25' },
          ].map(item => (
            <View key={item.label} style={styles.techItem}>
              <Text style={styles.techLabel}>{item.label}</Text>
              <Text style={styles.techValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Related Work */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Related Publications</Text>
        <Text style={[styles.body, { marginBottom: 16 }]}>
          Profile-guided object tiering across DRAM and Intel Optane NVRAM, achieving up to 1.6x speedup over default allocation. This work informed the tiering strategies VMem exposes at the runtime level.
        </Text>
        <View style={styles.relatedPub}>
          <Text style={styles.relatedTitle}>Flexible and Effective Object Tiering for Heterogeneous Memory Systems</Text>
          <Text style={styles.relatedVenue}>ACM TACO '25 · Journal extension</Text>
          <View style={[styles.btnRow, { marginTop: 10 }]}>
            <Link href="https://doi.org/10.1145/3708540">DOI</Link>
          </View>
        </View>
        <View style={[styles.relatedPub, { marginTop: 12 }]}>
          <Text style={styles.relatedTitle}>Flexible and Effective Object Tiering for Heterogeneous Memory Systems</Text>
          <Text style={styles.relatedVenue}>ISMM '23</Text>
          <View style={[styles.btnRow, { marginTop: 10 }]}>
            <Link href="https://doi.org/10.1145/3591195.3595277">DOI</Link>
            <Link href="/papers/2022_ISMM.pdf">PDF</Link>
          </View>
        </View>
      </View>

      {/* CTA */}
      <View style={styles.container}>
        <View style={styles.cta}>
          <Text style={styles.ctaTitle}>Dig in</Text>
          <Text style={styles.ctaBody}>
            VMem is open source. Browse the code, read the paper, or reach out if you want to talk memory systems.
          </Text>
          <View style={[styles.btnRow, compact && { flexDirection: 'column' }]}>
            <LinkBtn href="https://gitlab.com/corsys/vmem">View Source</LinkBtn>
            <LinkBtn href="mailto:utbigmac41@gmail.com" variant="outline">Contact Me</LinkBtn>
          </View>
        </View>
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1, paddingBottom: 64 },

  container: {
    width: '100%',
    maxWidth: Layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
    marginBottom: Layout.sectionGap,
  },

  header: { backgroundColor: '#0f172a', marginBottom: Layout.sectionGap },
  label: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 44,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'Inter_400Regular',
    color: '#94a3b8',
    lineHeight: 28,
    marginBottom: 16,
    maxWidth: 600,
  },
  coauthors: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#64748b',
    lineHeight: 22,
    marginBottom: 28,
    maxWidth: 700,
  },
  figureCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  figureImage: {
    width: '100%',
    maxWidth: 520,
    aspectRatio: 1000 / 980,
    marginBottom: 16,
  },
  figureImageWide: {
    width: '100%',
    maxWidth: 900,
    aspectRatio: 1780 / 820,
    marginBottom: 16,
  },
  figureCaption: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 700,
    fontStyle: 'italic',
  },

  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  },
  bold: { fontFamily: 'Inter_600SemiBold', color: Colors.text },

  link: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: Colors.primary },
  linkHover: { textDecorationLine: 'underline' },

  btnRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  btn: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  btnPrimary: { backgroundColor: Colors.primary },
  btnOutline: { borderWidth: 1, borderColor: Colors.border },
  btnText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#fff' },

  // Features
  featureList: { marginTop: 16, gap: 12 },
  featureItem: { flexDirection: 'row', gap: 10 },
  featureIcon: { fontSize: 16, color: Colors.primary, lineHeight: 26, fontFamily: 'Inter_700Bold' },
  featureText: { flex: 1, fontSize: 16, lineHeight: 26, fontFamily: 'Inter_400Regular', color: Colors.textSecondary },

  // Results
  resultsRow: { flexDirection: 'row', gap: 16 },
  resultCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  resultValue: { fontSize: 32, fontFamily: 'Inter_700Bold', color: Colors.primary, marginBottom: 4 },
  resultLabel: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: Colors.text, marginBottom: 6, textAlign: 'center' },
  resultDetail: { fontSize: 13, fontFamily: 'Inter_400Regular', color: Colors.textSecondary, textAlign: 'center' },

  // Tech
  techGrid: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 24,
    gap: 16,
  },
  techItem: { flexDirection: 'row', gap: 12 },
  techLabel: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: Colors.text, width: 100 },
  techValue: { fontSize: 14, fontFamily: 'Inter_400Regular', color: Colors.textSecondary, flex: 1 },

  // Related
  relatedPub: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 24,
  },
  relatedTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: Colors.text, marginBottom: 4 },
  relatedVenue: { fontSize: 14, fontFamily: 'Inter_400Regular', fontStyle: 'italic', color: Colors.textSecondary },

  // CTA
  cta: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  ctaTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#fff', marginBottom: 8 },
  ctaBody: { fontSize: 16, fontFamily: 'Inter_400Regular', color: '#94a3b8', marginBottom: 20, textAlign: 'center' },
});
