import React, { useEffect, useRef } from "react";
import { Animated, ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import colors from "@/constants/colors";

export default function LoadingScreen() {
  const logoScale = useRef(new Animated.Value(0.75)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const spinnerOpacity = useRef(new Animated.Value(0)).current;
  const glow1Opacity = useRef(new Animated.Value(0)).current;
  const glow2Opacity = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(glow1Opacity, {
          toValue: 0.55,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(glow2Opacity, {
          toValue: 0.25,
          duration: 1100,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(spinnerOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowPulse, {
            toValue: 1.18,
            duration: 1600,
            useNativeDriver: true,
          }),
          Animated.timing(glowPulse, {
            toValue: 1,
            duration: 1600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });

    const timer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 1900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#3D1A2E", "#2A0F20", "#180A12"]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <Animated.View
            style={[
              styles.glow2,
              {
                opacity: glow2Opacity,
                transform: [{ scale: glowPulse }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.glow1,
              {
                opacity: glow1Opacity,
                transform: [{ scale: glowPulse }],
              },
            ]}
          />
          <Animated.Text
            style={[
              styles.logo,
              {
                opacity: logoOpacity,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            SEENE
          </Animated.Text>
        </View>

        <Animated.Text style={[styles.tagline, { opacity: textOpacity }]}>
          Preparing your AI beauty profile…
        </Animated.Text>

        <Animated.View style={{ opacity: spinnerOpacity, marginTop: 28 }}>
          <ActivityIndicator color={colors.light.gold} size="small" />
        </Animated.View>
      </View>

      <Animated.Text style={[styles.privacy, { opacity: textOpacity }]}>
        🔒 Privacy-first AI
      </Animated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
  },
  logoWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  glow1: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.light.gold,
  },
  glow2: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.light.goldLight,
  },
  logo: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 58,
    color: "#FFFFFF",
    letterSpacing: 14,
  },
  tagline: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: "rgba(255,255,255,0.65)",
    letterSpacing: 0.3,
  },
  privacy: {
    position: "absolute",
    bottom: 48,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: "rgba(255,255,255,0.35)",
    letterSpacing: 0.3,
  },
});
