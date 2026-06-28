import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarLarge} />
        <Text style={styles.userName}>Mon Business</Text>
        <Text style={styles.userLocation}>Libreville, Gabon</Text>
      </View>

      <View style={styles.subscriptionSection}>
        <Text style={styles.sectionTitle}>Mon abonnement (Mobile Money)</Text>

        <TouchableOpacity style={styles.subCard}>
          <Text style={styles.subTitle}>Essentiel</Text>
          <Text style={styles.subPrice}>Gratuit à vie</Text>
          <Text style={styles.subDesc}>Voir les annonces, liker, commenter, découvrir autour de vous.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.subCard, styles.subCardActive]}>
          <Text style={[styles.subTitle, {color: '#FFF'}]}>Pro ✓</Text>
          <Text style={[styles.subPrice, {color: '#FFF'}]}>2.500 FCFA / mois</Text>
          <Text style={[styles.subDesc, {color: '#F0F0F0'}]}>Vitrine pro, 1 Boost Éclair offert/mois, badge vérifié.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.subCard}>
          <Text style={styles.subTitle}>Business</Text>
          <Text style={styles.subPrice}>9.990 FCFA / mois</Text>
          <Text style={styles.subDesc}>Page entreprise, 3 Boosts offerts/mois, analytics avancés.</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  profileHeader: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF6600',
    marginBottom: 15,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  userLocation: {
    color: 'gray',
    marginTop: 5,
  },
  subscriptionSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subCard: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 10,
  },
  subCardActive: {
    backgroundColor: '#0A0A0A',
    borderColor: '#0A0A0A',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0A0A0A',
  },
  subPrice: {
    fontSize: 16,
    color: '#FF6600',
    fontWeight: '900',
    marginVertical: 5,
  },
  subDesc: {
    color: 'gray',
    fontSize: 14,
  }
});
