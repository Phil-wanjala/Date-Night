import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const boxSize = (width - 60 - 20) / 2; // (window width - padding - gap) / 2

const MoodBudget = () => {
    const [selectedMoodId, setSelectedMoodId] = useState<number | null>(null);
    const [selectedBudgetId, setSelectedBudgetId] = useState<number | null>(null);

    const moods = [
        { id: 1, label: "Relaxed", emoji: "😌" },
        { id: 4, label: "Energetic", emoji: "⚡️" },
        { id: 3, label: "Romantic", emoji: "💕" },
        { id: 2, label: "Adventurous", emoji: "🌟" }
    ];
    const budget = [
        { id: 1, label: "Free", sign: "$0" },
        { id: 2, label: "Affordable", sign: "$" },
        { id: 3, label: "Moderate", sign: "$$" },
        { id: 4, label: "Expensive", sign: "$$$" },
    ];

    return (
        <LinearGradient
            style={styles.gradientContainer}
            colors={['#ffffffff', '#c3a2cfff']}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.titleText}>Set the Vibe✨</Text>
                <Text style={styles.text}>Choose your mood and budget </Text>
                <Text style={styles.title}>Mood</Text>
                <View style={styles.moodsContainer}>
                    {moods.map((mood) => (
                        <TouchableOpacity key={mood.id} style={styles.moodBox} onPress={() => setSelectedMoodId(mood.id)}>
                            {selectedMoodId === mood.id ? (
                                <LinearGradient colors={['#a829a2', '#e03a71']} style={styles.boxGradient} start={{ x: 1, y: 0 }} end={{ x: 0, y: 1 }}>
                                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                                    <Text style={[styles.moodLabel, styles.selectedText]}>{mood.label}</Text>
                                </LinearGradient>
                            ) : (
                                <>
                                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                                    <Text style={styles.moodLabel}>{mood.label}</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
                <Text style={styles.title}>Budget</Text>
                <View style={styles.budgetContainer}>
                    {budget.map((budgetItem) => (
                        <TouchableOpacity key={budgetItem.id} style={styles.budgetBox} onPress={() => setSelectedBudgetId(budgetItem.id)}>
                            {selectedBudgetId === budgetItem.id ? (
                                <LinearGradient colors={['#a829a2', '#e03a71']} style={styles.boxGradient} start={{ x: 1, y: 0 }} end={{ x: 0, y: 1 }}>
                                    <Text style={[styles.budgetSign, styles.selectedText]}>{budgetItem.sign}</Text>
                                    <Text style={[styles.budgetLabel, styles.selectedText]}>{budgetItem.label}</Text>
                                </LinearGradient>
                            ) : (
                                <>
                                    <Text style={styles.budgetSign}>{budgetItem.sign}</Text>
                                    <Text style={styles.budgetLabel}>{budgetItem.label}</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={[styles.navButton, styles.backButton]} onPress={() => router.back()}>
                        <Text style={styles.backButtonText}>Back</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.navButton, (!selectedMoodId || !selectedBudgetId) && styles.inactiveButton, { overflow: 'hidden' }]}
                        onPress={() => router.navigate('../Onboarding/ActivityScreen')}
                        disabled={!selectedMoodId || !selectedBudgetId}
                    >
                        <LinearGradient
                            colors={(!selectedMoodId || !selectedBudgetId) ? ['#8d8d8daf', '#8d8d8daf'] : ['#a829a2', '#e03a71']}
                            style={styles.buttonGradient}
                            start={{ x: 1, y: 0 }}
                            end={{ x: 0, y: 1 }}>
                            <Text style={styles.buttonText1}>Next</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </LinearGradient>
    )
}

export default MoodBudget

const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
    scrollContainer: {
        padding: 30,
    },
    titleText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#000000ff',
        textAlign: 'center',
        marginBottom: 10,
    },
    text: {
        fontSize: 20,
        color: '#6d6d6dff',
        textAlign: 'center',
        marginBottom: 20,
    },
    title: {
        textAlign: 'left',
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    moodsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    moodBox: {
        width: boxSize,
        height: boxSize,
        backgroundColor: '#f0f0f0',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        overflow: 'hidden',
    },
    selectedMoodBox: {
        // No longer needed
    },
    moodEmoji: {
        fontSize: 40,
    },
    moodLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 5,
    },
    budgetContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    budgetBox: {
        width: boxSize,
        height: boxSize,
        backgroundColor: '#f0f0f0',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        overflow: 'hidden',
    },
    selectedBudgetBox: {
        // No longer needed
    },
    budgetLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 5,
    },
    budgetSign: {
        fontSize: 40,
        fontWeight: 'bold',
    },
    boxGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 15,
    },
    selectedText: {
        color: '#ffffff',
    },
    buttonText: {
        color: '#ffffff',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
    },
    navButton: {
        width: boxSize,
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
        fontSize: 26,
        color: '#000000ff', // This was a duplicate, removed the second one
    },
    continueButton: {
        // backgroundColor is now handled by LinearGradient
    },
    buttonText1: {
        textAlign: 'center',
        color: '#ffffffff',
        fontWeight: 'bold',
        fontSize: 26,
    },
    inactiveButton: {
        // Inactive state color is handled by LinearGradient
    },
    buttonGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    }

});