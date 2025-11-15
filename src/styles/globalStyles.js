// styles/globalStyles.js
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const globalStyles = {
  // Container
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
  },
  
  // Flex
  flex1: { flex: 1 },
  flex2: { flex: 2 },
  flex3: { flex: 3 },
  flexGrow1: { flexGrow: 1 },
  
  // Direction
  row: { flexDirection: 'row' },
  rowBetween: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  rowCenter: { 
    flexDirection: 'row', 
    alignItems: 'center'
  },
  column: { flexDirection: 'column' },
  
  // Alignment
  center: { 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  justifyCenter: { justifyContent: 'center' },
  alignCenter: { alignItems: 'center' },
  justifyBetween: { justifyContent: 'space-between' },
  
  // Sizing
  fullWidth: { width: '100%' },
  fullHeight: { height: '100%' },
  halfWidth: { width: '50%' },
  
  // Spacing
  p4: { padding: 4 },
  p8: { padding: 8 },
  p12: { padding: 12 },
  p16: { padding: 16 },
  p20: { padding: 20 },
  p24: { padding: 24 },
  
  px4: { paddingHorizontal: 4 },
  px8: { paddingHorizontal: 8 },
  px12: { paddingHorizontal: 12 },
  px16: { paddingHorizontal: 16 },
  px20: { paddingHorizontal: 20 },
  
  py4: { paddingVertical: 4 },
  py8: { paddingVertical: 8 },
  py12: { paddingVertical: 12 },
  py16: { paddingVertical: 16 },
  py20: { paddingVertical: 20 },
  
  m4: { margin: 4 },
  m8: { margin: 8 },
  m12: { margin: 12 },
  m16: { margin: 16 },
  m20: { margin: 20 },
  m24: { margin: 24 },
  
  mx4: { marginHorizontal: 4 },
  mx8: { marginHorizontal: 8 },
  mx12: { marginHorizontal: 12 },
  mx16: { marginHorizontal: 16 },
  mx20: { marginHorizontal: 20 },
  
  my4: { marginVertical: 4 },
  my8: { marginVertical: 8 },
  my12: { marginVertical: 12 },
  my16: { marginVertical: 16 },
  my20: { marginVertical: 20 },
  
  mb4: { marginBottom: 4 },
  mb8: { marginBottom: 8 },
  mb12: { marginBottom: 12 },
  mb16: { marginBottom: 16 },
  mb20: { marginBottom: 20 },
  mb24: { marginBottom: 24 },
  
  mt4: { marginTop: 4 },
  mt8: { marginTop: 8 },
  mt12: { marginTop: 12 },
  mt16: { marginTop: 16 },
  mt20: { marginTop: 20 },
  mt24: { marginTop: 24 },
  
  mr4: { marginRight: 4 },
  mr8: { marginRight: 8 },
  mr12: { marginRight: 12 },
  mr16: { marginRight: 16 },
  
  ml4: { marginLeft: 4 },
  ml8: { marginLeft: 8 },
  ml12: { marginLeft: 12 },
  ml16: { marginLeft: 16 },
  
  // Cards
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  
  // Text
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  body: {
    fontSize: 16,
    color: '#4a4a4a',
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 14,
    color: '#6a6a6a',
    lineHeight: 20,
  },
  caption: {
    fontSize: 14,
    color: '#8a8a8a',
  },
  captionSmall: {
    fontSize: 12,
    color: '#8a8a8a',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a4a4a',
    marginBottom: 8,
  },
  
  // Text Alignment
  textCenter: { textAlign: 'center' },
  textLeft: { textAlign: 'left' },
  textRight: { textAlign: 'right' },
  
  // Text Colors
  textPrimary: { color: '#007AFF' },
  textSecondary: { color: '#8a8a8a' },
  textSuccess: { color: '#34C759' },
  textWarning: { color: '#FF9500' },
  textDanger: { color: '#FF3B30' },
  textWhite: { color: '#ffffff' },
  
  // Buttons
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonOutlineText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSmall: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonDisabledText: {
    opacity: 0.6,
  },
  
  // Social Buttons
  buttonSocial: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSocialText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  
  // Role Buttons
  buttonRole: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonRoleSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF20',
  },
  buttonRoleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6a6a6a',
  },
  buttonRoleTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  
  // Inputs
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#1a1a1a',
  },
  inputFocused: {
    borderColor: '#007AFF',
  },
  
  // Background Colors
  bgPrimary: { backgroundColor: '#007AFF' },
  bgSuccess: { backgroundColor: '#34C759' },
  bgWarning: { backgroundColor: '#FF9500' },
  bgDanger: { backgroundColor: '#FF3B30' },
  bgInfo: { backgroundColor: '#5AC8FA' },
  bgLight: { backgroundColor: '#f8f9fa' },
  bgWhite: { backgroundColor: '#ffffff' },
  bgGoogle: { backgroundColor: '#4285F4' },
  bgDiscord: { backgroundColor: '#5865F2' },
  
  // Card Elements
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6a6a6a',
    marginBottom: 8,
  },
  
  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#8a8a8a',
    fontSize: 14,
  },
  
  // Responsive
  responsiveRow: {
    flexDirection: width < 375 ? 'column' : 'row',
  },
  responsiveColumn: {
    flexDirection: 'column',
  },
  responsiveWrap: {
    flexWrap: width < 375 ? 'nowrap' : 'wrap',
  },
  
  // Media queries
  smallScreen: {
    padding: width < 375 ? 10 : 15,
  },
  mediumScreen: {
    padding: width >= 375 && width < 768 ? 15 : 20,
  },
  largeScreen: {
    padding: width >= 768 ? 20 : 15,
  },
  
  // Flex responsive
  flexResponsive: {
    flex: 1,
    minWidth: width < 375 ? '100%' : 120,
  },
  
  // Nuevos estilos para mejor responsividad
  flexColumnXs: {
    flexDirection: width < 375 ? 'column' : 'row',
  },
  fullWidthXs: {
    width: width < 375 ? '100%' : 'auto',
  },
  textXs: {
    fontSize: width < 375 ? 12 : 14,
  },
  textSm: {
    fontSize: width < 375 ? 14 : 16,
  },
  textMd: {
    fontSize: width < 375 ? 16 : 18,
  },
  textLg: {
    fontSize: width < 375 ? 18 : 20,
  },
  
  // Button variants
  buttonDanger: {
    backgroundColor: '#FF3B30',
  },
  buttonSuccess: {
    backgroundColor: '#34C759',
  },
  buttonWarning: {
    backgroundColor: '#FF9500',
  },
};

export default globalStyles;