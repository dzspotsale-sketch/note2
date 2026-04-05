import React, { useState, useLayoutEffect } from 'react';
import {
  View, TextInput, StyleSheet, TouchableOpacity,
  Text, Alert, Share, KeyboardAvoidingView, Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function NoteScreen({ route, navigation }) {
  const { note, allNotes, storageKey } = route.params;

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const saveNote = async () => {
    if (!title.trim() && !content.trim()) {
      navigation.goBack();
      return;
    }

    const now = Date.now();
    let updated;

    if (note) {
      // Edit existing
      updated = allNotes.map(n =>
        n.id === note.id ? { ...n, title: title.trim(), content: content.trim(), updatedAt: now } : n
      );
    } else {
      // New note
      const newNote = {
        id: String(now),
        title: title.trim(),
        content: content.trim(),
        createdAt: now,
        updatedAt: now,
      };
      updated = [newNote, ...allNotes];
    }

    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (e) {
      Alert.alert('Error', 'Failed to save note.');
    }
    navigation.goBack();
  };

  const shareNote = async () => {
    try {
      await Share.share({
        message: `${title}\n\n${content}`,
        title: title || 'Note',
      });
    } catch (e) {
      Alert.alert('Error', 'Could not share note.');
    }
  };

  // Header buttons
  useLayoutEffect(() => {
    navigation.setOptions({
      title: note ? 'Edit Note' : 'New Note',
      headerRight: () => (
        <View style={{ flexDirection: 'row', marginRight: 8 }}>
          <TouchableOpacity onPress={shareNote} style={{ marginRight: 16 }}>
            <Text style={styles.headerBtn}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={saveNote}>
            <Text style={styles.headerBtn}>Save</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  }, [title, content]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TextInput
        style={styles.titleInput}
        placeholder="Title"
        placeholderTextColor="#bbb"
        value={title}
        onChangeText={setTitle}
        maxLength={100}
        returnKeyType="next"
      />
      <View style={styles.divider} />
      <TextInput
        style={styles.contentInput}
        placeholder="Start writing your note..."
        placeholderTextColor="#bbb"
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
        autoFocus={!note}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDE7' },
  titleInput: {
    fontSize: 20,
    fontWeight: '600',
    color: '#212121',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 16,
  },
  contentInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingHorizontal: 16,
    paddingTop: 12,
    lineHeight: 22,
  },
  headerBtn: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
});
