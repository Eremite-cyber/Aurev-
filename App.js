
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar
} from 'react-native';

const COLORS = {
  background: '#0B0B0F',
  card: '#17171F',
  accent: '#B89AFF',
  white: '#FFFFFF',
  muted: '#92929E',
  border: '#292934'
};

const communities = [
  { name: 'Creative Minds', detail: 'Art, music and imagination', members: '12.4k members' },
  { name: 'The Open Circle', detail: 'Real conversations and belonging', members: '8.2k members' },
  { name: 'Future Builders', detail: 'Ideas, innovation and technology', members: '5.7k members' },
];

const creators = [
  { name: 'Amara', category: 'Music & Lifestyle', initial: 'A' },
  { name: 'Daniel', category: 'Photography', initial: 'D' },
  { name: 'Zara', category: 'Art & Culture', initial: 'Z' },
];

export default function App() {
  const [page, setPage] = useState('Home');
  const [posts, setPosts] = useState([
    {
      name: 'AUREV Community',
      text: 'A space for genuine people, meaningful connections and extraordinary experiences.',
      likes: 24
    },
    {
      name: 'Creative Minds',
      text: 'Your ideas deserve a place in the world. Never stop creating.',
      likes: 18
    }
  ]);

  const [postText, setPostText] = useState('');
  const [following, setFollowing] = useState([]);
  const [joined, setJoined] = useState([]);

  const addPost = () => {
    if (!postText.trim()) return;

    setPosts([
      { name: 'You', text: postText.trim(), likes: 0 },
      ...posts
    ]);
    setPostText('');
    setPage('Connect');
  };

  const Header = () => (
    <View style={styles.header}>
      <Text style={styles.logo}>AUREV</Text>
      <Text style={styles.headerIcon}>◉</Text>
    </View>
  );

  const SectionTitle = ({ title, subtitle }) => (
    <View style={styles.sectionTitle}>
      <Text style={styles.heading}>{title}</Text>
      <Text style={styles.muted}>{subtitle}</Text>
    </View>
  );

  const Home = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>WELCOME TO AUREV</Text>
        <Text style={styles.heroTitle}>
          Be yourself.{'\n'}Find your people.
        </Text>
        <Text style={styles.heroDescription}>
          A world of connection, creativity, discovery and intelligence.
        </Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => setPage('Connect')}
        >
          <Text style={styles.buttonText}>Explore AUREV →</Text>
        </TouchableOpacity>
      </View>

      <SectionTitle
        title="Your world awaits"
        subtitle="Explore everything AUREV has to offer."
      />

      {[
        ['Connect', '◈', 'People. Connections. Belonging.'],
        ['Experience', '✧', 'Discover something extraordinary.'],
        ['Create', '+', 'Share your imagination with the world.'],
        ['Intelligence', '◎', 'Meet your intelligent companion.']
      ].map(item => (
        <TouchableOpacity
          key={item[0]}
          style={styles.featureCard}
          onPress={() => setPage(item[0])}
        >
          <Text style={styles.featureIcon}>{item[1]}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item[0]}</Text>
            <Text style={styles.muted}>{item[2]}</Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const Connect = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SectionTitle
        title="Connect"
        subtitle="People. Connections. Belonging."
      />

      <Text style={styles.subheading}>People you might like</Text>

      {creators.map(person => (
        <View style={styles.personCard} key={person.name}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{person.initial}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{person.name}</Text>
            <Text style={styles.muted}>{person.category}</Text>
          </View>
          <TouchableOpacity
            style={styles.smallButton}
            onPress={() =>
              setFollowing(old =>
                old.includes(person.name)
                  ? old.filter(n => n !== person.name)
                  : [...old, person.name]
              )
            }
          >
            <Text style={styles.smallButtonText}>
              {following.includes(person.name) ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <Text style={styles.subheading}>Communities to explore</Text>

      {communities.map(community => (
        <View style={styles.featureCard} key={community.name}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{community.name}</Text>
            <Text style={styles.muted}>{community.detail}</Text>
            <Text style={styles.eyebrow}>{community.members}</Text>
          </View>
          <TouchableOpacity
            style={styles.smallButton}
            onPress={() =>
              setJoined(old =>
                old.includes(community.name)
                  ? old.filter(n => n !== community.name)
                  : [...old, community.name]
              )
            }
          >
            <Text style={styles.smallButtonText}>
              {joined.includes(community.name) ? 'Joined' : 'Join'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <Text style={styles.subheading}>Your community feed</Text>

      {posts.map((post, index) => (
        <View style={styles.postCard} key={index}>
          <Text style={styles.cardTitle}>{post.name}</Text>
          <Text style={styles.postText}>{post.text}</Text>
          <Text style={styles.muted}>♡ {post.likes} likes</Text>
        </View>
      ))}
    </ScrollView>
  );

  const Experience = () => (
    <ScrollView>
      <SectionTitle
        title="Experience"
        subtitle="Discover more of the world around you."
      />

      {[
        ['Discover', 'Explore ideas, cultures and new perspectives.'],
        ['Entertainment', 'Music, videos and creative experiences.'],
        ['Learning', 'Grow your knowledge and discover new skills.'],
        ['Culture', 'Celebrate creativity and humanity.'],
        ['Events', 'Find experiences worth remembering.']
      ].map(item => (
        <View style={styles.featureCard} key={item[0]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item[0]}</Text>
            <Text style={styles.muted}>{item[1]}</Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </View>
      ))}
    </ScrollView>
  );

  const Create = () => (
    <ScrollView>
      <SectionTitle
        title="Create"
        subtitle="Your imagination belongs here."
      />

      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        placeholderTextColor={COLORS.muted}
        multiline
        value={postText}
        onChangeText={setPostText}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={addPost}>
        <Text style={styles.buttonText}>Publish post</Text>
      </TouchableOpacity>

      <Text style={styles.muted}>
        Express yourself. Share your creativity. Inspire someone.
      </Text>
    </ScrollView>
  );

  const Intelligence = () => (
    <ScrollView>
      <SectionTitle
        title="AUREV Intelligence"
        subtitle="An intelligent companion for your world."
      />

      <View style={styles.intelligenceCard}>
        <Text style={styles.featureIcon}>✧</Text>
        <Text style={styles.heroTitle}>Hello, human.</Text>
        <Text style={styles.muted}>
          A new way to explore ideas, learn, create and communicate.
        </Text>
        <Text style={styles.eyebrow}>INTELLIGENCE EXPERIENCE COMING SOON</Text>
      </View>
    </ScrollView>
  );

  const Profile = () => (
    <ScrollView>
      <SectionTitle
        title="Your Profile"
        subtitle="Your identity. Your world. Your story."
      />

      <View style={styles.intelligenceCard}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarText}>Y</Text>
        </View>
        <Text style={styles.heading}>Your AUREV identity</Text>
        <Text style={styles.muted}>
          Create your personal profile and let the world discover you.
        </Text>
      </View>

      <TouchableOpacity style={styles.featureCard}>
        <Text style={styles.cardTitle}>Edit profile</Text>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.featureCard}>
        <Text style={styles.cardTitle}>Settings & Privacy</Text>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const screens = {
    Home,
    Connect,
    Experience,
    Create,
    Intelligence,
    Profile
  };

  const CurrentScreen = screens[page] || Home;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <Header />

      <View style={styles.content}>
        <CurrentScreen />
      </View>

      <View style={styles.navigation}>
        {[
          ['Home', '⌂'],
          ['Connect', '◈'],
          ['Experience', '✧'],
          ['Create', '+'],
          ['Profile', '◎']
        ].map(item => (
          <TouchableOpacity
            key={item[0]}
            style={styles.navItem}
            onPress={() => setPage(item[0])}
          >
            <Text style={[
              styles.navIcon,
              page === item[0] && { color: COLORS.accent }
            ]}>
              {item[1]}
            </Text>
            <Text style={[
              styles.navText,
              page === item[0] && { color: COLORS.accent }
            ]}>
              {item[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  header: {
    height: 65,
    paddingHorizontal: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: COLORS.border
  },
  logo: {
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 5,
    color: COLORS.white
  },
  headerIcon: {
    color: COLORS.accent,
    fontSize: 24
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20
  },
  hero: {
    paddingVertical: 35,
    paddingHorizontal: 22,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    marginBottom: 28
  },
  eyebrow: {
    color: COLORS.accent,
    fontSize: 10,
    letterSpacing: 2,
    marginVertical: 10,
    fontWeight: '700'
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 36,
    fontWeight: '800',
    marginVertical: 12
  },
  heroDescription: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22
  },
  primaryButton: {
    backgroundColor: COLORS.accent,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 18
  },
  buttonText: {
    color: '#15121D',
    fontWeight: '800'
  },
  sectionTitle: {
    marginBottom: 22
  },
  heading: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: '800',
    marginBottom: 7
  },
  muted: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19
  },
  subheading: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 12
  },
  featureCard: {
    backgroundColor: COLORS.card,
    padding: 17,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  featureIcon: {
    color: COLORS.accent,
    fontSize: 28,
    marginRight: 8
  },
  cardTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 5
  },
  arrow: {
    color: COLORS.accent,
    fontSize: 20
  },
  personCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 13,
    borderRadius: 14,
    marginBottom: 10,
    gap: 12
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#373044',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarLarge: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#373044',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  avatarText: {
    color: COLORS.accent,
    fontSize: 23,
    fontWeight: '800'
  },
  smallButton: {
    backgroundColor: '#332A46',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9
  },
  smallButtonText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '700'
  },
  postCard: {
    backgroundColor: COLORS.card,
    padding: 17,
    borderRadius: 14,
    marginBottom: 12
  },
  postText: {
    color: COLORS.white,
    fontSize: 14,
    lineHeight: 22,
    marginVertical: 12
  },
  input: {
    minHeight: 150,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 17,
    color: COLORS.white,
    textAlignVertical: 'top',
    fontSize: 15
  },
  intelligenceCard: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 20
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#121219',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 12
  },
  navItem: {
    alignItems: 'center',
    flex: 1
  },
  navIcon: {
    color: COLORS.muted,
    fontSize: 21,
    marginBottom: 4
  },
  navText: {
    color: COLORS.muted,
    fontSize: 9
  }
});
