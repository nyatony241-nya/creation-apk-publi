import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Zap, MapPin, Globe, Star } from 'lucide-react-native';

export default function BoostScreen() {
  const boosts = [
    {
      title: "Boost Éclair ⚡",
      desc: "Notification push à 1.000 personnes de votre ville — Le prix d'une recharge !",
      icon: <Zap size={32} color="#FF6600" />,
      price: "500 FCFA",
      bg: "#FFF",
      borderColor: "#E0E0E0"
    },
    {
      title: "Boost Ville 📍",
      desc: "7 jours en tête de fil dans votre ville — Moins cher qu'un déjeuner par jour.",
      icon: <MapPin size={32} color="#FF6600" />,
      price: "2.500 FCFA",
      bg: "#FFF",
      borderColor: "#E0E0E0"
    },
    {
      title: "Boost National 🇬🇦",
      desc: "7 jours dans TOUT le Gabon — Toutes les villes, toutes les provinces.",
      icon: <Globe size={32} color="#FF6600" />,
      price: "5.000 FCFA",
      bg: "#FFF",
      borderColor: "#E0E0E0"
    },
    {
      title: "⭐ Flash du Jour",
      desc: "Place exclusive 24h — La 1ère chose que CHAQUE utilisateur voit en ouvrant PUBLI.",
      icon: <Star size={32} color="#FFF" />,
      price: "15.000 FCFA",
      bg: "#FF6600",
      textColor: "#FFF",
      borderColor: "#FF6600"
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Booster votre annonce</Text>
        <Text style={styles.subtitle}>Atteignez votre cible gabonaise sans barrière de VPN.</Text>
      </View>

      <View style={styles.boostList}>
        {boosts.map((boost, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.boostCard, { backgroundColor: boost.bg, borderColor: boost.borderColor }]}
          >
            <View style={styles.boostHeader}>
              <View style={styles.iconContainer}>
                {boost.icon}
              </View>
              <Text style={[styles.boostPrice, { color: boost.textColor || '#FF6600' }]}>
                {boost.price}
              </Text>
            </View>
            <Text style={[styles.boostTitle, { color: boost.textColor || '#000' }]}>
              {boost.title}
            </Text>
            <Text style={[styles.boostDesc, { color: boost.textColor ? '#F0F0F0' : 'gray' }]}>
              {boost.desc}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0A0A0A',
  },
  subtitle: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
  boostList: {
    padding: 15,
  },
  boostCard: {
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  boostHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    padding: 10,
    backgroundColor: 'rgba(255,102,0,0.1)',
    borderRadius: 10,
  },
  boostTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  boostDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  boostPrice: {
    fontSize: 18,
    fontWeight: '900',
  }
});
