import React, { useEffect, useRef } from "react";
import { Animated, ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import { useAuth } from "@/context/AuthContext";
import colors from "@/constants/colors";

export default function SigningOutScreen() {
  const { logout } = useAuth();

  const logoScale = useRef(new Animated.Value(0.85)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const glow1Opacity = useRef(new Animated.Value(0)).current;
  const glow2Opacity = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(1)).current;
  const containerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(containerOpacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();

    Animated.parallel([
      Animated.timing(logoOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(logoScale, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(glow1Opacity, { toValue: 0.5, duration: 600, useNativeDriver: true }),
      Animated.timing(glow2Opacity, { toValue: 0.2, duration: 700, useNativeDriver: true }),
    ]).start(() => {
      Animated.timing(textOpacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowPulse, { toValue: 1.15, duration: 1200, useNativeDriver: true }),
          Animated.timing(glowPulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
        ])
      ).start();
    });

    const timer = setTimeout(async () => {
      await logout();
      router.replace("/login");
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[{ flex: 1 }, { opacity: containerOpacity }]}>
      <LinearGradient
        colors={["#5D4037", "#3E2723", "#241612"]}
        style={styles.container}
      >
        <View style={styles.content}>
          <View style={styles.logoWrapper}>
            <Animated.View
              style={[
                styles.glow2,
                { opacity: glow2Opacity, transform: [{ scale: glowPulse }] },
              ]}
            />
            <Animated.View
              style={[
                styles.glow1,
                { opacity: glow1Opacity, transform: [{ scale: glowPulse }] },
              ]}
            />
            <Animated.Text
              style={[
                styles.logo,
                { opacity: logoOpacity, transform: [{ scale: logoScale }] },
              ]}
            >
              SEENE
            </Animated.Text>
          </View>

          <Animated.Text style={[styles.tagline, { opacity: textOpacity }]}>
            Signing you out…
          </Animated.Text>

          <Animated.View style={{ opacity: textOpacity, marginTop: 24 }}>
            <ActivityIndicator color={colors.light.gold} size="small" />
          </Animated.View>
        </View>
      </LinearGradient>
    </Animated.View>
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
    marginBottom: 24,
    width: 200,
    height: 90,
  },
  glow1: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: colors.light.gold,
  },
  glow2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.light.goldLight,
  },
  logo: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 52,
    color: "#FFFFFF",
    letterSpacing: 13,
  },
  tagline: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 0.3,
  },
});
