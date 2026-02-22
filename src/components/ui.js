import { StyleSheet, View, Text, Pressable } from 'react-native';

export function Screen({ children }) {
  return <View style={styles.screen}>{children}</View>;
}

export function SectionTitle({ title, subtitle }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle ? <Text style={styles.sectionSub}>{subtitle}</Text> : null}
    </View>
  );
}

export function Card({ title, body, children, onPress }) {
  if (onPress) {
    return (
      <Pressable style={styles.card} onPress={onPress}>
        {title ? <Text style={styles.cardTitle}>{title}</Text> : null}
        {body ? <Text style={styles.cardBody}>{body}</Text> : null}
        {children}
      </Pressable>
    );
  }

  return (
    <View style={styles.card}>
      {title ? <Text style={styles.cardTitle}>{title}</Text> : null}
      {body ? <Text style={styles.cardBody}>{body}</Text> : null}
      {children}
    </View>
  );
}

export function Chip({ text }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{text}</Text>
    </View>
  );
}

export const appStyles = StyleSheet.create({
  hero: {
    backgroundColor: '#0A6B70',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14
  },
  heroTitle: {
    fontSize: 24,
    lineHeight: 31,
    color: '#EFFAFA',
    fontWeight: '700'
  },
  heroBody: {
    color: '#D6EEEE',
    marginTop: 8,
    lineHeight: 22
  },
  logoWrap: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 6,
    marginBottom: 10
  },
  logo: {
    width: 150,
    height: 80,
    resizeMode: 'contain'
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  statCard: {
    backgroundColor: '#E9F5F6',
    borderColor: '#CBE3E5',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minWidth: '48%'
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#074C4F'
  },
  statLabel: {
    color: '#2F5560',
    marginTop: 4
  },
  input: {
    borderWidth: 1,
    borderColor: '#CADCE1',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 10
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top'
  },
  button: {
    backgroundColor: '#E48A2B',
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: '#3A2209',
    fontWeight: '700'
  },
  tiny: {
    color: '#5E7580',
    fontSize: 12
  },
  bullet: {
    color: '#2E505B',
    marginBottom: 6
  },
  link: {
    color: '#0A6B70',
    fontWeight: '600',
    marginTop: 8
  }
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F7F8',
    paddingHorizontal: 16,
    paddingTop: 8
  },
  sectionHeader: {
    marginBottom: 10,
    marginTop: 10
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#102126'
  },
  sectionSub: {
    color: '#58717B',
    marginTop: 3,
    lineHeight: 20
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5E2E5',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10
  },
  cardTitle: {
    fontSize: 16,
    color: '#11242B',
    fontWeight: '700',
    marginBottom: 5
  },
  cardBody: {
    color: '#4D6771',
    lineHeight: 20
  },
  chip: {
    backgroundColor: '#E1F1F2',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start'
  },
  chipText: {
    color: '#0A666A',
    fontSize: 12,
    fontWeight: '700'
  }
});
