import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Animated,
} from 'react-native';
import {fonts} from "../Theme/fonts.js";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  return (
    <View style={styles.container}>

      <View style={styles.topSection}>
        <Image
          source={require('../assets/fdbslogo.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.form}>
        <Text style={styles.heading}>Login</Text>

        <TextInput
          placeholder="Username"
          placeholderTextColor="#9aa3b2"
          style={styles.input}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#9aa3b2"
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
          >
            <Text style={styles.eyeIcon}>
              {showPassword ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} activeOpacity={0.85}>
          <View style={styles.buttonWrapper}>
            <View style={styles.yellowPart} />
            <View style={styles.bluePart} />
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>Sign In</Text>
              <Text style={styles.arrow}>➜</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default Login;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef1f7',
  },
  topSection: {
    flex: 0.55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '85%',
    height: '85%',
  },
  form: {
    flex: 0.45,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F7D023',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 52,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    paddingHorizontal: 18,
    fontSize: 18,
    marginBottom: 14,
    backgroundColor: '#fff',
    fontWeight: 'bold',
    fontFamily:fonts.cursive,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 25,
    paddingHorizontal: 18,
    height: 52,
    marginBottom: 14,
    backgroundColor: '#fff',
    fontFamily:fonts.cursive,
  },
  passwordInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
  },
  eyeButton: {
    paddingLeft: 10,
  },
  eyeIcon: {
    fontSize: 18,
  },
  button: {
    height: 50,
    borderRadius: 25,
    marginTop: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  buttonWrapper: {
    flex: 1,
    justifyContent: 'center',
    borderRadius: 25,
  },
  yellowPart: {
    position: 'absolute',
    left: 0,
    width: '60%',
    height: '100%',
    backgroundColor: '#F7D023',
  },
  bluePart: {
    position: 'absolute',
    right: -35,
    width: '60%',
    height: '100%',
    backgroundColor: '#214D72',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 0,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 0.6,
  },

  arrow: {
    marginLeft: 8,
    fontSize: 22,
    color: '#fff',
  },
});

