import { StyleSheet } from "react-native";

export const tabScreenOptions = {
  headerShown: false,
};

export const screenStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#06111F",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
    flexGrow: 1,
  },
  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  stateTitle: {
    color: "#F8FAFC",
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
  },
  stateText: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  heroCard: {
    alignItems: "center",
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
    borderRadius: 28,
    borderWidth: 1,
    gap: 16,
    padding: 20,
  },
  heroTextBlock: {
    alignItems: "center",
    gap: 6,
  },
  heroKicker: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  heroTitle: {
    color: "#F8FAFC",
    fontSize: 28,
    fontWeight: "900",
    textAlign: "center",
  },
  heroSubtitle: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  sectionCard: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  sectionTitle: {
    color: "#F8FAFC",
    fontSize: 20,
    fontWeight: "900",
  },
  sectionText: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  infoCard: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 20,
    borderWidth: 1,
    flexGrow: 1,
    flexBasis: "48%",
    gap: 4,
    padding: 14,
  },
  infoLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  infoValue: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "900",
  },
  stackGap: {
    gap: 12,
  },
  mutedText: {
    color: "#94A3B8",
    fontSize: 14,
    lineHeight: 20,
  },
  errorText: {
    color: "#FCA5A5",
    fontSize: 14,
    lineHeight: 20,
  },
  loadingCard: {
    alignItems: "center",
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
    padding: 16,
  },
  loadingTitle: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "800",
  },
  loadingText: {
    color: "#94A3B8",
    fontSize: 13,
    textAlign: "center",
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#38BDF8",
    borderRadius: 18,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    color: "#06111F",
    fontSize: 15,
    fontWeight: "900",
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: "#38BDF8",
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 16,
  },
  secondaryButtonText: {
    color: "#7DD3FC",
    fontSize: 15,
    fontWeight: "800",
  },
  destructiveButton: {
    alignItems: "center",
    backgroundColor: "#7F1D1D",
    borderRadius: 18,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: 16,
  },
  destructiveButtonText: {
    color: "#FEE2E2",
    fontSize: 14,
    fontWeight: "800",
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  footerCard: {
    alignItems: "center",
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
    padding: 16,
  },
  footerText: {
    color: "#94A3B8",
    fontSize: 13,
    textAlign: "center",
  },
  listHeader: {
    gap: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#1E293B",
  },
  formRow: {
    gap: 12,
  },
});

export const navigationStyles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  pill: {
    alignItems: "center",
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  activePill: {
    backgroundColor: "#38BDF8",
    borderColor: "#38BDF8",
  },
  pillText: {
    color: "#CBD5E1",
    fontSize: 13,
    fontWeight: "800",
  },
  activePillText: {
    color: "#06111F",
  },
  authActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  logoutPill: {
    alignItems: "center",
    backgroundColor: "#7F1D1D",
    borderRadius: 999,
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  logoutText: {
    color: "#FEE2E2",
    fontSize: 13,
    fontWeight: "800",
  },
});

export const avatarViewStyles = StyleSheet.create({
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  initials: {
    fontWeight: "900",
  },
});

export const authFormStyles = StyleSheet.create({
  panel: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 24,
    borderWidth: 1,
    gap: 14,
    padding: 16,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 24,
    fontWeight: "900",
  },
  description: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
  },
  input: {
    backgroundColor: "#06111F",
    borderColor: "#243041",
    borderRadius: 18,
    borderWidth: 1,
    color: "#F8FAFC",
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  helperText: {
    color: "#94A3B8",
    fontSize: 13,
    lineHeight: 18,
  },
  submitButton: {
    alignItems: "center",
    backgroundColor: "#38BDF8",
    borderRadius: 18,
    minHeight: 50,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  submitButtonText: {
    color: "#06111F",
    fontSize: 15,
    fontWeight: "900",
  },
  footerRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  footerText: {
    color: "#CBD5E1",
    fontSize: 13,
  },
  footerLink: {
    alignSelf: "flex-start",
  },
  footerLinkText: {
    color: "#7DD3FC",
    fontSize: 13,
    fontWeight: "800",
  },
  noteCard: {
    backgroundColor: "#06111F",
    borderColor: "#243041",
    borderRadius: 18,
    borderWidth: 1,
    gap: 6,
    padding: 14,
  },
  noteText: {
    color: "#CBD5E1",
    fontSize: 13,
    lineHeight: 18,
  },
});

export const postCardStyles = StyleSheet.create({
  card: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 24,
    borderWidth: 1,
    gap: 14,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  avatar: {
    alignItems: "center",
    backgroundColor: "#38BDF8",
    borderRadius: 18,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  avatarText: {
    color: "#06111F",
    fontSize: 14,
    fontWeight: "900",
  },
  headerContent: {
    flex: 1,
    gap: 2,
  },
  author: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "900",
  },
  meta: {
    color: "#94A3B8",
    fontSize: 12,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 19,
    fontWeight: "900",
  },
  content: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 21,
  },
  body: {
    gap: 8,
  },
  image: {
    borderRadius: 18,
    height: 220,
    width: "100%",
  },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  chip: {
    backgroundColor: "#06111F",
    borderColor: "#243041",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    color: "#CBD5E1",
    fontSize: 12,
    fontWeight: "700",
  },
  deleteButton: {
    alignItems: "center",
    backgroundColor: "#7F1D1D",
    borderRadius: 14,
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  deleteButtonText: {
    color: "#FEE2E2",
    fontSize: 13,
    fontWeight: "800",
  },
});

export const postComposerStyles = StyleSheet.create({
  panel: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 24,
    borderWidth: 1,
    gap: 14,
    padding: 16,
  },
  blockedPanel: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "900",
  },
  description: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
  },
  input: {
    backgroundColor: "#06111F",
    borderColor: "#243041",
    borderRadius: 18,
    borderWidth: 1,
    color: "#F8FAFC",
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 14,
  },
  previewCard: {
    backgroundColor: "#06111F",
    borderColor: "#243041",
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    padding: 12,
  },
  previewImage: {
    borderRadius: 14,
    height: 220,
    width: "100%",
  },
  actionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  actionButton: {
    flexGrow: 1,
    flexBasis: "31%",
  },
  submitButton: {
    backgroundColor: "#38BDF8",
  },
  primaryButtonText: {
    color: "#06111F",
    fontSize: 14,
    fontWeight: "900",
  },
  secondaryButtonText: {
    color: "#7DD3FC",
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: "#0B1628",
    borderColor: "#38BDF8",
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 14,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#38BDF8",
    borderRadius: 18,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 14,
  },
  pressedButton: {
    opacity: 0.85,
  },
  disabledButton: {
    opacity: 0.6,
  },
  helperText: {
    color: "#94A3B8",
    fontSize: 13,
    lineHeight: 18,
  },
});

export const userBadgeStyles = StyleSheet.create({
  badge: {
    alignItems: "center",
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 20,
    borderWidth: 1,
    gap: 10,
    padding: 14,
  },
  loggedBadge: {
    alignItems: "center",
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    padding: 14,
  },
  loggedContent: {
    flex: 1,
    gap: 4,
  },
  label: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  value: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "900",
  },
  detail: {
    color: "#CBD5E1",
    fontSize: 13,
  },
});

export const profileStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#06111F",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  infoCard: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 20,
    borderWidth: 1,
    flexGrow: 1,
    flexBasis: "48%",
    gap: 4,
    padding: 14,
  },
  infoLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  infoValue: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "900",
  },
  sectionCard: {
    backgroundColor: "#0B1628",
    borderColor: "#1E293B",
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  sectionTitle: {
    color: "#F8FAFC",
    fontSize: 20,
    fontWeight: "900",
  },
  sectionText: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
  },
  logoutButton: {
    alignItems: "center",
    backgroundColor: "#7F1D1D",
    borderRadius: 18,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 16,
  },
  logoutButtonText: {
    color: "#FEE2E2",
    fontSize: 15,
    fontWeight: "900",
  },
});
