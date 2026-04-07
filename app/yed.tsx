import { ScrollView, View, Text, StyleSheet, Pressable, Linking, Platform, useWindowDimensions } from 'react-native';
import { Colors, Layout } from '@/constants/colors';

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

function PluginCard({ name, description }: { name: string; description: string }) {
  return (
    <View style={styles.pluginCard}>
      <Text style={styles.pluginName}>{name}</Text>
      <Text style={styles.pluginDesc}>{description}</Text>
    </View>
  );
}

export default function YedPage() {
  const { width } = useWindowDimensions();
  const compact = width < 700;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.container, { paddingVertical: compact ? 40 : 64 }]}>
          <Text style={styles.label}>Open Source Project</Text>
          <Text style={[styles.title, compact && { fontSize: 32 }]}>yed</Text>
          <Text style={styles.subtitle}>
            A fast, dependency-free, plugin-based terminal text editor written in C.
          </Text>
          <View style={[styles.btnRow, compact && { flexDirection: 'column' }]}>
            <LinkBtn href="https://github.com/your-editor/yed">GitHub (yed)</LinkBtn>
            <LinkBtn href="https://github.com/your-editor/ypm" variant="outline">GitHub (ypm)</LinkBtn>
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.container}>
        <View style={[styles.statsRow, compact && { flexDirection: 'column' }]}>
          <StatCard value="106" label="GitHub Stars" />
          <StatCard value="17" label="Releases" />
          <StatCard value="60K+" label="Lines of C" />
          <StatCard value="20+" label="Plugins" />
          <StatCard value="508" label="ypm Commits" />
        </View>
      </View>

      {/* What is yed */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>What is yed?</Text>
        <Text style={styles.body}>
          yed is a terminal text editor built from scratch in C with zero external dependencies. It's designed around a plugin architecture where almost every feature - from syntax highlighting to LSP support to mouse handling - is implemented as a plugin that can be loaded, unloaded, and swapped at runtime.
        </Text>
        <Text style={[styles.body, { marginTop: 12 }]}>
          The core editor is intentionally minimal. It provides a stable C API and event system that plugins hook into. This means users get exactly the features they want with no bloat, and the editor stays fast regardless of how many plugins are available in the ecosystem.
        </Text>
      </View>

      {/* Architecture */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Architecture</Text>
        <View style={styles.archList}>
          <View style={styles.archItem}>
            <Text style={styles.archTitle}>Core</Text>
            <Text style={styles.archDesc}>
              Minimal editor binary with buffer management, key handling, rendering, and a C plugin API. No dependencies beyond libc.
            </Text>
          </View>
          <View style={styles.archItem}>
            <Text style={styles.archTitle}>Plugin System</Text>
            <Text style={styles.archDesc}>
              Plugins are shared libraries loaded at runtime. They register for events (keypress, buffer change, draw) and extend the editor through a stable API.
            </Text>
          </View>
          <View style={styles.archItem}>
            <Text style={styles.archTitle}>ypm (Package Manager)</Text>
            <Text style={styles.archDesc}>
              Dedicated package manager for discovering, installing, and updating plugins. 508 commits and growing.
            </Text>
          </View>
        </View>
      </View>

      {/* Plugins */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Plugin Ecosystem</Text>
        <Text style={[styles.body, { marginBottom: 16 }]}>
          I author and maintain 20+ plugins spanning the full range of editor functionality:
        </Text>
        <View style={[styles.pluginGrid, compact && { flexDirection: 'column' }]}>
          <View style={{ flex: 1, gap: 10 }}>
            <PluginCard name="LSP Integration" description="Language Server Protocol support for code intelligence, completions, and diagnostics" />
            <PluginCard name="Syntax Highlighting" description="Language-specific highlighting for C, Make, bpftrace, and more" />
            <PluginCard name="Mouse Support" description="Full mouse interaction including click-to-position, selection, and scrolling" />
            <PluginCard name="Diff Visualization" description="Inline diff display for comparing file versions" />
          </View>
          <View style={{ flex: 1, gap: 10 }}>
            <PluginCard name="Frame Management" description="Split-pane UI with configurable frame layouts" />
            <PluginCard name="File Browser" description="In-editor file tree navigation and management" />
            <PluginCard name="Find & Replace" description="Regex-powered search across buffers with live preview" />
            <PluginCard name="Editor Utilities" description="Auto-pairs, indent guides, line numbers, and status line customization" />
          </View>
        </View>
      </View>

      {/* My Role */}
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>My Role</Text>
        <Text style={styles.body}>
          I'm a co-creator and co-owner of yed alongside its original author. My contributions span the plugin ecosystem, package manager, and core editor improvements. I designed and maintain ypm, the plugin package manager that handles distribution across the entire ecosystem. I also author the majority of the community-distributed plugins, focusing on practical editor features that I use daily in my own systems research work.
        </Text>
      </View>

      {/* CTA */}
      <View style={styles.container}>
        <View style={styles.cta}>
          <Text style={styles.ctaTitle}>Try yed</Text>
          <Text style={styles.ctaBody}>
            Clone it, build it, and start editing. Zero dependencies means it compiles anywhere with a C compiler.
          </Text>
          <View style={[styles.btnRow, compact && { flexDirection: 'column' }]}>
            <LinkBtn href="https://github.com/your-editor/yed">View on GitHub</LinkBtn>
            <LinkBtn href="mailto:utbigmac41@gmail.com" variant="outline">Contact Me</LinkBtn>
          </View>
        </View>
      </View>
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
    marginBottom: 28,
    maxWidth: 600,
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

  btnRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  btn: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  btnPrimary: { backgroundColor: Colors.primary },
  btnOutline: { borderWidth: 1, borderColor: Colors.border },
  btnText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#fff' },

  // Stats
  statsRow: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  statCard: {
    flex: 1,
    minWidth: 100,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  statValue: { fontSize: 26, fontFamily: 'Inter_700Bold', color: Colors.primary, marginBottom: 2 },
  statLabel: { fontSize: 12, fontFamily: 'Inter_400Regular', color: Colors.textSecondary, textAlign: 'center' },

  // Architecture
  archList: { gap: 16 },
  archItem: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 20,
  },
  archTitle: { fontSize: 17, fontFamily: 'Inter_700Bold', color: Colors.text, marginBottom: 6 },
  archDesc: { fontSize: 15, lineHeight: 24, fontFamily: 'Inter_400Regular', color: Colors.textSecondary },

  // Plugins
  pluginGrid: { flexDirection: 'row', gap: 10 },
  pluginCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 16,
  },
  pluginName: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: Colors.text, marginBottom: 4 },
  pluginDesc: { fontSize: 14, lineHeight: 22, fontFamily: 'Inter_400Regular', color: Colors.textSecondary },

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
