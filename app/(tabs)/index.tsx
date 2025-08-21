import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Tv } from 'lucide-react-native';
import { NewsCard } from '@/components/NewsCard';
import { useAuth } from '@/contexts/AuthContext';

interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
}

export default function HomeScreen() {
  const { isAuthenticated } = useAuth();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    // Simulate fetching news data
    const mockNews: NewsItem[] = [
      {
        id: '1',
        title: 'Stadio Italiano levanta la Copa de Invierno en la categoría Dorados',
        description: 'Stadio Italiano se coronó campeón de la Copa de Invierno en la categoría Dorados, tras vencer 3-1 a Estadio Español',
        image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg',
      },
      {
        id: '2',
        title: 'Torneo de tenis de verano',
        description: 'Inscripciones abiertas para el torneo anual de tenis. ¡No te pierdas esta oportunidad única!',
        date: '12 de Enero, 2025',
        image: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg',
      },
      {
        id: '3',
        title: 'Nuevas instalaciones inauguradas',
        description: 'Conoce las nuevas instalaciones que hemos preparado para mejorar tu experiencia deportiva.',
        date: '10 de Enero, 2025',
        image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg',
      },
      {
        id: '4',
        title: 'Evento cultural italiano',
        description: 'Celebramos nuestra herencia italiana con una noche especial de música, comida y tradiciones.',
        date: '8 de Enero, 2025',
        image: 'https://images.pexels.com/photos/1267697/pexels-photo-1267697.jpeg',
      },
      {
        id: '5',
        title: 'Clases de natación para niños',
        description: 'Nuevos horarios disponibles para las clases de natación infantil en nuestras piscinas.',
        date: '5 de Enero, 2025',
        image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg',
      },
    ];
    setNews(mockNews);
  }, []);

  const handleReadMore = (newsId: string) => {
    console.log('Read more for news:', newsId);
    // Navigate to detailed news view
  };

  const loadMoreNews = () => {
    setVisibleCount(prev => Math.min(prev + 3, news.length));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>
              {isAuthenticated ? '¡Bienvenido de vuelta!' : '¡Bienvenido!'}
            </Text>
            <Text style={styles.clubName}>Stadio Italiano</Text>
          </View>
          <TouchableOpacity style={styles.tvIcon}>
            <Tv size={24} color="#1B365D" />
          </TouchableOpacity>
        </View>

        {/* News Section */}
        <View style={styles.newsSection}>
          <Text style={styles.sectionTitle}>Noticias de Stadio</Text>
          
          {news.slice(0, visibleCount).map(item => (
            <NewsCard
              key={item.id}
              id={item.id}
              title={item.title}
              description={item.description}
              date={item.date}
              image={item.image}
            />
          ))}

          {visibleCount < news.length && (
            <TouchableOpacity style={styles.loadMoreButton} onPress={loadMoreNews}>
              <Text style={styles.loadMoreText}>Cargar más</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  clubName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  tvIcon: {
    padding: 8,
    backgroundColor: '#F0F4F8',
    borderRadius: 8,
  },
  newsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 20,
  },
  loadMoreButton: {
    backgroundColor: '#E8F2FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#1B365D',
  },
  loadMoreText: {
    color: '#1B365D',
    fontSize: 16,
    fontWeight: '600',
  },
});