import { ScrollView } from 'react-native';
import { Card, Screen, SectionTitle } from '../components/ui';
import { clients, testimonials } from '../data/content';

export default function AboutScreen() {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="About Blue Ribbon" subtitle="Technology and consulting partner focused on enterprise transformation and measurable business outcomes." />
        <Card title="Our Mission" body="Empower organizations with scalable digital solutions and informed strategy." />
        <Card title="Our Vision" body="Build long-term partnerships that define the future of modern enterprise execution." />
        <Card title="Our Values" body="Quality delivery, trust, pragmatic innovation, and continuous improvement." />

        <SectionTitle title="Client Feedback" />
        {testimonials.map((item, idx) => (
          <Card key={idx} body={`"${item.quote}"\n\n${item.name} · ${item.company}`} />
        ))}

        <SectionTitle title="Trusted By" />
        {clients.map((client) => (
          <Card key={client} body={client} />
        ))}
      </ScrollView>
    </Screen>
  );
}
