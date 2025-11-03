// import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Home = () => {
    return (
        <View style={styles.container}>
            <Text>Home Screen</Text>
        </View>
    )
}

export default Home;

const styles = StyleSheet.create({
    container: {
        paddingTop: 50,
        justifyContent: "flex-start",
        fontWeight: 'bold',
        fontSize: 30,
        alignItems: 'center'
    }

})