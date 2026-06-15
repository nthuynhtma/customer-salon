import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Animated,
  Pressable,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";

import { useAuth } from "@/context/AuthContext";
import { MembershipTier, DEMO_ACCOUNTS } from "@/constants/mockData";
import colors from "@/constants/colors";

const C = colors.light;

const TIER_CONFIG: Record<
  MembershipTier,
  {
    avatarColors: [string, string, string];
    badgeBg: string;
    badgeText: string;
    glowColor: string;
  }
> = {
  Gold: {
    avatarColors: ["#E6C9A8", "#D4A373", "#A9763F"],
    badgeBg: "#D4A373",
    badgeText: "#3E2723",
    glowColor: "#D4A373",
  },
  Silver: {
    avatarColors: ["#CBD2D9", "#9AA5B4", "#627D98"],
    badgeBg: "#9AA5B4",
    badgeText: "#FFFFFF",
    glowColor: "#9AA5B4",
  },
  Platinum: {
    avatarColors: ["#8D6E63", "#5D4037", "#3E2723"],
    badgeBg: "#5D4037",
    badgeText: "#FFE0B2",
    glowColor: "#8D6E63",
  },
};

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIconWrap}>
        <Feather name={icon} size={16} color={C.gold} />
      </View>
      <View style={styles.infoTextWrap}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [showModal, setShowModal] = useState(false);
  const modalScale = useRef(new Animated.Value(0.92)).current;
  const modalOpacity = useRef(new Animated.Value(0)).current;

  const account = user ?? DEMO_ACCOUNTS[0];
  const tier = account.membership as MembershipTier;
  const conf = TIER_CONFIG[tier];

  const openModal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowModal(true);
    Animated.parallel([
      Animated.spring(modalScale, {
        toValue: 1,
        useNativeDriver: true,
        damping: 18,
        stiffness: 260,
      }),
      Animated.timing(modalOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeModal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.parallel([
      Animated.timing(modalScale, { toValue: 0.92, duration: 180, useNativeDriver: true }),
      Animated.timing(modalOpacity, { toValue: 0, duration: 180, useNativeDriver: true }),
    ]).start(() => setShowModal(false));
  };

  const handleSignOut = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setShowModal(false);
    router.replace("/signing-out");
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
      >
        <LinearGradient
          colors={["#5D4037", "#3E2723", "#241612"]}
          style={[styles.heroBg, { paddingTop: topPad + 16 }]}
        >
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Feather name="chevron-left" size={22} color="rgba(255,255,255,0.8)" />
          </TouchableOpacity>

          <View style={styles.heroContent}>
            <View style={styles.avatarWrapper}>
              <View
                style={[
                  styles.avatarGlow,
                  { backgroundColor: conf.glowColor, opacity: 0.35 },
                ]}
              />
              <LinearGradient
                colors={conf.avatarColors}
                style={styles.avatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.avatarText}>{account.initials}</Text>
              </LinearGradient>
            </View>

            <Text style={styles.heroName}>{account.name}</Text>

            <View style={[styles.tierBadge, { backgroundColor: conf.badgeBg }]}>
              <Text style={[styles.tierText, { color: conf.badgeText }]}>
                {tier.toUpperCase()} MEMBER
              </Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{account.beautyScore}</Text>
                <Text style={styles.statLabel}>Beauty Score</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {account.points.toLocaleString()}
                </Text>
                <Text style={styles.statLabel}>Points</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Visits</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.sectionHeading}>Account Details</Text>
          <View style={styles.card}>
            <InfoRow icon="mail" label="Email" value={account.email} />
            <View style={styles.rowDivider} />
            <InfoRow icon="scissors" label="Preferred Service" value={account.preferredService} />
            <View style={styles.rowDivider} />
            <InfoRow icon="map-pin" label="Preferred Branch" value="Dubai Marina" />
            <View style={styles.rowDivider} />
            <InfoRow icon="clock" label="Preferred Time" value="Friday Afternoon" />
          </View>

          <Text style={styles.sectionHeading}>AI Profile</Text>
          <View style={styles.card}>
            <InfoRow icon="zap" label="Hair Type" value="Cool Brown · Medium Length" />
            <View style={styles.rowDivider} />
            <InfoRow icon="droplet" label="Condition" value="Dry Ends · Low Hydration" />
            <View style={styles.rowDivider} />
            <InfoRow icon="target" label="Goals" value="Shine · Repair · Color Protection" />
          </View>

          <Text style={styles.sectionHeading}>Settings</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.settingRow} activeOpacity={0.7}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: "#FFE0B2" }]}>
                  <Feather name="bell" size={16} color="#8D5A2B" />
                </View>
                <Text style={styles.settingLabel}>Notifications</Text>
              </View>
              <Feather name="chevron-right" size={16} color={C.mutedForeground} />
            </TouchableOpacity>
            <View style={styles.rowDivider} />
            <TouchableOpacity style={styles.settingRow} activeOpacity={0.7}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: "#F0FDF4" }]}>
                  <Feather name="shield" size={16} color="#22C55E" />
                </View>
                <Text style={styles.settingLabel}>Privacy & Data</Text>
              </View>
              <Feather name="chevron-right" size={16} color={C.mutedForeground} />
            </TouchableOpacity>
            <View style={styles.rowDivider} />
            <TouchableOpacity style={styles.settingRow} activeOpacity={0.7}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: "#FFF7ED" }]}>
                  <Feather name="help-circle" size={16} color="#F97316" />
                </View>
                <Text style={styles.settingLabel}>Help & Support</Text>
              </View>
              <Feather name="chevron-right" size={16} color={C.mutedForeground} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.signOutBtn}
            onPress={openModal}
            activeOpacity={0.85}
          >
            <Feather name="log-out" size={18} color="#C0392B" style={{ marginRight: 10 }} />
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>SEENE v1.0 · Privacy-first AI</Text>
        </View>
      </ScrollView>

      <Modal
        visible={showModal}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeModal}
      >
        <Pressable style={styles.overlay} onPress={closeModal}>
          <Animated.View
            style={[
              styles.modalCard,
              {
                opacity: modalOpacity,
                transform: [{ scale: modalScale }],
              },
            ]}
          >
            <Pressable>
              <View style={styles.modalIconWrap}>
                <LinearGradient
                  colors={["#5D4037", "#3E2723"]}
                  style={styles.modalIcon}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Feather name="log-out" size={22} color="#FFE0B2" />
                </LinearGradient>
              </View>

              <Text style={styles.modalTitle}>Sign Out</Text>
              <Text style={styles.modalMessage}>
                Are you sure you want to sign out of your SEENE account?
              </Text>

              <TouchableOpacity
                style={styles.modalSignOut}
                onPress={handleSignOut}
                activeOpacity={0.85}
              >
                <Text style={styles.modalSignOutText}>Sign Out</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalCancel}
                onPress={closeModal}
                activeOpacity={0.85}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
            </Pressable>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  heroBg: {
    paddingBottom: 32,
  },
  backBtn: {
    position: "absolute",
    top: Platform.OS === "web" ? 83 : undefined,
    left: 20,
    zIndex: 10,
    marginTop: Platform.OS === "web" ? 0 : 16,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  heroContent: {
    alignItems: "center",
    paddingTop: 8,
  },
  avatarWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarGlow: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.25)",
  },
  avatarText: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 28,
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  heroName: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 26,
    color: "#FFFFFF",
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  tierBadge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 22,
  },
  tierText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    letterSpacing: 1.2,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 0,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 24,
    color: "#FFFFFF",
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 0.3,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  body: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  sectionHeading: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: C.mutedForeground,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 12,
    marginTop: 4,
  },
  card: {
    backgroundColor: C.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 24,
    overflow: "hidden",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  infoIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "rgba(184,150,78,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  infoTextWrap: { flex: 1 },
  infoLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: C.mutedForeground,
    marginBottom: 1,
  },
  infoValue: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    color: C.text,
  },
  rowDivider: {
    height: 1,
    backgroundColor: C.border,
    marginLeft: 60,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  settingLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
    color: C.text,
  },

  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF0EE",
    borderRadius: 14,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: "#F5C6C0",
    marginBottom: 20,
  },
  signOutText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: "#C0392B",
  },
  versionText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: C.mutedForeground,
    textAlign: "center",
    marginBottom: 8,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(10,4,8,0.6)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  modalCard: {
    width: "100%",
    backgroundColor: "#FFFCF8",
    borderRadius: 24,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 40,
    elevation: 20,
  },
  modalIconWrap: {
    alignItems: "center",
    marginBottom: 20,
  },
  modalIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  modalTitle: {
    fontFamily: "CormorantGaramond_700Bold",
    fontSize: 24,
    color: C.brownDark,
    textAlign: "center",
    marginBottom: 10,
    letterSpacing: 0.4,
  },
  modalMessage: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: C.mutedForeground,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 28,
  },
  modalSignOut: {
    backgroundColor: C.brownDark,
    borderRadius: 13,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 10,
    shadowColor: C.brownDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  modalSignOutText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  modalCancel: {
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 13,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
  },
  modalCancelText: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
    color: C.text,
  },
});
