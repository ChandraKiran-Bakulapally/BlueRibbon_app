import { Image, ScrollView, Text, View } from 'react-native';
import { Card, Chip, Screen, SectionTitle, appStyles } from '../components/ui';
import { clients, services, stats, testimonials } from '../data/content';

export default function HomeScreen({ navigation }) {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={appStyles.hero}>
          <View style={appStyles.logoWrap}>
            <Image source={require('../../assets/logo.jpeg')} style={appStyles.logo} />
          </View>
          <Chip text="Our Expertise" />
          <Text style={appStyles.heroTitle}>Innovate And Thrive In The Digital Age</Text>
          <Text style={appStyles.heroBody}>
            Enterprise consulting across SAP, analytics, advisory, AI, automation, security and product acceleration.
          </Text>
        </View>

        <SectionTitle title="Top-Rated Consulting Company" subtitle="Mission, vision and strategy aligned to measurable outcomes." />
        <Card body="Mission: Help clients make informed decisions with advanced technology and trusted advisory." />
        <Card body="Vision: Become a globally recognized strategic partner for business transformation." />
        <Card body="Strategy: Deliver AI-first, process-driven, and data-informed value across industries." />

        <SectionTitle title="Our Services" />
        {services.slice(0, 6).map((service) => (
          <Card key={service.slug} title={service.name} body={service.blurb} onPress={() => navigation.navigate('ServiceDetail', { slug: service.slug })}>
            <Text style={appStyles.link}>View details</Text>
          </Card>
        ))}

        <SectionTitle title="Why Blue Ribbon" />
        <View style={appStyles.statsRow}>
          {stats.map((stat) => (
            <View key={stat.label} style={appStyles.statCard}>
              <Text style={appStyles.statValue}>{stat.value}</Text>
              <Text style={appStyles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <SectionTitle title="Clients" />
        {clients.map((client) => (
          <Card key={client} body={client} />
        ))}

        <SectionTitle title="Testimonials" />
        {testimonials.map((item, idx) => (
          <Card key={idx} body={`"${item.quote}"\n\n${item.name} · ${item.company}`} />
        ))}
      </ScrollView>
    </Screen>
  );
}
