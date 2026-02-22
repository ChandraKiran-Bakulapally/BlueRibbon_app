import { ScrollView, Text } from 'react-native';
import { Card, Screen, SectionTitle, appStyles } from '../components/ui';
import { industries } from '../data/content';

export default function IndustriesScreen({ navigation }) {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Industries We Serve" subtitle="Specialized industry programs across high-tech, life sciences, finance, and retail." />
        {industries.map((industry) => (
          <Card key={industry.slug} title={industry.name} body={industry.summary} onPress={() => navigation.navigate('IndustryDetail', { slug: industry.slug })}>
            <Text style={appStyles.link}>View details</Text>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
