import { useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { Card, Screen, SectionTitle, appStyles } from '../components/ui';
import { company, services } from '../data/content';

export default function ContactScreen() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [terms, setTerms] = useState(false);
  const [subEmail, setSubEmail] = useState('');

  const onChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submitInquiry = () => {
    if (!form.name || !form.email || !form.service || !form.message || !terms) {
      Alert.alert('Missing details', 'Please complete required fields and accept terms.');
      return;
    }
    Alert.alert('Inquiry submitted', 'We will contact you soon.');
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
    setTerms(false);
  };

  const subscribe = () => {
    if (!subEmail) {
      Alert.alert('Missing email', 'Please enter your email address.');
      return;
    }
    Alert.alert('Subscribed', 'You have been subscribed successfully.');
    setSubEmail('');
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Get In Touch" subtitle="Use the form and our team will reach out for a consultation." />

        <Card>
          <TextInput style={appStyles.input} placeholder="Name" value={form.name} onChangeText={(t) => onChange('name', t)} />
          <TextInput
            style={appStyles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email}
            onChangeText={(t) => onChange('email', t)}
          />
          <TextInput style={appStyles.input} placeholder="Phone" keyboardType="phone-pad" value={form.phone} onChangeText={(t) => onChange('phone', t)} />
          <TextInput
            style={appStyles.input}
            placeholder="Service (choose from list below)"
            value={form.service}
            onChangeText={(t) => onChange('service', t)}
          />
          <Text style={appStyles.tiny}>{services.map((s) => s.name).join(' | ')}</Text>
          <TextInput
            style={[appStyles.input, appStyles.multiline]}
            placeholder="Message"
            multiline
            value={form.message}
            onChangeText={(t) => onChange('message', t)}
          />

          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Switch value={terms} onValueChange={setTerms} />
            <Text style={{ marginLeft: 10, color: '#4F6670', flex: 1 }}>I agree to terms and privacy policy.</Text>
          </View>

          <Pressable style={appStyles.button} onPress={submitInquiry}>
            <Text style={appStyles.buttonText}>Send Inquiry</Text>
          </Pressable>
        </Card>

        <Card title="Subscribe">
          <TextInput
            style={appStyles.input}
            placeholder="Email address"
            keyboardType="email-address"
            autoCapitalize="none"
            value={subEmail}
            onChangeText={setSubEmail}
          />
          <Pressable style={appStyles.button} onPress={subscribe}>
            <Text style={appStyles.buttonText}>Subscribe</Text>
          </Pressable>
        </Card>

        <Card title="Contact Information" body={`Phone: ${company.phone}\nEmail: ${company.email}\nLocations: ${company.locations.join(', ')}\nHours: ${company.hours}`} />
      </ScrollView>
    </Screen>
  );
}
