import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Onboarding2 = () => {
    const groupTypes = [
        { id: 1, label: "Couple", emoji: "👩‍❤️‍👨", description: "Romantic dates for two" },
        { id: 2, label: "Friends", emoji: "🧑‍🤝‍🧑", description: "Fun with crew" },
        { id: 3, label: "Family", emoji: "👨‍👩‍👧‍👦", description: "Quality time together" },
        { id: 4, label: "Solo", emoji: "🧍", description: "Me time activities" }
    ];

    return (
        <LinearGradient
            style={styles.gradientContainer}
            colors={['#ffffffff', '#c3a2cfff']}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.container}>
                    <Text style={styles.titleText}>Hey there!</Text>
                    <Text style={styles.text}>Tell us what kind of night {`you're`} looking for....{'\n'} We help you plan the perfect night in or out -- even if {`it's`} last minute</Text>
                </View>
                <Text style={styles.title}> Group Type</Text>
                <View style={styles.groupTypesContainer}>
                    {groupTypes.map((group) => (
                        <TouchableOpacity key={group.id} style={styles.groupTypeBox}>
                            <Text style={styles.groupTypeEmoji}>{group.emoji}</Text>
                            <View style={styles.textContainer}>
                                <Text style={styles.groupTypeLabel}>{group.label}</Text>
                                <Text style={styles.groupTypeDescription}>{group.description}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={[styles.navButton, styles.backButton]} onPress={() => { router.navigate('../Onboarding/Welcome') }}>
                        <Text style={[styles.buttonText, styles.buttonText]}>Back</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.navButton, styles.continueButton]} onPress={() => router.navigate('../Home')}>
                        <Text style={styles.buttonText1}>Continue</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

        </LinearGradient>
    )
}

export default Onboarding2

const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
    scrollContainer: {
        paddingBottom: 20,
    },
    container: {
        padding: 15,
    },
    titleText: {
        fontSize: 80,
        fontWeight: 'bold',
        color: '#881db3ff',
        textAlign: 'center',
    },
    text: {
        justifyContent: 'center',
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: '#6d6d6dff'
    },
    title: {
        textAlign: 'left',
        fontSize: 40,
        fontWeight: 'bold',
        color: '#000000ff',
        paddingLeft: 40,
    },
    groupTypesContainer: {
        flexDirection: 'column',
        marginTop: 20,
        paddingHorizontal: 10,
        alignItems: 'center',

    },
    groupTypeBox: {
        width: 350,
        height: 100,
        backgroundColor: '#f0f0f0',
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 5,
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    groupTypeEmoji: {
        fontSize: 40,
    },
    groupTypeLabel: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    textContainer: {
        flexDirection: 'column',
        marginLeft: 20,
    },
    groupTypeDescription: {
        fontSize: 18,
        color: '#3f3f3fff',
        marginTop: 4,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 20,
    },
    navButton: {
        width: 150,
        height: 50,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButton: {
        backgroundColor: '#f1f1f1ff',
    },
    buttonText: {
        fontWeight: 'bold',
        fontSize: 26,
        color: '#000000ff',
    },
    buttonText1: {
        fontWeight: 'bold',
        fontSize: 26,
        color: '#ffffffff',
    },

    continueButton: {
        backgroundColor: '#ee63cbff',
        justifyContent: 'center',
        alignItems: 'center',
    }
})