import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function NoteCard({ note, onPress, onDelete }) {
  const preview = note.content.length > 80
    ? note.content.substring(0, 80) + '...'
    : note.content;

  const date = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={1}>{note.title || 'Untitled'}</Text>
        <TouchableOpacity onPress={onDelete} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={styles.delete}>✕</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.preview} numberOfLines={2}>{preview || 'No content'}</Text>
      <Text style={styles.date}>{date}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFDE7',
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    flex: 1,
    marginRight: 8,
  },
  delete: {
    fontSize: 16,
    color: '#999',
  },
  preview: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
  },
  date: {
    fontSize: 11,
    color: '#aaa',
    textAlign: 'right',
  },
});
