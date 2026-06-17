import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  View,
  ScrollView,
  SafeAreaView,
  Image,
} from 'react-native';

import { Spacing } from '@/constants/theme';

interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
}

interface GalleryItemProps {
  url: string;
  category: string;
}

function GalleryItem({ url }: GalleryItemProps) {
  return (
    <View style={styles.galleryItem}>
      <Image source={{ uri: url }} style={styles.galleryImage} />
    </View>
  );
}

interface Review {
  id: string;
  rating: number;
  text: string;
}

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<'contacts' | 'gallery' | 'reviews'>('contacts');

  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'Олександр Коваленко', phone: '+380671234567', email: 'alex@example.com' },
    { id: '2', name: 'Марія Шевченко', phone: '+380509876543', email: 'maria@example.com' },
  ]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [contactErrors, setContactErrors] = useState<{ name?: string; phone?: string; email?: string }>({});

  const validateContact = () => {
    const errs: typeof contactErrors = {};
    if (!name.trim()) errs.name = "Ім'я обов'язкове";
    if (!phone.trim() || phone.length < 9) errs.phone = "Некоректний номер телефону (мін. 9 символів)";
    if (!email.trim() || !email.includes('@')) errs.email = "Некоректна адреса електронної пошти";
    setContactErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveContact = () => {
    if (!validateContact()) return;

    if (editingContactId) {
      setContacts(contacts.map(c => c.id === editingContactId ? { id: editingContactId, name, phone, email } : c));
      setEditingContactId(null);
    } else {
      setContacts([...contacts, { id: Date.now().toString(), name, phone, email }]);
    }
    setName('');
    setPhone('');
    setEmail('');
    setContactErrors({});
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContactId(contact.id);
    setName(contact.name);
    setPhone(contact.phone);
    setEmail(contact.email);
    setContactErrors({});
  };

  const handleDeleteContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
    if (editingContactId === id) {
      setEditingContactId(null);
      setName('');
      setPhone('');
      setEmail('');
    }
  };

  const categories = ['Усі', 'Природа', 'Міста', 'Тварини'];
  const [selectedCategory, setSelectedCategory] = useState('Усі');
  const galleryData: GalleryItemProps[] = [
    { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80', category: 'Природа' },
    { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80', category: 'Природа' },
    { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=400&q=80', category: 'Міста' },
    { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&q=80', category: 'Міста' },
    { url: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=400&q=80', category: 'Тварини' },
    { url: 'https://images.unsplash.com/photo-1472491235688-bdc81a63246e?w=400&q=80', category: 'Тварини' },
  ];

  const filteredGallery = selectedCategory === 'Усі'
    ? galleryData
    : galleryData.filter(item => item.category === selectedCategory);

  const [reviews, setReviews] = useState<Review[]>([
    { id: '1', rating: 5, text: 'Чудовий товар! Рекомендую всім.' },
    { id: '2', rating: 4, text: 'Якість хороша, але доставка була трохи довгою.' },
  ]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);

  const handleSaveReview = () => {
    if (!reviewText.trim()) return;

    if (editingReviewId) {
      setReviews(reviews.map(r => r.id === editingReviewId ? { id: editingReviewId, rating, text: reviewText } : r));
      setEditingReviewId(null);
    } else {
      setReviews([...reviews, { id: Date.now().toString(), rating, text: reviewText }]);
    }
    setRating(5);
    setReviewText('');
  };

  const handleEditReview = (review: Review) => {
    setEditingReviewId(review.id);
    setRating(review.rating);
    setReviewText(review.text);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.tabBar}>
        {(['contacts', 'gallery', 'reviews'] as const).map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tabButton,
              activeTab === tab && styles.tabButtonActive,
            ]}>
            <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>
              {tab === 'contacts' ? 'Контакти' : tab === 'gallery' ? 'Галерея' : 'Відгуки'}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeTab === 'contacts' && (
          <View style={styles.container}>
            <Text style={styles.sectionTitle}>
              {editingContactId ? 'Редагувати контакт' : 'Додати новий контакт'}
            </Text>
            
            <View style={styles.form}>
              <TextInput
                style={styles.input}
                placeholder="Ім'я"
                value={name}
                onChangeText={setName}
              />
              {contactErrors.name && <Text style={styles.errorText}>{contactErrors.name}</Text>}

              <TextInput
                style={styles.input}
                placeholder="Телефон"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
              {contactErrors.phone && <Text style={styles.errorText}>{contactErrors.phone}</Text>}

              <TextInput
                style={styles.input}
                placeholder="Електронна пошта"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
              {contactErrors.email && <Text style={styles.errorText}>{contactErrors.email}</Text>}

              <Pressable onPress={handleSaveContact} style={styles.button}>
                <Text style={styles.buttonText}>
                  {editingContactId ? 'Оновити контакт' : 'Зберегти контакт'}
                </Text>
              </Pressable>
              
              {editingContactId && (
                <Pressable
                  onPress={() => {
                    setEditingContactId(null);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setContactErrors({});
                  }}
                  style={[styles.button, styles.cancelButton]}>
                  <Text style={styles.buttonText}>Скасувати</Text>
                </Pressable>
              )}
            </View>

            <Text style={styles.sectionTitle}>Список контактів</Text>
            <View style={styles.list}>
              {contacts.map((contact) => (
                <View key={contact.id} style={styles.contactItem}>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    <Text style={styles.contactDetails}>{contact.phone}</Text>
                    <Text style={styles.contactDetails}>{contact.email}</Text>
                  </View>
                  <View style={styles.actionButtons}>
                    <Pressable onPress={() => handleEditContact(contact)} style={styles.editButton}>
                      <Text style={styles.actionButtonText}>Редаг.</Text>
                    </Pressable>
                    <Pressable onPress={() => handleDeleteContact(contact.id)} style={styles.deleteButton}>
                      <Text style={styles.actionButtonText}>Видал.</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'gallery' && (
          <View style={styles.container}>
            <View style={styles.categoryRow}>
              {categories.map((cat) => (
                <Pressable
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={[
                    styles.categoryChip,
                    selectedCategory === cat && styles.categoryChipActive,
                  ]}>
                  <Text style={[styles.categoryChipText, selectedCategory === cat && styles.categoryChipTextActive]}>
                    {cat}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.galleryGrid}>
              {filteredGallery.map((item, idx) => (
                <GalleryItem key={idx} url={item.url} category={item.category} />
              ))}
            </View>
          </View>
        )}

        {activeTab === 'reviews' && (
          <View style={styles.container}>
            <Text style={styles.sectionTitle}>
              {editingReviewId ? 'Редагувати відгук' : 'Залишити відгук про товар'}
            </Text>

            <View style={styles.form}>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Pressable key={star} onPress={() => setRating(star)}>
                    <Text style={[styles.starIcon, rating >= star && styles.starIconActive]}>
                      ★
                    </Text>
                  </Pressable>
                ))}
              </View>

              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Ваш відгук..."
                multiline
                numberOfLines={4}
                value={reviewText}
                onChangeText={setReviewText}
              />

              <Pressable onPress={handleSaveReview} style={styles.button}>
                <Text style={styles.buttonText}>
                  {editingReviewId ? 'Оновити відгук' : 'Надіслати відгук'}
                </Text>
              </Pressable>
            </View>

            <Text style={styles.sectionTitle}>Відгуки покупців</Text>
            <View style={styles.list}>
              {reviews.map((rev) => (
                <View key={rev.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewStars}>
                      {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                    </Text>
                    <Pressable onPress={() => handleEditReview(rev)} style={styles.editReviewLink}>
                      <Text style={styles.editReviewLinkText}>Редагувати</Text>
                    </Pressable>
                  </View>
                  <Text style={styles.reviewText}>{rev.text}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  tabButton: {
    flex: 1,
    paddingVertical: Spacing.two + 4,
    alignItems: 'center',
  },
  tabButtonActive: {
    borderBottomWidth: 3,
    borderBottomColor: '#007AFF',
  },
  tabLabel: {
    color: '#6C757D',
    fontWeight: '600',
    fontSize: 14,
  },
  tabLabelActive: {
    color: '#007AFF',
  },
  scrollContent: {
    padding: Spacing.three,
  },
  container: {
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginTop: Spacing.two,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: Spacing.three,
    borderRadius: Spacing.two,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: Spacing.one + 2,
    paddingHorizontal: Spacing.two,
    fontSize: 16,
    color: '#495057',
    backgroundColor: '#F8F9FA',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    paddingVertical: Spacing.two,
  },
  errorText: {
    color: '#DC3545',
    fontSize: 13,
    marginTop: -4,
    marginLeft: 2,
  },
  button: {
    backgroundColor: '#007AFF',
    height: 48,
    borderRadius: Spacing.one + 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  cancelButton: {
    backgroundColor: '#6C757D',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  list: {
    gap: Spacing.two,
  },
  contactItem: {
    backgroundColor: '#FFFFFF',
    padding: Spacing.three,
    borderRadius: Spacing.two,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  contactInfo: {
    flex: 1,
    gap: 2,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
  },
  contactDetails: {
    fontSize: 14,
    color: '#6C757D',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  editButton: {
    backgroundColor: '#FFC107',
    paddingVertical: Spacing.one + 2,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.one,
  },
  deleteButton: {
    backgroundColor: '#DC3545',
    paddingVertical: Spacing.one + 2,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.one,
  },
  actionButtonText: {
    color: '#212529',
    fontWeight: '600',
    fontSize: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: Spacing.one,
    flexWrap: 'wrap',
    marginBottom: Spacing.one,
  },
  categoryChip: {
    paddingVertical: Spacing.one + 2,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.four,
    backgroundColor: '#E9ECEF',
  },
  categoryChipActive: {
    backgroundColor: '#007AFF',
  },
  categoryChipText: {
    color: '#495057',
    fontWeight: '600',
    fontSize: 13,
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    justifyContent: 'space-between',
  },
  galleryItem: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: Spacing.two,
    overflow: 'hidden',
    backgroundColor: '#E9ECEF',
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.one,
    marginBottom: Spacing.one,
  },
  starIcon: {
    fontSize: 32,
    color: '#DEE2E6',
  },
  starIconActive: {
    color: '#FFC107',
  },
  reviewItem: {
    backgroundColor: '#FFFFFF',
    padding: Spacing.three,
    borderRadius: Spacing.two,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    gap: Spacing.one,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewStars: {
    color: '#FFC107',
    fontSize: 16,
    letterSpacing: 2,
  },
  editReviewLinkText: {
    color: '#007AFF',
    fontSize: 13,
    fontWeight: '600',
  },
  editReviewLink: {
    padding: 2,
  },
  reviewText: {
    fontSize: 15,
    color: '#495057',
    lineHeight: 20,
  },
});
