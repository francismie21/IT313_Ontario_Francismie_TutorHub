import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { TutorSession } from '@/types/tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
  conflict?: boolean;
};

export const SessionCard = React.memo(function SessionCard({
  session,
  booked,
  onPress,
  conflict = false,
}: SessionCardProps) {
  const accessibilityLabel = [
    `${session.subject} tutoring session`,
    `Category: ${session.category}`,
    `${session.day}, ${session.start_time} to ${session.end_time}`,
    `Tutor: ${session.tutor}`,
    booked ? 'Already booked' : 'Not booked',
    conflict ? 'Schedule conflict' : '',
  ]
    .filter(Boolean)
    .join('. ');

  return (
    <Pressable
      onPress={onPress}
      accessible
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[styles.avatar, { backgroundColor: session.color }]}
        accessible={false}
      >
        <Text style={styles.initial}>
          {session.subject.charAt(0)}
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{session.subject}</Text>

          {booked ? <Text style={styles.booked}>Booked</Text> : null}

          {conflict ? <Text style={styles.conflict}>Conflict</Text> : null}
        </View>

        <Text style={styles.meta}>
          {session.category} · {session.day}, {session.start_time}–{session.end_time}
        </Text>

        <Text numberOfLines={2} style={styles.desc}>
          {session.description}
        </Text>

        <Text style={styles.tutor}>Tutor: {session.tutor}</Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    ...Platform.select({
      ios: {
        shadowColor: '#11164D',
        shadowOpacity: 0.08,
        shadowRadius: 9,
        shadowOffset: { width: 0, height: 3 },
      },
      android: {
        elevation: 2,
      },
      default: {},
    }),
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  body: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: '#151A4E',
    flexShrink: 1,
  },
  booked: {
    fontSize: 10,
    color: '#087443',
    backgroundColor: '#DDF7E9',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
    fontWeight: '700',
  },
  conflict: {
    fontSize: 10,
    color: '#9A3412',
    backgroundColor: '#FFEDD5',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    color: '#60677C',
    marginTop: 4,
  },
  desc: {
    fontSize: 12,
    color: '#42485B',
    marginTop: 6,
    lineHeight: 17,
  },
  tutor: {
    fontSize: 11,
    color: '#7A8091',
    marginTop: 5,
  },
});