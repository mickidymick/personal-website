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

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function PluginChip({ name }: { name: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{name}</Text>
    </View>
  );
}

export default function YedPage() {
  const { width } = useWindowDimensions();
  const compact = width < 700;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      <Stack.Screen options={{ title: 'yed - My Work - J. Zach McMichael' }} />
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.container, { paddingVertical: compact ? 40 : 64 }]}>
          <View style={[styles.headerRow, compact && { flexDirection: 'column', alignItems: 'flex-start' }]}>
            <View style={styles.headerLogoCircle}>
              <Image source={{ uri: '/images/yed_logo.png' }} style={styles.headerLogo} resizeMode="contain" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>My Work on yed · Open Source</Text>
              <Text style={[styles.title, compact && { fontSize: 32 }]}>yed</Text>
              <Text style={styles.subtitle}>
                yed is a fast, dependency-free terminal editor built in C by Brandon Kammerdiener. I'm the most prominent plugin developer and co-creator of ypm — driving the project's evolution from terminal editor toward IDE.
              </Text>
            </View>
          </View>
          <View style={[styles.btnRow, compact && { flexDirection: 'column' }]}>
            <LinkBtn href="https://github.com/mickidymick">My GitHub (Plugins)</LinkBtn>
            <LinkBtn href="https://github.com/kammerdienerb/yed" variant="outline">yed core</LinkBtn>
            <LinkBtn href="https://your-editor.org/" variant="outline">yed website</LinkBtn>
            <LinkBtn href="https://discord.gg/cx3JFJ2gNU" variant="outline">Discord</LinkBtn>
          </View>
        </View>
      </View>

      {/* Hero banner */}
      <View style={styles.container}>
        <View style={styles.heroBanner}>
          <Image source={{ uri: '/images/yed_hero.png' }} style={styles.heroBannerImage} resizeMode="contain" />
          <Text style={styles.figureCaption}>yed running a typical editing session — syntax highlighting, completer, and status line all driven by plugins.</Text>
        </View>
      </View>

      {/* Impact stats */}
      <View style={styles.container}>
        <View style={[styles.statsRow, compact && { flexDirection: 'column' }]}>
          <StatCard value="23" label="Plugins in the active ypm registry" />
          <StatCard value="~12.7K" label="Lines of C/C++ I authored" />
          <StatCard value="4" label="Diff algorithms implemented from scratch" />
          <StatCard value="15%" label="Of the 154-plugin ecosystem is mine" />
        </View>
      </View>

      {/* My Role */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>My Role</Text>
        <Text style={styles.body}>
          Brandon Kammerdiener is the sole owner and author of yed's core. I drive the project forward through plugins — and when plugin work hits a limit in the core, Brandon and I design the core extensions together. The result: I've been the push behind most of what makes yed feel like a modern IDE instead of just another command-line editor.
        </Text>
        <Text style={[styles.body, { marginTop: 12 }]}>
          Beyond code, I've championed accessibility for the project: I pushed for and helped create the Discord community, the original website, and the current site rewrite. Brandon considers me a co-owner based on the years of effort I've invested across ypm, the plugin ecosystem, and the community around the project.
        </Text>
      </View>

      {/* Featured: diff */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Featured Plugin: diff</Text>
        <View style={styles.figureCard}>
          <Image source={{ uri: '/images/yed_diff.png' }} style={styles.figureImage} resizeMode="contain" />
          <Text style={styles.figureCaption}>yed's diff plugin showing inline buffer comparison.</Text>
        </View>
        <Text style={[styles.body, { marginTop: 16 }]}>
          The plugin I'm proudest of. It's not a wrapper around <Text style={styles.code}>diff(1)</Text> — it implements <Text style={styles.bold}>four real diff algorithms from scratch</Text>, the same algorithm set that ships with Git:
        </Text>
        <View style={styles.algoList}>
          <View style={styles.algoItem}>
            <Text style={styles.algoName}>Myers diff</Text>
            <Text style={styles.algoDesc}>Classic shortest-edit-script algorithm.</Text>
          </View>
          <View style={styles.algoItem}>
            <Text style={styles.algoName}>Myers linear diff</Text>
            <Text style={styles.algoDesc}>Space-optimized Myers, linear memory.</Text>
          </View>
          <View style={styles.algoItem}>
            <Text style={styles.algoName}>Histogram diff</Text>
            <Text style={styles.algoDesc}>Git's default algorithm — frequency-based matching.</Text>
          </View>
          <View style={styles.algoItem}>
            <Text style={styles.algoName}>Patience diff</Text>
            <Text style={styles.algoDesc}>Bazaar's algorithm — LCS on unique lines first.</Text>
          </View>
        </View>
        <Text style={[styles.body, { marginTop: 12 }]}>
          Plus a heuristic post-processing pass that refines hunk boundaries for readability. ~2,600 lines of C++ across the algorithms and editor integration.
        </Text>
      </View>

      {/* IDE push */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Pushing yed Toward an IDE</Text>
        <Text style={[styles.body, { marginBottom: 20 }]}>
          I led the push to make yed feel like a modern development environment rather than a minimal terminal editor. Two plugin suites I authored carry most of that weight:
        </Text>

        <Text style={styles.subsectionTitle}>LSP</Text>
        <View style={styles.figureCard}>
          <Image source={{ uri: '/images/yed_lsp.png' }} style={styles.figureImage} resizeMode="contain" />
          <Text style={styles.figureCaption}>LSP symbol buffer — navigate symbols across the project.</Text>
        </View>
        <Text style={[styles.body, { marginTop: 12 }]}>
          I initiated yed's LSP support and authored multiple LSP plugins, including <Text style={styles.code}>lsp_symbol_buffer</Text> (~1,900 lines) for project-wide symbol navigation, plus earlier prototypes for goto-definition, goto-implementation, find-references, and completion.
        </Text>

        <Text style={[styles.subsectionTitle, { marginTop: 28 }]}>Mouse</Text>
        <View style={styles.figureCard}>
          <Image source={{ uri: '/images/yed_mouse.png' }} style={styles.figureImage} resizeMode="contain" />
          <Text style={styles.figureCaption}>Context menu driven by yed's mouse plugin suite.</Text>
        </View>
        <Text style={[styles.body, { marginTop: 12 }]}>
          Three plugins — <Text style={styles.code}>mouse</Text>, <Text style={styles.code}>mouse_frame_control</Text>, and <Text style={styles.code}>mouse_menu</Text> — bring click-to-position, selection, split-pane resizing, and context menus to a terminal editor. Making mouse feel native in a TUI took a lot of iteration on the core event system with Brandon.
        </Text>
      </View>

      {/* ypm */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>ypm: The Package Manager</Text>
        <View style={styles.figureCard}>
          <Image source={{ uri: '/images/yed_ypm.png' }} style={styles.figureImage} resizeMode="contain" />
          <Text style={styles.figureCaption}>ypm menu — discover, install, and update plugins from inside yed.</Text>
        </View>
        <Text style={[styles.body, { marginTop: 16 }]}>
          I initiated ypm and co-authored it with Brandon. It's how the entire plugin ecosystem is distributed — currently 154 plugins across both of our repos plus outside contributors. Before ypm, there was no path for the community to share or install plugins; now it's the default way users extend the editor.
        </Text>
      </View>

      {/* Plugin gallery */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Other Plugins I Authored</Text>
        <Text style={[styles.body, { marginBottom: 20 }]}>
          The rest of my 23 registered plugins, spanning navigation, editor UX, and language support:
        </Text>

        <View style={[styles.galleryRow, compact && { flexDirection: 'column' }]}>
          <View style={styles.figureCardHalf}>
            <Image source={{ uri: '/images/yed_tree.png' }} style={styles.figureImageHalf} resizeMode="contain" />
            <Text style={styles.figureCaption}>tree_view — in-editor file browser.</Text>
          </View>
          <View style={styles.figureCardHalf}>
            <Image source={{ uri: '/images/yed_bookmarks.png' }} style={styles.figureImageHalf} resizeMode="contain" />
            <Text style={styles.figureCaption}>bookmarks — jump between saved locations across buffers.</Text>
          </View>
        </View>

        <View style={[styles.figureCard, { marginTop: 16 }]}>
          <Image source={{ uri: '/images/yed_split.png' }} style={styles.figureImage} resizeMode="contain" />
          <Text style={styles.figureCaption}>custom_frames + save_layout — split-pane layouts that persist across sessions.</Text>
        </View>

        <Text style={[styles.subsectionTitle, { marginTop: 28 }]}>Full list</Text>
        <View style={styles.chipRow}>
          {[
            'diff', 'lsp_symbol_buffer', 'mouse', 'mouse_frame_control', 'mouse_menu',
            'tree_view', 'bookmarks', 'custom_frames', 'save_layout', 'auto_paren',
            'find_bracket', 'loc_history', 'convert', 'add_template', 'formatter',
            'lang-bpftrace', 'lang-man', 'syntax-bpftrace', 'syntax-man', 'syntax-make',
            'syntax-diff_hl', 'style-zulu',
          ].map(p => <PluginChip key={p} name={p} />)}
        </View>
      </View>

      {/* Collaboration */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>How We Work</Text>
        <Text style={styles.body}>
          Plugins aren't a silo — a lot of my contribution comes from the loop between plugin work and core design. When I hit a limitation in the core API trying to build something at the plugin level, Brandon and I sit down and extend the core together. That feedback loop has shaped a meaningful portion of yed's plugin interface over the years.
        </Text>
      </View>

      {/* CTA */}
      <View style={styles.container}>
        <View style={styles.cta}>
          <Text style={styles.ctaTitle}>Dig into the code</Text>
          <Text style={styles.ctaBody}>
            All 23 plugins live under my GitHub. The diff plugin is a good place to start if you want to see real algorithm work.
          </Text>
          <View style={[styles.btnRow, compact && { flexDirection: 'column' }]}>
            <LinkBtn href="https://github.com/mickidymick">My GitHub</LinkBtn>
            <LinkBtn href="https://github.com/mickidymick/diff" variant="outline">diff Source</LinkBtn>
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
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 20, marginBottom: 20 },
  headerLogoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#bfdbfe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerLogo: { width: 80, height: 90 },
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
    fontSize: 17,
    fontFamily: 'Inter_400Regular',
    color: '#94a3b8',
    lineHeight: 26,
    maxWidth: 700,
  },

  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 16,
  },
  subsectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  },
  bold: { fontFamily: 'Inter_600SemiBold', color: Colors.text },
  code: {
    fontFamily: Platform.OS === 'web' ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'monospace',
    fontSize: 15,
    color: Colors.primary,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 4,
    borderRadius: 4,
  },

  btnRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  btn: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  btnPrimary: { backgroundColor: Colors.primary },
  btnOutline: { borderWidth: 1, borderColor: 'rgba(148,163,184,0.4)' },
  btnText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#fff' },

  // Stats
  statsRow: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  statCard: {
    flex: 1,
    minWidth: 140,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  statValue: { fontSize: 28, fontFamily: 'Inter_700Bold', color: Colors.primary, marginBottom: 4 },
  statLabel: { fontSize: 13, fontFamily: 'Inter_400Regular', color: Colors.textSecondary, textAlign: 'center' },

  // Hero banner
  heroBanner: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  heroBannerImage: {
    width: '100%',
    maxWidth: 1100,
    aspectRatio: 3309 / 1768,
    marginBottom: 12,
  },

  // Figures
  figureCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  figureImage: {
    width: '100%',
    maxWidth: 900,
    aspectRatio: 2520 / 1325,
    marginBottom: 12,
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

  // Gallery (side-by-side)
  galleryRow: { flexDirection: 'row', gap: 16 },
  figureCardHalf: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  figureImageHalf: {
    width: '100%',
    aspectRatio: 2520 / 1325,
    marginBottom: 8,
  },

  // Algo list
  algoList: { marginTop: 16, gap: 10 },
  algoItem: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 14,
  },
  algoName: { fontSize: 15, fontFamily: 'Inter_700Bold', color: Colors.primary, marginBottom: 4 },
  algoDesc: { fontSize: 14, fontFamily: 'Inter_400Regular', color: Colors.textSecondary, lineHeight: 22 },

  // Chips
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.primaryLight,
    borderRadius: 14,
  },
  chipText: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primary,
  },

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
