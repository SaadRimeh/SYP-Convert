import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "./contexts/ThemeContext";
import { useLanguage } from "./contexts/LanguageContext";

// Define types for our data
type DenominationItem = {
  denomination: number;
  count: number;
};

export default function CurrencyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useLanguage();
  
  const [oldAmount, setOldAmount] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [breakdown, setBreakdown] = useState<DenominationItem[]>([]);
  const [remaining, setRemaining] = useState(0);

  const denominations = [500, 200, 100, 50, 25, 10];

  const convert = () => {
    const value = parseInt(oldAmount);

    if (!value || value <= 0) {
      return;
    }

    const converted = value / 100;
    setNewAmount(converted.toString());

    let remainingAmount = converted;
    let breakdownResult: DenominationItem[] = [];

    for (let i = 0; i < denominations.length; i++) {
      const d = denominations[i];
      const count = Math.floor(remainingAmount / d);

      if (count > 0) {
        breakdownResult.push({ denomination: d, count });
        remainingAmount = remainingAmount - count * d;
      }
    }

    setBreakdown(breakdownResult);
    setRemaining(remainingAmount);
  };

  const clearAll = () => {
    setOldAmount("");
    setNewAmount("");
    setBreakdown([]);
    setRemaining(0);
  };

  const renderDenominationItem = ({ item }: { item: DenominationItem }) => (
    <View style={[styles.denomItem, { borderBottomColor: colors.border }]}>
      <View style={styles.denomLeft}>
        <View style={[styles.denomCircle, { backgroundColor: colors.primary + '20' }]}>
          <Text style={[styles.denomValue, { color: colors.primary }]}>{item.denomination}</Text>
        </View>
        <Text style={[styles.denomLabel, { color: colors.textSecondary }]}>{t('denomination')}</Text>
      </View>
      <View style={styles.denomRight}>
        <Text style={[styles.denomCount, { color: colors.text }]}>× {item.count}</Text>
        <Text style={[styles.denomTotal, { color: colors.success }]}>
          = {(item.denomination * item.count).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  const totalFromBreakdown = breakdown.reduce(
    (total, item) => total + item.denomination * item.count,
    0
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* App Header */}
          <View style={styles.appHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.appTitle, { color: colors.text }]}>{t('currencyConverter')}</Text>
              <Text style={[styles.appSubtitle, { color: colors.textSecondary }]}>{t('oldSypToNewUnits')}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity 
                onPress={() => router.push('/settings')} 
                style={[styles.settingsButton, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <Ionicons name="settings-outline" size={20} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity onPress={clearAll} style={[styles.clearAllButton, { backgroundColor: colors.card }]}>
                <Text style={[styles.clearAllButtonText, { color: colors.text }]}>{t('clearAll')}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Input Section */}
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{t('enterAmount')}</Text>
            <Text style={[styles.label, { color: colors.textSecondary }]}>{t('oldCurrency')}</Text>
            <View style={[styles.inputContainer, { borderColor: colors.inputBorder, backgroundColor: colors.inputBg }]}>
              <Text style={[styles.currencySymbol, { color: colors.text }]}>SYP</Text>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                keyboardType="number-pad"
                placeholder="0"
                value={oldAmount}
                onChangeText={setOldAmount}
                placeholderTextColor={colors.textSecondary}
                returnKeyType="done"
                onSubmitEditing={convert}
              />
              <TouchableOpacity onPress={clearAll} style={styles.clearBtn}>
                <Text style={[styles.clearText, { color: colors.textSecondary }]}>✕</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.btn,
                { backgroundColor: colors.primary },
                (!oldAmount || parseInt(oldAmount) <= 0) && { backgroundColor: colors.border }
              ]}
              onPress={convert}
              disabled={!oldAmount || parseInt(oldAmount) <= 0}
            >
              <Text style={styles.btnText}>{t('convertCurrency')}</Text>
            </TouchableOpacity>
          </View>

          {/* Results Section - Only shows when converted */}
          {newAmount !== "" && (
            <>
              {/* Conversion Result */}
              <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
                <Text style={[styles.resultCardTitle, { color: colors.text }]}>{t('conversionResult')}</Text>
                
                <View style={styles.resultRow}>
                  <View style={styles.resultColumn}>
                    <Text style={[styles.resultLabel, { color: colors.textSecondary }]}>{t('oldAmount')}</Text>
                    <Text style={[styles.resultOldAmount, { color: colors.error }]}>
                      {parseInt(oldAmount).toLocaleString()} SYP
                    </Text>
                  </View>
                  
                  <View style={styles.arrowContainer}>
                    <Text style={[styles.arrow, { color: colors.textSecondary }]}>→</Text>
                  </View>
                  
                  <View style={styles.resultColumn}>
                    <Text style={[styles.resultLabel, { color: colors.textSecondary }]}>{t('newAmount')}</Text>
                    <Text style={[styles.resultNewAmount, { color: colors.success }]}>
                      {parseFloat(newAmount).toLocaleString()} {t('units')}
                    </Text>
                  </View>
                </View>
                
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
                
                <Text style={[styles.conversionRate, { color: colors.textSecondary }]}>
                  {t('conversionRate')}
                </Text>
              </View>

              {/* Denominations Breakdown */}
              {breakdown.length > 0 && (
                <View style={[styles.breakdownCard, { backgroundColor: colors.card }]}>
                  <View style={styles.breakdownHeader}>
                    <Text style={[styles.breakdownTitle, { color: colors.text }]}>{t('paymentBreakdown')}</Text>
                    <View style={[styles.totalBadge, { backgroundColor: colors.primary }]}>
                      <Text style={styles.totalBadgeText}>
                        {t('total')}: {totalFromBreakdown.toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  <FlatList
                    data={breakdown}
                    renderItem={renderDenominationItem}
                    keyExtractor={(item, index) => index.toString()}
                    scrollEnabled={false}
                    ListHeaderComponent={
                      <View style={[styles.tableHeader, { backgroundColor: colors.inputBg }]}>
                        <Text style={[styles.tableHeaderText, { color: colors.text }]}>{t('denomination')}</Text>
                        <Text style={[styles.tableHeaderText, { color: colors.text }]}>{t('count')}</Text>
                      </View>
                    }
                  />

                  {/* Remaining Amount */}
                  {remaining > 0 && (
                    <View style={[styles.remainingContainer, { backgroundColor: colors.error + '15' }]}>
                      <Text style={[styles.remainingLabel, { color: colors.error }]}>{t('remainingAmount')}</Text>
                      <Text style={[styles.remainingValue, { color: colors.error }]}>{remaining.toFixed(2)}</Text>
                    </View>
                  )}

                  {/* Summary */}
                  <View style={[styles.summaryContainer, { borderTopColor: colors.border }]}>
                    <View style={styles.summaryRow}>
                      <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>{t('breakdownTotal')}</Text>
                      <Text style={[styles.summaryValue, { color: colors.text }]}>{totalFromBreakdown.toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                      <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>{t('remaining')}</Text>
                      <Text style={[styles.summaryValue, { color: colors.text }]}>{remaining.toFixed(2)}</Text>
                    </View>
                    <View style={[styles.summaryRow, styles.summaryTotal, { borderTopColor: colors.border }]}>
                      <Text style={[styles.summaryTotalLabel, { color: colors.text }]}>{t('finalAmount')}</Text>
                      <Text style={[styles.summaryTotalValue, { color: colors.success }]}>
                        {(totalFromBreakdown + remaining).toFixed(2)}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </>
          )}

          {/* Available Denominations */}
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.infoTitle, { color: colors.text }]}>{t('availableDenominations')}</Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {t('denominationsInfo')}
            </Text>
            
            <View style={styles.denominationsGrid}>
              {denominations.map((denom) => (
                <View key={denom} style={[styles.denomChip, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '40' }]}>
                  <Text style={[styles.denomChipText, { color: colors.primary }]}>{denom}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  appHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    paddingTop: 10,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  settingsButton: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearAllButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  clearAllButtonText: {
    fontWeight: "600",
    fontSize: 14,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 30,
    height: 60,
  },
  currencySymbol: {
    fontSize: 20,
    fontWeight: "600",
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 24,
    fontWeight: "600",
    paddingVertical: 8,
  },
  clearBtn: {
    padding: 8,
  },
  clearText: {
    fontSize: 18,
    fontWeight: "600",
  },
  btn: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
  resultCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  resultCardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
  },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  resultColumn: {
    flex: 1,
  },
  arrowContainer: {
    paddingHorizontal: 20,
  },
  arrow: {
    fontSize: 24,
    fontWeight: "300",
  },
  resultLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  resultOldAmount: {
    fontSize: 28,
    fontWeight: "700",
  },
  resultNewAmount: {
    fontSize: 28,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  conversionRate: {
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
  },
  breakdownCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  breakdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  breakdownTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  totalBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  totalBadgeText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  tableHeaderText: {
    fontSize: 14,
    fontWeight: "600",
  },
  denomItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
  },
  denomLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  denomCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  denomValue: {
    fontSize: 18,
    fontWeight: "700",
  },
  denomLabel: {
    fontSize: 14,
  },
  denomRight: {
    alignItems: "flex-end",
  },
  denomCount: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  denomTotal: {
    fontSize: 16,
    fontWeight: "600",
  },
  remainingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  remainingLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  remainingValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  summaryContainer: {
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: 1,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  summaryLabel: {
    fontSize: 16,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "500",
  },
  summaryTotal: {
    paddingTop: 16,
    borderTopWidth: 1,
    marginTop: 8,
  },
  summaryTotalLabel: {
    fontSize: 18,
    fontWeight: "600",
  },
  summaryTotalValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  infoCard: {
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  denominationsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  denomChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  denomChipText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
