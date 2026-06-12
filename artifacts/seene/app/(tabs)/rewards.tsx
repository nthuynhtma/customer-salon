import React, { useRef, useEffect, useState } from "react";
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
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useColors } from "@/hooks/useColors";
import { USER, REWARDS_CATALOG, PROGRESS_DATA } from "@/constants/mockData";

function AnimatedProgressBar({
  fromValue,
  toValue,
  color,
  label,
  delay = 0,
}: {
  fromValue: number;
  toValue: number;
  color: string;
  label: string;
  delay?: number;
}) {
  const colors = useColors();
  const animFrom = useRef(new Animated.Value(0)).current;
  const animTo = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animFrom, {
        toValue: fromValue / 100,
        duration: 1200,
        delay,
        useNativeDriver: false,
        easing: Easing.out(Easing.cubic),
      }),
      Animated.timing(animTo, {
        toValue: toValue / 100,
        duration: 1400,
        delay: delay + 200,
        useNativeDriver: false,
        easing: Easing.out(Easing.cubic),
      }),
    ]).start();
  }, []);

  const toWidth = animTo.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", `${toValue}%`],
  });

  return (
    <View style={styles.progressItem}>
      <View style={styles.progressLabelRow}>
        <Text style={[styles.progressLabel, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
          {label}
        </Text>
        <View style={styles.progressScores}>
          <Text style={[styles.progressFrom, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {fromValue}
          </Text>
          <Feather name="arrow-right" size={12} color={colors.gold} />
          <Text style={[styles.progressTo, { color: colors.gold, fontFamily: "Inter_700Bold" }]}>
            {toValue}
          </Text>
        </View>
      </View>
      <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
        <Animated.View
          style={[styles.progressFill, { backgroundColor: color, width: toWidth }]}
        />
      </View>
    </View>
  );
}

export default function RewardsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = insets.bottom + 83;

  const [displayPoints, setDisplayPoints] = useState(0);
  const pointsAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const listenerId = pointsAnim.addListener(({ value }) => {
      setDisplayPoints(Math.round(value));
    });
    Animated.timing(pointsAnim, {
      toValue: USER.points,
      duration: 2000,
      useNativeDriver: false,
      easing: Easing.out(Easing.cubic),
      delay: 300,
    }).start(() => {
      pointsAnim.removeListener(listenerId);
      setDisplayPoints(USER.points);
    });
    return () => pointsAnim.removeListener(listenerId);
  }, []);

  const progressPercent = (USER.points / 10000) * 100;
  const progressAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progressPercent / 100,
      duration: 1600,
      useNativeDriver: false,
      easing: Easing.out(Easing.cubic),
      delay: 600,
    }).start();
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", `${progressPercent}%`],
  });

  const chartColors = [colors.gold, "#5C2A43", "#D4AF6B"];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: topPad + 12, paddingBottom: bottomPad }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
            Rewards
          </Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            Your beauty milestones
          </Text>
        </View>

        {/* Gold Membership Card */}
        <LinearGradient
          colors={["#C9954A", "#E8C97A", "#B8964E", "#7A5520"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.memberCard}
        >
          <View style={styles.memberCardTop}>
            <View>
              <Text style={[styles.memberCardName, { color: "#1C0E00", fontFamily: "CormorantGaramond_700Bold" }]}>
                {USER.name}
              </Text>
              <Text style={[styles.memberCardSince, { color: "#5A3A00", fontFamily: "Inter_400Regular" }]}>
                Member since 2022
              </Text>
            </View>
            <View style={[styles.memberTierBadge, { backgroundColor: "rgba(255,255,255,0.3)" }]}>
              <Text style={[styles.memberTierText, { color: "#1C0E00", fontFamily: "Inter_700Bold" }]}>
                GOLD
              </Text>
            </View>
          </View>
          <View style={styles.memberCardDivider} />
          <View style={styles.memberCardBottom}>
            <View>
              <Text style={[styles.memberCardPointsLabel, { color: "#5A3A00", fontFamily: "Inter_400Regular" }]}>
                POINTS BALANCE
              </Text>
              <Text style={[styles.memberCardPoints, { color: "#1C0E00", fontFamily: "Inter_700Bold" }]}>
                {displayPoints.toLocaleString()}
              </Text>
            </View>
            <View style={[styles.memberCardDecor, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
              <Feather name="award" size={24} color="rgba(28,14,0,0.5)" />
            </View>
          </View>
        </LinearGradient>

        {/* Progress to Platinum */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.progressHeader}>
            <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
              Progress to Platinum
            </Text>
            <Text style={[styles.progressFraction, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              {USER.points.toLocaleString()} / 10,000
            </Text>
          </View>
          <View style={[styles.mainProgressTrack, { backgroundColor: colors.border }]}>
            <Animated.View
              style={[
                styles.mainProgressFill,
                {
                  width: progressWidth,
                },
              ]}
            >
              <LinearGradient
                colors={["#C9954A", "#E8C97A", "#B8964E"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          </View>
          <Text style={[styles.progressNote, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            1,550 points until Platinum status
          </Text>
        </View>

        {/* Rewards Catalog */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
            Rewards Catalogue
          </Text>
          <View style={styles.catalogGrid}>
            {REWARDS_CATALOG.map((item) => {
              const canRedeem = USER.points >= item.points;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.catalogItem,
                    {
                      backgroundColor: colors.background,
                      borderColor: canRedeem ? colors.gold : colors.border,
                      opacity: item.available ? 1 : 0.6,
                    },
                  ]}
                  onPress={() => canRedeem && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.catalogIcon,
                      { backgroundColor: canRedeem ? colors.goldPale : colors.muted },
                    ]}
                  >
                    <Feather
                      name={item.icon}
                      size={20}
                      color={canRedeem ? colors.goldDeep : colors.mutedForeground}
                    />
                  </View>
                  <Text
                    style={[
                      styles.catalogTitle,
                      { color: colors.text, fontFamily: "Inter_600SemiBold" },
                    ]}
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={[
                      styles.catalogPoints,
                      {
                        color: canRedeem ? colors.gold : colors.mutedForeground,
                        fontFamily: "Inter_700Bold",
                      },
                    ]}
                  >
                    {item.points.toLocaleString()} pts
                  </Text>
                  {canRedeem && (
                    <View style={[styles.redeemBtn, { backgroundColor: colors.plum }]}>
                      <Text style={[styles.redeemText, { color: colors.white, fontFamily: "Inter_600SemiBold" }]}>
                        Redeem
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Beauty Journal */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
            Beauty Journal
          </Text>
          <Text style={[styles.journalSub, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            Before & After
          </Text>
          <View style={styles.journalRow}>
            {["Before", "After"].map((label) => (
              <View
                key={label}
                style={[styles.journalPhoto, { backgroundColor: colors.background, borderColor: colors.border }]}
              >
                <Feather name="camera" size={24} color={colors.border} />
                <Text style={[styles.journalLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  {label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Progress Tracking */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.progressHeader}>
            <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
              Progress Tracking
            </Text>
            <View style={styles.aiTag}>
              <Feather name="zap" size={11} color={colors.gold} />
              <Text style={[styles.aiTagText, { color: colors.gold, fontFamily: "Inter_600SemiBold" }]}>
                AI
              </Text>
            </View>
          </View>
          <View style={styles.progressList}>
            {PROGRESS_DATA.map((item, idx) => (
              <AnimatedProgressBar
                key={item.label}
                fromValue={item.before}
                toValue={item.after}
                color={chartColors[idx] ?? colors.gold}
                label={item.label}
                delay={idx * 150}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 34,
    letterSpacing: 0.5,
    lineHeight: 40,
  },
  headerSub: {
    fontSize: 13,
    marginTop: 2,
  },
  memberCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 22,
    padding: 22,
    shadowColor: "#8B6914",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  memberCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  memberCardName: {
    fontSize: 24,
    lineHeight: 28,
  },
  memberCardSince: {
    fontSize: 12,
    marginTop: 3,
  },
  memberTierBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  memberTierText: {
    fontSize: 12,
    letterSpacing: 2,
  },
  memberCardDivider: {
    height: 1,
    backgroundColor: "rgba(28,14,0,0.2)",
    marginVertical: 16,
  },
  memberCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  memberCardPointsLabel: {
    fontSize: 10,
    letterSpacing: 1.5,
  },
  memberCardPoints: {
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: -1,
    marginTop: 2,
  },
  memberCardDecor: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
  },
  cardTitle: {
    fontSize: 22,
    marginBottom: 14,
    letterSpacing: 0.3,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  progressFraction: {
    fontSize: 12,
  },
  mainProgressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  mainProgressFill: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressNote: {
    fontSize: 12,
  },
  catalogGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  catalogItem: {
    width: "47.5%",
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 14,
    gap: 8,
  },
  catalogIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  catalogTitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  catalogPoints: {
    fontSize: 13,
  },
  redeemBtn: {
    borderRadius: 10,
    paddingVertical: 7,
    alignItems: "center",
    marginTop: 2,
  },
  redeemText: {
    fontSize: 12,
    letterSpacing: 0.3,
  },
  journalSub: {
    fontSize: 12,
    marginTop: -10,
    marginBottom: 14,
  },
  journalRow: {
    flexDirection: "row",
    gap: 12,
  },
  journalPhoto: {
    flex: 1,
    height: 130,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  journalLabel: {
    fontSize: 12,
  },
  aiTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  aiTagText: {
    fontSize: 11,
    letterSpacing: 0.5,
  },
  progressList: {
    gap: 16,
  },
  progressItem: {
    gap: 7,
  },
  progressLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressLabel: {
    fontSize: 13,
  },
  progressScores: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  progressFrom: {
    fontSize: 12,
  },
  progressTo: {
    fontSize: 13,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
});
