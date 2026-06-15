import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { useColors } from "@/hooks/useColors";
import { USER, BEAUTY_TIMELINE } from "@/constants/mockData";

type Tab = "hair" | "preferences" | "timeline";

function HairTab() {
  const colors = useColors();

  const statItems = [
    { label: "Current Color", value: USER.hairColor },
    { label: "Length", value: USER.hairLength },
    { label: "Damage Level", value: USER.damageLevel },
    { label: "Hydration", value: USER.hydration },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* AI Insight */}
      <LinearGradient
        colors={[colors.secondary, colors.goldLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.aiCard}
      >
        <View style={styles.aiCardHeader}>
          <Feather name="zap" size={14} color={colors.goldDeep} />
          <Text style={[styles.aiCardTag, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
            AI ANALYSIS
          </Text>
        </View>
        <Text style={[styles.aiCardText, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
          Your hair needs moisture and color care. Last treatment was 45 days ago — optimal window for a touch-up.
        </Text>
      </LinearGradient>

      {/* Stats Grid */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
          Hair Profile
        </Text>
        <View style={styles.statsGrid}>
          {statItems.map((item) => (
            <View
              key={item.label}
              style={[styles.statItem, { backgroundColor: colors.background, borderColor: colors.border }]}
            >
              <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {item.label}
              </Text>
              <Text style={[styles.statValue, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
                {item.value}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Goals */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
          Hair Goals
        </Text>
        <View style={styles.goalsRow}>
          {USER.goals.map((goal) => (
            <View
              key={goal}
              style={[styles.goalChip, { backgroundColor: colors.goldPale }]}
            >
              <Text style={[styles.goalText, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                {goal}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Last Visit */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <View style={styles.lastVisitRow}>
          <Feather name="clock" size={16} color={colors.gold} />
          <View style={styles.lastVisitInfo}>
            <Text style={[styles.lastVisitLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Last coloring
            </Text>
            <Text style={[styles.lastVisitValue, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
              {USER.lastColoring}
            </Text>
          </View>
          <View style={[styles.urgencyDot, { backgroundColor: "#E8A020" }]} />
        </View>
      </View>
    </ScrollView>
  );
}

function PreferencesTab() {
  const colors = useColors();

  const prefItems = [
    { icon: "user", label: "Preferred Stylist", value: USER.preferredStylist },
    { icon: "map-pin", label: "Preferred Branch", value: USER.preferredBranch },
    { icon: "clock", label: "Preferred Time", value: USER.preferredTime },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Core Preferences */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
          My Preferences
        </Text>
        {prefItems.map((item, idx) => (
          <View key={item.label}>
            <View style={styles.prefRow}>
              <View style={[styles.prefIconBox, { backgroundColor: colors.goldPale }]}>
                <Feather name={item.icon as "user"} size={16} color={colors.goldDeep} />
              </View>
              <View style={styles.prefInfo}>
                <Text style={[styles.prefLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  {item.label}
                </Text>
                <Text style={[styles.prefValue, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
                  {item.value}
                </Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.border} />
            </View>
            {idx < prefItems.length - 1 && (
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            )}
          </View>
        ))}
      </View>

      {/* Favorite Services */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
          Favourite Services
        </Text>
        <View style={styles.goalsRow}>
          {USER.favoriteServices.map((s) => (
            <View key={s} style={[styles.serviceChip, { backgroundColor: colors.primary }]}>
              <Text style={[styles.serviceChipText, { color: colors.primaryForeground, fontFamily: "Inter_500Medium" }]}>
                {s}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Favorite Products */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
          Favourite Products
        </Text>
        <View style={styles.goalsRow}>
          {USER.favoriteProducts.map((p) => (
            <View key={p} style={[styles.goalChip, { backgroundColor: colors.goldPale }]}>
              <Text style={[styles.goalText, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                {p}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

function TimelineTab() {
  const colors = useColors();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}>
        {BEAUTY_TIMELINE.map((item, idx) => (
          <View key={item.id} style={styles.timelineItem}>
            {/* Line */}
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, { backgroundColor: colors.gold, borderColor: colors.background }]} />
              {idx < BEAUTY_TIMELINE.length - 1 && (
                <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />
              )}
            </View>
            {/* Content */}
            <View style={[styles.timelineCard, { backgroundColor: colors.card }]}>
              <View style={styles.timelineHeader}>
                <Text style={[styles.timelineDate, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  {item.date}
                </Text>
                <View style={[styles.timelineBadge, { backgroundColor: colors.goldPale }]}>
                  <Text style={[styles.timelineStylist, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                    {item.stylist}
                  </Text>
                </View>
              </View>
              <Text style={[styles.timelineService, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
                {item.service}
              </Text>
              <Text style={[styles.timelineNotes, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {item.notes}
              </Text>
              <View style={[styles.resultsBox, { backgroundColor: colors.background }]}>
                <Feather name="check-circle" size={12} color={colors.gold} />
                <Text style={[styles.resultsText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
                  {item.results}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export default function BeautyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = insets.bottom + 68;
  const [activeTab, setActiveTab] = useState<Tab>("hair");

  const tabs: { key: Tab; label: string }[] = [
    { key: "hair", label: "Hair" },
    { key: "preferences", label: "Preferences" },
    { key: "timeline", label: "Timeline" },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.screenHeader, { paddingTop: topPad + 12 }]}>
        <Text style={[styles.screenTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
          Beauty
        </Text>
        <Text style={[styles.screenSubtitle, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
          Your personalised beauty profile
        </Text>

        {/* Sub-tabs */}
        <View style={[styles.subTabBar, { backgroundColor: colors.muted }]}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.subTab,
                activeTab === tab.key && { backgroundColor: colors.primary },
              ]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.subTabText,
                  {
                    color: activeTab === tab.key ? colors.primaryForeground : colors.mutedForeground,
                    fontFamily: activeTab === tab.key ? "Inter_600SemiBold" : "Inter_400Regular",
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content */}
      <View style={[styles.tabContent, { paddingBottom: bottomPad }]}>
        {activeTab === "hair" && <HairTab />}
        {activeTab === "preferences" && <PreferencesTab />}
        {activeTab === "timeline" && <TimelineTab />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  screenHeader: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  screenTitle: {
    fontSize: 34,
    letterSpacing: 0.5,
    lineHeight: 40,
  },
  screenSubtitle: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 16,
  },
  subTabBar: {
    flexDirection: "row",
    borderRadius: 14,
    padding: 4,
  },
  subTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  subTabText: {
    fontSize: 13,
    letterSpacing: 0.2,
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  aiCard: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  aiCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  aiCardTag: {
    fontSize: 10,
    letterSpacing: 1.5,
  },
  aiCardText: {
    fontSize: 17,
    lineHeight: 24,
  },
  card: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 22,
    marginBottom: 14,
    letterSpacing: 0.3,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  statItem: {
    width: "47%",
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
  statLabel: {
    fontSize: 11,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 15,
  },
  goalsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  goalChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  goalText: {
    fontSize: 13,
  },
  lastVisitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  lastVisitInfo: {
    flex: 1,
  },
  lastVisitLabel: {
    fontSize: 12,
  },
  lastVisitValue: {
    fontSize: 15,
    marginTop: 2,
  },
  urgencyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  prefRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  prefIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  prefInfo: { flex: 1 },
  prefLabel: { fontSize: 11 },
  prefValue: { fontSize: 15, marginTop: 2 },
  divider: { height: 1, marginLeft: 48 },
  serviceChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  serviceChipText: { fontSize: 13 },
  timelineItem: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 4,
  },
  timelineLeft: {
    alignItems: "center",
    width: 20,
    paddingTop: 18,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    zIndex: 1,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    marginTop: 4,
    minHeight: 40,
    marginBottom: -4,
  },
  timelineCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  timelineDate: {
    fontSize: 12,
  },
  timelineBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  timelineStylist: {
    fontSize: 11,
  },
  timelineService: {
    fontSize: 20,
    lineHeight: 24,
    marginBottom: 6,
  },
  timelineNotes: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  resultsBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    padding: 10,
    borderRadius: 10,
  },
  resultsText: {
    fontSize: 12,
    flex: 1,
    lineHeight: 16,
  },
});
