import { ScrollView, Text } from 'react-native';
import { Card, Screen, SectionTitle, appStyles } from '../components/ui';
import { services } from '../data/content';

export default function ServiceDetailScreen({ route, navigation }) {
  const service = services.find((item) => item.slug === route.params?.slug);

  if (!service) {
    return (
      <Screen>
        <Card title="Service not found" body="Requested service route is unavailable." />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title={service.name} subtitle={service.blurb} />
        {service.details.map((line, idx) => (
          <Card key={idx} body={line} />
        ))}
        <Card title="Capabilities">
          {service.bullets.map((bullet) => (
            <Text key={bullet} style={appStyles.bullet}>{`• ${bullet}`}</Text>
          ))}
          <Text style={appStyles.link} onPress={() => navigation.navigate('Main', { screen: 'Contact' })}>Talk to team</Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}
