import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const studentapi = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student API</Text>
      <Text style={styles.subtitle}>My First App</Text>
    </View>
  )
}

export default studentapi

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: '#fff'
    },
    title : {
        fontWeight: 'bold',
        color: "#2563eb",
    },
    subtitle: {
        fontSize: 18,
        color: "#475569",
        marginTop: 8,
    }
})