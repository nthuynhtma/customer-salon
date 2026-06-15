import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useColors } from "@/hooks/useColors";
import {
  INITIAL_BOOKING_MESSAGES,
  BOOKING_SLOTS,
  Message,
} from "@/constants/mockData";

type BookingState = "init" | "slots_shown" | "confirmed";

export default function BookingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = insets.bottom;

  const [bookingState, setBookingState] = useState<BookingState>("init");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([...INITIAL_BOOKING_MESSAGES].reverse());

  const genId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

  const handleBookingRequest = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const userMsg: Message = {
      id: genId(),
      role: "user",
      text: "Book me next Friday afternoon.",
    };
    setMessages((prev) => [userMsg, ...prev]);

    setTimeout(() => {
      const aiMsg: Message = {
        id: genId(),
        role: "assistant",
        text: "I found 3 available slots with Anna at Dubai Marina this Friday. Which time works best for you?",
      };
      setMessages((prev) => [aiMsg, ...prev]);
      setBookingState("slots_shown");
    }, 1200);
  };

  const handleSlotSelect = (slot: { id: string; time: string }) => {
    if (bookingState === "confirmed") return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedSlot(slot.time);

    const userMsg: Message = {
      id: genId(),
      role: "user",
      text: slot.time,
    };
    setMessages((prev) => [userMsg, ...prev]);

    setTimeout(() => {
      const aiMsg: Message = {
        id: genId(),
        role: "assistant",
        text: "Your appointment is confirmed! I've added it to your calendar and notified Anna.",
      };
      setMessages((prev) => [aiMsg, ...prev]);
      setBookingState("confirmed");
    }, 900);
  };

  const SlotsWidget = () => (
    <View style={[styles.slotsWidget, { backgroundColor: colors.card }]}>
      <Text style={[styles.slotsTitle, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
        Select a Time
      </Text>
      <Text style={[styles.slotsSubtitle, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
        Friday — select a time slot below
      </Text>
      <View style={styles.slotsRow}>
        {BOOKING_SLOTS.map((slot) => (
          <TouchableOpacity
            key={slot.id}
            style={[
              styles.slotBtn,
              {
                backgroundColor:
                  selectedSlot === slot.time ? colors.primary : colors.background,
                borderColor:
                  selectedSlot === slot.time ? colors.primary : colors.border,
              },
            ]}
            onPress={() => handleSlotSelect(slot)}
            disabled={bookingState === "confirmed"}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.slotText,
                {
                  color:
                    selectedSlot === slot.time ? colors.primaryForeground : colors.text,
                  fontFamily:
                    selectedSlot === slot.time ? "Inter_600SemiBold" : "Inter_500Medium",
                },
              ]}
            >
              {slot.time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const ConfirmationCard = () => (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.confirmCard}
    >
      <View style={[styles.confirmCheck, { backgroundColor: colors.text }]}>
        <Feather name="check" size={18} color={colors.white} />
      </View>
      <Text style={[styles.confirmTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
        Appointment Confirmed
      </Text>
      <View style={styles.confirmDetails}>
        {[
          { icon: "scissors", label: "Root Touch-Up" },
          { icon: "calendar", label: `Friday, ${selectedSlot}` },
          { icon: "user", label: "Stylist Anna" },
          { icon: "map-pin", label: "Dubai Marina" },
          { icon: "clock", label: "90 minutes" },
        ].map((item) => (
          <View key={item.label} style={styles.confirmRow}>
            <Feather name={item.icon as "scissors"} size={14} color={colors.goldDeep} />
            <Text style={[styles.confirmRowText, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </LinearGradient>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          { paddingTop: topPad + 12, borderBottomColor: colors.border, backgroundColor: colors.background },
        ]}
      >
        <View>
          <Text style={[styles.headerTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
            Book
          </Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            AI Booking Assistant
          </Text>
        </View>
        <View style={[styles.headerBadge, { backgroundColor: colors.goldPale }]}>
          <Feather name="calendar" size={16} color={colors.goldDeep} />
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" keyboardVerticalOffset={0}>
        {/* Chat messages */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          inverted
          renderItem={({ item }) => {
            const isUser = item.role === "user";
            return (
              <View
                style={[
                  styles.bubbleWrap,
                  isUser ? styles.bubbleRight : styles.bubbleLeft,
                ]}
              >
                {!isUser && (
                  <View style={[styles.avatar, { backgroundColor: colors.gold }]}>
                    <Feather name="calendar" size={10} color={colors.white} />
                  </View>
                )}
                <View
                  style={[
                    styles.bubble,
                    isUser
                      ? [{ backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border }, styles.userBubble]
                      : [{ backgroundColor: colors.secondary }, styles.aiBubble],
                  ]}
                >
                  <Text
                    style={[
                      styles.bubbleText,
                      {
                        color: colors.text,
                        fontFamily: "Inter_400Regular",
                      },
                    ]}
                  >
                    {item.text}
                  </Text>
                </View>
              </View>
            );
          }}
          ListHeaderComponent={
            bookingState === "confirmed" ? (
              <View style={{ paddingTop: 8 }}>
                <ConfirmationCard />
              </View>
            ) : bookingState === "slots_shown" ? (
              <View style={{ paddingTop: 8 }}>
                <SlotsWidget />
              </View>
            ) : null
          }
          contentContainerStyle={[styles.chatList, { paddingBottom: 12 }]}
          showsVerticalScrollIndicator={false}
        />

        {/* Bottom Action */}
        <View
          style={[
            styles.bottomBar,
            { borderTopColor: colors.border, paddingBottom: bottomInset + 12, backgroundColor: colors.background },
          ]}
        >
          {bookingState === "init" && (
            <TouchableOpacity
              style={[styles.requestBtn, { backgroundColor: colors.primary }]}
              onPress={handleBookingRequest}
              activeOpacity={0.85}
            >
              <Feather name="calendar" size={16} color={colors.primaryForeground} />
              <Text style={[styles.requestBtnText, { color: colors.primaryForeground, fontFamily: "Inter_600SemiBold" }]}>
                Book me next Friday afternoon
              </Text>
            </TouchableOpacity>
          )}
          {bookingState === "slots_shown" && (
            <Text style={[styles.hintText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Tap a time slot to confirm
            </Text>
          )}
          {bookingState === "confirmed" && (
            <View style={[styles.confirmedPill, { backgroundColor: colors.goldPale }]}>
              <Feather name="check-circle" size={14} color={colors.goldDeep} />
              <Text style={[styles.confirmedText, { color: colors.goldDeep, fontFamily: "Inter_600SemiBold" }]}>
                Appointment confirmed
              </Text>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>

      {/* Upcoming Appointments */}
      <View
        style={[
          styles.upcomingSection,
          { borderTopColor: colors.border, paddingBottom: bottomInset + 83 + 8 },
        ]}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.upcomingList}>
          {bookingState === "confirmed" && selectedSlot ? (
            <View style={[styles.upcomingCard, { backgroundColor: colors.card }]}>
              <View style={styles.upcomingCardTop}>
                <Text style={[styles.upcomingService, { color: colors.text, fontFamily: "CormorantGaramond_600SemiBold" }]}>
                  Root Touch-Up
                </Text>
                <View style={[styles.upcomingStatusDot, { backgroundColor: colors.gold }]} />
              </View>
              <Text style={[styles.upcomingDate, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                Friday · {selectedSlot} · Anna
              </Text>
              <Text style={[styles.upcomingBranch, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                Dubai Marina
              </Text>
              <View style={styles.upcomingActions}>
                <TouchableOpacity style={[styles.actionBtn, { borderColor: colors.border }]}>
                  <Text style={[styles.actionBtnText, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
                    Reschedule
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { borderColor: colors.border }]}>
                  <Text style={[styles.actionBtnText, { color: colors.destructive, fontFamily: "Inter_500Medium" }]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={[styles.emptyUpcoming, { backgroundColor: colors.card }]}>
              <Feather name="calendar" size={22} color={colors.border} />
              <Text style={[styles.emptyUpcomingText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                No upcoming appointments
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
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
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 30, letterSpacing: 0.3 },
  headerSub: { fontSize: 12, marginTop: 2 },
  headerBadge: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
  },
  chatList: {
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 8,
    flexGrow: 1,
  },
  bubbleWrap: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginVertical: 3,
  },
  bubbleLeft: { justifyContent: "flex-start", paddingRight: 48 },
  bubbleRight: { justifyContent: "flex-end", paddingLeft: 48 },
  avatar: {
    width: 26, height: 26, borderRadius: 13,
    alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  bubble: { borderRadius: 18, padding: 14, maxWidth: "85%" },
  userBubble: { borderBottomRightRadius: 6 },
  aiBubble: { borderBottomLeftRadius: 6 },
  bubbleText: { fontSize: 15, lineHeight: 22 },
  slotsWidget: {
    borderRadius: 16, padding: 16, marginHorizontal: 4, marginBottom: 4,
  },
  slotsTitle: { fontSize: 20, letterSpacing: 0.3, marginBottom: 4 },
  slotsSubtitle: { fontSize: 13, marginBottom: 14 },
  slotsRow: { flexDirection: "row", gap: 10 },
  slotBtn: {
    flex: 1, borderWidth: 1.5, borderRadius: 12,
    paddingVertical: 12, alignItems: "center",
  },
  slotText: { fontSize: 14 },
  confirmCard: {
    borderRadius: 20, padding: 22, marginHorizontal: 4,
    alignItems: "center", marginBottom: 4,
  },
  confirmCheck: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: "center", justifyContent: "center", marginBottom: 12,
  },
  confirmTitle: { fontSize: 26, marginBottom: 16, letterSpacing: 0.3 },
  confirmDetails: { gap: 10, width: "100%" },
  confirmRow: {
    flexDirection: "row", alignItems: "center", gap: 10,
    paddingHorizontal: 10,
  },
  confirmRowText: { fontSize: 15 },
  bottomBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
    alignItems: "center",
  },
  requestBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: "100%",
    justifyContent: "center",
  },
  requestBtnText: { fontSize: 15 },
  hintText: { fontSize: 13, paddingVertical: 10 },
  confirmedPill: {
    flexDirection: "row", alignItems: "center", gap: 8,
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10,
  },
  confirmedText: { fontSize: 14 },
  upcomingSection: { borderTopWidth: 1 },
  upcomingList: { paddingHorizontal: 16, paddingTop: 12, gap: 12 },
  upcomingCard: {
    borderRadius: 16, padding: 16, width: 240,
  },
  upcomingCardTop: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 4,
  },
  upcomingService: { fontSize: 18 },
  upcomingStatusDot: { width: 8, height: 8, borderRadius: 4 },
  upcomingDate: { fontSize: 12, marginBottom: 2 },
  upcomingBranch: { fontSize: 12, marginBottom: 12 },
  upcomingActions: { flexDirection: "row", gap: 8 },
  actionBtn: {
    flex: 1, borderWidth: 1, borderRadius: 10,
    paddingVertical: 8, alignItems: "center",
  },
  actionBtnText: { fontSize: 12 },
  emptyUpcoming: {
    borderRadius: 16, padding: 24, width: 220,
    alignItems: "center", gap: 8,
  },
  emptyUpcomingText: { fontSize: 13, textAlign: "center" },
});
