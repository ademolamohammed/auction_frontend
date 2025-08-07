import React, { useState, useEffect } from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, Animated } from 'react-native';

const ToastModal = ({ visible, message, data = "", handleTryAgain }) => {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      // Fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      // Reset animation when not visible
      fadeAnim.setValue(0);
    }
  }, [visible, fadeAnim]);

  if (!visible) return null;

  return (
    <Modal transparent animationType="none" visible={visible}>
      {/* Remove TouchableWithoutFeedback - it was blocking touches */}
      <View style={styles.overlay}>
        <Animated.View style={[styles.toastBox, { opacity: fadeAnim }]}>
          <Text style={styles.toastText}>{message}</Text>
          {data ? <Text style={styles.toastdata}>{data}</Text> : null}
          <View style={styles.rule} />
          <TouchableOpacity style={styles.tryagain} onPress={() => handleTryAgain()}>
            <Text style={styles.signinText}>Close</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // Make it more visible
    justifyContent: 'center',
    alignItems: 'center',
  },
  toastBox: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 12,
    maxWidth: '80%',
    minWidth: '60%',
    shadowColor: '#000000', // Fixed duplicate shadowColor
    shadowOpacity: 0.3,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 8,
    elevation: 10,
  },
  toastdata: {
    fontSize: 14,
    paddingVertical: 12,
    textAlign: 'center', // Replace margin: "auto"
  },
  toastText: {
    color: 'black',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  rule: {
    width: '100%',
    height: 1, // Changed from 5 to 1 for a line
    backgroundColor: 'lightgrey', // Changed from color to backgroundColor
    marginVertical: 12,
  },
  tryagain: {
    alignSelf: 'center', // Replace margin: "auto"
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  signinText: {
    color: "#4F46E5",
    fontWeight: '600',
  }
});

export default ToastModal;