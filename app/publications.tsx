import { ScrollView, View, Text, StyleSheet, Pressable, Linking, Platform, useWindowDimensions } from 'react-native';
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

function PubCard({ title, authors, venue, year, abstract, doiUrl, pdfUrl, firstAuthor }: {
  title: string; authors: string; venue: string; year: string; abstract: string;
  doiUrl: string; pdfUrl?: string; firstAuthor?: boolean;
}) {
  return (
    <View style={styles.pubCard}>
      {firstAuthor && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>First Author</Text>
        </View>
      )}
      <Text style={styles.pubTitle}>{title}</Text>
      <Text style={styles.pubAuthors}>{authors}</Text>
      <Text style={styles.pubVenue}>{venue} ({year})</Text>
      <Text style={styles.pubAbstract}>{abstract}</Text>
      <View style={styles.btnRow}>
        <LinkBtn href={doiUrl} variant="outline">DOI</LinkBtn>
        {pdfUrl && <LinkBtn href={pdfUrl} variant="outline">PDF</LinkBtn>}
      </View>
    </View>
  );
}

function PresCard({ title, venue, location, date }: { title: string; venue: string; location: string; date: string }) {
  return (
    <View style={styles.presCard}>
      <Text style={styles.presDate}>{date}</Text>
      <Text style={styles.presTitle}>{title}</Text>
      <Text style={styles.presVenue}>{venue}</Text>
      <Text style={styles.presLocation}>{location}</Text>
    </View>
  );
}

export default function PublicationsPage() {
  const { width } = useWindowDimensions();
  const compact = width < 700;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      <Stack.Screen options={{ title: 'Publications - J. Zach McMichael' }} />
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.container, { paddingVertical: compact ? 40 : 64 }]}>
          <Text style={[styles.title, compact && { fontSize: 32 }]}>Publications</Text>
          <Text style={styles.subtitle}>
            Peer-reviewed research in memory systems, heterogeneous architectures, and runtime optimization.
          </Text>
          <View style={[styles.headerStats, compact && { flexDirection: 'column', gap: 8 }]}>
            <View style={styles.headerStat}>
              <Text style={styles.headerStatValue}>3</Text>
              <Text style={styles.headerStatLabel}>Papers</Text>
            </View>
            <View style={styles.headerStat}>
              <Text style={styles.headerStatValue}>2</Text>
              <Text style={styles.headerStatLabel}>Presentations</Text>
            </View>
            <View style={styles.headerStat}>
              <Text style={styles.headerStatValue}>MEMSYS · ISMM · TACO</Text>
              <Text style={styles.headerStatLabel}>Venues</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Papers */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Papers</Text>

        <PubCard
          title="VMem: Enabling Application Management of Physical Memory Resources"
          authors="J. Zach McMichael, Jacob Malloy, Brandon Kammerdiener, Michael R. Jantz, Terry Jones, Kshitij A. Doshi"
          venue="Proceedings of the 2025 ACM International Symposium on Memory Systems (MEMSYS '25), pp. 248-258"
          year="2025"
          abstract="We present VMem, a Linux runtime that gives applications direct control over how physical memory is allocated, reclaimed, and moved between memory types without requiring kernel modifications or custom hardware. VMem achieves up to 800x faster memory remapping and 20-295x higher data migration throughput compared to default Linux, with little to no overhead on standard benchmarks (SPEC CPU 2017)."
          doiUrl="https://doi.org/10.1145/3767110.3767116"
          pdfUrl="/papers/2025_MEMSYS.pdf"
          firstAuthor
        />

        <PubCard
          title="Flexible and Effective Object Tiering for Heterogeneous Memory Systems"
          authors="Brandon Kammerdiener, J. Zach McMichael, Michael R. Jantz, Kshitij A. Doshi, Terry Jones"
          venue="Proceedings of the 2023 ACM SIGPLAN International Symposium on Memory Management (ISMM '23), pp. 163-175"
          year="2023"
          abstract="We present a profile-guided framework that automatically places application objects across fast and slow memory tiers (DRAM and Intel Optane NVRAM). Our approach achieves up to 1.6x speedup over default placement and outperforms hardware-only approaches without sacrificing memory capacity. Evaluated on SPEC, Coral (Graph500), and ML workloads."
          doiUrl="https://doi.org/10.1145/3591195.3595277"
          pdfUrl="/papers/2022_ISMM.pdf"
        />

        <PubCard
          title="Flexible and Effective Object Tiering for Heterogeneous Memory Systems"
          authors="Brandon Kammerdiener, J. Zach McMichael, Michael R. Jantz, Kshitij A. Doshi, Terry Jones"
          venue="ACM Transactions on Architecture and Code Optimization (TACO), Vol. 22, No. 1, Article 28, 24 pages"
          year="2025"
          abstract="Journal extension of the ISMM '23 paper with expanded evaluation, additional workloads, and deeper analysis of the object tiering framework for heterogeneous memory systems."
          doiUrl="https://doi.org/10.1145/3708540"
        />
      </View>

      {/* Presentations */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Presentations</Text>

        <PresCard
          title="VMem: Enabling Application Management of Physical Memory Resources"
          venue="2025 ACM International Symposium on Memory Systems (MEMSYS '25)"
          location="Washington, DC"
          date="October 2025"
        />

        <PresCard
          title="WiP: VMem: A User-level Runtime for Enabling Fine-Grained Application Control of Physical Memory"
          venue="Symposium on Quantitative Co-design, SC '24"
          location="Atlanta, GA"
          date="November 2024"
        />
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
    maxWidth: 600,
    marginBottom: 24,
  },
  headerStats: {
    flexDirection: 'row',
    gap: 28,
    flexWrap: 'wrap',
  },
  headerStat: {
    paddingRight: 28,
    borderRightWidth: 1,
    borderRightColor: 'rgba(148,163,184,0.2)',
  },
  headerStatValue: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    marginBottom: 2,
  },
  headerStatLabel: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 20,
  },

  btnRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  btn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  btnPrimary: { backgroundColor: Colors.primary },
  btnOutline: { borderWidth: 1, borderColor: Colors.border },
  btnText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#fff' },

  // Pub cards
  pubCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
  },
  badge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
  },
  pubTitle: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 8,
  },
  pubAuthors: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  pubVenue: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    fontStyle: 'italic',
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  pubAbstract: {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    marginBottom: 16,
  },

  // Presentation cards
  presCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
  },
  presDate: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  presTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.text,
    marginBottom: 4,
  },
  presVenue: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    fontStyle: 'italic',
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  presLocation: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  },
});
