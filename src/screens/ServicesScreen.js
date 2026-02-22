import { ScrollView, Text } from 'react-native';
import { Card, Screen, SectionTitle, appStyles } from '../components/ui';
import { services } from '../data/content';

export default function ServicesScreen({ navigation }) {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Our Services" subtitle="End-to-end portfolio aligned to enterprise transformation goals." />
        {services.map((service) => (
          <Card key={service.slug} title={service.name} body={service.blurb} onPress={() => navigation.navigate('ServiceDetail', { slug: service.slug })}>
            <Text style={appStyles.link}>View details</Text>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
