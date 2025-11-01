// Import necessary components from react and react-native
import { LinearGradient } from 'expo-linear-gradient'; // For bare React Native
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import Button from '../components/Button';


// import LinearGradient from 'expo-linear-gradient'; // For Expo

// Define your component
const Welcome = () => {
    const categories = [
        { id: 1, label: "Romantic", emoji: "💕" },
        { id: 2, label: "Lively", emoji: "🎉" },
        { id: 3, label: "Casual", emoji: "☕" },
        { id: 4, label: "At Home", emoji: "🏠" }
    ];


    return (
        // The LinearGradient component is the root for the background gradient.
        <LinearGradient
            style={styles.gradientContainer}
            colors={['#ffffffff', '#c3a2cfff']}
        >
            <View style={styles.contentContainer}>
                <View style={styles.innerContent}>
                    <Text style={styles.titleText1}>Welcome to</Text>
                    <Text style={styles.titleText2}>DATE NIGHT</Text>
                    <Text style={styles.titleText3}>Find fun ideas for couples, friends, or small groups</Text>
                    <Text style={styles.titleText4}> What kind of night are you looking for?</Text>
                    <View style={styles.categoriesContainer}>
                        {categories.map((category) => (
                            <TouchableOpacity key={category.id} style={styles.categoryBox}>
                                <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                                <Text style={styles.categoryLabel}>{category.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TouchableOpacity style={styles.button} onPress={() => router.navigate('../Onboarding/Onboarding2')}>
                        <Text style={styles.buttonText}>Continue</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        marginVertical: 30,
        width: '100%',
    },
    categoryBox: {
        width: 150,
        height: 150,
        backgroundColor: '#f0f0f0',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 10,
        padding: 10,
    },
    categoryEmoji: {
        fontSize: 40,
    },
    categoryLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
    },
    gradientContainer: {
        flex: 1,
    },
    contentContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        textAlign: 'center',
        paddingTop: 40,
    },
    innerContent: {
        alignItems: 'center',
    },
    titleText1: {
        fontSize: 40,
        fontWeight: '300',
        color: '#ee63cbff',
        textAlign: 'center',
    },
    titleText2: {
        fontSize: 70,
        fontWeight: '700',
        color: '#000000ff',
        lineHeight: 49.5,
        fontFamily: 'Roboto',
        textAlign: 'center',
    },
    titleText3: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#383838ff',
        paddingTop: 30,
        textAlign: 'center',
    },
    titleText4: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000ff',
        paddingTop: 30,
        textAlign: 'center',
    },
    button: {
        alignItems: 'center',
        backgroundColor: '#ee63cbff',
        width: 300,
        height: 60,
        borderRadius: 15,
        justifyContent: 'center',
    },
    buttonText: {
        textAlign: 'center',
        color: '#ffffffff',
        fontWeight: 'bold',
        fontSize: 26,
    },

});

export default Welcome;
