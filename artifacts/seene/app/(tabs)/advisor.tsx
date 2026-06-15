import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useColors } from "@/hooks/useColors";
import {
  INITIAL_AI_MESSAGES,
  AI_RESPONSES,
  Message,
} from "@/constants/mockData";

const SUGGESTED_PROMPTS = [
  "What should I do for my hair this month?",
  "Recommend a treatment.",
  "How can I improve my beauty score?",
  "Which products should I use?",
];

function MessageBubble({ message, colors }: { message: Message; colors: ReturnType<typeof useColors> }) {
  const isUser = message.role === "user";

  return (
    <View
      style={[
        styles.bubbleContainer,
        isUser ? styles.bubbleRight : styles.bubbleLeft,
      ]}
    >
      {!isUser && (
        <View style={[styles.avatarDot, { backgroundColor: colors.gold }]}>
          <Feather name="zap" size={10} color={colors.white} />
        </View>
      )}
      <View
        style={[
          styles.bubble,
          isUser
            ? [styles.userBubble, { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border }]
            : [styles.aiBubble, { backgroundColor: colors.secondary }],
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
          {message.text}
        </Text>
      </View>
    </View>
  );
}

function TypingIndicator({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.bubbleContainer, styles.bubbleLeft]}>
      <View style={[styles.avatarDot, { backgroundColor: colors.gold }]}>
        <Feather name="zap" size={10} color={colors.white} />
      </View>
      <View style={[styles.bubble, styles.aiBubble, { backgroundColor: colors.secondary }]}>
        <View style={styles.typingRow}>
          <View style={[styles.typingDot, { backgroundColor: colors.mutedForeground }]} />
          <View style={[styles.typingDot, { backgroundColor: colors.mutedForeground }]} />
          <View style={[styles.typingDot, { backgroundColor: colors.mutedForeground }]} />
        </View>
      </View>
    </View>
  );
}

export default function AdvisorScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = insets.bottom;

  const [messages, setMessages] = useState<Message[]>([...INITIAL_AI_MESSAGES].reverse());
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const genId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setInputText("");

    const userMsg: Message = { id: genId(), role: "user", text: trimmed };
    setMessages((prev) => [userMsg, ...prev]);
    setIsTyping(true);

    const response =
      AI_RESPONSES[trimmed] ??
      "Based on your beauty profile, I can see areas we can improve together. Your hydration score of 82 is below optimal — I recommend starting with a deep conditioning treatment. Would you like me to check Anna's availability?";

    setTimeout(() => {
      const aiMsg: Message = { id: genId(), role: "assistant", text: response };
      setMessages((prev) => [aiMsg, ...prev]);
      setIsTyping(false);
    }, 1500);
  };

  const handlePrompt = (prompt: string) => {
    sendMessage(prompt);
  };

  const showPrompts = messages.length <= 1;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border },
        ]}
      >
        <View>
          <Text style={[styles.headerTitle, { color: colors.text, fontFamily: "CormorantGaramond_700Bold" }]}>
            Beauty AI
          </Text>
          <View style={styles.onlineRow}>
            <View style={[styles.onlineDot, { backgroundColor: "#7CA982" }]} />
            <Text style={[styles.onlineText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Personalised for Sarah
            </Text>
          </View>
        </View>
        <View style={[styles.headerBadge, { backgroundColor: colors.goldPale }]}>
          <Feather name="zap" size={14} color={colors.goldDeep} />
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={0}
      >
        {/* Messages */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} colors={colors} />}
          inverted
          contentContainerStyle={[
            styles.messageList,
            { paddingBottom: 12 },
          ]}
          ListHeaderComponent={isTyping ? <TypingIndicator colors={colors} /> : null}
          ListFooterComponent={
            showPrompts ? (
              <View style={styles.promptsSection}>
                <Text style={[styles.promptsTitle, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  Try asking...
                </Text>
                {SUGGESTED_PROMPTS.map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[styles.promptChip, { backgroundColor: colors.card, borderColor: colors.border }]}
                    onPress={() => handlePrompt(p)}
                    activeOpacity={0.75}
                  >
                    <Text style={[styles.promptText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
                      {p}
                    </Text>
                    <Feather name="chevron-right" size={14} color={colors.gold} />
                  </TouchableOpacity>
                ))}
              </View>
            ) : null
          }
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View
          style={[
            styles.inputRow,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
              paddingBottom: bottomInset + 12,
            },
          ]}
        >
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.card,
                color: colors.text,
                borderColor: colors.border,
                fontFamily: "Inter_400Regular",
              },
            ]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask your Beauty AI..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(inputText)}
          />
          <TouchableOpacity
            style={[
              styles.sendBtn,
              { backgroundColor: inputText.trim() ? colors.primary : colors.border },
            ]}
            onPress={() => sendMessage(inputText)}
            disabled={!inputText.trim() && !isTyping}
            activeOpacity={0.8}
          >
            <Feather name="arrow-up" size={18} color={colors.primaryForeground} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Recommendations Section - shown when there are messages */}
      {messages.length > 1 && (
        <View
          style={[
            styles.recsSection,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
              paddingBottom: bottomInset + 83 + 8,
            },
          ]}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recsList}
          >
            {[
              { icon: "scissors", label: "Root Touch-Up", sub: "AED 350" },
              { icon: "droplet", label: "Hydration Mask", sub: "AED 180" },
              { icon: "package", label: "Olaplex No.3", sub: "AED 95" },
            ].map((rec) => (
              <View
                key={rec.label}
                style={[styles.recChip, { backgroundColor: colors.card }]}
              >
                <Feather name={rec.icon as "scissors"} size={14} color={colors.gold} />
                <View>
                  <Text style={[styles.recLabel, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
                    {rec.label}
                  </Text>
                  <Text style={[styles.recSub, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                    {rec.sub}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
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
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 30,
    letterSpacing: 0.3,
  },
  onlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 3,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  onlineText: {
    fontSize: 12,
  },
  headerBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  messageList: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 8,
    flexGrow: 1,
  },
  bubbleContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginVertical: 3,
  },
  bubbleLeft: {
    justifyContent: "flex-start",
    paddingRight: 48,
  },
  bubbleRight: {
    justifyContent: "flex-end",
    paddingLeft: 48,
  },
  avatarDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  bubble: {
    borderRadius: 18,
    padding: 14,
    maxWidth: "85%",
  },
  userBubble: {
    borderBottomRightRadius: 6,
  },
  aiBubble: {
    borderBottomLeftRadius: 6,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
  typingRow: {
    flexDirection: "row",
    gap: 4,
    paddingVertical: 4,
  },
  typingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    opacity: 0.5,
  },
  promptsSection: {
    paddingTop: 8,
    paddingBottom: 12,
    gap: 8,
  },
  promptsTitle: {
    fontSize: 12,
    letterSpacing: 0.5,
    marginLeft: 4,
    marginBottom: 4,
  },
  promptChip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  promptText: {
    fontSize: 14,
    flex: 1,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
    minHeight: 44,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  recsSection: {
    borderTopWidth: 1,
    paddingTop: 10,
  },
  recsList: {
    paddingHorizontal: 16,
    gap: 10,
  },
  recChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  recLabel: {
    fontSize: 13,
  },
  recSub: {
    fontSize: 11,
  },
});
