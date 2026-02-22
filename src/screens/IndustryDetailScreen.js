import { ScrollView } from 'react-native';
import { Card, Screen, SectionTitle } from '../components/ui';
import { industries } from '../data/content';

export default function IndustryDetailScreen({ route }) {
  const industry = industries.find((item) => item.slug === route.params?.slug);

  if (!industry) {
    return (
      <Screen>
        <Card title="Industry not found" body="Requested industry route is unavailable." />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title={industry.name} subtitle={industry.summary} />
        {industry.details.map((line, idx) => (
          <Card key={idx} body={line} />
        ))}
      </ScrollView>
    </Screen>
  );
}
