import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Heart, MessageCircle, Share2, PlayCircle } from 'lucide-react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header / Logo */}
      <View style={styles.header}>
        <Text style={styles.logo}><Text style={{color: '#0A0A0A'}}>PUB</Text>LI.</Text>
      </View>

      {/* Stories / Reels section */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
        {[1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={styles.storyCircle}>
            <View style={styles.storyInner}>
               <Text style={styles.storyDuration}>60s</Text>
            </View>
            <Text style={styles.storyText}>Business {i}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Feed */}
      <View style={styles.postCard}>
        <View style={styles.postHeader}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.postAuthor}>L'Atelier Café Libreville</Text>
            <Text style={styles.postLocation}>📍 Libreville (Centre)</Text>
          </View>
        </View>
        
        <View style={styles.videoContainer}>
           <Image 
             source={{uri: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=800&q=80'}} 
             style={styles.postImage} 
           />
           <View style={styles.videoOverlay}>
             <PlayCircle color="white" size={48} />
             <View style={styles.timerBadge}>
                <Text style={styles.timerText}>0:59 / 1:00 max</Text>
             </View>
           </View>
        </View>

        <Text style={styles.postCaption}>
          Dégustez nos nouveaux cafés bio ! Découvrez nos offres spéciales cette semaine. #Libreville #Café #Publi
        </Text>
        
        <View style={styles.postActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Heart color="black" size={24} />
            <Text>145</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MessageCircle color="black" size={24} />
            <Text>23</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Share2 color="black" size={24} />
            <Text>18</Text>
          </TouchableOpacity>
        </View>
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
    padding: 15,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  logo: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FF6600',
  },
  storiesContainer: {
    padding: 15,
    backgroundColor: '#FFF',
    marginBottom: 10,
  },
  storyCircle: {
    alignItems: 'center',
    marginRight: 15,
  },
  storyInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#FF6600',
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyDuration: {
    fontSize: 10,
    fontWeight: 'bold',
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: 'white',
    paddingHorizontal: 4,
    borderRadius: 5,
  },
  storyText: {
    marginTop: 5,
    fontSize: 12,
  },
  postCard: {
    backgroundColor: '#FFF',
    marginBottom: 10,
    padding: 15,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6600',
    marginRight: 10,
  },
  postAuthor: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  postLocation: {
    color: 'gray',
    fontSize: 12,
  },
  videoContainer: {
    position: 'relative',
    width: '100%',
    height: 250,
    borderRadius: 15,
    overflow: 'hidden',
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  timerText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  postCaption: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  postActions: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  }
});
