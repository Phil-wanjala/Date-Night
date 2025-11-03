import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ActivityScreen = () => {
    const [selectedActivities, setSelectedActivities] = useState<number[]>([]);

    const suggestions = [
        { id: 1, label: "Art Class", emoji: "🎨", description: "Get creative together" },
        { id: 2, label: "Night Market", emoji: "🌃", description: "Explore local flavors" },
        { id: 3, label: "Live Music", emoji: "🎶", description: "Enjoy the vibe" },
        { id: 4, label: "Cooking Class", emoji: "🧑‍🍳", description: "Learn something new" },
        { id: 5, label: "Game Night", emoji: "🎮", description: "Fun competition" }
    ];

    const toggleActivitySelection = (id: number) => {
        setSelectedActivities(prev =>
            prev.includes(id) ? prev.filter(activityId => activityId !== id) : [...prev, id]
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContentContainer}>
            <Text style={styles.title}>Activity Style 🎯</Text>
            <Text style={styles.heading}> {`We've `}hand picked some greate ideas for you --</Text>
            <Text style={styles.heading}> or let us whip one up from scratch.</Text>
            <Text style={styles.callToAction}> Tap to save your favourite, or share them with a friend.</Text>
            <Text style={styles.title2}> Suggestions</Text>
            <View style={styles.suggestionsContainer}>
                {suggestions.map((suggestion) => {
                    const isSelected = selectedActivities.includes(suggestion.id);
                    return (
                        <TouchableOpacity key={suggestion.id} style={styles.suggestionBox} onPress={() => toggleActivitySelection(suggestion.id)}>
                            {isSelected ? (
                                <>
                                    <View style={styles.cardContent}>
                                        <Text style={styles.suggestionEmoji}>{suggestion.emoji}</Text>
                                        <View style={styles.textContainer}>
                                            <Text style={styles.suggestionLabel}>{suggestion.label}</Text>
                                            <Text style={styles.suggestionDescription}>{suggestion.description}</Text>
                                        </View>
                                    </View>
                                    <MaterialCommunityIcons name="heart" size={32} color="#a829a2" />
                                </>
                            ) : (
                                <>
                                    <View style={styles.cardContent}>
                                        <Text style={styles.suggestionEmoji}>{suggestion.emoji}</Text>
                                        <View style={styles.textContainer}>
                                            <Text style={styles.suggestionLabel}>{suggestion.label}</Text>
                                            <Text style={styles.suggestionDescription}>{suggestion.description}</Text>
                                        </View>
                                    </View>
                                    <MaterialCommunityIcons name="heart-outline" size={32} color="#a829a2" />
                                </>
                            )}
                        </TouchableOpacity>

                    )
                })}
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.navButton, styles.backButton]} onPress={() => router.back()}>
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.navButton, selectedActivities.length === 0 && styles.inactiveButton, { overflow: 'hidden' }]}
                    onPress={() => router.replace('/(tabs)/Home')}
                    disabled={selectedActivities.length === 0}
                >
                    <LinearGradient
                        colors={selectedActivities.length === 0 ? ['#8d8d8daf', '#8d8d8daf'] : ['#a829a2', '#e03a71']}
                        style={styles.buttonGradient}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 0, y: 1 }}>
                        <Text style={styles.continueButtonText}>Get Started</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}

export default ActivityScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContentContainer: {
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingHorizontal: 20,
        paddingVertical: 35,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
    },
    heading: {
        fontSize: 24
    },
    callToAction: {
        fontSize: 20,
        color: '#868686ff'
    },
    title2: {
        alignSelf: 'flex-start',
        fontWeight: 'bold',
        fontSize: 30,
        color: '#000000ff',
        marginTop: 20,
        marginBottom: 10,
    },
    suggestionsContainer: {
        width: '100%',
    },
    suggestionBox: {
        width: '100%',
        height: 100,
        backgroundColor: '#f0f0f0',
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        justifyContent: 'space-between',
        overflow: 'hidden',
        paddingHorizontal: 20,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    suggestionEmoji: {
        fontSize: 40,
    },
    textContainer: {
        flexDirection: 'column',
        marginLeft: 20,
    },
    suggestionLabel: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    suggestionDescription: {
        fontSize: 18,
        color: '#3f3f3fff',
        marginTop: 4,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
    },
    navButton: {
        width: '48%',
        height: 60,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButton: {
        backgroundColor: '#f1f1f1ff',
    },
    backButtonText: {
        fontWeight: 'bold',
        fontSize: 22,
        color: '#000000ff',
    },
    continueButtonText: {
        fontWeight: 'bold',
        fontSize: 22,
        color: '#ffffffff',
        textAlign: 'center',
    },
    buttonGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    inactiveButton: {
        // Inactive state color is handled by LinearGradient
    }

})