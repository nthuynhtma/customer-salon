import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Circle } from "react-native-svg";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";

import { useAuth } from "@/context/AuthContext";
import { MembershipTier } from "@/constants/mockData";

import { useColors } from "@/hooks/useColors";
import {
  USER,
  BEAUTY_SCORE,
  AI_INSIGHT,
  RECOMMENDED_SERVICE,
  UPCOMING_APPOINTMENTS,
} from "@/constants/mockData";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function BeautyScoreGauge({ score }: { score: number }) {
  const colors = useColors();
  const SIZE = 180;
  const STROKE = 14;
  const radius = (SIZE - STROKE * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: score / 100,
      duration: 1800,
      useNativeDriver: false,
      easing: Easing.out(Easing.cubic),
    }).start();
  }, [score]);

  const strokeDashoffset = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <View style={{ width: SIZE, height: SIZE, alignItems: "center", justifyContent: "center" }}>
      <Svg width={SIZE} height={SIZE} style={StyleSheet.absoluteFill}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={radius}
          stroke={colors.border}
          strokeWidth={STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={radius}
          stroke={colors.gold}
          strokeWidth={STROKE}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <View style={{ alignItems: "center" }}>
        <Text style={[styles.scoreNumber, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
          {score}
        </Text>
        <Text style={[styles.scoreSubLabel, { color: colors.mutedForeground }]}>
          BEAUTY SCORE
        </Text>
      </View>
    </View>
  );
}

function MetricBar({ label, score, color }: { label: string; score: number; color: string }) {
  const colors = useColors();
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: score / 100,
      duration: 1400,
      useNativeDriver: false,
      easing: Easing.out(Easing.cubic),
      delay: 300,
    }).start();
  }, [score]);

  const widthInterp = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", `${score}%`],
  });

  return (
    <View style={styles.metricRow}>
      <View style={styles.metricLabelRow}>
        <Text style={[styles.metricLabel, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
          {label}
        </Text>
        <Text style={[styles.metricScore, { color: colors.gold, fontFamily: "Inter_700Bold" }]}>
          {score}
        </Text>
      </View>
      <View style={[styles.metricTrack, { backgroundColor: colors.border }]}>
        <Animated.View
          style={[styles.metricFill, { backgroundColor: color, width: widthInterp }]}
        />
      </View>
    </View>
  );
}

const TIER_AVATAR_COLORS: Record<MembershipTier, [string, string, string]> = {
  Gold: ["#E6C9A8", "#D4A373", "#A9763F"],
  Silver: ["#CBD2D9", "#9AA5B4", "#627D98"],
  Platinum: ["#8D6E63", "#5D4037", "#3E2723"],
};

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = insets.bottom + 68;
  const { user } = useAuth();
  const account = user ?? { initials: "SN", membership: "Gold" as MembershipTier, firstName: USER.firstName };

  const handleBookNow = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.navigate("/(tabs)/booking");
  };

  const handleSchedule = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.navigate("/(tabs)/booking");
  };

  const handleProfilePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/profile");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad, paddingTop: topPad + 12 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={[styles.greeting, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
              {getGreeting()}, {account.firstName}
            </Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Your beauty journey is powered by AI.
            </Text>
          </View>
          <TouchableOpacity onPress={handleProfilePress} activeOpacity={0.8}>
            <LinearGradient
              colors={TIER_AVATAR_COLORS[account.membership as MembershipTier]}
              style={styles.avatarBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={[styles.avatarInitials, { fontFamily: "CormorantGaramond_600SemiBold" }]}>
                {"initials" in account ? account.initials : "SN"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Beauty Score Card */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
            Beauty Score
          </Text>
          <View style={styles.scoreRow}>
            <BeautyScoreGauge score={BEAUTY_SCORE.overall} />
            <View style={styles.metricsCol}>
              {BEAUTY_SCORE.breakdown.map((m) => (
                <MetricBar key={m.label} label={m.label} score={m.score} color={m.color} />
              ))}
            </View>
          </View>
        </View>

        {/* AI Insight */}
        <LinearGradient
          colors={[colors.secondary, colors.goldLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.insightCard}
        >
          <View style={styles.insightHeader}>
            <Feather name="zap" size={16} color={colors.goldDeep} />
            <Text style={[styles.insightTag, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
              AI INSIGHT
            </Text>
          </View>
          <Text style={[styles.insightMessage, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
            {AI_INSIGHT.message}
          </Text>
          <Text style={[styles.insightAction, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {AI_INSIGHT.action}
          </Text>
        </LinearGradient>

        {/* Recommended Service */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
            Next Recommended Service
          </Text>
          <View style={styles.serviceRow}>
            <View style={styles.serviceInfo}>
              <Text style={[styles.serviceName, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
                {RECOMMENDED_SERVICE.name}
              </Text>
              <View style={[styles.matchBadge, { backgroundColor: colors.goldPale }]}>
                <Text style={[styles.matchText, { color: colors.goldDeep, fontFamily: "Inter_700Bold" }]}>
                  {RECOMMENDED_SERVICE.match}% Match
                </Text>
              </View>
            </View>
          </View>
          <Text style={[styles.serviceReason, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {RECOMMENDED_SERVICE.reason}
          </Text>
          <View style={styles.serviceMeta}>
            <View style={styles.metaItem}>
              <Feather name="clock" size={13} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {RECOMMENDED_SERVICE.duration}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Feather name="tag" size={13} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {RECOMMENDED_SERVICE.price}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.bookBtn, { backgroundColor: colors.primary }]}
            onPress={handleBookNow}
            activeOpacity={0.85}
          >
            <Text style={[styles.bookBtnText, { color: colors.primaryForeground, fontFamily: "Inter_600SemiBold" }]}>
              Book Now
            </Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Appointments */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
            Upcoming Appointment
          </Text>
          {UPCOMING_APPOINTMENTS.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="calendar" size={32} color={colors.border} />
              <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                No upcoming appointments
              </Text>
              <TouchableOpacity
                style={[styles.scheduleBtn, { borderColor: colors.primary }]}
                onPress={handleSchedule}
                activeOpacity={0.75}
              >
                <Text style={[styles.scheduleBtnText, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                  Schedule Appointment
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 4,
    letterSpacing: 0.2,
  },
  avatarBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    fontSize: 15,
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  metricsCol: {
    flex: 1,
    gap: 12,
  },
  metricRow: {
    gap: 5,
  },
  metricLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metricLabel: {
    fontSize: 12,
  },
  metricScore: {
    fontSize: 12,
  },
  metricTrack: {
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  metricFill: {
    height: 4,
    borderRadius: 2,
  },
  scoreNumber: {
    fontSize: 56,
    lineHeight: 60,
    letterSpacing: -1,
  },
  scoreSubLabel: {
    fontSize: 10,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginTop: 2,
  },
  insightCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
  },
  insightHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  insightTag: {
    fontSize: 11,
    letterSpacing: 1.5,
  },
  insightMessage: {
    fontSize: 20,
    lineHeight: 26,
    marginBottom: 8,
  },
  insightAction: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.9,
  },
  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  serviceInfo: {
    flex: 1,
    gap: 8,
  },
  serviceName: {
    fontSize: 26,
    lineHeight: 30,
  },
  matchBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  matchText: {
    fontSize: 11,
  },
  serviceReason: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 14,
  },
  serviceMeta: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 13,
  },
  bookBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  bookBtnText: {
    fontSize: 15,
    letterSpacing: 0.5,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
  },
  scheduleBtn: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 4,
  },
  scheduleBtnText: {
    fontSize: 14,
    letterSpacing: 0.3,
  },
});
