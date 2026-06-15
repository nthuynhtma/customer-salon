import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useColors } from "@/hooks/useColors";
import {
  BOOKING_RECOMMENDATION,
  BOOKING_BEAUTY_TWIN_INSIGHTS,
  BOOKING_OUTCOME,
  BOOKING_UPSELL,
  BOOKING_NEXT_MILESTONE,
  BOOKING_SLOTS,
  UPCOMING_APPOINTMENTS,
  Message,
} from "@/constants/mockData";

type BookingState = "recommendation" | "chat_shown" | "outcome_preview" | "confirmed";

export default function BookingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = insets.bottom;
  const scrollRef = useRef<ScrollView>(null);

  const [bookingState, setBookingState] = useState<BookingState>("recommendation");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  const whyAnim = useRef(new Animated.Value(0)).current;
  const [whyOpen, setWhyOpen] = useState(false);
  const whyMaxHeight = whyAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 140] });
  const whyOpacity = whyAnim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0, 1] });
  const whyChevron = whyAnim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

  const genId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

  const scrollToBottom = () =>
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);

  const toggleWhy = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const next = !whyOpen;
    Animated.timing(whyAnim, { toValue: next ? 1 : 0, duration: 280, useNativeDriver: false }).start();
    setWhyOpen(next);
  };

  const handleBookRecommended = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setMessages([{
      id: "ai_intro",
      role: "assistant",
      text: "Sarah, because you usually visit every 6 weeks and your last color treatment was 45 days ago, I recommend scheduling a Root Touch-Up. Your preferred stylist Anna is available at Dubai Marina this Friday:",
    }]);
    setBookingState("chat_shown");
    scrollToBottom();
  };

  const handleSlotSelect = (slot: { id: string; time: string; isRecommended: boolean }) => {
    if (bookingState !== "chat_shown") return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedSlot(slot.time);

    const userMsg: Message = { id: genId(), role: "user", text: `Friday, ${slot.time}` };
    setMessages((prev) => [...prev, userMsg]);
    scrollToBottom();

    setTimeout(() => {
      const aiMsg: Message = {
        id: genId(),
        role: "assistant",
        text: "Great choice, Sarah. This appointment is expected to significantly improve your beauty metrics:",
      };
      setMessages((prev) => [...prev, aiMsg]);
      setBookingState("outcome_preview");
      scrollToBottom();
    }, 900);
  };

  const handleConfirm = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    const userMsg: Message = { id: genId(), role: "user", text: "Confirm my appointment." };
    setMessages((prev) => [...prev, userMsg]);
    scrollToBottom();

    setTimeout(() => {
      const aiMsg: Message = {
        id: genId(),
        role: "assistant",
        text: `Done! Your Beauty Journey has been updated and Anna has been notified. See you Friday at ${selectedSlot}! ✨`,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setBookingState("confirmed");
      scrollToBottom();
    }, 700);
  };

  const RecommendationCard = () => (
    <View style={[styles.recCard, { backgroundColor: colors.card }]}>
      <View style={styles.recTagRow}>
        <Feather name="zap" size={13} color={colors.gold} />
        <Text style={[styles.recTag, { color: colors.gold, fontFamily: "Inter_600SemiBold" }]}>
          AI RECOMMENDATION
        </Text>
      </View>

      <View style={styles.recServiceRow}>
        <Text style={[styles.recService, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
          {BOOKING_RECOMMENDATION.service}
        </Text>
        <View style={[styles.confidenceBadge, { backgroundColor: colors.gold }]}>
          <Text style={[styles.confidenceBadgeLabel, { color: colors.primaryForeground, fontFamily: "Inter_500Medium" }]}>
            AI Confidence
          </Text>
          <Text style={[styles.confidenceBadgeValue, { color: colors.primaryForeground, fontFamily: "Inter_700Bold" }]}>
            {BOOKING_RECOMMENDATION.confidence}%
          </Text>
        </View>
      </View>

      <Text style={[styles.recReason, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
        {BOOKING_RECOMMENDATION.reason}
      </Text>

      <View style={[styles.beautyTwinMini, { backgroundColor: colors.goldPale }]}>
        <Text style={[styles.beautyTwinMiniLabel, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
          Based on your Beauty Twin
        </Text>
        {[
          "Visits every 6 weeks",
          "Prefers Anna",
          "Color treatment due now",
        ].map((item) => (
          <View key={item} style={styles.beautyTwinMiniRow}>
            <Feather name="check-circle" size={12} color={colors.goldDeep} />
            <Text style={[styles.beautyTwinMiniText, { color: colors.goldDeep, fontFamily: "Inter_400Regular" }]}>
              {item}
            </Text>
          </View>
        ))}
      </View>

      <View style={[styles.outcomePreviewBox, { backgroundColor: colors.secondary }]}>
        <Text style={[styles.outcomePreviewLabel, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          Expected Outcome
        </Text>
        <View style={styles.outcomePreviewRows}>
          {[
            { label: "Beauty Score", before: BOOKING_RECOMMENDATION.expectedOutcome.beautyScoreBefore, after: BOOKING_RECOMMENDATION.expectedOutcome.beautyScoreAfter },
            { label: "Color Retention", before: BOOKING_RECOMMENDATION.expectedOutcome.colorRetentionBefore, after: BOOKING_RECOMMENDATION.expectedOutcome.colorRetentionAfter },
          ].map((item) => (
            <View key={item.label} style={styles.outcomePreviewRow}>
              <Text style={[styles.outcomePreviewMetric, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {item.label}
              </Text>
              <View style={styles.arrowRow}>
                <Text style={[styles.arrowBefore, { color: colors.mutedForeground, fontFamily: "Inter_500Medium" }]}>
                  {item.before}
                </Text>
                <Feather name="arrow-right" size={12} color={colors.gold} />
                <Text style={[styles.arrowAfter, { color: colors.gold, fontFamily: "Inter_700Bold" }]}>
                  {item.after}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.whyToggle} onPress={toggleWhy} activeOpacity={0.7}>
        <Text style={[styles.whyToggleText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
          Why am I seeing this?
        </Text>
        <Animated.View style={{ transform: [{ rotate: whyChevron }] }}>
          <Feather name="chevron-down" size={14} color={colors.mutedForeground} />
        </Animated.View>
      </TouchableOpacity>

      <Animated.View style={[styles.whyContent, { maxHeight: whyMaxHeight, opacity: whyOpacity }]}>
        {BOOKING_RECOMMENDATION.why.map((row) => (
          <View key={row.label} style={styles.whyRow}>
            <Text style={[styles.whyLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              {row.label}
            </Text>
            <Text style={[styles.whyValue, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
              {row.value}
            </Text>
          </View>
        ))}
      </Animated.View>

      <TouchableOpacity
        style={[styles.bookRecBtn, { backgroundColor: colors.primary }]}
        onPress={handleBookRecommended}
        activeOpacity={0.85}
      >
        <Text style={[styles.bookRecBtnText, { color: colors.primaryForeground, fontFamily: "Inter_600SemiBold" }]}>
          Book Recommended Service →
        </Text>
      </TouchableOpacity>
    </View>
  );

  const BeautyTwinCard = () => (
    <View style={[styles.twinCard, { backgroundColor: colors.secondary }]}>
      <View style={styles.twinHeader}>
        <Feather name="cpu" size={13} color={colors.gold} />
        <Text style={[styles.twinTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          Beauty Twin Insights
        </Text>
      </View>
      {BOOKING_BEAUTY_TWIN_INSIGHTS.map((insight) => (
        <View key={insight} style={styles.twinRow}>
          <View style={[styles.twinCheck, { backgroundColor: colors.gold }]}>
            <Feather name="check" size={8} color={colors.primaryForeground} />
          </View>
          <Text style={[styles.twinText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
            {insight}
          </Text>
        </View>
      ))}
    </View>
  );

  const SlotsWidget = () => (
    <View style={styles.slotsContainer}>
      {BOOKING_SLOTS.filter((s) => s.isRecommended).map((slot) => {
        const isSelected = selectedSlot === slot.time;
        return (
          <TouchableOpacity
            key={slot.id}
            onPress={() => handleSlotSelect(slot)}
            activeOpacity={0.85}
            disabled={bookingState !== "chat_shown"}
            style={[
              styles.recSlotCard,
              {
                backgroundColor: isSelected ? colors.primary : colors.card,
                borderColor: isSelected ? colors.primary : colors.gold,
              },
            ]}
          >
            <View style={styles.recSlotTop}>
              <Text style={[styles.recSlotTime, {
                color: isSelected ? colors.primaryForeground : colors.text,
                fontFamily: "CormorantGaramond_700Bold",
              }]}>
                {slot.time}
              </Text>
              <View style={[styles.bestMatchBadge, {
                backgroundColor: isSelected ? "rgba(255,255,255,0.3)" : colors.gold,
              }]}>
                <Text style={[styles.bestMatchText, {
                  color: colors.primaryForeground,
                  fontFamily: "Inter_700Bold",
                }]}>
                  Best Match
                </Text>
              </View>
            </View>
            <View style={styles.recSlotMeta}>
              <View style={styles.recSlotMetaItem}>
                <Feather name="user" size={12} color={isSelected ? colors.primaryForeground : colors.mutedForeground} />
                <Text style={[styles.recSlotMetaText, {
                  color: isSelected ? colors.primaryForeground : colors.mutedForeground,
                  fontFamily: "Inter_400Regular",
                }]}>
                  Anna
                </Text>
              </View>
              <View style={styles.recSlotMetaItem}>
                <Feather name="map-pin" size={12} color={isSelected ? colors.primaryForeground : colors.mutedForeground} />
                <Text style={[styles.recSlotMetaText, {
                  color: isSelected ? colors.primaryForeground : colors.mutedForeground,
                  fontFamily: "Inter_400Regular",
                }]}>
                  Dubai Marina
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}

      <Text style={[styles.otherTimesLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
        Other available times
      </Text>
      <View style={styles.otherSlotsRow}>
        {BOOKING_SLOTS.filter((s) => !s.isRecommended).map((slot) => {
          const isSelected = selectedSlot === slot.time;
          return (
            <TouchableOpacity
              key={slot.id}
              style={[
                styles.otherSlotBtn,
                {
                  backgroundColor: isSelected ? colors.primary : colors.background,
                  borderColor: isSelected ? colors.primary : colors.border,
                },
              ]}
              onPress={() => handleSlotSelect(slot)}
              disabled={bookingState !== "chat_shown"}
              activeOpacity={0.8}
            >
              <Text style={[styles.otherSlotText, {
                color: isSelected ? colors.primaryForeground : colors.text,
                fontFamily: isSelected ? "Inter_600SemiBold" : "Inter_400Regular",
              }]}>
                {slot.time}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const OutcomeCard = () => (
    <View style={[styles.outcomeCard, { backgroundColor: colors.card }]}>
      <View style={styles.outcomeCardHeader}>
        <Feather name="trending-up" size={14} color={colors.gold} />
        <Text style={[styles.outcomeCardTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          Expected Outcome
        </Text>
      </View>
      {[
        { label: "Color Retention", before: BOOKING_RECOMMENDATION.expectedOutcome.colorRetentionBefore, after: BOOKING_RECOMMENDATION.expectedOutcome.colorRetentionAfter },
        { label: "Beauty Score", before: BOOKING_RECOMMENDATION.expectedOutcome.beautyScoreBefore, after: BOOKING_RECOMMENDATION.expectedOutcome.beautyScoreAfter },
      ].map((item) => (
        <View key={item.label} style={styles.outcomeRow}>
          <Text style={[styles.outcomeRowLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {item.label}
          </Text>
          <View style={styles.arrowRow}>
            <Text style={[styles.arrowBefore, { color: colors.mutedForeground, fontFamily: "Inter_500Medium" }]}>
              {item.before}
            </Text>
            <Feather name="arrow-right" size={13} color={colors.gold} />
            <Text style={[styles.arrowAfter, { color: colors.gold, fontFamily: "Inter_700Bold", fontSize: 17 }]}>
              {item.after}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );

  const UpsellCard = () => (
    <View style={[styles.upsellCard, { backgroundColor: colors.secondary }]}>
      <View style={styles.upsellRevenueTag}>
        <Feather name="trending-up" size={10} color={colors.goldDeep} />
        <Text style={[styles.upsellRevenueTagText, { color: colors.goldDeep, fontFamily: "Inter_700Bold" }]}>
          AI REVENUE OPPORTUNITY
        </Text>
      </View>
      <Text style={[styles.upsellHeader, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
        Customers with similar hair profiles often add:
      </Text>
      <View style={styles.upsellBody}>
        <View style={styles.upsellInfo}>
          <View style={styles.upsellServiceRow}>
            <Text style={[styles.upsellService, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
              {BOOKING_UPSELL.service}
            </Text>
            <Text style={[styles.upsellRevenueDelta, { color: colors.goldDeep, fontFamily: "Inter_700Bold" }]}>
              + {BOOKING_UPSELL.revenueDelta}
            </Text>
          </View>
          <View style={styles.upsellMeta}>
            <View style={[styles.upsellImpact, { backgroundColor: colors.goldPale }]}>
              <Text style={[styles.upsellImpactText, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                +{BOOKING_UPSELL.metricDelta} {BOOKING_UPSELL.metricLabel}
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.addBtn, { borderColor: colors.primary }]}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          activeOpacity={0.8}
        >
          <Text style={[styles.addBtnText, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
            Add
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const NextMilestoneCard = () => (
    <View style={[styles.milestoneCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.milestoneHeader}>
        <Feather name="flag" size={13} color={colors.gold} />
        <Text style={[styles.milestoneTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          Next Beauty Milestone
        </Text>
      </View>
      <View style={styles.milestoneRow}>
        <Text style={[styles.milestoneLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
          {BOOKING_NEXT_MILESTONE.label}
        </Text>
        <Text style={[styles.milestoneValue, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          {BOOKING_NEXT_MILESTONE.value}
        </Text>
      </View>
      <View style={styles.milestoneRow}>
        <Text style={[styles.milestoneLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
          {BOOKING_NEXT_MILESTONE.dateLabel}
        </Text>
        <Text style={[styles.milestoneValue, { color: colors.gold, fontFamily: "Inter_700Bold" }]}>
          {BOOKING_NEXT_MILESTONE.dateValue}
        </Text>
      </View>
    </View>
  );

  const BeautyJourneyCard = () => (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.journeyCard}
    >
      <View style={[styles.journeyCheck, { backgroundColor: colors.text }]}>
        <Feather name="check" size={18} color={colors.white} />
      </View>
      <Text style={[styles.journeyTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
        Beauty Journey Updated
      </Text>
      <View style={styles.journeyDetails}>
        {[
          { icon: "scissors", label: BOOKING_RECOMMENDATION.service },
          { icon: "calendar", label: `Friday, ${selectedSlot}` },
          { icon: "user", label: "Stylist Anna" },
          { icon: "map-pin", label: "Dubai Marina" },
          { icon: "clock", label: "90 minutes" },
        ].map((item) => (
          <View key={item.label} style={styles.journeyRow}>
            <Feather name={item.icon as "scissors"} size={14} color={colors.goldDeep} />
            <Text style={[styles.journeyRowText, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>
      <View style={[styles.journeyDivider, { backgroundColor: "rgba(62,39,35,0.12)" }]} />
      <Text style={[styles.journeyOutcomeTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
        Expected Outcome
      </Text>
      <View style={styles.journeyPills}>
        <View style={[styles.journeyPill, { backgroundColor: "rgba(255,255,255,0.35)" }]}>
          <Text style={[styles.journeyPillText, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
            Beauty Score +{BOOKING_OUTCOME.beautyScoreDelta}
          </Text>
        </View>
        <View style={[styles.journeyPill, { backgroundColor: "rgba(255,255,255,0.35)" }]}>
          <Text style={[styles.journeyPillText, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
            Color Retention +{BOOKING_OUTCOME.colorRetentionDelta}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.header, {
        paddingTop: topPad + 12,
        borderBottomColor: colors.border,
        backgroundColor: colors.background,
      }]}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
            Book
          </Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {bookingState === "confirmed" ? "Beauty Journey Updated" : "AI Booking Assistant"}
          </Text>
        </View>
        <View style={[styles.headerBadge, { backgroundColor: colors.goldPale }]}>
          <Feather
            name={bookingState === "confirmed" ? "check-circle" : "calendar"}
            size={16}
            color={colors.goldDeep}
          />
        </View>
      </View>

      {bookingState === "recommendation" ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.recScroll, { paddingBottom: bottomInset + 68 + 20 }]}
        >
          {UPCOMING_APPOINTMENTS.length > 0 && (
            <View style={[styles.upcomingCompact, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name="calendar" size={14} color={colors.gold} />
              <Text style={[styles.upcomingCompactText, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
                {UPCOMING_APPOINTMENTS[0].service} · {UPCOMING_APPOINTMENTS[0].date} · {UPCOMING_APPOINTMENTS[0].time}
              </Text>
            </View>
          )}
          <RecommendationCard />
        </ScrollView>
      ) : (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" keyboardVerticalOffset={0}>
          <ScrollView
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.chatScroll, { paddingBottom: 8 }]}
          >
            <BeautyTwinCard />

            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <View
                  key={msg.id}
                  style={[styles.bubbleWrap, isUser ? styles.bubbleRight : styles.bubbleLeft]}
                >
                  {!isUser && (
                    <View style={[styles.avatar, { backgroundColor: colors.gold }]}>
                      <Feather name="zap" size={10} color={colors.white} />
                    </View>
                  )}
                  <View style={[
                    styles.bubble,
                    isUser
                      ? [{ backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border }, styles.userBubble]
                      : [{ backgroundColor: colors.secondary }, styles.aiBubble],
                  ]}>
                    <Text style={[styles.bubbleText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
                      {msg.text}
                    </Text>
                  </View>
                </View>
              );
            })}

            {bookingState === "chat_shown" && <SlotsWidget />}

            {(bookingState === "outcome_preview" || bookingState === "confirmed") && (
              <>
                <OutcomeCard />
                <UpsellCard />
              </>
            )}

            {bookingState === "confirmed" && (
              <>
                <BeautyJourneyCard />
                <NextMilestoneCard />
              </>
            )}
          </ScrollView>

          <View style={[styles.bottomBar, {
            borderTopColor: colors.border,
            paddingBottom: bottomInset + 12,
            backgroundColor: colors.background,
          }]}>
            {bookingState === "chat_shown" && <View style={{ height: 8 }} />}
            {bookingState === "outcome_preview" && (
              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.primary }]}
                onPress={handleConfirm}
                activeOpacity={0.85}
              >
                <Feather name="check" size={16} color={colors.primaryForeground} />
                <Text style={[styles.confirmBtnText, { color: colors.primaryForeground, fontFamily: "Inter_600SemiBold" }]}>
                  Confirm Appointment
                </Text>
              </TouchableOpacity>
            )}
            {bookingState === "confirmed" && (
              <View style={[styles.confirmedPill, { backgroundColor: colors.goldPale }]}>
                <Feather name="check-circle" size={14} color={colors.goldDeep} />
                <Text style={[styles.confirmedText, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                  Beauty Journey Updated
                </Text>
              </View>
            )}
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: { fontSize: 30, letterSpacing: 0.3 },
  headerSub: { fontSize: 12, marginTop: 2 },
  headerBadge: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
  },

  recScroll: { paddingTop: 16, paddingHorizontal: 16 },

  upcomingCompact: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  upcomingCompactText: { fontSize: 13, flex: 1 },

  recCard: {
    borderRadius: 20,
    padding: 20,
  },
  recTagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 14,
  },
  recTag: { fontSize: 11, letterSpacing: 1.5 },
  recServiceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
    flexWrap: "wrap",
    gap: 8,
  },
  recService: { fontSize: 28, letterSpacing: 0.3, lineHeight: 32 },
  confidenceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    alignItems: "center",
  },
  confidenceBadgeLabel: { fontSize: 9, letterSpacing: 0.8, lineHeight: 13 },
  confidenceBadgeValue: { fontSize: 16, lineHeight: 19 },
  recReason: { fontSize: 13, lineHeight: 20, marginBottom: 12 },

  beautyTwinMini: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    gap: 7,
  },
  beautyTwinMiniLabel: { fontSize: 11, letterSpacing: 0.5, marginBottom: 2 },
  beautyTwinMiniRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  beautyTwinMiniText: { fontSize: 12, lineHeight: 17 },

  outcomePreviewBox: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 4,
  },
  outcomePreviewLabel: { fontSize: 11, letterSpacing: 0.8, marginBottom: 10 },
  outcomePreviewRows: { gap: 8 },
  outcomePreviewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  outcomePreviewMetric: { fontSize: 13 },

  arrowRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  arrowBefore: { fontSize: 14 },
  arrowAfter: { fontSize: 15 },

  whyToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    marginTop: 4,
  },
  whyToggleText: { fontSize: 13 },
  whyContent: { overflow: "hidden", gap: 10, paddingBottom: 4 },
  whyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  whyLabel: { fontSize: 13 },
  whyValue: { fontSize: 13 },

  bookRecBtn: {
    marginTop: 16,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
  },
  bookRecBtnText: { fontSize: 15, letterSpacing: 0.3 },

  chatScroll: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
    flexGrow: 1,
  },

  twinCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 4,
  },
  twinHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 12,
  },
  twinTitle: { fontSize: 13, letterSpacing: 0.5 },
  twinRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  twinCheck: {
    width: 18, height: 18, borderRadius: 9,
    alignItems: "center", justifyContent: "center",
  },
  twinText: { fontSize: 14 },

  bubbleWrap: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginVertical: 2,
  },
  bubbleLeft: { justifyContent: "flex-start", paddingRight: 48 },
  bubbleRight: { justifyContent: "flex-end", paddingLeft: 48 },
  avatar: {
    width: 26, height: 26, borderRadius: 13,
    alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  bubble: { borderRadius: 18, padding: 14, maxWidth: "85%" },
  userBubble: { borderBottomRightRadius: 5 },
  aiBubble: { borderBottomLeftRadius: 5 },
  bubbleText: { fontSize: 15, lineHeight: 22 },

  slotsContainer: { marginTop: 8, marginBottom: 4 },

  recSlotCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    marginBottom: 10,
  },
  recSlotTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  recSlotTime: { fontSize: 28, letterSpacing: 0.3 },
  bestMatchBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  bestMatchText: { fontSize: 11 },
  recSlotMeta: { flexDirection: "row", gap: 16 },
  recSlotMetaItem: { flexDirection: "row", alignItems: "center", gap: 5 },
  recSlotMetaText: { fontSize: 13 },

  otherTimesLabel: { fontSize: 12, marginBottom: 10, marginTop: 4 },
  otherSlotsRow: { flexDirection: "row", gap: 10 },
  otherSlotBtn: {
    flex: 1, borderWidth: 1, borderRadius: 12,
    paddingVertical: 12, alignItems: "center",
  },
  otherSlotText: { fontSize: 14 },

  outcomeCard: {
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    marginBottom: 4,
    gap: 12,
  },
  outcomeCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  outcomeCardTitle: { fontSize: 13, letterSpacing: 0.5 },
  outcomeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  outcomeRowLabel: { fontSize: 14 },

  upsellCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 4,
  },
  upsellRevenueTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 8,
  },
  upsellRevenueTagText: { fontSize: 10, letterSpacing: 1.2 },
  upsellHeader: { fontSize: 12, marginBottom: 10, lineHeight: 18 },
  upsellBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  upsellInfo: { flex: 1, gap: 6 },
  upsellServiceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  upsellService: { fontSize: 15 },
  upsellRevenueDelta: { fontSize: 18 },
  upsellMeta: { flexDirection: "row", alignItems: "center", gap: 10 },
  upsellPrice: { fontSize: 14 },
  upsellImpact: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  upsellImpactText: { fontSize: 11 },
  addBtn: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 16,
  },
  addBtnText: { fontSize: 14 },

  journeyCard: {
    borderRadius: 20,
    padding: 22,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 4,
  },
  journeyCheck: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: "center", justifyContent: "center", marginBottom: 12,
  },
  journeyTitle: { fontSize: 26, marginBottom: 18, letterSpacing: 0.3 },
  journeyDetails: { gap: 10, width: "100%" },
  journeyRow: {
    flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 10,
  },
  journeyRowText: { fontSize: 15 },
  journeyDivider: { height: 1, width: "100%", marginVertical: 16 },
  journeyOutcomeTitle: { fontSize: 12, letterSpacing: 0.8, marginBottom: 10 },
  journeyPills: { flexDirection: "row", gap: 8, flexWrap: "wrap", justifyContent: "center" },
  journeyPill: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  journeyPillText: { fontSize: 13 },

  bottomBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
  },
  confirmBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: "100%",
    justifyContent: "center",
  },
  confirmBtnText: { fontSize: 15, letterSpacing: 0.3 },
  confirmedPill: {
    flexDirection: "row", alignItems: "center", gap: 8,
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10,
  },
  confirmedText: { fontSize: 14 },

  milestoneCard: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    marginTop: 8,
    marginBottom: 4,
    gap: 10,
  },
  milestoneHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 2,
  },
  milestoneTitle: { fontSize: 13, letterSpacing: 0.5 },
  milestoneRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  milestoneLabel: { fontSize: 13 },
  milestoneValue: { fontSize: 13 },
});
