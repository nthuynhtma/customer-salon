import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";

import { useAuth } from "@/context/AuthContext";
import { DEMO_ACCOUNTS, DemoAccount, MembershipTier } from "@/constants/mockData";
import colors from "@/constants/colors";

const C = colors.light;

const TIER_CONFIG: Record<
  MembershipTier,
  { badgeBg: string; badgeText: string; avatarColors: [string, string, string]; border: string }
> = {
  Gold: {
    badgeBg: "#D4A373",
    badgeText: "#3E2723",
    avatarColors: ["#E6C9A8", "#D4A373", "#A9763F"],
    border: "#D4A373",
  },
  Silver: {
    badgeBg: "#9AA5B4",
    badgeText: "#FFFFFF",
    avatarColors: ["#CBD2D9", "#9AA5B4", "#627D98"],
    border: "#9AA5B4",
  },
  Platinum: {
    badgeBg: "#5D4037",
    badgeText: "#FFE0B2",
    avatarColors: ["#8D6E63", "#5D4037", "#3E2723"],
    border: "#5D4037",
  },
};

function Avatar({ initials, tier }: { initials: string; tier: MembershipTier }) {
  const conf = TIER_CONFIG[tier];
  return (
    <LinearGradient
      colors={conf.avatarColors}
      style={styles.avatar}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.avatarText}>{initials}</Text>
    </LinearGradient>
  );
}

function MemberBadge({ tier }: { tier: MembershipTier }) {
  const conf = TIER_CONFIG[tier];
  return (
    <View style={[styles.badge, { backgroundColor: conf.badgeBg }]}>
      <Text style={[styles.badgeText, { color: conf.badgeText }]}>
        {tier.toUpperCase()}
      </Text>
    </View>
  );
}

function AccountCard({
  account,
  selected,
  onSelect,
}: {
  account: DemoAccount;
  selected: boolean;
  onSelect: () => void;
}) {
  const conf = TIER_CONFIG[account.membership];
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
    Haptics.selectionAsync();
    onSelect();
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        style={[
          styles.accountCard,
          selected && { borderColor: conf.border, borderWidth: 2, backgroundColor: "#FDF8F0" },
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Avatar initials={account.initials} tier={account.membership} />
        <View style={styles.accountInfo}>
          <Text style={styles.accountName}>{account.name}</Text>
          <Text style={styles.accountService}>{account.preferredService}</Text>
        </View>
        <View style={styles.accountRight}>
          <MemberBadge tier={account.membership} />
          {selected && (
            <View style={[styles.checkCircle, { backgroundColor: conf.border }]}>
              <Feather name="check" size={11} color="#fff" />
            </View>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}

export default function LoginScreen() {
  const { login } = useAuth();
  const insets = useSafeAreaInsets();
  const [selectedAccount, setSelectedAccount] = useState<DemoAccount>(DEMO_ACCOUNTS[0]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const glow1Opacity = useRef(new Animated.Value(0.45)).current;
  const glow2Opacity = useRef(new Animated.Value(0.18)).current;
  const glowScale = useRef(new Animated.Value(1)).current;
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerY = useRef(new Animated.Value(24)).current;
  const bodyOpacity = useRef(new Animated.Value(0)).current;
  const bodyY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(headerY, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();

    setTimeout(() => {
      Animated.parallel([
        Animated.timing(bodyOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(bodyY, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]).start();
    }, 300);

    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(glowScale, { toValue: 1.2, duration: 2800, useNativeDriver: true }),
          Animated.timing(glowScale, { toValue: 1, duration: 2800, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(glow1Opacity, { toValue: 0.7, duration: 2800, useNativeDriver: true }),
          Animated.timing(glow1Opacity, { toValue: 0.35, duration: 2800, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(glow2Opacity, { toValue: 0.3, duration: 2800, useNativeDriver: true }),
          Animated.timing(glow2Opacity, { toValue: 0.1, duration: 2800, useNativeDriver: true }),
        ]),
      ])
    ).start();
  }, []);

  const handleContinue = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await login(selectedAccount);
    router.replace("/loading");
  };

  const handleSignIn = async () => {
    setError("");
    const account = DEMO_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.toLowerCase().trim() && a.password === password
    );
    if (!account) {
      setError("Invalid email or password. Try sarah@seene.ai / 123456");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await login(account);
    router.replace("/loading");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={{ flex: 1, backgroundColor: C.background }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={["#5D4037", "#3E2723", "#241612"]}
          style={[styles.header, { paddingTop: insets.top + 40 }]}
        >
          <Animated.View
            style={{
              alignItems: "center",
              opacity: headerOpacity,
              transform: [{ translateY: headerY }],
            }}
          >
            <View style={styles.logoContainer}>
              <Animated.View
                style={[
                  styles.glow2,
                  { opacity: glow2Opacity, transform: [{ scale: glowScale }] },
                ]}
              />
              <Animated.View
                style={[
                  styles.glow1,
                  { opacity: glow1Opacity, transform: [{ scale: glowScale }] },
                ]}
              />
              <Text style={styles.logoText}>SEENE</Text>
            </View>
            <Text style={styles.headerTitle}>Your AI Beauty Companion</Text>
            <Text style={styles.headerSubtitle}>
              Personalized beauty powered by AI
            </Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View
          style={[
            styles.body,
            { opacity: bodyOpacity, transform: [{ translateY: bodyY }] },
          ]}
        >
          <Text style={styles.sectionLabel}>Quick Demo Accounts</Text>

          <View style={styles.accountList}>
            {DEMO_ACCOUNTS.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                selected={selectedAccount.id === account.id}
                onSelect={() => setSelectedAccount(account)}
              />
            ))}
          </View>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={handleContinue}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#E6C9A8", "#D4A373", "#A9763F"]}
              style={styles.continueBtnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.continueBtnText}>
                Continue as {selectedAccount.firstName}
              </Text>
              <Feather name="arrow-right" size={18} color="#3E2723" style={{ marginLeft: 8 }} />
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or sign in with email</Text>
            <View style={styles.dividerLine} />
          </View>

          <View
            style={[
              styles.inputWrapper,
              emailFocused && styles.inputFocused,
            ]}
          >
            <Feather
              name="mail"
              size={16}
              color={emailFocused ? C.gold : C.mutedForeground}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Email address"
              placeholderTextColor={C.mutedForeground}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
            />
          </View>

          <View
            style={[
              styles.inputWrapper,
              passwordFocused && styles.inputFocused,
            ]}
          >
            <Feather
              name="lock"
              size={16}
              color={passwordFocused ? C.gold : C.mutedForeground}
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Password"
              placeholderTextColor={C.mutedForeground}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
            />
            <TouchableOpacity
              onPress={() => setShowPassword((v) => !v)}
              style={styles.eyeBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather
                name={showPassword ? "eye-off" : "eye"}
                size={16}
                color={C.mutedForeground}
              />
            </TouchableOpacity>
          </View>

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}

          <TouchableOpacity
            style={styles.signInBtn}
            onPress={handleSignIn}
            activeOpacity={0.85}
          >
            <Text style={styles.signInBtnText}>Sign In</Text>
          </TouchableOpacity>

          <Text style={[styles.privacy, { marginBottom: insets.bottom + 32 }]}>
            🔒 Privacy-first AI
          </Text>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: 48,
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    width: 200,
    height: 90,
  },
  glow1: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: C.gold,
  },
  glow2: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: C.goldLight,
  },
  logoText: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 50,
    color: "#FFFFFF",
    letterSpacing: 13,
  },
  headerTitle: {
    fontFamily: "CormorantGaramond_600SemiBold",
    fontSize: 22,
    color: "rgba(255,255,255,0.92)",
    marginBottom: 8,
    letterSpacing: 0.4,
  },
  headerSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 0.2,
  },

  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
    backgroundColor: C.background,
  },
  sectionLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: C.mutedForeground,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 14,
  },
  accountList: {
    gap: 10,
    marginBottom: 20,
  },
  accountCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: C.border,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  avatarText: {
    fontFamily: "CormorantGaramond_600SemiBold",
    fontSize: 17,
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: C.text,
    marginBottom: 3,
  },
  accountService: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.mutedForeground,
  },
  accountRight: {
    alignItems: "flex-end",
    gap: 8,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 0.8,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  continueBtn: {
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 28,
    shadowColor: C.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  continueBtnGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  continueBtnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: "#3E2723",
    letterSpacing: 0.3,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: C.border,
  },
  dividerText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.mutedForeground,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: C.border,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    marginBottom: 12,
  },
  inputFocused: {
    borderColor: C.gold,
    backgroundColor: "#FDF8F0",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: C.text,
    padding: 0,
  },
  eyeBtn: {
    marginLeft: 8,
    padding: 2,
  },
  errorText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.destructive,
    marginBottom: 12,
    marginTop: -4,
  },

  signInBtn: {
    backgroundColor: C.brownDark,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    shadowColor: C.brownDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  signInBtnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },

  privacy: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.mutedForeground,
    textAlign: "center",
  },
});
