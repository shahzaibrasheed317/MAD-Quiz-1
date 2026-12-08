import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { db } from '@/config/firebase';

const CATEGORIES = ['FICTION', 'SELF DEVELOPMENT', 'MYSTERY', 'HISTORY'] as const;

interface SubmittedReceipt {
  id: string;
  title: string;
  author: string;
  category: string;
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const primaryBg = isDark ? '#FFFFFF' : '#111111';
  const primaryText = isDark ? '#000000' : '#FFFFFF';
  const inputBg = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)';
  const textColor = isDark ? '#FFFFFF' : '#111111';
  const mutedText = isDark ? '#A1A1AA' : '#71717A';
  const errorColor = isDark ? '#F87171' : '#DC2626';
  const successTitleColor = isDark ? '#4ADE80' : '#15803D';
  const successDetailColor = isDark ? '#86EFAC' : '#166534';

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedReceipt | null>(null);

  const handleSubmit = async () => {
    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedTitle || !trimmedAuthor) {
      setErrorMessage('Please enter both the book title and author name.');
      setSubmitted(null);
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    setSubmitted(null);

    try {
      const docRef = await addDoc(collection(db, 'books'), {
        title: trimmedTitle,
        author: trimmedAuthor,
        category,
        notes: trimmedNotes,
        createdAt: serverTimestamp(),
      });

      setSubmitted({
        id: docRef.id,
        title: trimmedTitle,
        author: trimmedAuthor,
        category,
      });
      setTitle('');
      setAuthor('');
      setCategory(CATEGORIES[0]);
      setNotes('');
    } catch (err) {
      console.error('Firebase submission error:', err);
      setErrorMessage('Failed to store form in Firebase. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <ThemedText style={styles.infoText}>Muhammad Shahzaib Rasheed</ThemedText>
          <ThemedText style={styles.infoTextBottom}>Roll No: 2025(S)-ADP-CS-02</ThemedText>

          <ThemedView style={styles.formCard}>
            <ThemedText style={styles.formTitle}>Submit a Book</ThemedText>
            <ThemedText style={styles.formSubtitle}>
              Save a book entry directly to Firebase Firestore.
            </ThemedText>

            <ThemedText style={styles.label}>Book Title</ThemedText>
            <TextInput
              style={[styles.input, { color: textColor, backgroundColor: inputBg }]}
              placeholder="e.g. Atomic Habits"
              placeholderTextColor={mutedText}
              value={title}
              onChangeText={setTitle}
              editable={!submitting}
            />

            <ThemedText style={styles.label}>Author Name</ThemedText>
            <TextInput
              style={[styles.input, { color: textColor, backgroundColor: inputBg }]}
              placeholder="e.g. James Clear"
              placeholderTextColor={mutedText}
              value={author}
              onChangeText={setAuthor}
              editable={!submitting}
            />

            <ThemedText style={styles.label}>Category</ThemedText>
            <View style={styles.chipRow}>
              {CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <Pressable
                    key={item}
                    disabled={submitting}
                    onPress={() => setCategory(item)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active ? primaryBg : 'transparent',
                        borderColor: active ? primaryBg : 'rgba(150, 150, 150, 0.25)',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        { color: active ? primaryText : mutedText },
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <ThemedText style={styles.label}>Notes (Optional)</ThemedText>
            <TextInput
              style={[styles.input, styles.textArea, { color: textColor, backgroundColor: inputBg }]}
              placeholder="Why do you recommend this book?"
              placeholderTextColor={mutedText}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              editable={!submitting}
            />

            {errorMessage && (
              <View style={styles.errorBanner}>
                <Text style={[styles.errorText, { color: errorColor }]}>{errorMessage}</Text>
              </View>
            )}

            {submitted && (
              <View style={styles.successBanner}>
                <Text style={[styles.successTitle, { color: successTitleColor }]}>
                  Form submitted and stored in Firebase!
                </Text>
                <Text style={[styles.successDetail, { color: successDetailColor }]}>
                  Saved &ldquo;{submitted.title}&rdquo; by {submitted.author} ({submitted.category})
                </Text>
                <Text style={[styles.successId, { color: successDetailColor }]}>
                  Document ID: {submitted.id}
                </Text>
              </View>
            )}

            <Pressable
              style={[
                styles.submitBtn,
                { backgroundColor: primaryBg, opacity: submitting ? 0.65 : 1 },
              ]}
              onPress={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <View style={styles.loadingRow}>
                  <ActivityIndicator size="small" color={primaryText} />
                  <Text style={[styles.submitBtnText, { color: primaryText }]}>
                    Saving to Firebase...
                  </Text>
                </View>
              ) : (
                <Text style={[styles.submitBtnText, { color: primaryText }]}>
                  Submit to Firebase
                </Text>
              )}
            </Pressable>
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingTop: 48,
    paddingBottom: 120,
  },
  infoText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  infoTextBottom: {
    fontSize: 15,
    marginBottom: 24,
    opacity: 0.65,
  },
  formCard: {
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(150, 150, 150, 0.2)',
  },
  formTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 14,
    opacity: 0.65,
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.75,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(150, 150, 150, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 16,
  },
  textArea: {
    minHeight: 88,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  errorBanner: {
    backgroundColor: 'rgba(220, 38, 38, 0.12)',
    borderColor: 'rgba(220, 38, 38, 0.35)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
  },
  successBanner: {
    backgroundColor: 'rgba(22, 163, 74, 0.12)',
    borderColor: 'rgba(22, 163, 74, 0.35)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  successTitle: {
    color: '#15803D',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  successDetail: {
    color: '#166534',
    fontSize: 13,
    marginBottom: 4,
  },
  successId: {
    color: '#166534',
    fontSize: 12,
    opacity: 0.85,
  },
  submitBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
