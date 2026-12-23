
import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';

import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

import { Button, Field, Loading } from '@/components/Basic';
import { SessionCard } from '@/components/SessionCard';
import { useAuth } from '@/context/AuthContext';
import {
  useBookings,
  useCancelBooking,
  useCreateBooking,
  useSessions,
} from '@/hooks/useTutorData';
import { useFilterStore } from '@/store/useFilterStore';
import { useProfileStore } from '@/store/useProfileStore';
import {
  RootStackParamList,
  MainTabParamList,
  TutorSession,
  Category,
} from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';
import { distanceM } from '@/utils/distance';
import { setCheckedIn } from '@/services/bookingsApi';

type RootProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

type TabProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

const categories: Array<Category | 'All'> = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export function SessionsScreen({ navigation }: TabProps<'Sessions'>) {
  const {
    data: sessions = [],
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useSessions();

  const { data: bookings = [] } = useBookings();

  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clear = useFilterStore((s) => s.clear);

  const bookedIds = useMemo(
    () => new Set(bookings.map((b) => b.session_id)),
    [bookings]
  );

  const bookedSessions = useMemo(
    () => sessions.filter((s) => bookedIds.has(s.id)),
    [sessions, bookedIds]
  );

  const visible = useMemo(
    () => filterSessions(sessions, query, category),
    [sessions, query, category]
  );

  const render = useCallback(
    ({ item }: { item: TutorSession }) => (
      <SessionCard
        session={item}
        booked={bookedIds.has(item.id)}
        conflict={!!hasConflict(item, bookedSessions)}
        onPress={() =>
          navigation.navigate('SessionDetails', {
            sessionId: item.id,
          })
        }
      />
    ),
    [bookedIds, bookedSessions, navigation]
  );

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>Unable to load sessions</Text>
        <Text style={styles.muted}>
          Check your connection and try again.
        </Text>
        <Button title="Retry" onPress={() => void refetch()} />
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        renderItem={render}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 30,
        }}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => void refetch()}
          />
        }
        ListHeaderComponent={
          <>
            <Text style={styles.heading}>Find a tutor</Text>
            <Text style={styles.muted}>
              {sessions.length} tutoring sessions available
            </Text>

            <Field
              label=""
              value={query}
              onChangeText={setQuery}
              placeholder="Search subject or tutor"
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 12 }}
            >
              {categories.map((c) => (
                <Text
                  key={c}
                  onPress={() => setCategory(c)}
                  style={[
                    styles.chip,
                    category === c && styles.chipActive,
                  ]}
                >
                  {c}
                </Text>
              ))}
            </ScrollView>

            <View style={styles.rowBetween}>
              <Text style={styles.section}>Available sessions</Text>
              <Text onPress={clear} style={styles.clear}>
                Clear
              </Text>
            </View>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.muted}>
            No sessions match your search.
          </Text>
        }
      />
    </View>
  );
}

export function SessionDetailsScreen({
  route,
  navigation,
}: RootProps<'SessionDetails'>) {
  const { sessionId } = route.params;
  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();

  const session = sessions.find((s) => s.id === sessionId);
  const booked = bookings.find((b) => b.session_id === sessionId);

  if (!session) {
    return (
      <View style={styles.page}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={{ padding: 18 }}
    >
      <View
        style={[
          styles.hero,
          { backgroundColor: session.color },
        ]}
      >
        <Text
          style={{
            fontSize: 56,
            color: '#fff',
            fontWeight: '900',
          }}
        >
          {session.subject[0]}
        </Text>
      </View>

      <Text style={styles.heading}>{session.subject}</Text>
      <Text style={styles.muted}>
        {session.category} · {session.seats} seats
      </Text>

      <Text style={styles.paragraph}>
        {session.description}
      </Text>

      <View style={styles.info}>
        <Text style={styles.infoLabel}>Tutor</Text>
        <Text>{session.tutor}</Text>

        <Text style={styles.infoLabel}>When</Text>
        <Text>
          {session.day}, {session.start_time} – {session.end_time}
        </Text>

        <Text style={styles.infoLabel}>Room</Text>
        <Text>{session.room}</Text>
      </View>

      {booked ? (
        <Text style={styles.success}>
          You booked this session.
        </Text>
      ) : null}

      <Button
        title={booked ? 'Already booked' : 'Book this session'}
        disabled={!!booked}
        onPress={() =>
          navigation.navigate('BookSession', { sessionId })
        }
      />

      {booked ? (
        <>
          <Button
            title="Check in"
            outline
            onPress={async () => {
              try {
                const permission =
                  await Location.requestForegroundPermissionsAsync();

                if (!permission.granted) {
                  Alert.alert(
                    'Permission needed',
                    'Allow location access when using check-in.'
                  );
                  return;
                }

                const pos =
                  await Location.getCurrentPositionAsync({});

                const meters = distanceM(
                  pos.coords.latitude,
                  pos.coords.longitude,
                  session.lat,
                  session.lng
                );

                if (meters > 200) {
                  Alert.alert(
                    'Too far away',
                    `You are about ${Math.round(
                      meters
                    )} m from the room. Check-in is allowed within 200 m.`
                  );
                  return;
                }

                await setCheckedIn(booked.id);

                Alert.alert(
                  'Checked in',
                  'Your attendance has been recorded.'
                );
              } catch (error) {
                Alert.alert(
                  'Check-in failed',
                  'Something went wrong. Please check your location and internet connection, then try again.'
                );
              }
            }}
          />

          <Button
            title="Remind me"
            outline
            onPress={async () => {
              const p = await Notifications.requestPermissionsAsync();

              if (!p.granted) {
                Alert.alert(
                  'Permission needed',
                  'Allow notifications to set a reminder.'
                );
                return;
              }

              await Notifications.scheduleNotificationAsync({
                content: {
                  title: `${session.subject} reminder`,
                  body: `Your session is at ${session.room}.`,
                },
                trigger: {
                  type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                  seconds: 5,
                },
              });

              Alert.alert(
                'Reminder set',
                'A test reminder will arrive in 5 seconds.'
              );
            }}
          />
        </>
      ) : null}
    </ScrollView>
  );
}

export function BookSessionScreen({
  route,
  navigation,
}: RootProps<'BookSession'>) {
  const sessionId = route.params.sessionId;

  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();
  const create = useCreateBooking();

  const session = sessions.find((s) => s.id === sessionId);

  const bookedSessions = sessions.filter((s) =>
    bookings.some((b) => b.session_id === s.id)
  );

  const conflict = session
    ? hasConflict(session, bookedSessions)
    : null;

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [acceptConflict, setAcceptConflict] = useState(false);

  const idError =
    submitted && !/^\d{10}$/.test(studentId)
      ? 'Student ID must contain exactly 10 digits.'
      : undefined;

  const topicError =
    submitted && topic.trim().length < 5
      ? 'Topic must have at least 5 characters.'
      : undefined;

  if (!session) {
    return (
      <View style={styles.page}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ padding: 18 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>
          Book {session.subject}
        </Text>

        {conflict ? (
          <View style={styles.warning}>
            <Text
              style={{
                fontWeight: '800',
                color: '#9A3412',
              }}
            >
              Schedule conflict
            </Text>

            <Text style={{ color: '#7C2D12' }}>
              You already booked {conflict.subject} (
              {conflict.day}, {conflict.start_time}–
              {conflict.end_time}).
            </Text>

            <Text
              onPress={() =>
                setAcceptConflict((v) => !v)
              }
              style={{
                marginTop: 8,
                color: '#9A3412',
                fontWeight: '800',
              }}
            >
              {acceptConflict
                ? '✓ Book anyway selected'
                : 'Tap here to Book anyway'}
            </Text>
          </View>
        ) : null}

        <Field
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          keyboardType="number-pad"
          placeholder="10-digit student ID"
          error={idError}
        />

        <Field
          label="What do you need help with?"
          value={topic}
          onChangeText={setTopic}
          placeholder="Describe your topic (5+ characters)"
          multiline
          error={topicError}
        />

        <Button
          title={
            create.isPending
              ? 'Booking…'
              : conflict && !acceptConflict
                ? 'Review conflict'
                : 'Confirm booking'
          }
          disabled={create.isPending}
          onPress={async () => {
            setSubmitted(true);

            if (
              !/^\d{10}$/.test(studentId) ||
              topic.trim().length < 5
            ) {
              return;
            }

            if (conflict && !acceptConflict) {
              Alert.alert(
                'Confirm schedule conflict',
                'Tap “Book anyway” if you still want to continue.'
              );
              return;
            }

            try {
              await create.mutateAsync({
                session_id: session.id,
                student_id: studentId,
                topic: topic.trim(),
              });

              Alert.alert(
                'Booking confirmed',
                'Your tutoring session has been added.',
                [
                  {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                  },
                ]
              );
            } catch {
              Alert.alert(
                'Unable to book',
                'You may already have booked this session.'
              );
            }
          }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function MyBookingsScreen({
  navigation,
}: TabProps<'My Bookings'>) {
  const { data: bookings = [], isLoading } = useBookings();
  const { data: sessions = [] } = useSessions();
  const cancel = useCancelBooking();

  if (isLoading) return <Loading />;

  const rows = bookings
    .map((b) => ({
      booking: b,
      session: sessions.find((s) => s.id === b.session_id),
    }))
    .filter((x) => x.session);

  return (
    <View style={styles.page}>
      <FlatList
        data={rows}
        keyExtractor={(x) => String(x.booking.id)}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={
          <>
            <Text style={styles.heading}>My Bookings</Text>
            <Text style={styles.muted}>
              {rows.length} booked session(s)
            </Text>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.muted}>
            Your bookings will appear here.
          </Text>
        }
        renderItem={({ item }) => (
          <View>
            <SessionCard
              session={item.session as TutorSession}
              booked
              onPress={() =>
                navigation.navigate('SessionDetails', {
                  sessionId: item.booking.session_id,
                })
              }
            />

            {item.booking.checked_in ? (
              <Text style={styles.success}>
                ✓ Checked in
              </Text>
            ) : null}

            <Button
              title="Cancel booking"
              outline
              onPress={() =>
                Alert.alert(
                  'Cancel booking?',
                  'Are you sure you want to cancel this session?',
                  [
                    {
                      text: 'Keep booking',
                      style: 'cancel',
                    },
                    {
                      text: 'Cancel booking',
                      style: 'destructive',
                      onPress: () =>
                        cancel.mutate(item.booking.id),
                    },
                  ]
                )
              }
            />
          </View>
        )}
      />
    </View>
  );
}

export function ProfileScreen() {
  const { user, logout } = useAuth();

  const photoUri = useProfileStore((s) => s.photoUri);
  const setPhotoUri = useProfileStore((s) => s.setPhotoUri);

  const { data: bookings = [] } = useBookings();

  const choose = async (camera: boolean) => {
    if (camera) {
      const p =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!p.granted) {
        Alert.alert(
          'Camera permission',
          'Allow camera access in Settings to take a photo.'
        );
        return;
      }
    }

    const result = camera
      ? await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        })
      : await ImagePicker.launchImageLibraryAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={{
        padding: 20,
        alignItems: 'center',
      }}
    >
      <Text style={styles.heading}>Profile</Text>

      {photoUri ? (
        <Image
          source={{ uri: photoUri }}
          style={styles.photo}
        />
      ) : (
        <View style={styles.photoPlaceholder}>
          <Text style={{ fontSize: 32, color: '#171B55' }}>
            ☺
          </Text>
        </View>
      )}

      <Text
        style={{
          fontWeight: '800',
          color: '#171B55',
          margin: 10,
        }}
      >
        {user?.email}
      </Text>

      <Text style={styles.muted}>
        {bookings.length} booking(s)
      </Text>

      <View style={{ width: '100%', marginTop: 20 }}>
        <Button
          title="Choose photo"
          onPress={() => void choose(false)}
        />

        <Button
          title="Take photo"
          outline
          onPress={() => void choose(true)}
        />

        <Button
          title="Log out"
          outline
          onPress={() =>
            Alert.alert(
              'Log out?',
              'Do you want to sign out?',
              [
                {
                  text: 'Stay',
                  style: 'cancel',
                },
                {
                  text: 'Log out',
                  style: 'destructive',
                  onPress: () => void logout(),
                },
              ]
            )
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F3F4FA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  heading: {
    fontSize: 25,
    fontWeight: '900',
    color: '#171B55',
    marginBottom: 5,
  },
  muted: {
    fontSize: 13,
    color: '#73798C',
    marginBottom: 12,
  },
  section: {
    fontWeight: '800',
    fontSize: 16,
    color: '#171B55',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  clear: {
    color: '#3946A0',
    fontWeight: '700',
  },
  chip: {
    overflow: 'hidden',
    backgroundColor: '#E6E8F2',
    color: '#444A65',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 18,
    marginRight: 7,
    fontSize: 12,
    fontWeight: '700',
  },
  chipActive: {
    backgroundColor: '#171B55',
    color: '#fff',
  },
  hero: {
    height: 130,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  paragraph: {
    color: '#43495D',
    lineHeight: 21,
    marginVertical: 14,
  },
  info: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginVertical: 12,
    gap: 5,
  },
  infoLabel: {
    fontSize: 11,
    color: '#7B8192',
    fontWeight: '800',
    marginTop: 8,
  },
  success: {
    color: '#087443',
    fontWeight: '800',
    marginVertical: 8,
  },
  warning: {
    backgroundColor: '#FFF1E5',
    padding: 14,
    borderRadius: 12,
    marginVertical: 14,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    margin: 18,
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E2E5F2',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 18,
  },
});
