import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  Search,
  ShoppingBag,
  Bell,
  QrCode,
  Plus,
  Minus,
  X,
  Check,
  ChefHat,
  Clock,
  UtensilsCrossed,
  Receipt,
  Sparkles,
  Flame,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
  Copy,
  ShieldCheck,
  ArrowRight,
  Globe,
  RefreshCw,
  Volume2,
  VolumeX,
  LogOut,
  Lock,
  BellRing,
  Undo2,
  Zap,
  UserCheck,
  LayoutDashboard,
  Edit3,
  Eye,
  EyeOff,
  Download,
  Trash2,
  TrendingUp,
  IndianRupee,
  Banknote,
  Award,
  Users,
  CreditCard,
  Smartphone,
  Store,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

// ============================================================================
// TRANSLATIONS (English, Hindi, Gujarati)
// ============================================================================
const TRANSLATIONS = {
  en: {
    brandSub: 'Spice Courtyard Kitchen',
    tableLabel: 'Table',
    switchTable: 'Switch QR',
    callWaiter: 'Call Waiter',
    waiterCalled: 'Waiter Notified',
    searchPlaceholder: 'Search dishes, paneer, biryani...',
    all: 'All',
    vegOnly: 'Veg',
    nonVegOnly: 'Non-Veg',
    bestseller: 'Bestseller',
    chefSpecial: "Chef's Special",
    add: 'ADD',
    added: 'Added',
    customize: 'Add note',
    editNote: 'Edit note',
    viewCart: 'View Cart',
    items: 'items',
    item: 'item',
    menuTab: 'Menu',
    ordersTab: 'Orders',
    billTab: 'Table Bill',
    yourCart: 'Your Cart',
    emptyCartTitle: 'Your plate is empty',
    emptyCartSub: 'Add delicious dishes from the menu to start your order.',
    browseMenu: 'Browse Menu',
    specialInstructions: 'Special cooking instructions (optional)',
    specialPlaceholder: 'e.g., Less spicy, no onion-garlic (Jain), extra butter...',
    quickNotes: ['Less spicy', 'Jain (No onion/garlic)', 'Extra butter', 'Serve hot', 'No coriander'],
    kitchenNoteLabel: 'Overall Kitchen Note',
    kitchenNotePlaceholder: 'Any allergy or serving preference for the kitchen...',
    subtotal: 'Item Subtotal',
    cgst: 'CGST (2.5%)',
    sgst: 'SGST (2.5%)',
    grandTotal: 'Grand Total',
    serverCalcBadge: 'Prices & 5% GST calculated on server',
    placeOrder: 'Place Order',
    orderPlacedTitle: 'Order Sent to Kitchen!',
    orderPlacedSub: 'Track live preparation status below.',
    noOrdersTitle: 'No active orders yet',
    noOrdersSub: 'Orders placed from this table will appear here with live kitchen status.',
    orderBatch: 'Order',
    addMoreItems: 'Add More Items to Table Bill',
    statusReceived: 'Received',
    statusPreparing: 'Preparing',
    statusReady: 'Ready',
    statusServed: 'Served',
    simulateNext: 'Simulate Kitchen Step',
    allServed: 'Served at your table',
    digitalBillTitle: 'Digital Table Bill',
    sessionProtected: 'Isolated Session · Only Table',
    sessionProtectedEnd: 'can view this bill',
    noBillYet: 'No billed items yet',
    noBillSub: 'Place an order first to generate your live GST bill for this table.',
    copyBill: 'Copy Bill Summary',
    billCopied: 'Bill copied!',
    requestBill: 'Ask Waiter for Bill',
    waiterModalTitle: 'How can we help?',
    waiterModalSub: 'Your waiter will be notified with your table number immediately.',
    waiterReasons: [
      'Drinking water / Glasses',
      'Extra plates & cutlery',
      'Need menu assistance',
      'Clean the table',
      'Bring the bill',
    ],
    sendAlert: 'Notify Waiter',
    cancelWaiter: 'Cancel Call',
    qrModalTitle: 'Test Table QR Sessions',
    qrModalSub: 'Switch tables to verify that each QR session has its own isolated cart, orders, and bill.',
    activeTag: 'Active',
    ordersCount: 'orders',
    cartCount: 'in cart',
    saveNote: 'Save to Cart',
    prepMins: 'min',
    phaseBanner: 'ScanDine · Complete (Phases 1–4)',
    categories: {
      all: 'All',
      starters: 'Starters',
      mains: 'Main Course',
      rice_breads: 'Biryani & Breads',
      beverages: 'Beverages',
      desserts: 'Desserts',
    },
    // Phase 2: Kitchen
    customerMode: 'Customer',
    kitchenMode: 'Kitchen',
    adminMode: 'Admin',
    kitchenTitle: 'Kitchen Display (KDS)',
    kitchenSubtitle: 'Live Order Queue · Role: Kitchen Staff',
    staffLoginTitle: 'Kitchen Staff Login',
    staffLoginSub: 'Authorized kitchen staff only. Sign in to view live table orders and update status.',
    staffEmailLabel: 'Staff Email',
    staffPinLabel: '4-Digit Staff PIN',
    staffSignIn: 'Sign In to Kitchen',
    staffDemoHint: 'Demo Kitchen Staff: chef@scandine.in · PIN: 1234',
    staffInvalidCreds: 'Invalid email or PIN. Use chef@scandine.in and PIN 1234.',
    staffRoleBadge: 'Role-Based Access · Kitchen Staff',
    logout: 'Logout',
    soundOn: 'Sound ON',
    soundMuted: 'Muted',
    testBell: 'Test Bell',
    simulateIncoming: '+ Test Order',
    filterActive: 'Active',
    startPreparing: 'Start Preparing',
    markReady: 'Mark Ready',
    markServed: 'Mark Served',
    undoStatus: 'Undo',
    noKitchenOrdersTitle: 'Kitchen queue is clear',
    noKitchenOrdersSub: 'New orders from any table will appear here in real time with a sound alert.',
    waiterAlertsHeading: 'Live Waiter Requests',
    acknowledge: 'Acknowledge',
    newOrderAlert: 'New order received!',
    chefNoteBadge: 'Kitchen Note',
    // Phase 3: Admin
    adminTitle: 'Owner Admin Panel',
    adminSubtitle: 'Menu, Tables, Live Bills & Sales · Role: Owner',
    ownerLoginTitle: 'Restaurant Owner Login',
    ownerLoginSub: 'Owner-only access to edit menu pricing, manage QR tables, settle cash bills, and inspect sales.',
    ownerEmailLabel: 'Owner Email',
    ownerPinLabel: '4-Digit Owner PIN',
    ownerSignIn: 'Sign In as Owner',
    ownerDemoHint: 'Demo Owner: owner@scandine.in · PIN: 9999',
    ownerInvalidCreds: 'Invalid owner credentials. Use owner@scandine.in and PIN 9999.',
    ownerRoleBadge: 'Role-Based Access · Owner Only',
    adminTabLive: 'Live Tables',
    adminTabMenu: 'Menu',
    adminTabTables: 'Tables & QR',
    adminTabSales: 'Sales',
    occupied: 'Occupied',
    vacant: 'Vacant',
    markCashPaid: 'Mark Cash Paid',
    cashPaidSuccess: 'Cash payment recorded & table cleared!',
    addDish: '+ Add Dish',
    editDish: 'Edit Dish',
    newDish: 'Add New Menu Item',
    hideDish: 'Hide',
    showDish: 'Show',
    hiddenBadge: 'Hidden from menu',
    saveDish: 'Save Dish',
    addTable: '+ Add Table',
    tableNumLabel: 'Table Number',
    seatsLabel: 'Seats',
    zoneLabel: 'Zone / Area',
    downloadQr: 'Download QR',
    previewQr: 'Preview QR',
    todaySales: "Today's Sales",
    monthlySales: 'Monthly Sales',
    settledBillsLabel: 'Settled Bills',
    avgBillLabel: 'Avg Bill Value',
    dailyChart: 'Daily (7 Days)',
    monthlyChart: 'Monthly (6 Mos)',
    bestSellersTitle: 'Best-Selling Dishes',
    unitsSold: 'sold',
    noActiveBillsHint: 'Place an order in Customer mode or tap + Test Order in Kitchen to see live table bills here.',
    // Phase 4: Payments
    payOnlineBtn: 'Pay via UPI / Card',
    payAtCounterBtn: 'Pay at Counter',
    razorpayTestBadge: 'Razorpay · Test Mode',
    upiTab: 'UPI',
    cardTab: 'Card',
    upiIdLabel: 'UPI ID / VPA',
    upiTestHint: 'Use success@razorpay (pass) or failure@razorpay (decline test)',
    cardNumberLabel: 'Card Number (Test)',
    cardExpiryLabel: 'Expiry',
    cardCvvLabel: 'CVV',
    cardNameLabel: 'Cardholder Name',
    payNowBtn: 'Pay Securely',
    verifyingGateway: 'Contacting Razorpay Test Gateway...',
    verifyingServer: 'Verifying HMAC signature & server total...',
    paymentFailedMsg: 'Payment declined by bank (test failure). Please retry or choose Pay at Counter.',
    paymentSuccessTitle: 'Payment Verified!',
    paymentSuccessSub: 'Your GST receipt is ready below. Thank you for dining with us!',
    paidStamp: 'PAID & VERIFIED',
    paymentIdLabel: 'Payment ID',
    invoiceNoLabel: 'Invoice No',
    methodLabel: 'Method',
    startNewSessionBtn: 'Done · Back to Menu',
    counterPendingTitle: 'Pay at Counter Selected',
    counterPendingSub: 'Show this token at the billing counter. Our cashier has been notified.',
    counterBadgeAdmin: 'Pay at Counter',
    switchToOnlineBtn: 'Or Pay Online via UPI / Card',
    serverVerifiedFooter: 'Amount locked & verified on server via HMAC-SHA256',
  },
  hi: {
    brandSub: 'स्पाइस कोर्टयार्ड किचन',
    tableLabel: 'टेबल',
    switchTable: 'QR बदलें',
    callWaiter: 'वेटर बुलाएं',
    waiterCalled: 'वेटर को सूचना दी गई',
    searchPlaceholder: 'पनीर, बिरयानी, नान खोजें...',
    all: 'सभी',
    vegOnly: 'शाकाहारी',
    nonVegOnly: 'मांसाहारी',
    bestseller: 'बेस्टसेलर',
    chefSpecial: 'शेफ स्पेशल',
    add: 'जोड़ें',
    added: 'जोड़ा गया',
    customize: 'नोट लिखें',
    editNote: 'नोट बदलें',
    viewCart: 'कार्ट देखें',
    items: 'आइटम',
    item: 'आइटम',
    menuTab: 'मेनू',
    ordersTab: 'ऑर्डर',
    billTab: 'टेबल बिल',
    yourCart: 'आपका कार्ट',
    emptyCartTitle: 'आपका कार्ट खाली है',
    emptyCartSub: 'ऑर्डर शुरू करने के लिए मेनू से अपनी पसंद की डिश चुनें।',
    browseMenu: 'मेनू देखें',
    specialInstructions: 'खास निर्देश (वैकल्पिक)',
    specialPlaceholder: 'जैसे: कम तीखा, जैन (बिना प्याज़-लहसुन), एक्स्ट्रा बटर...',
    quickNotes: ['कम तीखा', 'जैन (बिना प्याज़-लहसुन)', 'एक्स्ट्रा बटर', 'गरमा-गरम परोसें', 'हरा धनिया नहीं'],
    kitchenNoteLabel: 'किचन के लिए नोट',
    kitchenNotePlaceholder: 'एलर्जी या परोसने से जुड़ा कोई निर्देश...',
    subtotal: 'कुल आइटम राशि',
    cgst: 'CGST (2.5%)',
    sgst: 'SGST (2.5%)',
    grandTotal: 'कुल देय राशि',
    serverCalcBadge: 'कीमत और 5% GST सर्वर द्वारा सत्यापित',
    placeOrder: 'ऑर्डर कन्फर्म करें',
    orderPlacedTitle: 'ऑर्डर किचन में भेज दिया गया!',
    orderPlacedSub: 'नीचे लाइव स्टेटस देखें।',
    noOrdersTitle: 'अभी कोई ऑर्डर नहीं है',
    noOrdersSub: 'इस टेबल से किए गए ऑर्डर और उनका लाइव स्टेटस यहाँ दिखेगा।',
    orderBatch: 'ऑर्डर',
    addMoreItems: 'इसी बिल में और आइटम जोड़ें',
    statusReceived: 'प्राप्त हुआ',
    statusPreparing: 'बन रहा है',
    statusReady: 'तैयार है',
    statusServed: 'परोसा गया',
    simulateNext: 'किचन स्टेटस आगे बढ़ाएं (डेमो)',
    allServed: 'आपके टेबल पर परोसा गया',
    digitalBillTitle: 'डिजिटल टेबल बिल',
    sessionProtected: 'सुरक्षित सेशन · केवल टेबल',
    sessionProtectedEnd: 'यह बिल देख सकता है',
    noBillYet: 'अभी कोई बिल नहीं बना है',
    noBillSub: 'इस टेबल का लाइव GST बिल देखने के लिए पहले ऑर्डर करें।',
    copyBill: 'बिल कॉपी करें',
    billCopied: 'बिल कॉपी हो गया!',
    requestBill: 'वेटर से बिल मंगवाएं',
    waiterModalTitle: 'हम आपकी कैसे मदद करें?',
    waiterModalSub: 'आपके टेबल नंबर के साथ वेटर को तुरंत सूचना भेजी जाएगी।',
    waiterReasons: [
      'पीने का पानी / गिलास',
      'अतिरिक्त प्लेट और चम्मच',
      'मेनू में मदद चाहिए',
      'टेबल साफ करवाएं',
      'बिल मंगवाएं',
    ],
    sendAlert: 'वेटर को बुलाएं',
    cancelWaiter: 'कॉल रद्द करें',
    qrModalTitle: 'टेबल QR सेशन टेस्ट करें',
    qrModalSub: 'टेबल बदलकर देखें कि हर QR सेशन का कार्ट, ऑर्डर और बिल अलग और सुरक्षित है।',
    activeTag: 'सक्रिय',
    ordersCount: 'ऑर्डर',
    cartCount: 'कार्ट में',
    saveNote: 'कार्ट में सेव करें',
    prepMins: 'मिनट',
    phaseBanner: 'ScanDine · पूर्ण (फेज़ 1–4)',
    categories: {
      all: 'सभी',
      starters: 'स्टार्टर्स',
      mains: 'मेन कोर्स',
      rice_breads: 'बिरयानी और रोटी',
      beverages: 'पेय पदार्थ',
      desserts: 'मिठाई',
    },
    customerMode: 'कस्टमर',
    kitchenMode: 'किचन',
    adminMode: 'एडमिन',
    kitchenTitle: 'किचन डिस्प्ले (KDS)',
    kitchenSubtitle: 'लाइव ऑर्डर क्यू · रोल: किचन स्टाफ',
    staffLoginTitle: 'किचन स्टाफ लॉगिन',
    staffLoginSub: 'केवल किचन स्टाफ के लिए। लाइव टेबल ऑर्डर देखने और स्टेटस बदलने के लिए लॉगिन करें।',
    staffEmailLabel: 'स्टाफ ईमेल',
    staffPinLabel: '4-अंकीय स्टाफ PIN',
    staffSignIn: 'किचन में लॉगिन करें',
    staffDemoHint: 'डेमो किचन स्टाफ: chef@scandine.in · PIN: 1234',
    staffInvalidCreds: 'गलत ईमेल या PIN। chef@scandine.in और PIN 1234 का उपयोग करें।',
    staffRoleBadge: 'रोल-बेस्ड एक्सेस · किचन स्टाफ',
    logout: 'लॉगआउट',
    soundOn: 'साउंड चालू',
    soundMuted: 'म्यूट',
    testBell: 'बेल टेस्ट',
    simulateIncoming: '+ टेस्ट ऑर्डर',
    filterActive: 'सक्रिय',
    startPreparing: 'बनाना शुरू करें',
    markReady: 'तैयार मार्क करें',
    markServed: 'परोसा गया मार्क करें',
    undoStatus: 'वापस',
    noKitchenOrdersTitle: 'किचन में कोई पेंडिंग ऑर्डर नहीं',
    noKitchenOrdersSub: 'किसी भी टेबल से नया ऑर्डर आते ही यहाँ साउंड अलर्ट के साथ दिखेगा।',
    waiterAlertsHeading: 'लाइव वेटर अनुरोध',
    acknowledge: 'पूरा हुआ',
    newOrderAlert: 'नया ऑर्डर आया है!',
    chefNoteBadge: 'किचन नोट',
    adminTitle: 'ओनर एडमिन पैनल',
    adminSubtitle: 'मेनू, टेबल, लाइव बिल और सेल्स · रोल: ओनर',
    ownerLoginTitle: 'रेस्टोरेंट ओनर लॉगिन',
    ownerLoginSub: 'मेनू एडिट करने, QR टेबल मैनेज करने, कैश बिल क्लियर करने और सेल्स देखने के लिए।',
    ownerEmailLabel: 'ओनर ईमेल',
    ownerPinLabel: '4-अंकीय ओनर PIN',
    ownerSignIn: 'ओनर लॉगिन करें',
    ownerDemoHint: 'डेमो ओनर: owner@scandine.in · PIN: 9999',
    ownerInvalidCreds: 'गलत ओनर लॉगिन। owner@scandine.in और PIN 9999 का उपयोग करें।',
    ownerRoleBadge: 'रोल-बेस्ड एक्सेस · केवल ओनर',
    adminTabLive: 'लाइव टेबल',
    adminTabMenu: 'मेनू',
    adminTabTables: 'टेबल व QR',
    adminTabSales: 'सेल्स',
    occupied: 'व्यस्त',
    vacant: 'खाली',
    markCashPaid: 'कैश पेड मार्क करें',
    cashPaidSuccess: 'कैश पेमेंट दर्ज हुआ और टेबल खाली हो गई!',
    addDish: '+ नई डिश',
    editDish: 'डिश बदलें',
    newDish: 'नया मेनू आइटम जोड़ें',
    hideDish: 'छुपाएं',
    showDish: 'दिखाएं',
    hiddenBadge: 'मेनू से छुपा हुआ',
    saveDish: 'डिश सेव करें',
    addTable: '+ नया टेबल',
    tableNumLabel: 'टेबल नंबर',
    seatsLabel: 'सीटें',
    zoneLabel: 'एरिया / ज़ोन',
    downloadQr: 'QR डाउनलोड',
    previewQr: 'QR देखें',
    todaySales: 'आज की बिक्री',
    monthlySales: 'मासिक बिक्री',
    settledBillsLabel: 'कुल बिल',
    avgBillLabel: 'औसत बिल',
    dailyChart: 'दैनिक (7 दिन)',
    monthlyChart: 'मासिक (6 माह)',
    bestSellersTitle: 'सबसे ज्यादा बिकने वाली डिश',
    unitsSold: 'बिके',
    noActiveBillsHint: 'लाइव बिल देखने के लिए कस्टमर मोड से ऑर्डर करें या किचन में + टेस्ट ऑर्डर दबाएं।',
    payOnlineBtn: 'UPI / कार्ड से भुगतान करें',
    payAtCounterBtn: 'काउंटर पर भुगतान करें',
    razorpayTestBadge: 'Razorpay · टेस्ट मोड',
    upiTab: 'UPI',
    cardTab: 'कार्ड',
    upiIdLabel: 'UPI आईडी / VPA',
    upiTestHint: 'सफलता के लिए success@razorpay या फेल टेस्ट के लिए failure@razorpay लिखें',
    cardNumberLabel: 'कार्ड नंबर (टेस्ट)',
    cardExpiryLabel: 'एक्सपायरी',
    cardCvvLabel: 'CVV',
    cardNameLabel: 'कार्डधारक का नाम',
    payNowBtn: 'सुरक्षित भुगतान करें',
    verifyingGateway: 'Razorpay टेस्ट गेटवे से जुड़ रहा है...',
    verifyingServer: 'सर्वर पर सिग्नेचर और राशि सत्यापित हो रही है...',
    paymentFailedMsg: 'पेमेंट अस्वीकार हो गया (टेस्ट फेल)। कृपया पुनः प्रयास करें या काउंटर पर भुगतान चुनें।',
    paymentSuccessTitle: 'भुगतान सत्यापित!',
    paymentSuccessSub: 'आपकी डिजिटल GST रसीद तैयार है। पधारने के लिए धन्यवाद!',
    paidStamp: 'भुगतान पूर्ण · सत्यापित',
    paymentIdLabel: 'पेमेंट आईडी',
    invoiceNoLabel: 'इनवॉइस नं.',
    methodLabel: 'माध्यम',
    startNewSessionBtn: 'पूर्ण · मेनू पर लौटें',
    counterPendingTitle: 'काउंटर भुगतान चुना गया',
    counterPendingSub: 'कृपया यह टोकन बिलिंग काउंटर पर दिखाएं। कैशियर को सूचित कर दिया गया है।',
    counterBadgeAdmin: 'काउंटर भुगतान',
    switchToOnlineBtn: 'या UPI / कार्ड से ऑनलाइन भुगतान करें',
    serverVerifiedFooter: 'राशि सर्वर पर HMAC-SHA256 से सत्यापित',
  },
  gu: {
    brandSub: 'સ્પાઈસ કોર્ટયાર્ડ કિચન',
    tableLabel: 'ટેબલ',
    switchTable: 'QR બદલો',
    callWaiter: 'વેટર બોલાવો',
    waiterCalled: 'વેટરને જાણ કરી',
    searchPlaceholder: 'પનીર, બિરયાની, નાન શોધો...',
    all: 'બધું',
    vegOnly: 'શાકાહારી',
    nonVegOnly: 'માંસાહારી',
    bestseller: 'બેસ્ટસેલર',
    chefSpecial: 'શેફ સ્પેશિયલ',
    add: 'ઉમેરો',
    added: 'ઉમેરાયું',
    customize: 'નોંધ ઉમેરો',
    editNote: 'નોંધ બદલો',
    viewCart: 'કાર્ટ જુઓ',
    items: 'આઇટમ',
    item: 'આઇટમ',
    menuTab: 'મેનૂ',
    ordersTab: 'ઓર્ડર',
    billTab: 'ટેબલ બિલ',
    yourCart: 'તમારું કાર્ટ',
    emptyCartTitle: 'તમારું કાર્ટ ખાલી છે',
    emptyCartSub: 'ઓર્ડર શરૂ કરવા માટે મેનૂમાંથી તમારી પસંદગીની વાનગી ઉમેરો.',
    browseMenu: 'મેનૂ જુઓ',
    specialInstructions: 'ખાસ સૂચના (વૈકલ્પિક)',
    specialPlaceholder: 'દા.ત., ઓછું તીખું, જૈન (ડુંગળી-લસણ વગર), વધારે બટર...',
    quickNotes: ['ઓછું તીખું', 'જૈન (ડુંગળી-લસણ વગર)', 'વધારે બટર', 'ગરમા-ગરમ પીરસો', 'કોથમીર નહીં'],
    kitchenNoteLabel: 'કિચન માટે નોંધ',
    kitchenNotePlaceholder: 'કોઈ એલર્જી અથવા પીરસવાની ખાસ સૂચના...',
    subtotal: 'કુલ આઇટમ રકમ',
    cgst: 'CGST (2.5%)',
    sgst: 'SGST (2.5%)',
    grandTotal: 'કુલ બિલ રકમ',
    serverCalcBadge: 'કિંમત અને 5% GST સર્વર પર ગણાય છે',
    placeOrder: 'ઓર્ડર કન્ફર્મ કરો',
    orderPlacedTitle: 'ઓર્ડર કિચનમાં મોકલાયો!',
    orderPlacedSub: 'નીચે લાઇવ સ્ટેટસ ટ્રેક કરો.',
    noOrdersTitle: 'હજી કોઈ ઓર્ડર નથી',
    noOrdersSub: 'આ ટેબલ પરથી મૂકેલા ઓર્ડર અને લાઇવ સ્ટેટસ અહીં દેખાશે.',
    orderBatch: 'ઓર્ડર',
    addMoreItems: 'આ જ બિલમાં વધુ આઇટમ ઉમેરો',
    statusReceived: 'મળ્યો',
    statusPreparing: 'બની રહ્યું છે',
    statusReady: 'તૈયાર છે',
    statusServed: 'પીરસાયું',
    simulateNext: 'કિચન સ્ટેટસ આગળ વધારો (ડેમો)',
    allServed: 'તમારા ટેબલ પર પીરસાયું',
    digitalBillTitle: 'ડિજિટલ ટેબલ બિલ',
    sessionProtected: 'સુરક્ષિત સેશન · ફક્ત ટેબલ',
    sessionProtectedEnd: 'આ બિલ જોઈ શકે છે',
    noBillYet: 'હજી કોઈ બિલ બન્યું નથી',
    noBillSub: 'આ ટેબલનું લાઇવ GST બિલ જોવા માટે પહેલા ઓર્ડર મૂકો.',
    copyBill: 'બિલ કોપી કરો',
    billCopied: 'બિલ કોપી થયું!',
    requestBill: 'વેટર પાસે બિલ મંગાવો',
    waiterModalTitle: 'અમે કેવી રીતે મદદ કરી શકીએ?',
    waiterModalSub: 'તમારા ટેબલ નંબર સાથે વેટરને તરત જ જાણ કરવામાં આવશે.',
    waiterReasons: [
      'પીવાનું પાણી / ગ્લાસ',
      'વધારાની પ્લેટ અને ચમચી',
      'મેનૂમાં મદદ જોઈએ છે',
      'ટેબલ સાફ કરાવો',
      'બિલ મોકલો',
    ],
    sendAlert: 'વેટરને બોલાવો',
    cancelWaiter: 'કોલ રદ કરો',
    qrModalTitle: 'ટેબલ QR સેશન ટેસ્ટ કરો',
    qrModalSub: 'ટેબલ બદલીને ચકાસો કે દરેક QR સેશનનું કાર્ટ, ઓર્ડર અને બિલ અલગ અને સુરક્ષિત છે.',
    activeTag: 'સક્રિય',
    ordersCount: 'ઓર્ડર',
    cartCount: 'કાર્ટમાં',
    saveNote: 'કાર્ટમાં સેવ કરો',
    prepMins: 'મિનિટ',
    phaseBanner: 'ScanDine · સંપૂર્ણ (ફેઝ 1–4)',
    categories: {
      all: 'બધું',
      starters: 'સ્ટાર્ટર્સ',
      mains: 'મેઇન કોર્સ',
      rice_breads: 'બિરયાની અને રોટી',
      beverages: 'પીણાં',
      desserts: 'મીઠાઈ',
    },
    customerMode: 'કસ્ટમર',
    kitchenMode: 'કિચન',
    adminMode: 'એડમિન',
    kitchenTitle: 'કિચન ડિસ્પ્લે (KDS)',
    kitchenSubtitle: 'લાઇવ ઓર્ડર ક્યૂ · રોલ: કિચન સ્ટાફ',
    staffLoginTitle: 'કિચન સ્ટાફ લોગિન',
    staffLoginSub: 'ફક્ત કિચન સ્ટાફ માટે. લાઇવ ટેબલ ઓર્ડર જોવા અને સ્ટેટસ બદલવા માટે લોગિન કરો.',
    staffEmailLabel: 'સ્ટાફ ઇમેઇલ',
    staffPinLabel: '4-અંકનો સ્ટાફ PIN',
    staffSignIn: 'કિચનમાં લોગિન કરો',
    staffDemoHint: 'ડેમો કિચન સ્ટાફ: chef@scandine.in · PIN: 1234',
    staffInvalidCreds: 'ખોટો ઇમેઇલ અથવા PIN. chef@scandine.in અને PIN 1234 વાપરો.',
    staffRoleBadge: 'રોલ-બેઝ્ડ એક્સેસ · કિચન સ્ટાફ',
    logout: 'લોગઆઉટ',
    soundOn: 'સાઉન્ડ ચાલુ',
    soundMuted: 'મ્યૂટ',
    testBell: 'બેલ ટેસ્ટ',
    simulateIncoming: '+ ટેસ્ટ ઓર્ડર',
    filterActive: 'સક્રિય',
    startPreparing: 'બનાવવાનું શરૂ કરો',
    markReady: 'તૈયાર માર્ક કરો',
    markServed: 'પીરસાયું માર્ક કરો',
    undoStatus: 'પાછું',
    noKitchenOrdersTitle: 'કિચનમાં કોઈ પેન્ડિંગ ઓર્ડર નથી',
    noKitchenOrdersSub: 'કોઈપણ ટેબલ પરથી નવો ઓર્ડર આવતાં જ અહીં સાઉન્ડ એલર્ટ સાથે દેખાશે.',
    waiterAlertsHeading: 'લાઇવ વેટર વિનંતીઓ',
    acknowledge: 'પૂર્ણ થયું',
    newOrderAlert: 'નવો ઓર્ડર આવ્યો છે!',
    chefNoteBadge: 'કિચન નોંધ',
    adminTitle: 'ઓનર એડમિન પેનલ',
    adminSubtitle: 'મેનૂ, ટેબલ, લાઇવ બિલ અને સેલ્સ · રોલ: ઓનર',
    ownerLoginTitle: 'રેસ્ટોરન્ટ ઓનર લોગિન',
    ownerLoginSub: 'મેનૂ એડિટ કરવા, QR ટેબલ મેનેજ કરવા, કેશ બિલ ક્લિયર કરવા અને સેલ્સ જોવા માટે.',
    ownerEmailLabel: 'ઓનર ઇમેઇલ',
    ownerPinLabel: '4-અંકનો ઓનર PIN',
    ownerSignIn: 'ઓનર લોગિન કરો',
    ownerDemoHint: 'ડેમો ઓનર: owner@scandine.in · PIN: 9999',
    ownerInvalidCreds: 'ખોટું ઓનર લોગિન. owner@scandine.in અને PIN 9999 વાપરો.',
    ownerRoleBadge: 'રોલ-બેઝ્ડ એક્સેસ · ફક્ત ઓનર',
    adminTabLive: 'લાઇવ ટેબલ',
    adminTabMenu: 'મેનૂ',
    adminTabTables: 'ટેબલ અને QR',
    adminTabSales: 'સેલ્સ',
    occupied: 'વ્યસ્ત',
    vacant: 'ખાલી',
    markCashPaid: 'કેશ પેડ માર્ક કરો',
    cashPaidSuccess: 'કેશ પેમેન્ટ નોંધાયું અને ટેબલ ખાલી થયું!',
    addDish: '+ નવી વાનગી',
    editDish: 'વાનગી બદલો',
    newDish: 'નવું મેનૂ આઇટમ ઉમેરો',
    hideDish: 'છુપાવો',
    showDish: 'બતાવો',
    hiddenBadge: 'મેનૂમાંથી છુપાવેલ',
    saveDish: 'વાનગી સેવ કરો',
    addTable: '+ નવું ટેબલ',
    tableNumLabel: 'ટેબલ નંબર',
    seatsLabel: 'સીટો',
    zoneLabel: 'વિસ્તાર / ઝોન',
    downloadQr: 'QR ડાઉનલોડ',
    previewQr: 'QR જુઓ',
    todaySales: 'આજનું વેચાણ',
    monthlySales: 'માસિક વેચાણ',
    settledBillsLabel: 'કુલ બિલ',
    avgBillLabel: 'સરેરાશ બિલ',
    dailyChart: 'દૈનિક (7 દિવસ)',
    monthlyChart: 'માસિક (6 મહિના)',
    bestSellersTitle: 'સૌથી વધુ વેચાતી વાનગીઓ',
    unitsSold: 'વેચાયા',
    noActiveBillsHint: 'લાઇવ બિલ જોવા માટે કસ્ટમર મોડમાંથી ઓર્ડર મૂકો અથવા કિચનમાં + ટેસ્ટ ઓર્ડર દબાવો.',
    payOnlineBtn: 'UPI / કાર્ડ દ્વારા ચૂકવો',
    payAtCounterBtn: 'કાઉન્ટર પર ચૂકવો',
    razorpayTestBadge: 'Razorpay · ટેસ્ટ મોડ',
    upiTab: 'UPI',
    cardTab: 'કાર્ડ',
    upiIdLabel: 'UPI આઈડી / VPA',
    upiTestHint: 'સફળતા માટે success@razorpay અથવા ફેલ ટેસ્ટ માટે failure@razorpay વાપરો',
    cardNumberLabel: 'કાર્ડ નંબર (ટેસ્ટ)',
    cardExpiryLabel: 'એક્સપાયરી',
    cardCvvLabel: 'CVV',
    cardNameLabel: 'કાર્ડધારકનું નામ',
    payNowBtn: 'સુરક્ષિત ચૂકવણી કરો',
    verifyingGateway: 'Razorpay ટેસ્ટ ગેટવે સાથે જોડાઈ રહ્યું છે...',
    verifyingServer: 'સર્વર પર સિગ્નેચર અને રકમ ચકાસાઈ રહી છે...',
    paymentFailedMsg: 'પેમેન્ટ અસ્વીકાર થયું (ટેસ્ટ ફેલ). ફરી પ્રયાસ કરો અથવા કાઉન્ટર પર ચૂકવો.',
    paymentSuccessTitle: 'પેમેન્ટ ચકાસાયું!',
    paymentSuccessSub: 'તમારી ડિજિટલ GST રસીદ તૈયાર છે. પધારવા બદલ આભાર!',
    paidStamp: 'ચૂકવાયેલ · ચકાસાયેલ',
    paymentIdLabel: 'પેમેન્ટ ID',
    invoiceNoLabel: 'ઇનવોઇસ નં.',
    methodLabel: 'માધ્યમ',
    startNewSessionBtn: 'પૂર્ણ · મેનૂ પર જાઓ',
    counterPendingTitle: 'કાઉન્ટર પેમેન્ટ પસંદ કર્યું',
    counterPendingSub: 'આ ટોકન બિલિંગ કાઉન્ટર પર બતાવો. કેશિયરને જાણ કરી દેવામાં આવી છે.',
    counterBadgeAdmin: 'કાઉન્ટર પેમેન્ટ',
    switchToOnlineBtn: 'અથવા UPI / કાર્ડ દ્વારા ઓનલાઇન ચૂકવો',
    serverVerifiedFooter: 'રકમ સર્વર પર HMAC-SHA256 દ્વારા ચકાસાયેલ',
  },
};

// ============================================================================
// INITIAL SAMPLE MENU DATA (Authoritative server-side catalog)
// ============================================================================
const INITIAL_MENU_ITEMS = [
  {
    id: 'paneer-tikka',
    category: 'starters',
    isVeg: true,
    price: 240,
    prepTime: 15,
    spice: 2,
    tag: 'bestseller',
    isHidden: false,
    image: 'data:image/jpeg;base64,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',
    name: {
      en: 'Tandoori Paneer Tikka',
      hi: 'तंदूरी पनीर टिक्का',
      gu: 'તંદૂરી પનીર ટિક્કા',
    },
    desc: {
      en: 'Char-grilled cottage cheese cubes marinated in hung curd & Kashmiri chilli, served with mint chutney.',
      hi: 'दही और कश्मीरी मिर्च में मैरिनेट किया हुआ स्मोकी पनीर टिक्का, हरी पुदीना चटनी के साथ।',
      gu: 'દહીં અને કાશ્મીરી મરચામાં મેરીનેટ કરેલા સ્મોકી પનીર ટિક્કા, ફુદીનાની ચટણી સાથે.',
    },
  },
  {
    id: 'samosa-chaat',
    category: 'starters',
    isVeg: true,
    price: 140,
    prepTime: 10,
    spice: 2,
    tag: null,
    isHidden: false,
    image: 'data:image/jpeg;base64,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',
    name: {
      en: 'Crispy Samosa Chaat',
      hi: 'क्रिस्पी समोसा चाट',
      gu: 'ક્રિસ્પી સમોસા ચાટ',
    },
    desc: {
      en: 'Crushed Punjabi samosas layered with spiced chickpeas, whipped curd, tamarind chutney, sev & pomegranate.',
      hi: 'गरमा-गरम समोसा, छोले, मीठा दही, इमली की चटनी, सेव और अनार के दानों के साथ।',
      gu: 'ગરમાગરમ સમોસા, છોલે, દહીં, આમલીની ચટણી, સેવ અને દાડમના દાણા સાથે.',
    },
  },
  {
    id: 'paneer-butter-masala',
    category: 'mains',
    isVeg: true,
    price: 290,
    prepTime: 18,
    spice: 1,
    tag: 'bestseller',
    isHidden: false,
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAFoAeADASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAABQIDBAYHAQAI/8QAQBAAAgEDAwMDAgQEBQMFAAAHAQIDAAQRBRIhBjFBE1FhInEHFDKBI5GhsRVCwdHwUmLhFiQzcvElCBdDU4KS/8QAGgEAAgMBAQAAAAAAAAAAAAAAAwQBAgUABv/EADYRAAICAQQABQEGBQQCAwAAAAECAAMRBBIhMQUTIkFRYRQycZHR8COBobHhFULB8TNDBiRS/9oADAMBAAIRAxEAPwD5+mBJ3AcUgc0/IpAK+9RmLJwR2pAdTTPBkqFRKNueaalj2y4xmm0cKcq3JpyQMy79wyKHjBl8giL/AEISO9NRsZRknFNQzM77XPBpyRCg+k5FW244MjOeRF5TBBxUaTahPNeUHPJwKalkD8A1ZVlGPES8gPArgkK0gMqjk028maKBAkyUrhhnNNtMA3eo4c9vFJZgPmpCTi0dlmLcUxu54pLMTXlzmiAYgi0lRcVIQkHIOKipmnl3VUyBDmn3hGAWqx2UpYBmbiqPC7REMTRmz1F5MKvAqpzCAiW780eymlGd3GAaEW0zMcZ4olCQFwO9dgCdnMnW7HbzUtZo1XnvQ8TCMBeM07DAztuwx+1VIzLg4khDJLJuzhRRO2ZWjPvUMWlzIuVjYAc88U9Hb3EAIcogAzksKoVJhAwHc7NGF5J712OFCu7PNNSmKM/xrqMZ8Zrgu7KHcHu0wPY12xsSPNWSkmY/SO1PxqCMjvQdtesIsYmU+G+Kbi6pssFWfDDtgcGqmlpYXpLAZhFGSxzUWJvzEm452g0Hn6nsCdpkLDP2rg6ptEUKshCnjt5rhQROOpUyybNy8dhUS4DPnbwBQn/1dBgosy4+RXR1JBtAM6bm8FagUMJP2lDD3TjBNSUMcCpfWnWC2cotoXwAOaraa9BFKHE0Qx/mqFq1vba5IJWuER2Hg+f3pe7Rs7BoerVooxI13rxvUZSw5odHPLbzpcRH9J5pZ6SYgPBqI59wK6enNRtyEW6gfdyFORmqfZXHQl/tVbe81Hp3XkvLONg2SMZo62oCZgqsPtWV9NTXemTGK52LE3ZlbIq96LJbykuJY3OfDCkL9OVOSI7VcrDgyx8yKqipQRYIyeBx3pFjEBGZTkmoupSsUI3YJ7UmPiGke4u4Q5QtljzQ+6llljLCPKipVrpwdg7Nub3p++K2sDBQMmiAgHAnYlTmBmkHrQbVqWlrbyR7VOMj+VCtV1iWIsGxjwKhWWuqW5B3e1MbSRBBgDDp0ravpo9RW02e1njliJLRuGH7Gmf8Ww24sw+KdXVZo1MrDKfNRhhLcGEvxx0z/GOmNP16EZaDG/HsRg/1rDmcSx4819BdPana9U6Ff6DcEEuh2A+xrANTsJtD1aewnBDwuV58jwa1NO2VxM7ULg5nIT9OCOanQ84ppI0dAy0/CADg0UnMCBJ9u3YGiMKBk470MgPNEbaTafvVCIUQjZKCMMKIppm4gqu4Gm9NgSaMjP1GrDpSbAqMOQaGTiFVQZJ6e0j/AN1Gvp7cn2rXdJ0KCGFCygmqt0/pyTzRFe+c1okFuQVQjgChA7mlnwgiNQ0q2urJ4HUFXUjFfN3UOmSaLr1zYsT6aNlPlT2r6ZmhO8DJ4rHPxv0QWV5ZapGuN5Mb/PkVa5cjMHU2OMymWkfGT2o7YQyORtXCihWkRm4UGrXbbLeIcDNZlp9o+g4nzTPPG8meM1GuNpGR5p7UNN9MllPPxQSWWaMlTk16NVB6mCzle5KOPPeuGYFcZqB+aYcGm/zHOc0Ty4PzRJquFOfNd9fHdjUEz5pJl+any5HmSVLPu4DGmg4FMeoKT6mKuFlS8eZx4rhfimd+TXeTU4ld8WX+aTuJrwTPenBHiukZJiACKeTt2rgUZzTgFQTJAigadRscmp+j9MavrsgTTtPnnB43hcKP3PFXG0/ChLJlPUOs21oTjMMB9R/3PYVWT1KDnf3NF9I03UL1gLSznm+UQ4/nV39bovpoYtNN/PTqOJbht3P2qHffiLfvAYrSNLeLwsS7RXYnbpM0no3UnCNcvb2it5lccVP/ACehWA/9zqTzMpwUjXH9aodzr2o3JLPKVLcYzQ+W6kZtzyMfHeu2yC80KTqfQbJz6FoJCDkGRs1AufxDKM6wxRJu7Ko7VQvUYsSw4z3FIySff71OJGZap+ur6eN4hK4U84zQh+pb5yCZGx8nNCnDFs4zXSm7kCuncyTJr1zK5zK27700dUuDx6jds5pj8uCd1LFvnBHIrsiRgzxv7nOQxz7+9ea+uH/zEEV1Yx8GutHgHK812RJwY1+Ynbu7ZByOa6Z7jIJkYgHPelrgkZUYpTKuDtXB8VG6diNm5lALbj+1e/NzsBlmI8fFOhBtBYDPwe9eaML2HJ8Zrt0nBnY7+fePrYc+e1TP8bu3bLS5+rtioQQDnua4I9xUgfT3496gkSRmFhr91k528gDA8U5F1FPk/wARwucEls0JII9uOeO9I9PPPg5PauzOyZZz1TLGm1ndgSFC4/y+9ELXq2GQKsiIDwMjg4qlLEoVcuwx2rqWzeqGMn0jP7iukZmk2HWM0Urehf3kGeyiTcPtzRy260vXUNJeQXOO6yJg/wAxWPQhgAY3IHJ4qS13dwKBEzDyM85oTU1t95RCre6/dYib1Y9dwxwbbixZWPZoWDA06OotMvQ3/vArN2SQbTWIp1VcmWP+CsYjQKNhxu+T81JteqHYencfpB7v/elm8OpPXEZXxC1e8GX7VbU3k2YQGGeCOc0MfS5ImBKEc9xUS11S0dRLFdPbs7YQKfHzRUarcqo5iu4z25w1CbROv3TmGXXIfvDEdh04uykMSBU2/jMNptRS+RjFM6drVi0wjuC9u2ezqcfzq2KlndW6+iUcH/MpzSFodD6hNCp0cekyo6Hb3dlexXdvlGQ5PyPaon4paImqxprdon8UDEqgd6uzQRxoQmM/FB7uORA6uA0bDBFXovw0i2kFcTGbS5aM47j2qYtyjuPBqb1HoJsrlrm1GYmOSB4oRGol7cGtUEHmZhBBxDFrMN/HNEbZwZNpGc9jQmxtmUg5zmjkFowZSKoZcQzpM3oyYNXTSQkxRyKq2n2QkKSAcjuKt+loihWUYHn4oTGMIJpPSenKFE2MAdqu0DoYxlefeqBoWuLbxiKQ4Hg1aLbXLYRANIoPyarUQDzB3oWh/wBGMKGOM1k3/wDMLKkfSccvG5JkI/nVw1TqmER4ikBPwaxX8e+q1uNHtdOD5d3DEfambGBXAgKqypyZX+m9SaSJSGq1wSmUAseDWf8ARhZ4Vwa0KwsiwBJxisW8AGatRyJh19aFCS2SaA3dluJKrk1bpomkbaw71FubNYhgDuK2w22ZBXcJRp7FgcsBUOa2CCrXeQRKhUDc5oYNN8vTK2ccxV6ueICELE1xoiDii81sFP01EMR3HIoobMEUxIRTFe25qSYSx7Ur8sVGSK7dK7ZHWMCnFUHvTmzHBryQs7BUDMxOAoGSajMuBiI2jPBpSRu7BUBZjwABkmr90v8AhFqeqxC91iVNG08cmSf/AORh/wBq/wC9WqPVukehY0TQLCO4vVJV7y6AdmPwPFdIzKX07+FWu6zELu5RNMsRy090dpx8L3NW220XoTpEBpEfW7wAkPMcRZ+BVf1bq3V9dbMsrqmMAZ4x9qDyqAu+WRpD7E8VE6WvVfxJvrpRb2QS2gHCpAmxQP2qrXN1e3bEzXLcnOfNNNOAPt2+KRJPuBx2ruJwBPUSqEZL8/NLMyKMd6jvMSAASOMYHmmi2fvUbpbbHC4LMRxk5+KZdV8+ec10Z8Z+1JLE91x8V2Z2BPZyue+PiulQqjA5rjEkjBwue1cJ5yM4FROi92AM447/ADSFbGT/AGpO4nPnHxXNxycV2J2YotkDdxzXhIAm3t80jcSP049s0hlbgqRXYkZnS5wAOOe5pWTjjPNIJ8f1rxJbse3FTidmKxggc5FdLY5Gf3NNs2MDzXfAJOTXYnZitzE5J5FLEhyCB965xnB7f2rnC8c4PmokxYk3Nx3HvXgZG4AA+TXNirznn5rzyqgwTn4qJ06oYZzncKdV2UDOOeaYadieBkUsBmxzgYriJwjzfXt8YNL9RQvPHPvTPCqc5Ug+9MO1RiW4k5ryIAkAk48CkQ3kSNuIbk858VEQ4HKkj4p94N68DGD3NTidgSaJICQdyEn9qS6rLISQpXz81DEDLgNgA+RThB+kEnB8g1GSJ20SdLbswVYmKnGe9OxardWYDq5cA7SD71CgmaF9xBORxz4qUksUoAKgee9SGBldpEsum9WoED3CbuduCM80b067t5G/MWd61pK5yFVvp/cVQBa424kKrkn6vPxTSxXVpKzwyNkktj2HtViARg8yA2DkcTWLfqfUbPm/sTcQ+Z4uP6UTjubTW0xbXI9TGfTbhh+1ZvpHWVzaYjuEE8SYDKfJ9qslvPpPUEieiWguSc7kO3b/ALUnboK25Tgx2rX2Jw/IndUsLiGZk25T/NnzVTvNOjW4JhIB8rVwvE1m0ikJH56zAyGzuYL27/70Ak09NQUvaykTd/Tfhh/vQAllPDdRjzK7vu9yFaMY2CuMEVZNPljdcN+1VW5luLE4uYiccZqVYaxC5GyXb8Gr9jIkjg4MvtncxLjaQCPFGrXVoouD2NUSCb18FZFz8GiUEMuQwcke2aoRCgy8rrBwAh3D+1FrMSz4eWY7PbNUazjvNw2RSso9lJFWfSlu3wrDaPnihuSOoWsA9yx3MtlY2Uk7nCouSSa+b+tNdbqPqFmQlolban2rburLV7vp+6tPzAid0OGzWL9LdLzyaqyXAB2t3965GwpJg7l9QUS6dF6O0UCMVPYVoFlbHaMjAFNaLpcdnbLkDgUS/MRE7UwMVk22bmjiLtGJiNxHGjMSO1DLmGS7bagIHvRr8rvO+4baO+KZa4jiZtgyvYV6LExScwF/hcUaszNkj3oRdxBs+BR69t3mBmU4TPaoJst+D49qvj5g8/EAGAucKpIpH5EZwRyasws1QYEefmmXt40blcGuL/E4J8yvyaesZ+kZNNm3aTuO1HxYzXd0lvaQvNLIcKiDJJrQ9L/DzR+lbJdW6wlV58botOjOcn/vP+lWTc0o+1Zn/Sv4Y6x1c3rQRra2KH+JeT/TGv29/wBqvEEvR34apt0yJNU1Tbhr2cAhW/7R4oL1f+Jt9q2+wsQltYqQqQQ8KgqjyO8h3zyF2Jz3pgDEXJzLBr3WWq9RSkyzvsz54GPgUHCxIxYtvb3NNNccgDtx2pslicjgGoLASQpMkS3RZlAP6eP2qO8pkb2GaQQuMYOc/wA68q7mwAaoWzLhMTqgEe5z70lkAbjj70+YSowMfcea5GvfA/cmoEmM7MnK4ODx70v088HG7v8AepAUZ3Ac+9eVee3HzVpHMY9DjOCPtTTx88Ht71KkGDjt9zTErjsQcgVIlSIwVcjG0k+KQc5x2HmlsxAzyBjg+KjFZGbAzipJkYiwwbjPY17egzk0oWzuP4YOT3FODTZpQoClSO+aobFHZlxWx6EYLjnHJxSDIDkZFT4dEcElm4PvUuPQgQozlc57UJtTWPeEXTWH2gMuD5/avbwTwCP2qw/+nl3cqce4qQnTkWN20kihHXViEGgtMqxfbjcDj5rok9hVwPTcTYLKCPOaeg6cgBJEa8+/ihnxKqFHhtspWTjOCPvXcHAOCParkeloXO9uSOeRTi9N2pOGQY9wKg+J1Th4bbKSm9zgAnFKCMSAVYkfFXlOmoQhVEAB75FJHSpJ2RMO2T7mq/6pXmW/0ywSlZwN21gPt3rpkyBtP7VcU6bYrsJUgHIU1Dvum2KFYUBc9yfFXXxCsnBgzoLAMiVrcQy7iAMZNdiCLlmJwT2xmp8ugXUUR3oSx7EeKh/k7i3XY69+cHtTS3o3Ri7VOvYjoVSCCRt8UtFJywPwARwaSof00Z42AY4HtS1mUnYHPwRRAQZTEd27lGcbvJxxXgyuSAgJXg8UlCNoHORyKeUmNifBOa6TErboVCZGe/emnClARgEHIp7eN5OxRzj96ceUGIgR4GPaqmSMxlWkOzcu4qeDmpsV3uX+IjKd2M/FNIfzEMciBosY5PelvEpQhGDsTzzUdTiAY6IY51+gfSxzn5rtrbSI0hZcOG4K8cUymVkKnKqh7jzTyzS+ngFiCTgjyasHlCh9pY9H6tudPcWNwfUVUzludozVnex0zqW0SS0lSKbdy4GDjH9OfNZlEcSGZwyyyAbj74oha3DeorxuygEZHYYogIMoQRLPc6fdWe2HVrR7m2YfTIoy2PfPmvW/4XWGtRm70i/OPIBwVPsR4ovofVqXMQg1SL1F4CsBnxjt7/NSLzp2e1kXU+nLlo5wN3pxtuYj58FaVu0ueajgxmnV44sGRKfe/ht1Tp7E20izKO3ODQqeDqjSQTcWtxgeUOa1jQOvEvHFjq8Ys70cByMRyH9/0n4NWS5ghmjw8av9xWU+osqO2xZq11JYN1bTDNL/ABS1zQ327pAo8SxZq4aN+MsmoSql9BDIh4JT6Wqy3PTWlXwZWtIyx/7aqet/hhaktJZD05ByAtXGprb2xJ8mxffM0/SOntI6209p9N1BmkA+qCRuVqp6905fdMXasIjweDjv8VRdJ1PW+jNRSWOWSKRD9Mg8j2PuK3zpfqrSPxP0s214scWqRryuf1fI+KICCMSpyDmVHTOoo9QiERPpzKMFD3qVbyESEHkk0B6y6du+n7xriAsGjPIxyP8AxUfR+pPz6YYiOReGz5pO3T7fUvUYrtzwe5W79Xnk54HgVBlgZRgY7Uanhb6tvJFDhEw3ZyzeK3BxMU8wY1vI487Qe1PQWSk5f6R81JjtZjIFJwTzinZYTKpijIBHc0J3+IVEg6d44wVU5p/Q+mL3qq9W2s0GT+uRuEjHuTRnp7om412UyySC20+Hme6bso8gfNe6z/EOz0PTn6f6YUW9qh2tMpzJJ75PfmiV1ZGT1BW244Hcn3ut9P8A4ZWT22jGO81bBSW+ccKfIX7Vkes9Sahrd3LNc3DsHO5mJ71AutRlunZpXLAnOKZRWkHY7T7DxTHAEV5JjwkCrtUH714q2QzDgV0IBkg5A/pXt2cjPfxQ2sJ6hFQDucDquSo7HFd3HxntSQhOckc06q7VyPPtVZeeWLIHIyeMe1OooTjYMn5pW0KP0hh2NJdkQHnnv9q7M6KYAluew7CmgAApPYjtTc1yuQy8/fzTQZmyXyP7CpBMg4klrpMfSp44pJnZwQONopKxlsbAT8jgGnltWJJZtpbuBVWuVfeXWpm6EZYMqAnBYnt3OKVHaNycnB96mJACMIoOPNTo9LnUqXRgWG7tjilLNVxG69Hk8wW1ino7O/7VIgskUcLkijselssYZlOD2471Ii0xG5OFIpF9b7Zj6aIDnECxWAxkIM1LjsmJ/Qf5UdXQ5UtluMkjdg8dhUk2BjCgI/1Dd27ilLNUY2mmEBJpzD6WUc1JfSSkalQuP7UaS1M0i4TLDgACiK6RGrRieQlWGTtGdp+aXN7HqHWhRKzb2TDJXBB9xT4sto+v6R/SrFHZQxyn04ERAuMsckt7/ApMi/mLc2rLmItv2jyRQmuO7BhRVxxAf5B1x9IKnsacFmRk479qObNkKlgCM4wCOPmmpZHjjKLEzRNjJA7/AGoPmk8GF8oQV+SkbaRk+4xSjaZwpj79yPH3qQLucShhasPu3AFSoZjMrbLabC8Mduc1OXJwOZDhUG5jgSFHbLswOaRcwSQbJEjDPnvnG0e9EbqKWztBdMvBI/hY+rFKsZorlNyfvkVaxbKsMwgKbqrwRWeoIS0CtvYkM2fqJzSzHEX+k7m+B5o5LaQHwx544pr/AAxf4k0S7tvcj3ofmljmGNQAgV7BJyQw+aRJodvcKFEY575ox+XG/wBN/wBS/qx4NOeiuNgzUjUsvRkHTK3YlZuukLaVVKRhSDyF8UKveiHRNkJ5HJNX425AUbjgHPzTbxLKBxgZ5x3o6eI2qe4tZ4dU3tMzn6cu7eIKLdz7yDsKgS280JGCynONrjxWtKkbIymI7ewHv80xN0/aXK/Ug3HzT1fjBH3ojZ4R/wDmZZJDJCx3qrgnAKHv806jpjYRyPAFXPUOko5mIhY7j2C1Aj6L1FgqyQym2iba0wXOwHueK0qfEVeZ1uhdJXApXsWCnuPin49ijb9J5yMjuKlX+mR6ejCCRpGz9KsvJ96hpLFuALYcHncORT1dq2DKmKOjJw0WeC24AMSNu3tXQqyHYCQynPHGT7YpQdmZcgbTyCB3+1OfqYNnIUcA8E0QiUzOeiRwXwQM4780iWHLEoQSvJ2+f96kiJ0Ckk5J/r8UtcSE8OQv+b2qMTsxm1uTFtLqcYBxVs6d6mn01kxIxiZgXQn6cD4qq3ULI+Y/q3858Ae3869bXDI6BQwU/qx3z/tRFf2MG1fuJr9/pmj9ZWbzQssU+wBSACSf+79/6VW4Na1fo+f/AA7VlkmshwshOWT7HyvxQPQ9ensJFlidk2t/mUE/NabYz6X1lY/lLnYJSP1EYIOPGfP2qbaUuXDCVquepsrGtO1O3uIRPbSrKkgyrKeDXH1AwgtIByf3qlalpeq9CXguLfM1hJglCDtfP9j80dt9WstWsfzlvJuC8Mh/Uh9iKwNRo2pb6T0Gm1a3D4MVqljFrCHEYJNVeOC/6Y1CO6s5JI3jbcrL4q7adcKITJtCj581C1VW1BSI0BOPahJYQcQ7IDzNA0PqGw/EzQJI7iNE1WBNsi/9Y9x8VkOu6FdaPeSGIEPE54+K5psuo9L6lHf2rlGjPOOxHkH4rW2sdP8AxC0Q6zZbUnRNtxD5DCnUfMVZMTMnjkw2FIDV0rHEgG0F6L3MHoqFAy1CZLdpW+kEN704TuiIG2D5IJfzHbJPtRjprpc6s81xcOLbTbf6ridjjj2FEenOnJNavQjMY4Ixuml7bVqv/ij+INrHbHQNFVU0+IbUf/8AzHyftRKqQfU3UFfcR6V7kX8RvxLtTbLoehp6OnRHaVC49U+5+KyO5uTcylm7nsKbnlkuHyTyx4FOwwhWLPknFMM2Iqi5jSwYYueMjsakBm4C8cds0rYG5bOPim2BX3+Ae9CJz3DAAdRQBweTk8V4YXHHNIWQrluePcV7e/JPBNdiTHQwGcjn+9L3EDHj58U0rrjLY78/NNBzPJhclR4rsSMx83DZJzkjn4prczjLZ58mlJEWGAu4Z/UewqSsaq3fJobWKsIlTPG0tyUyMD5NOpbov6vrPzTywuy/pbn2FTrfSxIQSGBpOzUfJj1el+BIUUbycgFPin1gwRuDtk+1HNO0YnaijeWOBk0Vg070ZfSuImiOMZ2ZH/5SL6oZ4j9el+YKs9NiBQy/Sp7lfBqy2OgmQiWGW3KPjCyyAEj5PilrpQtC8dwiSEr/AA3jbj71bejvw9/xO2fU79mgtI2wqBPqlP3PYfNJNqguSwjZpCjOZCtNFv8AUNRg04aZDNhQYxE2QB7k+3vVtuvwgsbPTHmnuZJL7lhHDhUx8ZGTU2K4j09Sun28Ntj9aQ5y+OBlu9PRdRwWTBpLv85dPkbVO/ax8Mfj2pNtetqsMY+s402KQV/KZrJpVvCHSO6CqCVMdx9JVvHbg01Fpk2wl9u5eAEbOan9d2l7pjyGa0aS1mIk9VTzHnwfiqpFcXUf/uIZHO1eQpzxQkDlckx1XQyxKkccQX0ismctgePilSsrFBktj6SVByfk1X4NelnnVi+dvByM5FWCzuVuuVUfcnvXNvXhpYbT1HZbeaSIXbTI6p9BGORSrXRJp7hQ26MsM/XwMVYLfp2d7GWQSKgdA/pkDDgDNNXWtWGi6ZDc3sEn5xxlUZs78dvsKI1Ltg9SgcdLzBEGgO03oggsewPBNck0yG1Mkc+pRh0ONqjd/Whjarda1eJNFaiNlyEIBBGf71Ll6T1X6mms73LLu4jPPzS/l84J5hS23uSbe2tLhkitp/zE8h2hNoHNRtYa60iaeyMawybf1oec0Z6eSw0SwmMltPJdkbxLHGSV+M44oM4e6uXup0LbyTl+5ozIlQDA5ME38bKsOI1pEj6wxW8nCzKuEGMKfmp2t6HY6JZrdwXEXpqQHBfJLHuRSX2pD6kMoinUYGwd/iqneaFJq+omS5d3DnOAcDI+BxTw1NNteLJhL4bfpr99B4lgXdNEDGxHkEHOaUsBb/PgeQOBUayjW2ikzIiiHAwe5+BRXTLU6jcxwRusYY/USOFHcmsh+J6NeRkyBNCUhbCBmbyP71xI3aNDlVbHJq6aj0pZWaQw2ssl3cy/UVU5OMew4FRIE/ISPHJYLCYhsOUL/sc9jXWF0H3ZysG5BlW3ziRV9NPQPd2bnNOypbttbHb2o7btpWsetGxMFwhwqNyD9qjy6ZFBKY0258+KH5o6IwZbAMA3lveBUewkgjQ8uZBniliaK4f0RK5LqOVXA/Y1Ov8ATZxGh3SKoOSE43U1JLPEHwgUADaQuT80UOCOJO0RmCyj08Awk7V5bOSxo1/izy6SbEJ6UDEMzRnDv5wTQ1t1yR9TKMD9PilLEkKlELEE8knORV673Q7geYKyhHGCIC1Lp6PUN7mMg5JCqeap2pdLXFrI+UZiQP5Vqc9zFbmCJjh5cqAg7Y9zTTwLMSWTJbjnuabo1z1d9RK/Q129dzKINNKI0xmRREP0nOWOewrsEwlfHCsvG0jx960W/wCj7bUpA2TE44CqABjHOKq+p9NSWDbcb4l9hhif3r0Gn8QDYyZgajQMnUF5b9bMu/HCjgAV5NgQrK5HkjODTsVrItu0hjBTDOu48gA4/eq/Kk8ssrhWIbsfitVWDDImcVIODDN5knKEAbO69qY2NGd2AzDGOeRT2lwvNCElcsVAH1V14kFw31Nnyw7GuK55nA44nEkMZBVgWHJHb9s0Z0jWpYJA5LIQclfbyKAyXDJLtVXdew2jGc09Ey7kcSEH9WwnyKlWIkMgM27p/WLPq6y/J34j3EY+sjn5+9Z/1V0ze9DakL6ywbVuAScqwz+hv96HaRqkljcI3qKDnnnuM5xWu6Rqtp1ppS6fdIhOzaSwB3DwPGKOyrYuDAAsjZErnTV1a9R2X5q0ddyHbJETzE3sf9D5o2mkBDmRhgnnFZzrGjap+HWtLf6cH9A5G0/olQHlT8/2q56b1tbapaRTQkBH8N3Q+VPyK81rNI9TZXqei0mrFy4PclX+hWtzFIE7kUE6f125/D7W1mVt9rKds8WeGX3+4ou91vbd6jfUf8vagWu6Ylwpc/UfbvigUsVPcZdQRCUmISGmbc3tSbe1fU7tbW0jJlkIGcdvmuylSWABY57mitxf2/QvTEuoSkf4neKRGjcMgI+ng9vfNehSrceZg2W7BxBP4jdW23SGlDp3SplSeQYuJ/nHv+2MfNfPN1eSXkpYsT/9vNEuo9al1i+kleVnLkliRjdnvQqFdq7iOD2+KOzARVVJi44AgLFssO3tS3y3bz3pO4nHPnn5pROcnjv384oJyYcADqdDEAg9vivE7+O5pAwQSMe+K7v5yCFqQJBMUEwfqwT4puV9n1cfI80l5vpORlvGK7ao753pnODk1LHaMmcAScCNqrPxyMnn3xUxIREBlf5dh96cSNYsYA/anIomupAmD37UpZdn8I3Vp/nuNKpZvpGBRSwtId/1IZHI4UCjOn9OflmU6kslnCQG3vGW3/AojDFHLqEk1raxCE/QqbcFl9v3pG64Aeo4mjVQfaD7PTXkQtHHkKOQOePeiVvaKiiRgQoIDDbyKNusuiwKcRRSyclIwQUHtTNjZtqt20YmBBXIDnaWPsD71ls5ZsTTSsKMz0Flazfmd4KqAWjGDyfap9tbS38ItordnKAYYtgKB3JqfH05femzW9vO8xOHQx8Lgdwf2o/pOlSW1jHbSILeWc7m9XgsKV1d1lY2qO4WtUJ3EyToHSmlaUlteTzRXF1tEihzlBk4wq+4+alax1Va2V/PavI13GVXZEpGcnx8Cq7rtt+S9WaxuwsiEqVdwuCuDVd6Y0q81zW2muJo4yxxlzjmh7c1+ocwmxc7ieJo9retNMr20wsolHdxuA+CalaN07b3eoXGp3NxG7KxwY0O3aPIovpvSEFhphtpGDeseXY9/tTun6bcvELG2ljMMLDCgH+L/wDb4oFdFoYIwz9P8RGzUKQdhx+kqvV2lXXUumXcsNvtFtgxkZUuO3bzWP3cd7pV86ehJ6af/NEi5JGO4+1fU8WnSyxyx6nIhjKkJAnc/c+azLXOlYNI1Vb+0ljV1IAQ/Pj5rZ03htoG5uj89xYa5OUHt1iZRaaK1zcQtacSSNt2A8HNHb62v+l2C3VlchsDBC5U/Y1cLa1sbfUPVeBFkc5CoNoU+4rS9IjttSslju1huBjBLKOaMnhbWZDN+El/FBVg7fxmLaP1jrE0H5U6WHiC4j35O39/anP/AE/qOu3putUYIcfw417KPitmbpPpuy3z/lo1CDcVDED+VO6bf6Y7enpNnG6j/wDubfoX96T1Gh1AYVPYq56xkmEXxSsgvVWf7CU7orT9J0hibq1DSDkTupOz/atDtJbO8IlF0kiDsFGMUMOt3k8kqWltbemjAGRkKq3vjPfFOXeuQabbkSzK8o5ZYwFA+58VfQWDTKUZ9yj3K4/55/KJapWvbdjBP1z/AMcQzLpsW1mgSNg4rEvxXvb23vktI9Hhjwpb8wIyB+xFXy5/Eu202URXdmY3YBxtbP0n+xpMn4g9OalIkEwb+IduJk+nn5pjU3abUgYfaR7e0nRpfpn3Mm4TGVtr3UIEle2KsADsj4/c1Nh064coIYpTIB+iMZP9K2M6TolzG3p6eGhP+aIDB/8AFKsen7N7kzWykMq4/RsK/HzWY+gtBABBz8f5mkPFEIJxiYuY1P1qM47/AE55ov0/IdNju9QeFpJYwscYP6ck5Of5VsdtodikRgWxiEYO5jtGCx78e9Z3+I2qJbFYltlTecmJRgHxk0vqtM1Kqc8mG02tGofYFlKm6yuYmurl3w4P0YO0JnucDv7UHtevL+4uJQzs4eQOC/I+/NMXnr39yIxEnpAbUIHOPmrR050lbTsskyjP/SKIbFVdp5JjNhC+qFdIk07VYFX8q7XOR/GXjPuSPNGItHt71p3hvFljiH1K5w2P3FRtQt5dItZBZ2vO3kjyPj2qpQ3DXCmNmnhlduUB4x4z71nFMk7vacjbxlTiWthLZtDI1k91aMfrMajKD3HPNSbmDQLkFrZmL99hG1qjw30+n6ZH+amkkjQEIAMBSf70B6g1/TlkT8rHhgn8Qt+oHPvVFpJ4A5nAljnP6QhfaHEEO6OREYZRmGA37ig40BLNWeGQyB+WxJuFCB1tdWFysVrO6owO+Mncv8jxVf1zq2aSWSeMiINyETgfyp2nS3k7faSbwvcuDOMgRsuPjzUmLaV3ZAION2e9UbpbVZbohnOcN5q5I4aMh2wGyMjjFWtpapsNORw4yI6kySSOnrbiODg9qfgS3WRZZ7ZZ0GSAx5J/eh11EVQCHfhsbvTwDj71ID7FAAcoo7sRXI+whlM50DDaYM1PoSPUka9gdvzUrnbEpGwn2I8cVT9Y0iW1uXnubdIJVKqIokwrDt/w1pdtcPF9UMiq/wD1d8Zom8EGvRLbKkaXBXCl0yVx55rc0fiBJwTz/eYms8OwMr1MYhuhNK8ap6YHGSeSfemLuCcuZY98iAchOzH/AMVovUX4U6xbMHjmTUBgBVjAQouTn9uapM9hd9OSx219bGNWY/UxyHwccfFeirtDiedsrKmBVE5yhTawbaOMEj4NSIngccs5KpjcaKXVqjHcmMgkKFPLAj/9oDcRtZYRN2N2NrDPJ4ohEqDJsWI3QsVI2cjvirFoGqyafdpJAGaNTgqDyR/zxVfijJRlxGcBTuPbn3p6HfHkIWBBwWxwxHsa4HbOYbhN5lhsOt9BeO4RTM0QG5n/AE4zz9/isOvYLvo7WZ4nUm3JxIinIx4YH/ntVv6N6pawnRDLtjLEZJ4BxzVh696YteotJS8s4og4Bcoqcue5/vn7mi2Iti4MEjtW2RKvp+pD04XSc7GXcDnIYUUOoxXO0Ov3K/61QNBu3sLv/DZzlCT6TN/lPlf3/vVljMgkIjH0dyMV52+jY2DPQ6e/zFDCX/p6zh1K9MjIDZ2w9STPZz4X9z/QVkf4rdXya5q8+xz+Xj/hxqvAAHnFah13qi9G9IrpsbbLy7Qs+3kjsCf2Hn3r501O69e4dsDLHJ2+TXoNu0YmAWLnMhoDI2CeB3z70tW5GMYFJbEQCjnjn5r0K92IHNCJzCgYiyNpAGD5roU4VmGMEivbuMk8+1cYlhheCT3966TEmTg47/NNuwGFJ5PgeK67kYUfqp2CAuQ2Oc5J8muZgo5nKpY4E5BaM5y5x+/fPiiEULKBGilj7DnNdS33RkhcqvB/2qVDZSSsG3GDaMjc2Mj/AFpCy3Pc0KaQOpGS1eU+cfFGdM0d7iSNFYIWOBk4H86m6To00tu0iQmWNmVd/Z1GeSFq6f8AptbazS9ggmMRUmNVlC//AO2cfzFJ2O7fdmhWir3AcXTd4LlYAs90O6sASCPcZ8fNWfpzpyS2v991AkxiJzCPBxwCff4qx2zGz0m0ltEy82wyK6YJz3J/rT12IZrbGjIiOrbnIQMQfbk98+aWakFssYythC4AlP6kugL2OwneGK4YBmiiAyhJ4DY81N07SJtL9N57b143Qs67sAqfnwfmmdG/Di7iv/8AEpj60pkyUbhFb3b7e1aRNZ3X5eGA/wAO3gyZCqh3lAXsfg+1DbS8ll4l/tGAFOID6V6jj0i/FvMRsuCfS9R97A+xbxV0le2vis1yqMEBwAOx9qy2LRWuJPzkwcR7sQKB9bHPBx7cUds+oDDcSrNLviiOQc4LCu02p2oFt6kX6bc26vuCeoOlDcXLXX5xUeZ/oiZT/Mn7fFL0bTJYIZxZXcYhhfEsuOZOMbR5PNWzT1seqJEMiPIJG2oHUjP7Vf7TobSrGEelAjyYHdRgH3xV/wDTxqAfKMFd4h5AAs7mX2171PHJbQ+uy2hGPUkH+QfP9KuNtp1+1lmBjFubeGDHgeB9qKjoqS5llNxcvLE0hkCt/k4/SPioGvahfaGoERQxpxgnHFMaHw1qR5l5yREdTrluISnEFaze9QadETdaggjdggZVyy57VWddsrrWtMle6ujC5XfDHGwBJHOSKlS9Qtqb3V7cThIlJjSJjwwHJz+44xVN6h67V7Uw4hRyTlkABA9hWbrde1z+XTnEd02m8sbnAzB0Wr6hJIIJ3BuIV+hySN+O+PntxVm0Hr02l5HHJI6tuGQDlSvuazZ+poFTEql8EkEHt+9L03UvzzFlTf2y2eRRar9RX6jDPRRYNs1rqXqubqfUIdNhkKacj/xJo2/Xx2z7VoNjbadH06sEFx6AWIMyowDgD3881kfSFpHdXO6Y5aEfScYB+9XhTHGwbLNLjG7PJH+oo2kSyyxtRZg5GJk+I6qqgLp6+xzGLa7u5UNtNfywWwdgSw/SB2257mg/VOtpb4tLfM1qzbkl3cyN2O75qX1JHLLpM4tsiZeRjjdjuB84qjaRpcuqv9DmT02Gd5P0mkdZpH8zZ7H8/wAI5odfW9Rufgjv9ZKuQbkC4LTyOWxsIyT9qX+U1OO1kmiAiMKbwWXOQf8AWrDp2ix6dBtdS7jnGKnBJbpQyuuwjlQBwRTVXhtYUZ5MyrfHri3pAxDPR3qWVusM+sJKqr6mGBXAPg5q9WGrafexSLFMn8I7GJ4B47j3HzWXx20dtG0ksj4wWJkbsP8AQUMvtWu4lYW0m3fja8gwG+w7D+9MPqvsKcDJPsTK6YN4hbjr5M2y3ECIr2rwyMmdu5t1UTqTRtT1C5nup/y2VLGLP6WXHCn96oeha3q2n6zDNf3s0ELHB9Ds3wRWs6SZ7iCSX1lurdseivGQPJJqlWvXUkIyY/DkTQs0jaTLhszO9I6ESEtPJFKk6Ad+2498E1MtrC50cl3Ct6mWKKOVHyatXVvU2mdGada3t5bSSG4uFiEUZ592b2+kePNUbq38Qoba70XVdId5NMnWcTQOu0u4YKQwPYgEEff5qNX4XSRvBwYEeMMCVcZhJ9YSSL0m/U+fqK9h7UNTSLSOb8/d7CJDiMKwGcdz9qpvTuqaxf6uQzm8ku2DEOeIgCSSPAGP2oxq2rRzP+agljuFib02EQO1TisC/RXIdxO4e01tBq6dQMJwfiO9Ta/PJZ/k4fTeJDjKrjOPnzVFujH+VmklWX85Kcgg4RV8HHk0Tv76e7QRr9MUYzljxk96B6lJdW0MsaHKDO4kUfTKfc8zSZVRcAQGbhozNM7YO3aCB3qv6ldG5mOMgdgPip+s3ZSFIUODjJPzQONxLICGz9q9FpqsDfMTU3ZO0S5dKTfl++RxnkVcJL95UT04mJJG7LAAD3HzVM0qJ7aC3kKFvVPG0hjj5HirbbgyDZHncRkOEyorK1qevOI9pbPTiFIZpDCwMgWQnzyMClrENn1n1DnLc8ftSNJit4otuoX6spBJlCcR/wD2+9P2WmHVLi3a2vv4ZJVTLGEA/wD9c5JNKDRsRkESt3ilVT7XBEdVlDpi2d8nwcAVN/PJZSxSuFBDcBQc/v8AFTY9EcJILa43GPhpnTYn2Ge/3qsXN1DLeMhuvX2HG9VOD9j5qTp7KwCYWnW06jIQ5h3UNVm1HVU23E9vaiMxFUOFkJ/zVUda6Qu57R7yzuJ7r1G2tG5H8LaTg896PRLGzFgshAH+YYB+1WHp/U7X00068jjELMQpIHn/AFpvQ6srbm2A12jDVeiYpsk0+R45frxwQp4APYj70sxQzOGKmMqwIUjlTnk5rSutugNu2XT4dx3FkMYwQMfp+V+O4rO4be4gIjuImQFyp3rgpjggmvXV2BxkTyVlZQ4MHyQTIVidtoL5zwMj/nFKmJByWXL4KoGxwB4qZcWzi2YCRQvPfkE+5z9qbmgingj7Rzg7lC8E4HHFXMqDEWRktCrFBvbO3j961v8ADzqeKdTYXLEqw27Sf+dqzAWypaBVBO0885JOeOKfsr99O1WNkZsLluF/V37fv/euRtvEhl3cwn+LfS507UmurdGRJSXyo/Q33+aj9JXtxq1kJkZWlB2Sr7N7/v3rS9QtY+s+j5NuHnVQQPOR2P8Apisa0K9PTHUhjuJAttdH0JgeynPDfsf6ZoGup3pkdiH0N2x8Hoyf+LfUbalrtwg2ukICxnPB9yKy31G9RpSNxU/fmjev363UssokZwzZIcEEH27fP9KDkBRt4ye9HdswKLEkbyCeadUY75z5ptQQC2MfPt7V2UkLhTycYocJPbi/sB2xXHYAZHviuA8Hnj+1NEGV/p8Hx5NW6kR+3iLShzhsjg+1FLW2aaVYowdznaBTVnCfpRUbeTgD3JqxaZbC1+v0xJcA8oxwAO2D96QsfcZoU1YETBos73foIWIXnZGu89uM481btJ6QCywy3kUlwHw+1n2bT7FcVzRdEv5Ll5J4DbwKwDLDwshPP6gc4+1WGzt9GjtReGa1tHGSituBB7Ed8mhHA5MbUH2k+49KGDCWcKCZgjAAEqODg/8AilTQrqH5W3u5nFmpaRUQ8sR9vHxTuk6bcdTxGICSGHfu/MyHarY9iRk/85qbqF9pnT7xiEvI9qoj3OcZx3OB4zWZqdfWvHf4R6jTsTgdxD6HqPUDieaea2txH6aIDsDqM96L6PpcGlWZs7eCSYMN5d1IijwMklvJ+BVW/wDXjNfrM0m5GP1ADPf4/wBqVLr4v0eBbhw3JXDluP35rOt11vaJg/JjJ0xGAx4+kN3OvsweKXVQkf6THbxiPI+5yc0CvepLHT4JPyM07Nn/AOV5mLMfbk9qpmstdQyyE917H3oVNdvcWqwzEYLb8HuD45qq1WW4Z3Jh/wCFX91ZpGmavc38Nu0KCZ1b6FJxt58Grr01pzXNwkB0yzguXLFrnd6hGfg9qyjpSw1GeeH0lYIpDbx2H+9b903pUkGWmuxJcumF9NMED96oKdS96op9Hv8Ah9Irq70WvI7hfTenLDTUjuJk9W4iX6TgAA/FGbSFomd3kJDchT/lqt6tr2ldOQ//AMRu5HnZScZ3OfgAVXLf8YNH3SwiK4hWEZP5g7cj4r0SajT6TAIwB+JOfriYB01+oBIyf37TSLy59ND6eM+x81lXXV/f3SSxWaLK7Bl2sjZUeTnsKO//ANQ9CnRIFmWV2+oZfgE+M0Cm67hd3gt7D8yWPBVSYyfYEjn70PV+L1uNobg94yYbR+H2I24ryPmYX1Dquoxs1ogaMRkq20+ap13dTA7WVtx5y2Tmth1Pp9tQubi6vnRLi6lMm3d2A/y5PbHH7UB/wO3v2nX0grR/pVR9THzWfp9TVV0OJu2UPYO5mBWaVwCGPsPFaf0PpFvqno28vpW0aJ/DjY4Mjf5mJHc/FSofw/SSeOAMqNIqthuDz4GfPxVy0bQFsI3t1csEJUHbzn4rRS83HAHExfEB9nq3Z5PWI3PaahpszGOQMhI2narcexz3H9aN2eox3EaYVI224LufPnA8fzp23FsjNGzIXQZaNpASM9sjxXWVpCfRht1j7b9mRn/WmVr28ieYZiRgxm5mtmBX8zHcTHO0A4waDW8djpuoPMJHZ3B3RxDChvfJqTddQ21l6sVnZtf3cR2k7BGmfbOKgW+qdSXokluLfSrWANzugMh+2SRQriGGJeksuSCMfX9IhOoNXg1FYpoGkglbaskagmM54yPb+1H7fVYoRLHNviIbcRIMlfcZ8+KET28WqMs1tZAqvDSISisf2+fAzQ/qPT7XRdOSW/1D8vDOdnpOd+5sc8d6EpNa+5kWP5rcKAfpBH4ldbBtSttMtZCbfYJpnU/rbJwD8DHb3NT9E6lS/toYZytxDAPU9Evgv8Zxwv8Aris91mwspHV9P1BLoHP0bSCo9uR/ao2jW9wlwGZ3Rc4IBwaW1KJYN5novDbBWgQcGaxb6nbmWVvyjRjPEasWYe+anRdWrpaSTRyixjQjeXyQP5dvFCtD13RtItojqJl9SQuN6qSxOOBwRgeT71X+sNQl1OxiFtmSyZ/q8Mrg8ZwcYI/rWTXpvWNp7m3qNWFpZtucSxdZ6lca4sU6ag1zCVR3i37lQjIWRR4yCRkd6qt16k9qsbyEwo2QpPAbABP3OB/KvaRcraIQYy0ax7XAbsOeAT4zzQ5J2WI28ku8yy5O0+PvWvXU6cMczxeqtS1/MQYz7Q3YmaS5jtbLIMo9LbGcs4PGKtugwaLa3cumXOsWsM8RE06sVECkEDYznu3PYcDnzms5umlSUS2skkLLwhRirfsRzzmh6Wcv5hI2CxZOfrcKB92PAojYBzK6aw1NuXuap1hptqChW4toUmAZJEcFXJ5BB9sVnnUE5s7Bo+XdnwWHxWxQWela1oNlZvb2yy28KKLdT6wTA+kqxA3eOa9qvQ9pc6cguNqyumPU2hW45zjzQFSq20kHrmeoGrsSsKw5M+YdSgu4gJZonVH/AEkim7C2LkgADd8VvHWvREWmaA08ENvLE4CSSSNyB4IHk5rO4tKsrGeB1PqS7iAF42/PzTrapUG33g6tO1p3iNaTaSiPczvHHt5Phvg/B7VOh1a3s7sxvKqCQ4VV7J8YotoHTOpdRXq2djEJXA3OznCxr8/FEtZ/C7VbKUetbRT7cHdEex79yBSFupUrtfqMnTlXDIcN8SAlxHcwHbtdG4LA8H4pWkXN7pl9FLbyzMigqoDj6c/B7ioTab/h9tJH6bRyj6lDOQY2+1dt7i4iRTKQZGPdBxilVby/VW0I9I1P8O9OveXvX75brSLYtd3bMz5MSttQe+7A5Pxmgk12voxRQ26J53q36V+3k5p6C0ur6y/NySSGG3IwMcBsd6gX6QwsE/MB2I3EA+T449qDZczkFo1Vp0qGEGJOidYyVmdSQMbSeamR3dp4WNRnCgd2NVlryGO5WAK5lf8AzZyNtSY3BUpGwyoORgZFVfdjJhkKngGX/pvWEvhNp9+P/lP0EnlfY596q3WXTlzZ3ZhWeJ4buQhTMMrESOCp8Djj+VQ4Lj+OJrR3O0gqxbGcf2rQkih6n0JbS4jLuFwGwMgd62PDNWzDy27ExvEtGB6x0ZhQhkJaGdTIUkKMMDsD/vmk3kUcUe4LsaNcZQ4Lr7Zq067olxb33ptbytLDCGMjZIkVT3z74PbvxQIlX2oIdynkg8lcefnzXpUbcMzzTLtbEYjcFAWRWUKFyeCPGPk/7Uv8lsjjZG3twuQO4z/epcVplU3AENHs+k/5s8/viuyKfSGMAAY96mcJa/wx1xLS/NhcPmOUEbQfvnj+VVf8XunzY6xK0UexLj61PfB84qPa3EljexzwsVy36gewAq89e6e/UXStvqsUbenbqD9Rzk45x8Dj28miody4gnG0z561YiW+LHb7cdv/AMqJn68DxTsrtLO+9VUjONvYj3pEaFjz3oDGMIOIplKrwAfim5DyR5xipBGQeO3vUSR9xJYYfnioU5kniJyshIJYADJ4qVaQh9uT9K9vGabgAmO1cDIBxnsTR3R9JN5cx2xLAYyzADP7eKDdZ/tEPRXk7jJGn2hiUXTwPMGO1ACRzn/gq7WUMtjbm4v0m06Z/r2KoYOMkchjgn780MsL6S0tPyyG7lnD7Fhji/8AbsfOcjnkZ4o1rNlqd5o7XckcURjkBnWONstxgHdk8cn2FKs20HE0EXJGYzFq+oarObbTmuSpO7DPlsfJ7KPtxVq0fp+30zGoajOt9fg5QZykbeO/6j/SqZYai2lRsgj2GVdrHHBHb96J6frBv5hbb2VTxu7nHvXmdc19uRnAm3QlaCFbrqy5kuYoxdMs6bgV77cUN1gJLE108rXTMMhh+kk8tnzSG0Q3OpSjLI+0jepzmiWiaPcJBd2JAmO3cDnI4/8AFAGysDb3DG3MpNzfiW5U2sXpqp+2OKk6Zdz299C20ennuT9R/wB6cvdKkhnwke3DZOfNOLp8lqIGucoSMqD4B/0p4uhXAgiGzzDOq2ktzFHtYEMC24+B35+1A9G0IavdR20E0Upc4GDnac+KstnCb2z9FJjHOgO1wu4AEY5odoGg61YansbS5E2guJXiyuc9wVH9KLoqNydzL1+tfTkcZE2np/pm40OwtxOvqKgBBcgAH7d6st5rMfTeitqtxGxmlAEaDjbnt9qzj/GdSZIIIL+4e5flDyojA7tg+P70f1XUdW1GKOJkiuVkCx3EoO0qAMEhOxzzwDWgyuMtX/L9Zk1atLnC2cfP6QXZ246k36jf28U+oOG+kLtATnaM+Dnz7ULv9Bj06VTPDHIJTukRRzbnHAz5z/pUyz/Nxa3LbpKfy2FUQuMhSMZy4HJxjA/aid7f2VreyQpcRptBnmMn6WPvk+w/vSltY8rDd/8AM20t2tlT6f6SoLDp9qJNQit5IGlfCmJs+oo47e9F9C1K2gtXWYvsU/wiEwGH/ST3qF/itjLKfycLBVbeGljXnnOB8VYY7COKztruVQ/qnAdcMFB8j+xGaz0Z93p7EfYqVGej1BWpaVe3+qQ3kZtobR4tixBcHdnlie3xUTVLCbRF3y2yvG4yHH1DH9qs+pTHR7hljkgkgaELsZc7QT7eM+9UzUtZt5tQnhXYIXQmOESnbGe/b34PHzQdRWNx3felqHYgY+7CnTerWWpwS2VwhUNiP1A2JBnjIz2PamOpNSk07UY9FtblJpiP4iRFlZR2xu9/PFVT/HLKylLwkmTcDlOP+Yp9eqY7qf8APXzNcbSFBVO4/wC7HPz8mn9FdwEYY+sQ8ToyhdBk/H1lh0yzFpbrAsYjAflQ+S7ecnz96Y1rVGvrkaNDNHFG59GWRjwSMfQvxk+PNDtH6nvOqL+xsNDiEV5M8sspKfTbRKSFB7ZJ4J+4GaZfVdT0+c2UkaWiRfQy4AnmPuxAJ59hWnvLHYv855V9MUQ2XZyev8yzWthaaNahXlT0kYhFQYeQ585zUpo7e6aE3SFucrCM4A/7vc/FV6O5usxyNGonbKqoO70x5PPn+1NdQyXMHTd5cCZ43mQRiQH6uTjj+Z5+aYZgozElQswUe8utvJI0qAlSVX6EA4T2P/PiqH+Ll3aTaVYW0QSeaSUtFKkgPpbcBsgd8g4+4osvXOmWekpLpqrcShhFHbsdrtjGSfYY7ftWQaml4+p3N+8JiMszSFc8LuYnFBe5cbQeZqaLQvu8xhgCFLOyMdiTJGpJ5ORwahI4eXfaSZZe8bHJ/Y+fsf505NrDiyVCAW4AKg4J+KAvM1skrq/pmXO1x3JzzSNVLMTmazVK3LQpqOqySYkTPIwSOwNSdM1GRI1eaf0wqEDvg5+BQSzZ3x6YDljhlPZhUw28jMqxs0bD/KeCPijbFTAEHaXZDU576P794Zn1P1rTEJQB+HJzuH3qKZ401GYNlkjQL9yTn+dQtYguYYYzIy7m7eCae0eIyjOxp5BmR1B4B8bj4FGDBxkTBspaptriGLW/t4I3uLxkjjzhVI5Jxn96f0zX9KvGZ7iyLpENz+pgK5zwO9Va9tnJLO4eVySQOcVHNnL6oVFOPmgtTu94xp9QtRHoB/H98Tc+jOq7eCL8xEkMcsbskURIX6SO37e1E9U/EbTbW7gTUrqN5i4PoJyI/wD7EV8+vFPO8Y9R3TOC+TyatOnWdrbyQrHGjXL4YLJ9ef27CsvUacopXzDtPOB/zPX0VJdiwrzPofUJ9A1TT4Rd2i3NhKy5Z13em3gk+KovW/4amKR9Q0ZbSWPGRbwqQcDyD2zUTSOtNV0u4jtjFbyR5Cyw4/UMcc9sVqmkzTdR2Ds9mkcCsAAg7eeP9T80bT3nU1+Ww9ftgfH1+Io9b6N94Pp9+f3zKj0H05J0xphlaOKbU7g75MZPpIBwvz5+5NFNR6hNlue8u4ImchjbsQMJjBx7n4opJbX1q0wd47VGH0YwR/P4qsS9M6h1DrXo3MkKWFudwMfPPv8Ac0E+ZU2Cpz8dD9/jLq1dhLuRiR7HTrDrGWSM2Qt4MZEhbJ48Djk5oVq34T3+nj8zYNFPAfq2Ou2Rcf0OK06SCx6ZtIDbQwkjKlpDgL88A+ah3Euo6zbq8kpFoBzJGv8A8h9lA5xQTWtWa25f4HQ/QThq3Zg6cL9ZjUy3VjmCQlAcgo2cHIxUIWKbtwBY7ePk1r2v6FYs43H+HMp3M31ZPtjGc+ao2t6FZ6SCy5RtuR9R8dh55NCdXrOD7TRquS0cSsNawrcKN0glZct9PAx80sQhMGSQDudv/O9SIJFuA0kYVlDY4blfg/NLSIEg5BB87Rkf+KozHow4Ue0Tb2y5UKFVe4GO/wC1Wfp7UTYXZSQhlIG1V57UKhhWU7IVkLY+rCg/T/p5pUq3RIQQFEB5LEZPyCKJU7IwcSlqB1KmWDrvpltY0ptU09mknCgFVkI9RQckMOxzWZS27207NsUbgMANuPIzWtdF64zg6dex7CcrndnIPGfvVJ6q6ebRbybexKACQNKRlUyQRx3xlT+9ev0WoV13D3nkddpyjbT7SvOSUMhJ2ow478ZP+9dmiDII9uV4Offjt+2aditlQuYlxuOQG7AClSIP1/U2M84/atGZ4g2aHEW0gk+TjtV+6Nm/xfpK+0nJLRo2AfK4+e1U17eQzY24UkAH34qz/hxP+R6hktS59KZOTns3tj3q1TerEravGZ855LOxCAf6V1Djk8E8GuqNkIOP3pO7ABHtmgtyYZRgT0smBxxz/Oogy7E988mlztkkZGQa5bxs77gDwasOBmR2cQjplqQgkCgFuTk9q0DoSxN5LMkbEIoGZFX6g3cftxVU0+EXCxryuTnBHIFaf0To6R6JOwUCOVyd0vAlXAA+wzn+dIK2+zJmkE2VgRWidO3Yhm23jT3UUmLrLOyOpPKcHBKgD9I7mrH036ljez2d9pgS0dcEOQQPfK84z7H2onpz29hbxQxFYG3BVVVx9RPIGf704NNa4LTXirKJWKgbdgPwCuc/c1fGOpIJOQZK1HpvRtatRbx28MJVdifSCNuew9v2wRVIv+g5tIke70+N5FXloO7oPcH/ADD+tX/TFMDXIURqokO1MkhF7d/5nPzRuKJbi2PrKRg/S+MY+ftQb6EvXaYam56TkdTINE1dZbr8vKFBcFQD/lpM2t3eiSvGqq53EcDnFXTq3oqKXUbe4soxFdN+ucnCvx9II7A4BPGfmqJrNlPpOqelqUY9VwCh8MP+okfNeau0Zqc8cCblFqWjI9/ae1S+/wASVbkworyZBP8A0jH9Kq0lpem9LiVzFgAIO1XJtTthbGzW1RyccgfVnyKFWZma6zCjAowATIyT3xz8VOk3FtoHc68qqZPGIe6J0C6tdQQzS7lmUF41OSo8A1tUNv8AlNO9RAF7KDnGBWe9J2dxcamL38mIsjaQBjn2+a0kMsk0UGdqRnMnAxn2Oa3yRTUUHBPA/nPM3MbrQx6Epf4gX76Y+l2FrGHvLpwfzQ+koo79s5z/ACpyBbhtHWeeW3tYlIM8r5YAA4IA9yeKi61FHrHWr3jiRIrNkiVlH0OACT9jyOBR+0t4LmJoXZwmC22Mc/t96FprXywHXtGLtHSUUsOezKvPdyWMdxNZqSL5hFCrlQ6qBy2PC8+5PPiorafFaWd1cXkgaI2zpKccBcc/v/4oYJhqOoM8sFxF6LemiXBYMoycZ/uQOP2FVv8AETqtt8el2V5iCA7pnib/AOR/+nI7gD9sn4q6nYCzckzKsU6m0JWMKOoN0HU44ryOzuppYoIm3ZUZJTPJHv8AtWjXnVelwbUs5IbmBI/4SElRGDjPb9ROKxW51hdPuVa2uJWj28O3cnyCPH7Vy11qa/UtKyxSf5dgxlfes5tM20snGZraTUNSFr1B49vpLd1V1df6hKZpJGcouwEHxVYSWWd2ZpJJHODjwtdjgF42DIzLwBg9jRxLaLS4YyY5N83zgHHbP71VVWsYPc2i+77vUiWelKYXNxNHGrDvIeD+9GrDRI5LNWsJo5kMo3sW7r9h5BqBFpk/VGrK3oKrvtjSOP8ATxxn9+9bDo/SendLaKlubeO5vLkjAbj1GHdj7Kv/ADvUgoQxJ4HZi1lpUgY5MD9JdOW2h2c1/ujjuLtDECM/SgOSf3P9qpF/K+j6tcy3MbTTiXETSjDSZPDEnsAMcf8A7Wh67dXWlH/+Hy24cDZuABIBHgfzqry2MNzaSNcwyNcytjGOMeTk96ztLrzUxf5/tL6jw9dSg3wcl+H1+KC1lV0i3maVCCiE8DnzgEnjyfihuraxedR3TadEPTt0kAjLDazBR3J9u5q7ab06+iwLMIIym3c2FKk5/wArHxQ5rCDUL1zbmG2JJVpEzn7DJ89qdPiDWEqBEavB6kIbOcSvX/Qd5HEtxYyN6uzcYnX9RAyQPaqxfz6vBEYLqy9Tn6TJwR8bh3rZOn7K302f/wB1f/mWc8vEjMcduT/z71L6pbSLsW/qW0UoQCJwCAQccKPYjGc+KoruoLMAQI2KlDbFzMFuSksZe0RYnCbSpP1A9s4Pf9qCrazs49VRIucEKef5d60/XLDQ0z9PpSklPV4cA+M+4+ao19BJbTFJm/iL/wAyKd0mp3jgfnM7xMvp8YHcZgnS0zsjCtkceOPFT2P+KSepEVjnQ5QZxuX2z70JcNJ9THk/PelRRzSTBADjHYc0dq88+8xa9W4OHOV+I7cTy3eoJJK7yEHkHxjxRnTesdJ0DTJImsJJmc5eVSuWP2Peiek9I2c2mvdfnHt5ZVKkJyAPOQeeceKqOq6Pb2eUW7S6EflUPHfue1FrGMH2hxZXqGw566hX/GLDVoWlt5oo2fOFZfTZf27GobssKbhOJC44BBOKBeggj27MBh/OnhJJbRfQSF8DGRUsoPUPTokrbceYbsopGb+LuYR8lVXgc+SKuOnywohke3RFK7QgY5U+9AOjlS9QwvJL6MkqiWGNSd+MYJHYjnzR7XdUvRrTWWnWyzwSA4uEcGFn8FVxuxjgqfI4OKQ1OmZ+Zu0akLhQPylx6c0r/FLB7uGJJ1hLBUUrjxzkf2PNaZ0f1JbaZbjS7hZFkMpCEpgHIyST7VkvSfUQ04ykvG0EgCyKPpznjIA7+M/FGgJdT1eOOO5T6THMyRqeW74JJzUaOxKSLU+91idq6jcDW/Xc0vqK6vGgaG3tUcNyWOcYz/ao2h2c2n+nbrIZpZSJGYjAz5H8qJ2S3Oo3G2J82iR7Wf8AzMx9v96LXNmlra4SPex5J8n7nvWzfo11J80diYK3mpfKPvA00V3Nb+lNDbMA5Y+tggr3wAO1D1ttUliaW5eI4fCW8ZAWIePv44qI2tXFtfzWxtLuUxpudVXGM9v6eaJes5IlkGC8eBGOM5+f715x9jMVJORx++OY+FdB0OYE1y8juAwlX15EZlwmQoIAJBz9u1ZD1v1SBKw/MSsWywBAAye2MfGK1zqi5sWtSgx6jfUqvHgFsdySeBWAdfNb/m8IQMd/Bz54oVZ8y7y25+cf0mnpyEq3AYkbpzX5odURuGhdtsiH9LA/7VeLSe21ISAPtdHxsQ5yB5+aziOzlhhhKY3Om8f9oNctdVnsbgssjKUPccc01qNOLTlPaTRft7mp2eozaa5SGT02kUqJdo7Hvz716/eSFkKTesCuANxbj5+eKo1p1ab2YxMSwI+qrFFqUs6BVIOxl2sByB9j3rOspdBtaPKyMcrJlvfyWusQTlocJhyqd8ec1dOvLSHUNGttZIb+GpRmUZJyMA48+KzoLK07O+wjsMjxWnaKU13pKaxBDsUYKB9WSFI/n2rV8LtwTXMrxOrKh/iZrGAzAZONv1EHIB+9daMruVyc9zj/AJ44pUDf+5fcGQsCWAYZzz8cU5MgBY/Iz/zzXqVbcMzzBGDie9NI7d5XyCAeMU1087Wetabds7iRpfT9NcBdjf5ie9dvJFZY485CjJU01ZuH1CzlY42TKTjjPP8AvUJ97MmwemYlIB6Chc4PPNM9lCge5FSpcGNWBJznkjHmmQM+DzUSccSNKOScVK06HLDuSeQPbmmZV4P+tE9KiIILZ/SNv2ql74SXpXLw5ZwGVxGiEy4JCVsFtLplvoFjPqE0S2yqjAs23cVHYJzuPx8VQehtLh1TUh6v1RREM4B5P/j7e9GtW6f1mTVZruaPfDG4EKQr6jCIHgIOwIHv80hWWRC4GczTYBmCk9Q9pepahfag93AwsdNfcIA6hnuO5/znOTz24FG9EN7cXRg1BpWbDBZA/wBP1Y+nAO1SKo2lXeoXlylpawXoWOZSPUz9IBPJ+R8VomtzQ6X0+1lHIEvLmPDR5IeXJwAPOSf6UFbCQXb2h2QAhR7yLNrl9Fqp0fSBZqsbBXnfEueMnP2Pehs+sXGnTeqdTlmukcqQGPpsPt7VFuLqLQOnWtNji/vChctGoVIx3A8g58+arenQy6rqC20DndKfPgVl3WWuww3Px8fSaNNdYBJHH95sOla7/jOlRpMAcoC2ewb59u1Q+oenYNbtBE8UszKf4cqfqjY98e61N6P6UuxbR2xJeWbDM8pwFGAOQPjsP61f9O6V0+GLJM8zBs5kc4BHsBwK20rexAjjJmLbqEpfchnzlqHSGr2F3Gi2c0qE/S6Dv5OfajPTvSl7datuFo8MKAbt4z6je+fFfQbaWkz/AMXaQB9KilR6TBCd0caqffFdp/DBW+6B1PixsXbiVuw02LS7JTKuHYYRB+pjUPXr9dBtyvpK11MpKx5xt+Sf+Yo/q7GwmiuBbyTOCAuwZPz9hVU6g0bVG1dtS3GWzch1Cguyccgj2oWp9dhB/wBv7zK6RQACfeVvSoruO0tIGuWKku0jE4dm3EgAnx3Bqw6bJAsexEKpuwQnz9vHvVfluVu75obWMyLb8s/Yb/8ApB9ufFRdQ1yTSTDB9IlZHZ1RcIrcAA/AH7n96ALFr5PQmqazZwOzB3Xsb9Pq3+GerG1yAAyk/wAKMZym7zk9znOBWJaysjyEtCR74Nadr+q3mszeo5cO/wClR3AxjsOB2oLc9KvZSTRXuIZoxuETjLHtgf1zSa6keYXHXtGTp8VhfeUOz0ufU50RvpjRWdz2wFGT/pT0FnJOyRohDHARseTV30bogavdxQSERJNIQd/ZsAZC47tjnBGMea0mP8NendHeO6iup5p8koJACrN7gDt/zvTLatNu72mJqNHY9mBMy0i8utNiaw1DTJQ8aN6kTzlN7cY2kAkMfftipkWmXV8ynUGy4H0xrzsBPA4FXHWei5YrGOSK5UJNIZnY49WQg+Se4/l2qAsUilbWK4MUw7kAqxH+tZGt1m7iuaeh0jVqTj+sO9B6RY2+pxs0y/mBESqNjtnBwPetC10WkViLhlUyRRlFHYkE5IB8VnOlaTfQlLiOXe4bPqKjZH71Yv8A1DJCPS1FFlA4LR9/3Wk6PEE8k6ez395a3TsbBYPb2lfMwl1Jbp7Rcx5IVl4A8A+9M32pmCf8yYjG0j4Uxpvw2DgfHNXBLfTdSVGhniEG4FlJwM/Oexqo9Ua3Z6ZcyW1h6pEWfUT0Qwkbw645AwOPBzTOi8MsLhs5SdrfEkrrIxhsYEE3GpS2j2seoXFxcMc/QZDuYe39znFduE0+U/nRZtHeRtshi2ZVVI75J7n5qqC/e/1aORHZHjUsmcg+Pjv/AL0ft9O1DVZN59XcvZufq+/vTeuvFVuV4OJXweovpt1h7McueppLW2j0xZY43KcxwEgqPOR5zxk/tQqwsXsmmuNUeaZ8szKn6dx5ABHgZ8VKtOjlOoTXc2I5YozliCSeP6DtUjVNPWwe3tTctI7ruKbSoQHnz5pZ7dyejo4zNRUCnnvnqUnrLWYrW2W1tGUSyjLr3IWqiupyOw9X69qhR8gdgaf6t9KPVpWt2Ejf5ueAaDwsGcH271vaPTqlIxPI+J6l3tIJ4hj1J7hxsCoSM9gMCp0D/l4/SQs0kg+pwOTx2HxQ61lCK20Es/01MvrxY1t1RgG9QZI7gAHij4mUq7jiG21GWC0jt0cBIzhsfNCdQuxLFtUNuOADkDihM17JyGZj+9LtLhpJVVskMfftVGzjMJp68uOZJayLbW7ZAySOw96sel/hprmq6Z/icUUUdqRuRpmx6q+49h81Yfw66Fj1lhqGpRPHYxgsEYH+MQeMn/p/vW1TpF/gEquscMe0JEGOMKPYViarxIoxSrsT1YqAI3CYFoTzdM6iFv4WAtwTGucK79wdw/UPnt8VJu3E0d3qcFutpaKVRtpLDJ5PJ/52qxdRJFZW000yiZQ+NgXeCD55oFp1utzYbopJbq2RWaO324ILHu3wO/ntV69Ub0Hm8RvyRWc18yDp8sU8uUDDaMkYPJxWh/hrG02qSbOJWj/Ww5XJwCf3qkxb0zCIpgm3GcY5PerR0hew6Jqkc1w7RoRy+cY9s/FCqZRcpPAzC3KTUwHeJu+hpHpqiwW49ZoVzNIcAZ7UUuHQp9RHaspf8Q4hF6enozTg7CGjOGJOSAPJo/da3ql9axW1rEkF3LxmU5CfsO5+K9To9XVsNac4/eJ5XU6KzcGb3/eYvU75bC+uPTjMsskeVRUyWHYD/nvSVuRp0EdxcRuZwB/CRc7fvjNRnsXhviLtxNcGJWcrGQEXkAA/Jyf5VX+rNei0y1azthtkl/UdgPHbOc8n5rz+qtKWM56/5mrRSLAqLK/+IuszXUVwxu43mTgKgAC55IHv7Z+Kwe9upry5xcOWctVk6i152v5okcsFyuAeKqMtxsm3scknPNF0FBALsOTzGtQQg2A8CW25vFsrTGQWVFRR3NU+9vmZjtY5rl1qD3Lnc3I9qggmR/pOee5rQo0+3lpnWW+whPQ52W4ViSSTitCtdgtHEpYb12nJz3+aomjxiGRXbjHkc5+Ks1vfpbBDcOwUvhSTkZJ7Unrl3n0x/RuVHMs9pGkRAwchf0kZH7+9aV0Jcs1tu9UesHIYEjAXH2/5issZFljRFigZQRjcSACOR2q4dEaj+W1wLvZd6jA/y5Hc/wBaQ0bbLwfmN6xd9RED9WpJaa9NuOJS4ZgDkEOSc/8AioguUSN5Wf6VOMn+XFWX8RLdYNVlZQyb41lT6uCc4BwO2B4/3rPtVuGjjigQ5/zHb/SvU0Mdu2eUuX1ZhMzieJpMHLMAo+Kf09CLu2Ayx9ZQDjznvUGMMI1RSMR7V48nuT/Wi+hxG4v7WMeZlyAPnOKZHYgm+6Zis8bbnBIb6jjA4+1RVXB57DzRO8t/TupBhkyf09wPtUEphiDjvmhvw0tXysiuvPPnii2kowYhxyOMk0MmXv3oppEsYJJfDMQMec47UDUZ2cQ2nHrmrfhlBHmVicMitz8HHGe/zVstOrtPvdSGmCKeaWUsu5l2gY4Lbe4XwCe/NUPoD1fzoiLYDnLeD7D/AJ8fNaNDp2k6O7ygqLjIL7ABjI7sf2odTEoMRuwAOcw/aW8NswljiA+nuBnPzSb6w0+bW7AyWokcD1Cwyrrlu4I7+2PHnxUHT55rtmnY3EtqSCFcAAY7YGAee/Ne1Dqi6nSZNPiVmiOA4YnZ75AHtkYz88V1jLt5nIrbuJXPxMimfUcGKJIrMBGfI3HIzzyTgcChfRf5db/eFikk/TCQP0k5z/QHv2qN1VBcX8iWV2tvAzMZDh95TLE88k5+CSaL9BWkdnvt4trncAXUc+5+wH9c1ioQ1+495mvytO36TZ+lvTjPruztNsCLGAQAPf5q2RSqx9NRgiqPpV9c21wjCH+Bt+vZ+rjzz3ol/wCr7C0ums7SF5LkKWkTv6Qxn6j2H271tV6nyyd/Az+8Tz1+maw+kZljupra0X1rl0UKcgscYoXb9aaJfSvBb3oaRP1AKeP96oHUXUL6mmZJd03bahJRc+B8/P3qnHWGtZtlyNgYYEw4dP3HNY9//wAiY27aFBX5+Y/p/Aw1ebDzN7aaDU7b6J94BzuC1Gt3e0mMEm1k25Yk9v8AxVT6P1CT0kfczqwGZMjEh9+PNTde1lbC8YpZySSNGSG3EA/A8Z+K17LAKhqD3M1aSLDR7Qb1hd6TaRm805oo5g5D5GFkPfbnway6FI7iNr26kX9TkoHw0pPcE9/I/rUfV7q7N+wdTG8zFg2SMkcnk9vFRLzU3maNBtgtreEAn1MPIxP1ceee3sO9ebsusu5YAfQdT1OnoWlQAcwzov5U6pbf+3a4hZsMrMFVX8fcCj3XdqLPQ1i0fRr241W6csLqFFZE/wDsWBP9vvQXpKxl1PVUESuLZQGdjwT5/uBWgywrbsrSemXLM2xufs38qY0pCUFrAMQOq5sGDzKdoei3Oj6QNQ1Ig6h6bJgKFCg92bwOMDj5r1trEmoXotbb0Lhg2PUQkhgPYnkjzUjrO4gvd6eooj7OwbJbPjbS+hNOjgV5I7YtI3C58j4FZBZXyBxk/viM52Vbz3DMg9Jo5bwtstI9w/NEbGwOwIoFBrEHUWquj2Yjj3YR0HY+Oe3ufc0317/ikimG7QsgbEZAwo9/9Ki9J6TPpka6lcWrqQBsK849yM8fahsVCEdf3k1ABN5PPtLbPoN3py+u13J6DjnDHt7EUIvtKY3IZHcsBzkjJ9vHNcu9S1fWNSjhmngt7G3IbczspYedx7nn2o7Heabqd36c2pC4QBUCkbFTvyB/zvV10iWnKnHxmCFjpy/PziUrX77UY1EcJjt4W+iVJF+lgeNxwMYHt4780EGsWTpmeeRz6fptJg5AHJB28n4/rVo13U7XTru4ihkaW1BG0S/UCD7ecUB0/StK1l5hm1spskj8uTGHX2I7ZH9ad0utfTDa44Ez9f4UNR/EQ9z3TmgW2u6tHqCyhLWOMqnJzIfv4GfJrTX0+ylsDp+BFcKm4FPAHzWbv0yenwrWcVzKhYD1Yn3bF/6seftRTTeppvVjiumkZVBXdjggecd/51TV6irUk2Ac9fv4jmn0TV1KiN1HdSsL7TN4gQ5ZcqwXn5Of5VQry+vLwyXtzI/qcoGkPPt5rRrrW/zKmZyMKPpQ1lmu6gjKw2q4EhO0cAZ9z/oKT0K7mKD843a7BPV3M61QNFfyZOVckge9NRwlyD70fFol05aTknuxHn4+KfTprfMrpIShGFXGORXrRqlUBT3PJajSFmLL7wKkxixhCDjj4+afFvJOBJhi4O4YNFT09L6ytI8UUC/q3d//ADRWy0KK8gNzZThxA2ZoiOQPGM8kfPvVG1C/7ZSnSEPk9Snvp99KRst3bPAAGc471pvSX4fSac8aakUdrhVmeHAJgA7DP/URnI7VY+g+loLqa01RkjR4A52FsENjjcP5kGrLoOgm7v7m8SdHhkkxuA4bnuM+KS8R1LLpsL23U1dFpq0t8w9CTbLT7md9scjRwJgJEnAAxwc/zpeqSAWVwIyzpjBZRnkHnnx+1T9SvBoltLasqxu5IXYQxCDgEn3bvjxmoN2gXQXF5OTJJEBHEn+bnvj/AFNecro3Z3HoTVVySH9ieJTrOeP8y0UkyvG36Q54dfYE+fio0EGnw68DaKba5YbFQn6ZP+34PxQm8a1d3gikkglBOYyMgf8Adjxj3ojcdJ32uWAnjkBuoSHSSI/5h2zT9VY2jPRhLztJMlazqF1phMkNpaySAEFZ0yA3jI70Am6kaaFRDEV5YFO31E8k55NWG91eL0Et9WRfzGNrOU7H71UNR0wJdJJbEhWOVOfpA9xXUBTwwkkNtB95dPw9vIG1c2d2YoWdcwsMAhvcZ+K063hbTrdpY3Rpogx9NRgBSfHzWQdB6Dd3uorOkXqGHhSO4bvnnj+da1F6dgsrXqGK6dSxUOT9HbPzWh4feUs2KOM8n2/7mZ4igPOefiVjUPxASG4uZEtnLFwVQknsCACRwAe9Zl1f1Zc3081xKFQsNoA/yAeKsvXnTupXZW70yA/l2Td68ZJZmJJAx9qyK+mvwzw3sMm+M4ZHBDKfY1Y1PZYQ7ZAMZosrWvcg5xBtwzzPI+SC+ct7ULuRvXg5PjPipkpuGUqVYKOdvfFLttKeUg5PPzWurKgyZnWbrDxBcQ+jbyfBPeiWnafK4AJ3MTxgd6LWnTMjS5WN2I5KqOSKLaPatZahHJLGkqI/1RMv6l7Ec+e9Ds1aHgGcmlYSFY6T64K7sY7Bc/UR/ajVvYrCqlo3OPGfP2ovqNrp1tbrJpXqJK7er/FwfTG39OP/ALZ75zxihUctzBGFBDMeSR3NZ99nOAcxyhWAziToJML6aqTk5yxyP96L6LMIL2GRSWZHDEqDyfjvVb09Z0lQykEgkb1XH/OKOaUbie8jj2tEvrKvDA71yPq7cfak8YcYjgbKcy1/iTKyXFldKoIltW5DcPjnP2ArOFtyxFwwOScgAZ/atF/EiR4rS0jDqfRtmQDblzkgc8Yx2/nVOEASKMycnAP7/H869XpemP1nlNSfUBI4Ux7F5Lb8kfAHvVj6QRZdQhdimYmaTn9PAP8ATNAptoYtjgZO40W0uSTTOndQvxKgcQBFVlyfq74pmvl4C3iuUPrzRW03XJnZHIYgq2QBjHgY7VUZkw428g8Vun4tdOyzWkWowq22Mkcjkg/NYpLEcMDjcp7jsajUKQcztM2RiDZU43Y4zRHRIhHdF1U7ZVGBUWRAV/al6PMYrsKckMcc/wCWlLsms4jdWA4zNB6TkaPVoFjLDLgkew55JrUls7WPaNtvJM4HYktjyTjiso6dYRajBtVSrHaXJORnwPetU3XACx21uAu0bpSRwfP2x+9KaZvQZoXL6hJV1aveTQwZn9PaSVQlUXxkgdz3rsGmSmzez0y5SxDjbuUDcF84J8kZoVrYOo6etkdS/LWxlBcW6DdMQeFB78H280/oi3N9bhTJIihiqtu5BU4zn3rmcbsASyp6c5kWfpk2HqNpl9bnUX/U08fqlQeSQPDH3xVm6J6Zk02zMc0qyTFsvKU2/tjPjBqTp+j2WgaXNfSRehbwlpLiQqWeTwMc5JJIpGr66txp4WW0ks7DtIoZS0hHgsvBB44B5/uvc1elTzXHPsJdS9x2L+cJyapLdW076ejxWUWUN2CA0vwnsM+e58YrP9f1+60+NhZZwpz6RbG79z3/AHpxvxF34sZAotE4A7BR+1B9YnsdQRZrX8wu8AsWckn32+ABxxWBqNRZqHV7OviaemoFWRiR5m1m4j/Owq8qZBdckY5847EVOd7DVlVbtpEnt24f9Pqr/wBJ+R71Ej6lfQWVyX9N1X6SMgj9u5qwyWWk9WaU/wCUbbdMOVU4ZPn5FVwAAcYk2MwPqlu6efR9PjikimeNSOOCwP3x5qza8GfSmlhhMzhcgKBk/wA6zPoyPUbYz2996aS2/EbjBWQZ/vWkxavFJGLaKSKWXb/kbIr1mjuW+k15HM81rqjXaLBzMV6jspo7tjG8gRmDFtgzQS3sGmu40mmBklbl24H747cVa/xH0rWJdftZ5IWa0CsWkRSyrwc78c44GAeM1WZtTeGaKH0ZrOOFWdAYmXJIwD258/zrHo8OKem1uBGn8YbO2uskzVum59Ps9LUW8e+aNfqLfTuYjNDNW1mJCZGnga5IcBAe5IA585Ge1VforV7y5jmiisbmV3Yqu7aoQYBOf3Pen7mz1trp7ZwJVuW3FoFyvB4X3JHc034gifZ8LzBaEX26nddwBzHVuLTYhu0JmkYYVeEjHnP3+9W+w1FIUhWyb1Zcbo0UfSD88c0JtukHv4ZIfzJDjCygRt9PHfd5HPirBGlh0XpytMrXM5OF4GAfHGeP615xdHaBvI2gdn9+829RYj4VeT8SL6GpXyY1JXmmVi+HUfUfAPwPin5biS3s2M080a4O4BBwvsPH2p/SuoJdbukWMGCFcep9P1Px4+/vRO71u2ki9K309ZZI39NlwDs9u/f71ZaUsBYOc/3/ACibM4YKV/xKbLqUUForl0nTGFjkGxl+ARySM/ag+qXV3bx7bS2lDBsblxwe4JBHejl/pWm6HePeaksUlvKOAFZyj98AChtzrYsGt7iO3gWCQlo4xySozyVI4z7/ABRXpsVA7cEfnH62XPoGcyna8Z7KyaW53CVxyap+n6tcfmfoLABuMeatvX3UD9RiGKOL044gQV7Zz3NVfT9J2201yUOEHBz296PplUVEt2ZdrGyM8S7aZ1Nc2lt6W5sheGBwQajXevW944WUCOTsZBwT98VT5taWztHy+ZGHfPYUO0q7uNRuGUNyeVBPJqE8O7s6kHVKpxLrfX08aenyVccHxihlv0vqWo3scpR/yw+suBtUj4z3orFp811aWsIR3eFSrknGDknFXrpMzW+miG9t0RI/pRjyWHyKLQEVyo4ieptJXIlVsulorthsVozG3CY4JHntRKHpaOAANASQex/vVzgk06El94RWySScAft4rvpWsmJ4L2OcE8AODj+VM7BjgzLZmz1KvL0vZTDbcRIVT3Gar93pcOk6g1tYwLukGTxlR8eT+xq7dR6xZ6ValpiGc5wiDNBOkoHvtSTUGjeKWd8jcOyj5pO+3aQg9ziM6dDjcYT0Gyi03QLp5n3SXB9EbM5VyckfsOMdqK2BWyl2DfI5UFITwFP/AFGn9btj+YtbVJNywoHKg8kt7+3/AJqJPqtpo9k11dAi7WQ/wz8cADzj3rO8QfdeKyeFGPxP6zRoX+HkD70cu/y0EB1W8nLNlvTTd9We2TWb9QdUXV7d5SQ+27d7eKmXuqDWJmIcoWySvj7UEuNDncM0f19+ByajTUjO5x/KOrhOCeYNeSXULk+uDIW7nPNXjpKabREVi7upUIV3cr7GqBNaalYXZdlAhwNo2nOfPNGLW9kUEMWweWwe/wAVoWZAG08QTL5gxNMuLHSOqbQ3MvpoR9LuPpaNh4Pvz/OqrJ02bOcRPcNJaB9zFeXCk9wDUbS7m5ldsTmG2f8AWf8Aq/3ohcyJMsYSZJfSAVmEn1HHuePHtSr2MWxB11lOAZb+m92nW6wRTGS1cn0po/ocZ8svg/zo9eabdqFukLuwBU+qwLOPvjP7VQujdeupNVksFeCVCrNiQZz+/uPINagdRaaKz9WJo5HO3bwR/wA9q06gDUQWIx1+fzMrUblt6BzK51Brl306sUraPLqNrMP4jRqoaFR/1DPI78+KyXX3ttd1m7vYLQ2izNkblAzxjPtW+avpa3CklU4XauF+oEnwap2sfhokcNzd/nZ3u9hfbJICrAeBkcCp1CajcUxwOYTRXadRk8EzHH6aQnfhW3HlvanLXSEkcRwxEsjEfWu3HyPejMZZ0WSRGiJJAA+D2/0qx9KaQdRBYQTMhxHINqkqe4zn7d6TWy1zs95ruiINxlesunmICPC+W7Zk8efmoWtaOthslDJGoOB9WQSPFaTIEsluYrO3AZPoNyzbthPgHt+9Y51pfyx3zwer68RYZdV/SarQjvbtzK7l2ljCMapIDwSxB/SfHwabRI5Zceo7EcNg/pqDpcm9AoIbx+qj0SFYyxA3kAcCr2eg4MlMMIPtY2k4CumWOC4A/pRzp5Cmt2jMX2bxnI8544xUaJZFjYNy4ONyjkA/ftRzpSy/O63Ci7yoVmA3dsef5mrUsWtAHzK3AKhJkn8UN13q1pApwscSbgDweSQD8ZI7+1Vy62o6BWyu3JwO47/7UU6hu5NT6qdnAKR/SMKVBIyMn9h/T5ofcgSXB7hckYx3r12lI8vd8zyN4/iY+IJkVvSiQr9ch2gZ/wCeKk9aXo07p+101VDzSf8AuZjg7lH+XGMY8VKsbRbrVFU7gkX6toz8n+lUP8QOoEvNQnlWV1jP0rGw8DtTNQ4Ji155CzdNKu7bq7pE+sFMoj9GUSc7SO547VhPUOlf4VqU0DL9Ktw4/SwPYir707qsfSPVc1g0rHTblsIR2+o9yfij/wCJfSa6rZDUbUByi5ZgOWT7UZh5iQCk1vMHkh2sVI4zxTEB9G4GSoC88/eis9qQrxMMOh45zkUKvYDs3VmsO1M1ARwwlxsJ9rwsGBdXUhc/qPxWoHUN+lmV7hotyZdYV+piRwM+P2rJ+n7lbiCIuDvQAcAZBHtWgdOXkl1J+VZmjjALuxOXkOOAKya22ua/mbGN6B5Y9MsTP6ESRmJWwW3Z3dvP86vOj6fa2sLTSbY7eBSzORgBR5oR0tZbFEki7HfBIc7sfv71D6w15ru+fRo2EdjaEPcSAcyPj9OPYf3+1M22rpqja0AFa+zy1km51uTqcKGgFnpETFwZOWmYZ2nHx3x796qXUuqveE28TAQoMKCfHzQnqTq5nCRWjNGkY2qgORiqzJqUl0wKb/VJ4Hg/evOBX1T+bd/KaLAUgKnE5qkEtoHliYyHuwHNC4urJoysUbSLwV5PbPf9qsdvDNsczIAv8+Krp6dW6vHInggUH6nfOB+w5NaSJX04g0tc9GWGy0e51y1W5sg84U4ZmHGcdsUX0PQ9WtbmM20To+SHyeDmhHSGvNoEk0Mrq0Eq/UAe2O2Kslt1DCvq3kV2yBSNkXJP7/FZmp3A7R1GlLGSUj1TRb5r65lKKD/8e/AY+4/1q76XrkaRLd29vFtchT6YP1Z8kY481XsR67arJMqndzsVuQfcZqfpF5Do+62K8fqABxzjz8V3h3iIou2scA/sQGq0/nV9ciXa39PV4lmU8H2Pf4qJqvTNjrVtLFcQK7qrCPI2sD8GoNjqIiv4mV2jSdOYxymR7e1WeSSOJEulXcDw2O/PmvU27LU8wde/6zzgD0vtHftMg6euI9ClkskhMl68himjIIKYOCc+3NW/8rb2sMl3LJIg2/piyWVf+hceTVe0FbnVdf1jUZzFGnqMxZxzEB25+Bxjzmj7z3CSkxxySQAkCVlA2nABIXuRntxzWfp//GD7e02rj6ue/eDtc6om0mzItzIlyduYSv8AEjU5wSOcE/uaC6Hp+s9Q3SvemVYwvLXBPb++TVq1CHTIdKFxcKFiXKNI3BJzgsMefFVrV+obm0RLbS4zbxyxLIWWTMjK3Of5DFL6upG/8jHHwIxp2OMVjn5l/wBL0+1t0ndJQVt1w+3nPFB4dZht7+5VpIVikO8s36sc+fHig/SOvRxaNc292VjDMzEu4DP24A81WNf1M3twyW0ZWNX3Kh54+fes1bDUyFQBL1aUszhjmW/VfxBsrVnRLGKYMQglaQknjnNZxqGuXN/qUtwUJjXsnACoOAP5YqI+m3M0hIDAJnnHb5pEsS6dakSgq78OW4yKNZe1vDHP0jAqSkekcwbdXzXV+ZCSAx/TjgVA1rqBIbY2luGVSeT7iht9qr7gQRtBOB2yM0BvLl3JY5Y1qafRgkFpmX346j0sxmly7ZJ7A0b6as3u71Y4ky2C3fBGO+KqMU7XLlVbHP8AlPNW/Ro2ihLSsAgByDypB4xWjZRxtMyjr1B+s0nTraWyhRJLCYOwyp3Zzg91IOD96OPZXF4UU3txGO4TOMfvQ3ou5u7i3QXUqQR5/h26riT3BIAwqj2455NSbjXDaXUkFvcG6U92mGzDdiPn+lea1ek2tlH4m5p/WuWGDHn0XT4lf8xNI8hOCXbtUJLK2RUitJDalGJ3L3bPvUvWuprEXJFhYvKCmN0rHBIHLfeqk/U5mkjZFz9WcZ4xSX2awMdrZjSCtx3zLU+nGZk/MXP5k8AAsOBRG1nuLO9t5nVYokfDD/s8n2qu2ers8QUL9fcnz9jUq6vRcQpGBMeB9LDgn248UqEtVwx9jLCgGXvqbqzTLS0RbZ4HvFUpvBBJyPf4/wBax/qXqc3czCWcsx75Pc0Vvrd548FQXIx9IxjwB9qr970y7qWdgX4LEcfvWturtt81+JNdXkptTmQ015YwVVlDDyBmrLovUMFxAVZx6gHg8GqlqGhtAgIBQYB3MMj+lBnSW2Dem6yEH/IabWiuwZUxex26YS46xrsgZkjkJB7YprSYzLEWMignkA+aa6V0mzkt5LzWDLLvcRpGisdny2Owqx3PSUm0xWETxqyjDFjxnyCa46ZQu1TKnU7eMYkJbh4lKSsRjjHigl/qpspcRSFy5x75qxQdImNwl5IzOOSC+QPjFSoOg7O7Ekyz27MwO18/UM+4966rSAHLGDfWAdQD0x1O9lrkE8eVJO1ye5HzW9aLI2oXdncNGVX0h35474OO3JrMLP8ADdA8bupT8sMu5UDcPc/NatoEMNlpsbidMAcMDkUzTRVa20N1g9/Ez9XqGA3be+IrWerUs5jbmCRH3YV5AAje4FVDqH8X/SjFtYae9xKh2lkYemB5zkZIqH+J3VemXludNt42ubp+RJFKAIx7t/bFUC2KjahAJJ5RMFv+D70rqNRctrHfkGOaPQ1NUGZcGTbL17qZp5fTj9RzIY0TCrk5wB4q/aTpf/8ACmkinkV+0gX9OO+Tg4xiqZYLPHcxekxVgwYEDnOeB/OtZjs7UWMc7x26pGPUkP6VDd8HA9yeKW09XnbmMd1NhQACU/qy6a10OGFbrasgLCFcYA+SPP8AOsXvnnkvpN670P2yau/Weo3mr3UszfUrcDaMYFUazgne8b1d55A244FMabHLzrRtQJ7wna+lAY1CqACCuT/WrBHOrKpRkIxgKBkk/ahCWsdrc2807q0SkGSMrnYM++P6VYItS0zTWa4hu7YxzsCMNlwV5wAOeftVhpxf6szO1HiDaU7NmT7RuPdIryrDIBkBiF7eBn96sXR1xHbNd3r5X8rETxwyse3zz2qBpnU1jmUR2t0+5/pVYginz3bHc89qe1DT1trNbtC0ZuhvISUskYz2ye7Fu9SNOlTbkOSJWrXXXgramB8wXFKJL24mYsXYkMf7ikyP9LS4BIHjyaXawmKLYRk9yRXFjW4uljYj0ojukJPGfavS1phVrExWfJNhjF5dnQtClfLi5vMjdnBA+Pj71jesXJvbsW4UqQcZzkEVcOu9fSa7kdNpEYMceDkYBrPHmNvA87YEkn0p8Z7mm+hgRIeo5M+gesNPXVdKVreFY3tQWjx3I8j/AFor+H3U8eu6adNvbg+vBgfUudw9zUSO/ggkxcJtDcouCTj3xVM1q3n6U1uLVbJf4Mx3Becd+VNDocqeYxfWGGRHuvul5dEv3uYomeB2ypHZc91qnXNrvQOn6W5H+1bzp+o6b13oHomNCSuDHkAxN5PzWSdQaLJ0/eSQT7jEx4YDjHg1Ooqz6lldNdj0tAGgzflriS2YlS/KnOP2rQujLtLXVoRO7OkpKglexPA/vWd31s9u6yxqCR9SnwasmlTSvaK8e4bsEMDgqf8AesHVLscWCb2lfcprM3vSb6KzeRIyJNv1Me2ff+lULrnRZZLm41fTZpcXDtJJEwwi8ZJB/wBPc1M0rqIXUNshkCyKCrLjhjx/ekaobq5jEBRLuWRiCJTkbeOTjsTjjHb+tEtdLq8YyJelHqfPUyuZ5vUDMGGDk1PtboTPGGOMDAOPFWO/6Vv7lUAsYYNv0qIk2+p7kknt/WoUXRd+smHEUIyWxy7AeOB5pM0tjgRksjdmJN5c5CRNG2ePT7Gg/UFlcpFJJE5BBBkQe/ii0uiazaSRTvGyQsAEjYAPkE/Vgc4+9PXrzlpC9sc+mFfKkqD4yfFLnchBIkrXk+kzOYLi4Xczh2yex5xzVu6augHWNl9TeQAO+SfFBZ4pIrnEW36TuyRSbG4uln2sxUZzxxmm7gtqTkypwZq7SwrAWsrt5hbJyjDB5POPiu2etW96jetJ9Xy36f5VQYr+5W5aYuV3DsowB+1N6jrMMSsYeHcYkcdj8D/esY+H72wI6Lwo5mgab1B+e1aK1WRgsY3epnBYZ7fPNbdpqsNGRnyf4QJI+1fO34aQ3E876i9o0owVWQcgHPtX0voqo+nQjYVUoOD9q3/DagN1A+J57xV+RZ9ZmBgOj9R3UiW0q206s8BC7Yyx7jP2Pc/NMdV67ELFIZHVdqCRPTkOQc4B4xzjJ59xWk6/oL3dsYokjlgc4eOTJOPODWYax+G0JnaezuEzI+WRzjB9sn/akbjZpwaSMfX2/lHdLfVdh2Mqsust/hFnpkzArDH9IfJbcT7e9Ku9VtkkjR7mZLRYkWQtgupA9z2GfHij9l+Hesxz/mo4YJJVfjkHkjGcfyxXF/CjqSRpBdflv1AR8jGPnHNKmp2G4gx/7RUvAIlNuJndWnj2svO11Hf7VE/xHULCbftBRfcdj9/etPP4WataRqBDBcjtsWQKCPjNVDW9PmjvpLGSzltQmVKzNn6vOPHPeqFNg/iL+cIly2fcbMjydVWV28YhlW1DAb4z/lOMH71Suo9YW4mdUkzGHJC55Y+5+KnXvTjOSsceGA5Cnz8eaYj6HumXe0ZYEqNy5I+rtTGmroRt4MHdvYYlLd3ldu5/7q8llcTDAUscZ4Hir+fw8v0Dp+RkZoyd2wA8e5OcAfJqLpGlafrTL6MzxoJdjNKuMcecHA++a1DqcDIHEz/s+TgmU+20W8injFupMrE+orxggHjGPnvV20Tpe6lmhe9lHp49VuyrGB3Y/bH9qsGl6TZWMMF0zRwKuTD6RzIxQ/V3GPkZorrGkxy6WtrqOoxmG+IzE8Ybk/V2HO0cHjzihtqms76+kGNHWnqUc/WBYTC52WU5dWUsZQWCjJ8Z71PTSGjsZtTurqRhHHiNF7n/ACgZPjPtUhbTStFtdJt7WGOC6mVhIiyfrQrkPjx2/rVT6267SW4XSdOmHoW5HquvZ39h8D+9RZpKx9wZMzX1+raw05xJk2pi3CYcSFm2OQe3HahkEMct4EBKZPByMmqr/is0sjlQSC5I2r5wMn+lGunstdQ3V+7W6ROHFwD9KH3/APB4oFfh5X37gNNqjpbSRyPf6y9WmhzuIg0qRoQc5OQ33I5HaiLpbWEbyTSSKsSFpGb6QwHtVVT8R7wPc2Z2MrS53x23pZA+MnHft8U4/Ub3YAMKTEks8hyXbPgn/Ss+7SMr4bqeto1a2IGX3li0nVtP1SyW7slaUsWwko2HC9yM9/tS728iitmuWVgVfYY+MgEVUbXVZYVlDOIoiRuG3PnjFeW5k1EGP0nMm7ANBOmAbIHEYDkryeYUkYag7BYXVdxJGME4pGl9OWeo6lFDIJckksY13Nj2FGrDo7WrkQGSzunSXaPpGGUD/nmtK6d/D+LRXN0HzJGTtYDJXjB57VetLGbbXmBu1NaL6jzAGh9HJpjme2tykCx7Ttl3Mz55LZGB47GjMegOVMbK7IGLL7scfHYVYLq/9CJtkLu0eFM0oCx5Pc4Hc/YUA1C8u5vVEFyCmORjYrE+DjnH3ps2VaQAk7jM0JZqTzwJX5bPU5r54/UhtYIjgtAoYufYEipltFp+iANJAE5yQAFZvfNO3etRdOwGYRpLOy4WVSCEP2qhX3UkmsSuHdieWJNY9ttmq5BP4ew/WaddSovWB8+5lo6m66ia3FvZoqLg4Xz+5qn6X17cWM0sSkyRHP8ADJwFfwR+/wDOg1w0k6mTcJdpwQOxFA5bgQH6h3PAznmntNptp3e8G2zbsA4hxzdandy3szD1pMliE2qP+CpgxHD6ka7nxyxxgj9/NRtMu0ubbDABwMHPZs1MZWSIbIRMfAHFVcndgx1GXbxLX0XYQ6heiGVQAqep3+rdkAYon1Hr9np6yW5PrMqfWZc5U+3tn3qoW+pNp0nqQO8c3Ch1k2/yx25oJqF3eX5kMsZGfktn5qUb0bAMfJgWTL7yeII6j6la7vXESBY842/FI0yZ7lvUUnH6Tkf2rsejsHLegXYeOwANG7PS2hT6F2se+RxTbvWibVggGdsmeWS3EOxZmecfSVI7nFe0rTfSmcyRiW4cl2kChdufGaI2lqiyb5IgTnIJPBxT9oFCySej6DuSzkc58A8Ui1uAQsYWsH70l2Fokk8abAzF8EEZH9P70Q6kvYtQu1gibckWFUEjx3Jx89vtTUKGysTeQsA7ghMMOBnkmh0uIhJcE7S/c4/tWj4XUScnrv8ASZfiVgxtH7+YmeZLWM+mMyv9Kgn/AJwKA9R6udKsTp6y/W6b5HBxu9hUy/1BdPtzcPgysP4Sn/L81l/UOrSXUrIrsw7k58V6ypMDJ7nlbnBO1eoP1G9/xKbaCDGOfbHuaDagTOwxwiDC1OjjMjlF7d3I8D2r09uvbGPGa42ANLJWds+mIbH81cG4kYKoAQKD+kfemuotDt9WsJrVUUtwYSOSSB5+9EZSmNinfJjHYhF/3pk3MkKrHD9buMHHiqkwgHzMk0XW77pHWipIEW7EkbDAYD3rWLm0078QNG9SN4/WIyrg8qft7VSeu+nfXH53ZjccOw/yv7/Y1Vemeqrnpi+MUv6GcbgR3+1Hrf2MWsr9xJeoaNPpc76deRt3/hyEYx8/Y0M0+4GmXxhuVZecoVJyD7ce9a5MNM670r1UeNZUUlctyD7Vmuv6FcWM/wCXu4mRk4SXH8ufNKavShgSI1pdSQQD3C+nzS20wnjlcEHjscfGK0e1uI4ba0luAfWmRHBCghMnGT7eP51kWh36w70usqY+SV8j3+at0PU0moS2ZnmeePfGuB+kqp4+3+przis1LFTPTAC5AwmjDTIjc/np2lMm301yxwP+0DsMmn4tNLXDuYxEmAED8lj5PHag1xcvqOqJcPPMUgYp6SnCIeP5+P5Vb7ErcqImKjGHbIzgAf0rTQhjxELMqOZQ+oeoLmwuTE+nQRYw3pOmSYx3O4H+nz4ohcdSafqmgS2ttMUkkG308ABmPYgMOPI81ZJ47C8Z1dIplxl8/U23HOR9x/aqXeaTbr/il0scUEYw1skn1Ec+3cfHtSt1llfOcgxmtUsA4wRM8vOnp4ATKqetkAqHGMEZyT/zFAryx9HMgPb571e0kuG3tdxRzxnAO4jOfH7VNg0Cw1W4MEkeP0mT0mClc+/xng49xStTq5GwxtwVHqEx661K9lX0Y8hfJ8mmI7S8upUjHBJ/U7YVR7k+BWzy9CQKiPH6MIlz6RjTbuHuc8njx+9M2HTsCzRtMrSgupjQp+tvAAHA4rSQheMYib5YZzCn4VWtvZ28MTTMXOHR2JUZI5GDW36fK35XLbI8d/q7fOayKHS1t4rRGTAEjGUAEYIBwigec+an3nWMWnQvC4wQihYQ/wBW7zuHtz5+aArvp7GfI2mL26b7QAB3NP024sdNgFv+ayCxI9SUuSSc8E/eisaWt4u4hHUdyRXz701rS6nr08fozGJwNih8xxljzj581o0nUX+HRx2yXIcRA/5uXOOCT8USvxNUQeaBt+IG3wpy+EJzLjPNp3qGFfSGDnA968baPk23oiQjILjisu1HVJb3JN2yRsckK396laJ1fPbIfXd5Iuy7HHA+2KVTxSmx8WLjPvGH8JsVMo2T8S/ag80lp+VuLxrGd14uYVGAfjOayPrbpXrCWb8zNJb6nbQ/peFQrP8A/YAZB/2rSLXqq0dlgnlDqwzudMAf7GpsWp6dBu2m6wATu7g/ApqymvUD72R855/n7H+kBRZbpW+5/T9kT5zuNR/wyYxyabL6gG0lGD7T98UYt9fthpsZ/KS2s0QG6XJOF8gqOOc1rU2n6B1Af4UdtcruJYGHa4PnJHY1FP4Z6dOsrw+vAG/RsYHZx/UVmDw+4c0gH+f/AHNo+J6cjFgKmZddayNV006fMnrWskKRy7jkSYOQf6/0oJbRW1nIiQ2cdvbRncu1eN2fnv2rcNM6TGg20hlMlwUIICQrlvvk80u7k0m9tjYalp8aJL3hZAfp9/8A8qfs1pH8dtv0P7xA/bqlb+Em4fImMS6pbXAjQoGjibbg8b8kliT4JOO1SZ3tb2QS3LFUG7eIsBiAAAq57DP9B3NWzqP8LtJ1SO4udIVIHCZiCHaok+fbP2rJoZrqzm/KTjcFcxsd2dp7fvzQ7KbE5P8A3GqrKrwSntCHU1ybqzEtmscJTdCCrZlcYxk4HAxgAff71nFxYShtoUge2K0g2bOS7KoQ8E9zikQdPXUqyXKWyhIVE/qSL3UHHGeCM0WjWFYpdoVJzKFpegPZKt3eTXkds8gUOq5QEjOCftzVjs7eTW2/wrRbVZpnHMrsG48nceFA96JanYy3sUVvBLIYk5KSfpDE/URj5pzQtS/9CW920cCv6/0yERhzGMHLD358fvT6a1LDg9zE1nhToC6QzcfhcNNs45bNVmkDEtLI/phkx9XLfqJOME4HtQK3igYNDAiuyt9RXkDBwR9qfvurr/W7kC4lnnA/SVYjGR4X7VLsNLKyK0txexW0rhnhjQfWfDHP+9U1NJt56MH4br/IOyzqG+legpNanaWTdBEGXKkk5HkD2NaDY9K6RYahFHpmmO1xtBEsqnYGHke59z2ozBp40XS9mnQPI0i7jk7ixx8nv/SrCbmLRtJS6li3SsoUDyfip+xoo8snBHJP6R+zWvYdy9HgD9ZFgtJdLhFxdOHLDEkhbYqjHjyaGaj1FMbdvyEipnABI3E/bwP60F17XZtV3yXjqsKglY1JJApNrqOkPYxzfWNgww38H2rE1PiSglNMePn3jtWiKgPaMn49p3UDOIPW1W9cA52DPbjwB3/tVD6i1+C1+m1n9MbcAbtxb5z/AKUjrnXTPdvEMwqn6QpzwRn9qzu61E3EuFGHHg9qHVpjecn/ADNNWFS5Mt2n9Qm+mW3mlEgPA4pd9YQWimWBcOxwBgnvVCS7e0m/MK+Nrdge2Kvmhata6vbqzOPVAwM0+NOKhgCZ91hY7hK5FNeWErh0OHZty5znmoV4LaWclE9PByMjir09hbXdxJBwxKAFsf61V+otAl00lY/rWRgAfIz4q6ZPMhWXOPeDop9qCMjMJ4NEGVby2EBmmjGQd0bHsPFAzI8YeLIBhJyrD2p3Tbxd53Bd6jg+SPaueo43CHSzBxLciCVUQhXZcFd396faMAbdrl1G4bVx+xPvQq0uFbawOVbggeD70Vtbj03Z3lYhzgDPb4ArMdSI6rAye+jzxQC6kidYVYL6vdQcZxx5xTXp+s3pxqWDA4b2P70q/wBbu7qxgs85ghBIXbtJJP8AWgoa4uZPpR0Cnk8g/wAqrszJBOOYTSeK5JSOXIUkMVI4PtUvTLeS43lAskcYyVZghI+57n7c0L0wenem2YzMAN3MR2//APX+lH5GKIv8SECMg7xwB84x38URKSz7RB3WhE3GNXIBkxt9GBDkoz7sfHAoRqGoW5Rrm4b+HGcRxYIDEeT8U3q+rCBN+5o41yVUt9TfJqgdR9UG+kKK/qP59hXs9FpPKQbp43W6s2Mdsi9S9RyX1y+wtuPj2HwfaquzBOc72btkf1pyaQRbtx3sfOe9NwoSxkf9Xj4p1jgRNEzJtrGiQgZ+o8t755/2pU8YK84pMDcjJ4+D/wA+akKpYZ8YzSLE5zH1HGJvU015JOrQIJkVuQjhe3fk8YpyKQH1JWjMAzgsD/Snmu/y8arIieivcrgKg+aEx6m15cTGESpDAdrbo8L+wPemM/EBjHcnzzm7hms5FR0I2EN3bNZX1RobQXLJkEjmOQHhhWkyOA6n05Prx9GdufbcfA+Kbv8Ap5tZtZLWQxIygtG4HAOOefarDAkHmZV051Lc9PXS7vUJLcrnjH+9bFZX1j1npp9aGNARxufLg/71jWs6ZJDPJBOm2WM4z8ioGn6/faFOkiO/0ntng0ZXxF3TPMvHUXTFzorpLGXKZJV1HaladdPdYQgofLDupqx9KdVaf1DEIdRCvMRgI74VR5wKY1vo9oZJL7TJRIi/UY052/v5pHXeHreNydx7Q+IGhsP1LHoGsfmoTb3DbpEZcEY7ZAyftxVuFyJ4pLJGRmKncOSdvbJ/rWM2erGVwkhEEykAgjHA8itB0XXY7yGRGYwhIRvkY47cZz+9Y1Vj1nyrRgzedUtHmVnIlhgt4LOzWGN5bbJBYxqA3wKah0WLVL+ORRHJFAGYqF3ZIOSzN2Jz47d6e021sTB+YuiFV8Me7EjHHyTTPUWuGC0t7CykmtWuSFSKIDeB3yR3ozhQuWglLFtqxm/6RVkdbO4jEmc7SvMjZ5DNntzzjFU/U7K40q/kCBYpQSm1SGAH3FGL469HbJGkrRWoQqolwHkOOWOD/Kqyltd/U11IECk8YJJPtx5+9ZWqUEgouDNLT5A9TZEuGltHq1hbTysv5iNWRvUXLHJ7D4NR9Z1WfSZ1eOMfmolOI3b/AOTg4x+9MPq1pHpv5K2tJtwAVCXwxbvnPjknsM1WtUuWmuI5ZmHqbQjAOWZseST3NFfVbVAByYNKNxJPUgLrOqX0ZuZUukkGfoeXJBPcnHk1MstM1HUnhEyyRGVd29hgY9+fHejWlWM8lv8AnXWIJGmyMMucZ84HdjwMmrloPTzXt8JZHnaGCNVRWO0P5JIHjJ7VC1eYeB3Ltb5Y5PUG6XFpvSZWQwuwIwzOP1D/AKgv3odfdVWCw3Tw27JJJ9UeWzs+3z70v8UJvSvWaLIVYwoHbFZVca76EX5VlOZWyGC5P2z7UmK2usbHIBP6Q6bVQO3ZmrWl/prowku2lm2q29FyxOOVwOO/9qIW17qTQt6dhIVK5yABj2NZHoqXF1PvjkK7RuYl8cewHk1oNr1LbaPp7ut/cLcA7QhAxtx5ql1bqQFkkgjjmELTRdbmuBM0sqqy78MQRiiRs72SPal/GVJ8MQaG6H19JewEzrHNADn0zwKLTdSWVzCslpZxxsjBmORj7UhYzr0cGVNjFsETul6fc2Fyphlk3PyWjbCfvVqbXb2GHbJBCACNzJKRmq2ZrTUpHfTbwwsAMpzyT3PHYVCe7lE0cE8sdyccsjf0q6X6vTAmpuPpBPQl5BcSwXHVcnrPIFll8LH64GP5Dmh56sWFpJtTtdyn9IYLlR8H/Sokv5RYmlEwUnsvbFUrqTXE9VopZGCBs7ic7gQaY03iOrvfG7I+olW0lCr1iaTpOpwajcm50+ffJjlJDyw8r/8Avaqp1d0fc3OuSX2mRxRJKoYwyEAMfJ+/vUP8Mb8TyNMmQkhymR4rZLMJc2+2eONweCCMgivQt4cbqwFOD/T/ABMUa/7NaWAyJlNh07PBM2dJuGZsnLDIz75HBpq+0EPps0BM8L4CqxdiBg5AI7Y+K1wafYLPuJUKFKiMHA+eKlRadp0sG1YkMJGNv+U1mDwDUFvTYB/WMnxtByVnz/ZdI6vcyRh4kkBYengHDD5+KtmmfhQtwqS322ZWDZSIHg+Oa0y/1HSun4EQIm8nbHDEMux9sUMuurLi2tvXuoY9NU5KrOwaRsf9opldBXQf/sWZI9gP3/WVfxG68fwlwD8ygx/havT7TTwQbYNoYSMctH7gg+P7VAhFpbHMhEoVjhRKYwB8f71d5+u7G6glSTVYkk3BUUxbQ38+9R4dM0FrZZbnTLZFlf1C4Bkj3e4POB/KmDrK+lzj6/v+8ybPDrCd3zDtoqWNlp1tBE6xLt3CaTcy7jkgkd8fyqB19ZXuoWAt7V2jdOYwD+nHOf35rrqzxoyXMU7xpshiiGVc54OPBFH9Rga70wq4Mcxj4Pzj29qHUTqjaPoMfpHQfs3lkTGLvVXeFrSZis8bGNmAOCR7VFtkkt7ZA8jNEzksQeBxxmo34lalJaNGz2Wy99TbuVyFZe+RnuTTWj62s9p+XuQfq4w3zWC+mFa71GVM9JXaXEEa1K1xdypGzO6nBqvzRbSFlUKjE5fPY1bY7CKzvyz52sPpoDrFjNaXH/uP0scg+Oa0NJaAQFg713CV6WH1pTFEf4fbPbNFNPuvyKKFO0Hj6R2qFKg9Y4Ztq5AHxSZZRGFRAGJHHxWhYN/BiQ9Evmna7GEVHJI4Advv5qVrs9tqFmzqQZRgd+3nNUmzuzBEDKhc/fFe/wARkT1QWGxnJXJB2jxSorfBA6ltqbg0H38jMxKFyrcNg4+ah2hkMmcEnJ7UQlVr44K+c8VM0/TC0gUIQ3n4/emvNCpgypQlsyRpHqPGhkI3edpqwRkqUyQpPAzycfHzUS1s5IFLAkFjjBIx/bipixyDchdecnOcfsKyrmDHImhUMCP7GJBWZhgjJODx+9S4rKWRfSiznupPP/k01bW7BR9RK4HDeP3oq17b6XGoKNJI3K/VwPggUKql7n2JyZN16UruaLWJdOt1WYo78ktjH2H/AJqvatrsVmmWdW2nITdnn5FDdc6sDSTIZQ0inBPgD4rPtU1Se+kkKOQm7JkPmvW+H+GjTjc3LTyWv8Sa87V4Ek691DcahcTRxyszk8n/ACgfFV2V1gQgEsx7n3+1enuUiG2LyME+TUMtuO5j/wCK1SZmhYoAs25iM+B7VKj5VfYd/v8A8NQ871VlODzxUmAFmUjufntQXh0kuGHeSSMZ5B/59xUpMAEEHjv/AM/evRrhQRnPg/8AP2rtwpOMcKPHx/w0oxycRsDE3C6n9S5j9MbI1bAXI5OO+KcimLKIJBiQZwSOCPck+aEW15byTMwllkLN9JRc4PgD5opbW7gopi9aUt2YY++femjgRUZMl2kD3W2Is2c7i3Zacu7y2ggKQIG24DyEgk5/6feol9J6ED7VLynO9wwRUX2xQdbkl4sTOEH6o2kyAP5f2qAD3LEgcSL1V03BqNoZ7afNyncFh9Y9s+9Zle2pRzFKpx4JrXb60lhRfRh3t4AO7Z8keaq/U2jLewNPGP4i8Pt7sR3YCrrKN3M6juLnS5d8TtjPcVofSv4mzRRrazlXQLjcfFUW5geJtrAMpH7GoE1u0R3wE474ogJHUCy5m7z6TpfUsXr2pRJmGAR3J96BTC+0SYwXiSSRY2h1HYfPvWbaP1XeWEqj1WBB7A4rSdB68stQWK01B/VCqQEAA7+5od+mq1Aw4hKNTbp2zWZctO6vhn05Yw5Mkagb15/p71Ig1G1iee6tLMNIowbiQ5cnyTn+1VttBglAvdGvRDKx3LFu5FQV1C802T8vqSSKQxbBJKlj5+9Y2q0d9XK+of1m7pdfRdw/pP8ASWDqDqnVNcuEFrH+WjhIdFiX6hgfqLUO0ywuppfzd1NLBFnlgcZY+TRHSbv/ABCC4RXAmKDaCBtOOT++AeaN2NiLjFw9yGQsXWNRhYwPGPcfNZyJubc3JmmzBVwvAkNJtMgguVM0syQAJEpjIEjY5AbGf3oVdTWn+I28NtpPprIygC4OW+cH2+auMypE35ydGaEMFiUgcse20eM/PNBtdUxXMcyW6tdSAoB2EbHt9Xk1F6Acn2nVPniSdNilaRLWQfSyAHaNowDwB5J+firneltH0SSS2JS4ZQqnwWY7Vz9sk1VOmR6VzPcTtEXRVi4bd2HJzRnXdes7exnF2Q0bRhMYOQ3gj96ZrYLSzZwccRa1S1qrjImd9ezFmMPrM5iwhZuS+B3rNrjYoaRwzbQTx3qy9R6i9yxO4sf61WSpd3BU4bvis3QIUT1TT1HsBJKXASHbHyrLhhUC5urmWRgWbHtmnJwLcrsJGfB96QllvPqSS4BP6c808gUeoxQlupZej1llOxydmKstxFcW42REyKc4APINAel70QAIiYJOOas93cTQWu30iplJ2uhwT8UhcKzkkcygZw+IJh1qXTLW4ge5aF3O7ePGPH8jQSbqOe1/iCUkOPpJPPejFxpjXgaKZfqY8g+PbmqtrfTn5Cf6SWUd/ipoWpuGh/PYdSdddWXNzbGP12Zm5yTgihOp6ybiB/VP1qAM5+MYpqKCJZEdj9P98UJ1adJ5HVMAOf6U/p9OgbCiL3XNt5l+/Dnqh7ZY7NsFlwseTt4/1rUJ/wATrXSIYCLkOScPGBuYt5H2r5204R7UDthgeDnkVZbb81cBjEjXLRrklznA+5rtS1ucKxEDTpqnOWE+iNE16x6guv8AEdOj9V8bd0rbQp84HigH4i/iVc2dx+Q0SVGkCAlkIYbs8gsOwFUTo+9urBHnWBrj10P8AD6cY5zRzSOn7S6klvp3iWQ7SsYwEGR2pap7QrKDgk/hDtoqls3PyAOIZ6bi1KT8vrMk0ks8pIwD/wDFnzzyf2pfUmmxRQS3V05OAp3u/Icnnk+OM4FEzq0FhoMl4kTJ6AYfUQShHGPnJrIepOtL3UpJzM28yAqodSAvn6faitWqViusZz7wQcNYSxAx7SF1Rq0J1hTaoEhfkqr7iWHc5Pg1bOivxHk0OA290kpjc8sCCAPt/OsriDXdyJ3j/iKCFPfFWiwikKDK4PttoVw8sKc8j3halWzKkcGbxZ/iR06ttFMkkKNIM44Vv5UN1T8S9Pmn3Q3MTDYdimQ/uSBWTJp8bz4kLM7HhMdqJQdNlMyJGAWGOBj+tCu8SsZdm7A+gk1+F0q27v8AGe6j1l+q544zbBo4XB3sv1OAOMew71AktTEXlWPD9gqgnz7D/Sij200CqIypZe4OcAfevRxKQowS6EumGIAalBdxg9TRSsKMCMW19JeyLbXlt/EgYgB/pIHsTTnUWnG+scSQiNoxkAc5X71P01bayku5ZVWVrhCSZG5B9hQa21SUj6yrpyufb9qh0KkWVniQV3ZGOpUJIGts452njPNDbovHtYgKQcZXgmrnrelJDCs6kFZDnI7CqbqLxIQigvyeT5Na+ktFgmfqFx1CFqiyWm6RQW7mov5RySFIIbwRmnrW6nkt1tox9G4ZNXLpzp6WbTZ9SxEUjf01VgCWbGex8V2WUnEgYI5gPTtOOFLbQcceKNQ2qKSFBLY4OeKdugsBja3lQjYSqgZIHz/WmIrV3uFnIUBkPB9vtWe7FjHFUARaxBOYlaRhknkjJx7VJtbeTG4xrGPAJ7fevfmra1iB3bVHOM0A1Xq6NEZY3AUjGfNaOl8Jtu9VnA/rMzVeLVVemvkyyXuq2mnxqWlVZEyFxz39/eqRr3VUkkx9OV1IYkoDndxiq/qGtXF2zKj7UPcn/ShE9+kG7BDP/wBRr0un0tdC4QYnmr9TZe2XMlXd3LITJO+B32juaE3N96p2Jwo8VFmu3nOCxNSNM0yfUjceiM+hCZTx3x2H3PNMQIxI2fJNMyT7ycfpHI+aamm3Hap48n3pCkk+MVwWWzJcfcN2AoxAg2iRB2PIz/z2oSgG2M8EYz98HtRC3nLYA8d/Y/8A5S9gMPXxCcMgYYHIHb9v/wApUg7g+Oc/8+1NQ7UUYwWI5+O3/mlO2FB/V7n+X/mlCOY0DxN4trRlgEYjRWPCPuAI5/pT+ZIZD6MrA52EnkuceKavL6OGSQR4CKoU+4HwPJ+9QTqbBgFGQRkcYYU4FJ7iu4CRLs3ImaaV4l54jfcdv3IFJWZZpnygi3DIZv0n3+1Tru8kkiRBL9I/V2474B96Gg4Hpl22sclwMHnx9qIF4gyeZ6RpY2YRSLGhYb2VuG+PtTM8aNuPpFt+VAU7iD/oKUYTEBCsanYV2r3yuafjmtobUqiyeo7czLxhfYefaqMcS6jMrfUPTccsLXFp9aqo9VMYIb3UfHmqFc28sB98e1azOI2YoAihidoHOe3fzmgGsdPLdQtcW4QS/wCaPcPqPkj2PxVVf5ksnxM3mhSf6lwrVG9Sezz6Z2sfNGbyzKOQBtb580Nk5yrKRjuKKDAkQ90/1tdWUo3tt4wDntV40jrO01O3aG59NwTmQyNls/FY/JGD+kUqG7mtd2wkbhiiBjBlfmbrFYwOZbjSr5kkyNsWe/8A4onYdUXelvOl5Z7N42tNGMgH/qxWI2HV9zbsV3tt2gHJ71c9G/EPMAilAkDHBLc0vbparTkjBjFOsuq4U5E1ODWbTVXgijlDwW6blCDcxb9/Pj96kahp9xq88b3ChbiQfRFvyFUd8D3+aoKano91HGLWRrObvvRqK2vUGraZLBMZotQEa7VHZguexrLu8Jfnacia9PjCHG4YMtUlyqMttCcP9Ue1McADn47+aCme41uQA3EkaliW28454H2qMuv21zdtJdR/lnkD5MvO0nwBU6CSHTdNiCbLn1ZQdxbGFBzzism2uxDiwYE2Krq3GazkwFcdMPc3Esdspl2NtEhGF+T9qGXGlTWzERwoz7SOV3DB7k/84rQtSuXg0otHsjQjDSAcsSM4A8CkCzi1PS2OwozARpHnAyT3OO9V2AcAy28kZImS3Fh6spX02Kr5NeubTLLGmD78f61q15pulaXYHZHaNIBtKPGd5PnPjFVrVPyswZEtoY9hHMIAGMd/fOah32f7pK+r2gPSZ7XS7aX1EE0+NqZbG0++aOxXy6nJATIEEY+rNVu801mZfRLNk8hvH2py1WWN0j2kBeGYnzS9ibhuBltgzLCs8EF0JLi6eOE5Ibbu+3FDNWuY72FvQPqB+TxzRqeSyvdIWHCB/laAwxWtrIQS67RyM8E0tUB37yGHEq2r3O1FRAq7QQc/1qsSSCRiwBwaK6/dxzPK47lto/1oNGrtIpUHvmvUaWvamTMjUPlsS5dFdOPr18i7lEUbL65PBAz/AJT2zWirbHRmYvbxjTpspFcKAxA8cjnOQSapnTWv3lrDBb2sMmPSeI+ooVFbPDcDJx80vWdf1DVZ4WeTCRjGEyE3f5iPvUajYE47k0by3PU0zUtQ0fT9LhthdJcySDO6AAMvHGT4HNVn/wBQSz3bCd0K7QmUXkDPv9qrVnLO6hd/1dst5orND+Vf0PUR5gFk3q2RjHasW5ixyRxNapAox2Yb1LXrI3lx6kd1+RiUeisecMu3uy57581Vr7WT1NcCDR7SARx8v6w3YGMZK+59qeErToT6JI3YO/8A52on0b01aT6r+ZuVSNQjENkr8d+9OabU5OxhMfX+Gbs2qTmMdIfh/qGpx3V07xxQxOAGljOG/wCoDHtRROnZLa5CSjIYYiZT9JIzwPn4qVqX4inT4JdGi02O3s0YIkkD5O0DnAI55596C6FqllZ62+otb3RDRlkWVztWQ8E/AxVtRXU/qzA6C3Vq+xxxDy2X5BSbmVY8g4yuOAfFQJtet4ImAkfaf827tVS6r64n1XUEjihVAo25XgH/AM01YxTXsIaQMQ3ANZDaLb62PE311LFtoEsS3jXH1Biynse9TUnb1c+mEUAYJPFDooDYxlJCmMc7fNIkW6u7WKZCqNziLPDDPH70HYCeOo2MnuFSQdxkIZm4Cn9P7UNlgEhZ0ZVIb/KAc+9SIjcyW0ZmRYXPBUc4PxUmEsrBDCsQxjK88ZqA22cRmVXUDey6e0YBjQZbEncUFt9BuZJsyHc3vWhm3jmcxSPAg8MTgY85qBKtpbMCu0qrdl7A+9aelaxhipYhqPLQ5sbEH2GhLDbxFSCSDvG3tz896Ipn0k9FCkJw3pE4JI/6qg6j1MkLekHj4B4TvQS86wAzLC4X6drFhkmtGrwm1zm1sf3mZb4vVWMVDP8AaWh7uG3BnblFH/SMj4FBbzqizijM1uQxk4YufqWqjd9QTSk+k20dzk0DudQiDEyH1GJz8Vr6fQ1U/cH8/eY2o19t4w5/kJYb/qKe5OIi2AeGJoJc3US5kmk9STyPAoTc6pK42p9K+1QmdpO5NO4iWZOutUkk4GMewqF9T8u2PiubQvyaQTkktU4kZhHS7AancegLq2t+3MrYJ/8AqPNaBpunQaPa/lrbJJOXkP6nPzWTySFuB28mrb0p1OUtbi3vnLi3iMsbE8lR3X+2KuBIJMc6m6Vt0L31tcwWoc5aOZtqk/8Aaf8ASqkOMUvUdWudUvGubliSf0rnhB7CkA5GagiXU5kyAliqncQRgf8AipqD0/IPGAaH27Y+cfPf4ojGf4QVh9vml3jCSZHPtVSTjacg45FJM4mXG75x/WoaFsjufg107gAy5GOaDsELvM3y/jSafdJIRGq7VVVJA9/+c5pCvHEHRTtTOMMP8v8At5/eiEiTIit/CCE4/wDlO5v/AK/70PaAsWUR+oWOcnzzRw3tBFccxuV4pVMQVljyAvPc+TzS1gcAyHbtBJ3AE8/Yd6VJAspCGNVQcAKh4P7H3qHcXFjHMSiTRlmwAhZeR7DHc81Badt9552ihtxOE2SM307s8DHFJdHnVYwY4o8gbeMj557Z5NIcISGF1PvyWIODtHgU3HcXMPdWYqAT6n+vFVPPUsPrPSxyoitsjTadygH9PPGT5J7/ADUWe+y20yK+e8jcA454qTNqZIIeLanfBYn7VBmjS4IkZV8jjz8VA+ssefuwbq1lHqeZvpWUjAO3G/74qoahp7wvtkUgjz/zuKuV0+wYQNliRkHbt+KF36eorK2Wxzg8kfvVgZVhKdNbsOU5/wBKYyBww4o5d6c8eZEI+47faoEsAkGHXa/x5q4MEVg8wg8qaRukjIKlhg5709JE0RPtSGJI4q2ZQiPRa1eQyBg2CDkGj+mdaXNuyq0hZmOSaq/0nuMGkmMHkGrZxK4zNTtOt4rsLHdKkke7kEcn96KQ6vYXUjN+aa1DH6Fj/SorGEeWEhlJwOcVJj1W5RwwbjHauODwRmcpKng4m4x319JCz29/HPE30hHOCf2qxad1SmnWotr7S3eRQAuw7lI9z81gNj1TMhAaRkwcg+1F7Xr26TJErFiME+MUm+hoY524McTX6hBjdkTWdU6jh1WMKZFjfJbLj6icYAHgChmpaNa3UMDtJiTaGJDnOaqmn9Zx3USQXEcbqv1cryf3olF1DYXBUMDGqknKNyfis5/A0zmtyDH08bbGHTIhaHTpIPqZ5G9txzXDFIXcGI8MAWJxkVFOqQKQy3jqScqp5xSoNamkJZmikY8BW80lZ4JeOVIP9I9X43QfvAiPXFrOApLkc4HP+1DLu2uZCYwxyeD8/ajUWqyQ20kk1nC2/wCndnJXPkUiO4kKM0kA3E/S4HigDw3VJztjH+qaVxjdKW/TM9zMAFZicgD/AMU/adOrHatcB1MkbbSmRlSO+RVvaSEyCfbJGwIO4e9IupbeVp5Vwk0jBh9HGfJplRqcYZDBF9MTlXEB/k7izt1jMmzccsg/UB3BJp6HSmZS55jUDk8AiiJRXyXfOcZYjmn9TtLea2s3jvg7KCrwqcCPnjFBZLmzlTDI9Ix6hGILQ+p6cSlmlIUKnbk9vtRWTp+e11AWt36MMgXex/UEHsaXZX9pa2M0SGJpZVGxtwJQjyf9KanuDKPVa5V2/wA7lu/3pZ6bMfdJMYW+rP3gBFmO0tpYcpvC8OVbg89wK5K6LcmR1kht2ztWMZK/tTAubdWVpp1UKM8896SL+1mdgsysf60JdLqW6Q/lJOq047cfnI9xarelY5bVowfqZn4+1PHShHgoVyFyQ3t7feuTXluPqBYYGScUga9a/ll2oSpbJbyfj7UceHatuAuIFvEtIvO6R30SBmLvEhUfFErW1aEuBwrooUL2H3ofL1DapE/1xnyOe/xUGbq9UcKJgiEZG0UwvguqcYdgBFX8a0y8qCZZJrad7YRM6rySrFRgGmWktoxGszRMy4Ixz9XxVMvesGuIWR5W4/Tz2oTcdYMIwgcbh5puvwBP/Y+fwitnj7f+tPzmkvrVrGTFuO7HdjQm76paDOy5VNvGQMms1uOp5Cx+vLe5oZcazNMP1sOc5zWhT4Tpqukz+PMzrvFtTbwWx+E0C46vOzOQ0gOFJOTQS96nlkO31C2OfYVTXvpGOc009w7HuSPJrQVAowJns5Y5Y5hy81UzyF2fGeSKhvqYXcUUlcY555oWWLHOa7zjGTirYkZj817LKeWPNRyWbk17t3r2cZqZGZwL5Nd58HFezmks+Acd/wC1dInmYKD/AHpln3eOK63OK4BiulsYiDSCKf2YAAGS3YVxkUcDOT5qQZBEj07C3iksuBSRkHIq3cgcGT4T9QFEMlk49uc/8+1DbVgzKff2ogWz5z7DNLv3GkPEdjxtxx78CknkhQBj+9MrMQ2P9akxRl23YJz8UM8S45n0Jd7XUthiSu7kH6QB/M/2pkGRRuiiTAx+okjn35x+/wAU25zgKrSE8seSMD357DvUV5Li6UtE8v5YAgyhlRZX447g4GR2BqwEgmSxc3G87JEQDs+wjjH9M/tXIpLmRWlkZQTwAF4x5xnvSEjVmX9XJ4Cjk+/Jz4pAMrAFiVjHA3Hj2Hn+tVIHtJDH3ni8R2bkIUcfSOVPf254pEt8kOfSjyWIznjP38008ksm1I03e4Tso7nvTaWjsNp75JkYkV20e8ncfaMqi3EjSnaoTj6CTnPOBUS4wQdv07TjHbHxiptwyqWUFgoGDu8/FDbgb+VD4zjA4rsSc4EHXOXbcWyR5HYCoWxm2ygfQV2r5zz70WNuCpVR9HZm8D9z/KobBUG7IQA4QLzj5riZwHzItwFTYZACpPPkce9B76K3Klg43s2FjUZJ+cDtRC5O6XIDlM5wBwPvUKWFIzl9gz4yMgfAqBIY5gq4gOCMc1AI2EhxxRubdtA2kLzhTySfv4/aoNxbNGiGQqWfkYBANXBgyIPkh4yh3D+1NHI+KlY2k4GM+KQwzVwYMiMbjXsg+KUyj5BpO01MjE4VBpP1L+kmlYIr1TIxFRTyxYKOQfvT0Gp3MEpdWB+9Rya5UToQj1mYfU7PkdsGpcPUkkJUmR8/NAzg0nNTidmWodUzMwKygoDnBNTV63kjO0yZ47k8VSN3FcznwK7B+ZGRNAi60leMsZcAf5c96di6x+r1HClmGRnxWdbgDnH9a7u8gn+dTgzuJof/AK4ZgABnP6uKcHWkDH1Rsyh+ris4VyB3b+dcDYUjJwe/NdiRxNGbrG2aQygqCeMAd6bl6yg2tFnA7HFZ6rD3NcBXdkkn967E6X2461R14JYqABmoknWZUhlP1HuQO1U7cvfGf3r3qIewFTIlsk6xb9KuzZ75NRG6qmAIUeeMVXd/sAK56o96jE6Fptcnc5GQKjyapcOcljUAyE0nex4xU4nZktrqRjneeabaUnyf3pkA4711cDjNdOijJxyf5VwPkV0Ad64WXsDXSJ7BI4PNKVcAA02zeRxXt+RzXTovIFezn7UjPHPA/rXieOe1dOnc+K8WA5zwPek7iRnBx702fqbvwK6diOF8g44pAA85I81w5zz2paZztU/eulpwKTjj7U4se087T898V1STkBST5JpYPpHsd3c1UmWAiHUK36j2xyORTLA7j806VBIySWJrrIVbxn71IM6R2XHBpsjNPyA49qbIzwKsDKkRdow37TRCWXIAz+1CVOxsjxU5JBLg9z5qjjnMvW3GJJgjLdzx8mpkP8PAOMfz/am7Tbt+TxjnmpKgK2W/V8DkUs7RlRN1VWkUmX1BHIR/7dSB6gB7N7j4zjjzTkUUssqt6CI31EZYHZ88V6vVeVjM1ukkzBFM8mMElyF/29v3roGz/wBrHG005O98vlUHYEn/AJ8V6vVUyQIl4IkziX1JP8+xRjPt7U2DHDG0EBJkA+ojJJOewxx/5r1eq2OJwPMHXcW5cZSMjnk7iB9hUNLH1W/iM8rHkKg7fHtn716vVGcCW7PM5dQEqB6YAPADSZ4+AKG3MTSTKu8Y4G1RjAwcCvV6h5MIVEgztCksgcOyhRgbu/bj7UxM6gblhSP4UYJr1erpEDXksnqHaGz/ANvGKjpv2kTAen3zjlD7ivV6iCCMiTp6H0O29ichh2/ao2xvufOO1er1XgzGiwNJ5HI5r1eq8HOEnuaSeO1er1TIM5nPg15j816vVMiJ7cYrma9XqmROZya4a9Xq6RPV7Fer1dOnq9jI55zXq9XSI2CASBXeBXq9XSZ04815QMZzzXq9XTpzcDwea9lR2Fer1TOnRzzXSwA4Fer1RIiAXHYjmujgcnmvV6unThYkYxivZ57V6vVMmd71zOO5r1eqJ0SXxyK4DvIBP3Ner1TOiid5OM48A1zHjnNer1RJiwm7JAx8V7AX6VBY9z7V6vV06OJuwo+MkV3cctnODwB7fevV6qy04oyd558Una2cAHFer1dOiZBtUccim9jKOe557V6vVYSDEsu0dqSkjRtkV6vVYSrcGF9PufVGFOGHf3qcmWxxk+1er1J2jBjdRyBP/9k=',
    name: {
      en: 'Paneer Butter Masala',
      hi: 'पनीर बटर मसाला',
      gu: 'પનીર બટર મસાલા',
    },
    desc: {
      en: 'Soft malai paneer simmered in a velvety tomato-cashew gravy finished with white butter & kasuri methi.',
      hi: 'मुलायम मलाई पनीर, मखमली टमाटर-काजू ग्रेवी, मक्खन और कसूरी मेथी के स्वाद के साथ।',
      gu: 'નરમ મલાઈ પનીર, મખમલી ટામેટા-કાજુની ગ્રેવી, માખણ અને કસૂરી મેથી સાથે.',
    },
  },
  {
    id: 'butter-chicken',
    category: 'mains',
    isVeg: false,
    price: 340,
    prepTime: 20,
    spice: 1,
    tag: 'chefSpecial',
    isHidden: false,
    image: 'data:image/jpeg;base64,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',
    name: {
      en: 'Old Delhi Butter Chicken',
      hi: 'ओल्ड दिल्ली बटर चिकन',
      gu: 'ઓલ્ડ દિલ્હી બટર ચિકન',
    },
    desc: {
      en: 'Tandoor-roasted boneless chicken folded into slow-cooked spiced tomato makhani gravy & fresh cream.',
      hi: 'तंदूर में भुना बोनलेस चिकन, गाढ़ी टमाटर मखनी ग्रेवी और ताज़ा क्रीम के साथ।',
      gu: 'તંદૂરમાં શેકેલું બોનલેસ ચિકન, ગાઢ ટામેટા મખની ગ્રેવી અને ફ્રેશ ક્રીમ સાથે.',
    },
  },
  {
    id: 'hyderabadi-biryani',
    category: 'rice_breads',
    isVeg: false,
    price: 360,
    prepTime: 22,
    spice: 3,
    tag: 'bestseller',
    isHidden: false,
    image: 'data:image/jpeg;base64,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',
    name: {
      en: 'Hyderabadi Chicken Dum Biryani',
      hi: 'हैदराबादी चिकन दम बिरयानी',
      gu: 'હૈદરાબાદી ચિકન દમ બિરયાની',
    },
    desc: {
      en: 'Long-grain saffron basmati rice slow-cooked on dum with spiced chicken, fried onions & cucumber raita.',
      hi: 'केसर बासमती चावल, मसालेदार चिकन और तले प्याज़ के साथ दम पर पकी बिरयानी, रायते के साथ।',
      gu: 'કેસર બાસમતી ભાત, મસાલેદાર ચિકન અને તળેલી ડુંગળી સાથે દમ પર બનાવેલી બિરયાની અને રાયતું.',
    },
  },
  {
    id: 'garlic-naan',
    category: 'rice_breads',
    isVeg: true,
    price: 70,
    prepTime: 8,
    spice: 0,
    tag: null,
    isHidden: false,
    image: 'data:image/jpeg;base64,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',
    name: {
      en: 'Butter Garlic Naan',
      hi: 'बटर गार्लिक नान',
      gu: 'બટર ગાર્लિક નાન',
    },
    desc: {
      en: 'Crisp-edged, pillowy clay-oven flatbread brushed with roasted garlic, melted desi ghee & fresh coriander.',
      hi: 'तंदूर में सिका नरम नान, भुने लहसुन, देसी घी और ताज़े धनिये के साथ।',
      gu: 'તંદૂરમાં શેકેલું નરમ નાન, શેકેલા લસણ, દેશી ઘી અને તાજી કોથમીર સાથે.',
    },
  },
  {
    id: 'mango-lassi',
    category: 'beverages',
    isVeg: true,
    price: 120,
    prepTime: 5,
    spice: 0,
    tag: 'chefSpecial',
    isHidden: false,
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAFoAeADASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAABAECAwUGAAcI/8QASBAAAgEDAwIFAQUGBQIFAgQHAQIDAAQRBRIhMUEGEyJRYXEUMoGRoQcjQrHB0RVSYuHwM3IWJEOC8TRTCCWSk0RFY3OissL/xAAaAQADAQEBAQAAAAAAAAAAAAABAgMEAAUG/8QAMhEAAgIBAwMDAgUCBwEAAAAAAAECEQMSITEEQVETImEycRRCgZGhBbEjM1LB0eHw8f/aAAwDAQACEQMRAD8AwVzKpXcDgmo1mfaFUZFEtpreWHPTtU2m20aMfMwa8M9xFb5cjSgkdfardNMAiDcHIziotSaO2O9ccdhUI15EjwCOlBvwMl5DtOSKCU5x781NqlzDHEHRgWH61lp9WcSNIjYz2oKXVJZxySTQ0th1JGiXxKIVCdCO1VF3rDzSmTdg9qqZXYnJaml1A+aZQQrmwk6hNOMMSaicsxHqoc3CoOtQS36jvmnSEsPEoUcmonuVXPIqpkv2PTih3nd+pp1BsVyLSW+Re+aEl1Bj92gsk0nNUWNCaiVriR+9MLE96aKcI3PbimpIUjI5pVpzIR1GKaODRChTSxZEgpDXIcOKAzNNpr+kUeTVVpr8CrMmijO+TmNMJxXE0wtRFZFN0qnvO9XXlSXB2RIXJ7CrLTvA9xesHuFbb7UspqK3OjjlPZIw9rY3N7LsgjZs98cVsdE8Ayzsr3IJ+O1bvS/C1np6AsgGOwFWDziEbYV2iseTqW9omzF0iW8gbS9Cs9IiBZFBHbFWDaqB6IgFX4qseWSZ+c082rgZFZHvu2bkq2QY85kGSc1HuHU0Nh1GK4B27Glq+B+OQsSjOBUyugGaGij9PPHxTZMqMA80fTF1hbTKR1pEO48dKGht3k9TE4ouFI4+rZP1rljb4A5+SQLkUxlVMk/rTZbuNDhWBNCTXRk+KVxoaO/BFeyKT6RV74UuhBKpPAqhEYbk0TbzGEenjFVwyqSEzwuLPXBfrPacHPFZDVbpd7AnFV2l+JvKBilbFJezJdyblb8q2zla2PPxwoqb5gWzmquaUg98VZajF5fOc1WuAyVmNK4IjMXHFOyMVE42j5oOWeRXx2pooVhcpA70MNxYFeeaRt0mOetXug+HbjUJ0Ea8Z5Y9KvCNkZyoEs9GmmZZGQ4J4FSavmwUK3B9q9j0vwaLey3+VvYLy5H8q8Q/axeiz1YWsQ27Tk1XLh9pHDn94OL0H+Kgbl3+0A4wM1RW2qEsNzd63g0yK90kTx4LBQ2RWaOPSa55LRHpsX2lMGj52NjFljnFAabMLRSG60RqG65h359NZpc0WitjP61em8J21UTWojt9zEZNG3qsm4jtVPcXMkowx4HarxjSpEpcgUgJJxSW6bnwxwKIjVSCTQszBWODTRW4ktkddFYmO05qCOVnOM1KdrrjOTT7e2GC56Cq9idbm9fVITBsYjp+VUNxqrRO7I2QaqJbyQuVBOPrTCS49RNTUfJfV4CrjU5LjqSR7UG7yFuuKQOqVDLdovU0yQrkEFlxyc1C0wTpgUDLf5+7QzzPJ1NHSwNh0t6o75oWS9Y9KHxmuxTKKAc0rv1NNpwFSx2ssp9KGnTFYKa4AngDNXFtoMkpywNXFn4aAxlP0p7FbMoltK/RTU8emyN1BrbDQVjH3aiexjiPQVyYjkZ230fOMijv8HCpnbVuiIo4FOc5Qj4qWRlMW73MnfWQiJwKq5F2tWn1CPcDWdulw1GErGkqZBTOhp+aaRVUKy60x8AVbluM1Q6cxOAOT8VrtK8O3upFTsKIe5pdSirZJxbdIrQGkYKikn2FXOleFrq/cGRSintW00Xwbb2Sh5VGfc1dOYLMYjVRj4rJk6rtA04+l7yKnTPCdrp6BmVc1aNJFCmyNQPmhp9SJGBzmhfPJOTWRuUt5GyMUtkPlLFs5ro4A/3qkiIbrXSsVGV/Olcuw6iPW2iTmmzTIowuKDaZyeSaeMYy1DT3Y10cBuPSpFCIOn41GPimlXdsAZop+BX8iPI2fQMVJBAWOWP51KtqVAJFK/oWi5UCrG3jFYtsZqpdbgZJkajJbnB680JLcZ4oxySXAXiT5I037uWz8VPuA7c0MlwityetEsjSAFMimacuTto8Eck7DpyadC0jHODiiILXcBuFW9tp4ZOBiu2XAHK+TNXYdX3AkGn2uoTwn1E496ttT09Qp2jn2rPzGW3JypFWhlT2ZkyYWt4h15eS3C5U5qtN5JFncpNPj1SNVwwpDe2kv3sVXSmR9SS5Bn1RScFTUT3LStlY2NGomns2Sy1bWh0uOPJZSaZRQrysq9Ns7q6kXEZ69T2r2n9n+mW9qiPMgZvdugrz3SNd0mC4CsUwD71o9Q/aRo9lamOORXkxgRx8mtWHTHdmTM5SdI9d1TxHpWlabJLPcRIiISea+PvHurjxJ4ivNRUbYXbEY/0irfxJ4kvNadjI7R2+eI93X61krqcSNgUmbNq2RfBg07y5K3aUatNo/iuWztPsrEkDgfSs/IKiB2tmo2Wo3WkXqTktLjk55qfVNQ2QlYjxWZ0q7Uektii72ZiMJyKyyh7jXCXtIpp2MRZj1qqmbPSpZpyfS3FCzTqi4B5qvArVj+FTk8momtgfUxqEyF+aKtHSRCrHkUY7C1fIP9n2tleaIkiZLf2zUoAyQoqG+uCECEU9k3GtyGSZV56UJNfqoODmgJLh5D1qAnNUUBGwiS+d+Aaj3FupzUJPNPTJ6ZptKXAB9KDUsdrJJ2IFGQ6Y3UilGtACoz9BRVvpzykZFWcOnYIyKuLKzjTGa4VyKyy0ANglavrPQVXBKgUfbhEAAUUWr11itjINMhiAyAaICJHwqgUgk460xnoC2RXbemqS5bmre5OVNUt0eTTxFZGrYpzPxQ4elL8UMi2KYXuD3QyDWdv0wTWilbINBDQ7vVJNkERIP8RHFSg6NE1Zmxz0q50jwtqGrMuyJkQ/xEVv/DH7MEQrLdDe3X1dq3tnpFtpyhI4wSPihk6lLaJ0MDfJjfDP7O4bJVknXc3u1be3toLJAsSDjvTmcKeTUMs27OKySm58mmMFHg64vMd+arpWeduO9EGMyNz0qaG33NtRWdvZRk0nA4JHZcZIp726KtWg0q86yRrAvvM4T9DzSNp9uv8A1b9CfaJC36nAqbnYU0UbEp0zSK7MeauGttKT78l0/wBSqD+tQm50WA8Qo3/fOT/LFFNeDnIr9oz05pTDuFHjVNNH3LW1P/6m/rTl1a2x6bK1/wD2qNvwLZWpCQcc4oqONVwSKK/xGM//AMFbf/t0h1CAj16dGf8AtyP60tsJBNcoqfSqya53khTVpK+lTjElrLH8rIw/nmo103SJOYrq4jP+ra39q5fIU6KJo3LZPSh542kO1K0zeHhKD5F/C49nUr/LIqE+G76Ft6xCYDvEwb/eqKaQG7KO00plbfIcVZCVIgFQfjRE0DxqFkUo3sRg1B5Sqc4yfmulksCiF2gDYJGKuIQSmB0qjgY5GK0OmxM6AngUIb8nS2InsfNPqFCXOkROCGUVdzSJCpyap72+MhIX8hXTXgEWZjU/D8WSUGPpWXvtKlhYlWIFegtIHBD9faqy/s1lBPFdDLKIZQTPOJ0u0b0uagM150MrCtfdWK8gLVbJphycCtMcxB4EUMf2gnl3/Oj7dpIh80X9l8rqtKsbOfu4qiyC+iCTSSyr3qvZHDdK0gtlEfIGagayB5CZoeojvSKNIix5ps0e2rhrZU5PWgbiINnHT3plKxXArVnML5B6VZR6krIMmq26CqDjBNALclGwaNWBPSWtzOHbNCSncM5qBrjeOtMMnHWhpG1BCz7eDS+YQwKnFBq+alWUKMGucaGTTLBLxoxkHmhprgzNlqE8/nBqGafHQ00YMSUkRE1yq8hwoJqxtNGeU5YGr2y0IDHpq9kLM7b6TJKRuBq3tNDxj01pLfTI4hyBU5VEGFAFK2BsqItKVByAKkMCR9BRkrULIaALICcNxU8D8ihmPNSRNzRoFlxA/FFBsCq6B+lFq/FKcTb64vUW+k3ZogOmbK1T3Z61ZzOADVbJBLcvshjZ2PYCnWwr3AN/NEWtpcXzbIImc+4HFaXQvAFzeOsl3lV67RXoOm+H7LSolVY1yB0FSyZVwjRixO7ZhdE/Z/JOVku8n47VsbTQ7TTwFjjUsPYVbmVQuAAo9hQct0iE9KxybZsQu/y/ge1Qy3O7pUEk5kPFWdn4fkkhF1fzCytf8zj1N9BU3S3Y10VLSbmwMknoB1NWEOg3GwS3jx2UZGQZvvH6KOaZf+LNM0FjbaVbk3B43BfMnb+i1TSN4g1hzJNIunRNyTnfM34npSNt/B1l9LcaPpq5K+cw/wDUun2Kfog5P4mhm8RXFwhWyjmZM4xCghT8zjNA2mh2Vm3mbWnm6mWY7m/WrARyyAsEYgdTjgUPb9zqYE32+Y5d4IM9doLt+ZwKY2nM/wD1by5f6NtH6Vd2ekPdvgyomRn3P5CreLwbMxGUkkBHX7oX+9OlN8KhJSguWY5NFtOrIGPu5LH9amFhbRjCogx8AVr4vAd3zvmhTJ4xk4olPAtuCPtF6zn/ACouKnJ/6pfyd6sFwYV40QelBQ7u69BXpo8IaOpOInkbv6iajn8M6KgCvbmM/wDdyKlLLjircthllvZI8yJkPPr/AApMsOdzCvSo/DelRr+7klVT/CTTD4c00qcyMVX1ZOPTRWbE+JI71H4POkiaT70hx8ipVsIj/GR+FbmXwxaqxMcgwf4WUYoF/CoG7DpzyNp6fhTKcXxJB9Vd0ZYae6+qOX8+KkWS8g6EsR85q4uNDuIOV3Mv0oCWzmQnIx+lG5BUos5NckI8u7h3r/rG4frTzZ6TfAHD2zHoUOV/I0JsOfVkVJFKYQQDlT1UgEUFJPlHNNcBSeHpIT5kbLcxj+JOo+op/wBsEHpXt1qBLySFvMt2MZHZelGx39hqmItRTy5TwLiPhh9feqxXh2I5PuVt5cvKp2nmqkPIjksD9a0GpaJd6ZH56gXVoeRPEM4HyO1UU1yjDIwc9x3p5Otgwae6IZp+c4xUKJLM3svtUgIduRiiUAROBUWWQPJYoU4HNVs2nupwFq2SY+Zg9KIlMeMnGaVWg2ZqTTABuYChXt0XgDmtM0P2kEKM0G+nxxEs/Jp4y8isonsZCu7PFQTz+UuzHNW13IQpWPpVPcMF5PWrR35EaBJgXXc/FVV1MBkKaPuZWlGBwKrZIGZsYrRFeScvgCZBIeTmopbBWFWItdp5p5g2rmmvwLo8mZnt5bckjpQj3TA4YYrRyxCU8jiq+7sUcn0iqxmvzEJQf5SsW8x3pGvD706XTSM7aEeylB71oioMi3NdiZrsnvUbXGepqE2snfNI0DCqKMSTnI9ggsIoRyMmiPSowAKTdTSayFbFLVE7UrNUTNXAIpDQ8hqeQ0LIaZIDZA55p0bc1G5pEbBpqBZaQP0otX4qtgf5oyNixAAJJ7CkaCmTbzTkLSMFRSzHsBVvpHhK/wBUYMyGKM9z1rd6R4SstKUNIgLe560rmkPGDZidL8HXmokNMDGh7d62el+F7HS4xlFLfTmruS4hiTbEoX6VXTXTA/FZ5ylI0QgokzOsYwgCj4oaWXjrUEkruRjpUTszcGk0+SyEklLHGabDZTXswiiQsx/IfWprW0Nw5AIVV5d8ZCjOPxJ6AdzWguLuLwzaLFDFv1Cf/pQ8Ep8n/V+g+nVJy0r5Fct6QK0OneEofPu9lxe4yqH7qexP9utUt42qeIZPPvJpLaBh6QvDkfA/hH60RHZP5v2u9f7RdMS3PKxk+3ufmiY4pp2wisxbgYGSahe9vdjpUV9tp1rpy7baFUY9W6s31NFwWU91MI442Zj/AAgZJrUaX4NllCzXziCPqVz6j/atBC+naXEY7ONN/TPUn6mo5c+PErySBrb2grKLSPBoVfOvgE49KdTV4mlabaqES3Rmbkhhk0JNNdXDbt2B7VKJpwg3OeO/tXnL+pzm2owaQXgb3bGNqEFo2y3tUDD2UCo5NVvJWwqBBSPPbxYJI3E+2aiOoqGOzH4DpWOUs8/8zI/0LRxwXERx+2S8mU0gSYHBkOR3zTXvnCgBSSfiuVr65ICocfTFL6EL7tj2yRfMtyZBN6jz1oe4VpzvkbNWMOk3DDdIyjP6VKdI4GZBx0xVfw9qq2E9RJ2U4iwSMnIpUgdT6c1brpghyQEOepzyajmuYLMesdeQAM5rvw6XJzylW1rKxyQc0n2eQKdxAGOatppfIs3vJx5cKDcWYYOPpUNpfWl5CJbYq8Z6FaZ4FBirLqK0q209TkcH2qKW3EnBRT9RV20Kuen4037GnJAxRjKcH7Wc1F8oy1zoschBX0NjoPb6VU3eh3MTbo0Dj44zW8+zKfV/SkNmrDDZ54J6ZrVj6qXExKa4POkjKkq6FSOoYYqR4oZFw6gn8jW71XSNPklW3WNpXMe95AMKD2UfNZ3U/B95bbntgZEABI64+M16MWm6ixFlT+rYqrDVL3RZN0EnnW+fVC/II/p+FF3/AIXs/EcD3/h/bDeKN81i5wH+V/uOKqJYZo2KurIw6qeooixvp7F0MbOjKdylThkPuD/ToavCa4mdOP5oclCsW1nR0aOWM7XRxhlPsRSlsHHatzqGl2/jq2+0QCK01+FeGAwl2o7H2NYqOBzJJDPG0U0TbZIm4KmhPG1v2Gx5dWz5B3YbvT1p0drLKcuxC0U6RQg5wWqAXXB3cCp0VseqmEFU5oS4RiT5nHxUVzq8dvnYctQEuozXA5G0VRRdA7jruWNBsAFVtxaeYpbIqYo0j7ic0ssTkfFOthqbKdrPJNMNnjkY+tXK2vv096HvUEYwlNrbZ2hJFRJEqcmgpWLHAGRRzwSTvgA1Mmm+UNz1RNLkm9yr+yEpu4FDvaE9RV6tpLM2EQ7aS4tdo2kYrtYriUDWKkdqjl0vC5C1cG1xzniopS33QMijr8COBn5bDP8ADQctgFHzWmki3DGOaGbTyTkinU2ibx2avdTS1M3UharUZRSaYxri1Rs1FIDYyQ0NIalc1BIadCkDmmBuasdP0S/1eQJawO4P8WOK9F8I/sxt43WbUfVIOdrDgVwUjF+HvCmp63IvlRMkR/jYV6poH7O7TTEWW4AeTuWrUww2OlQBYUUYHWhbjUTKCFPFRlbLQikSBoLVdkaqoFBXFyrE96HlkJJJahJbofdXmk0lh88ntQ8kmBk9aa0pYdKbsMh5pWq5GSsQTAU6ON7uVIol3O7BVHuTSPCue1WdlatHZNNEcT3kn2O3PcdPMb8AQv4mkVPfsdOWhBtq1vplo12o82OF/Lt1A/8Aqp+hf6DoPYZ96Cit3WSS5un828l5d+y/6R8VZXESGZSgxDbL5Nuv0+8/1J4/OjNJ0iS9mDEekc89h7158pucr/8AUNCKhG2D6XoM2oyjK4jxkseg4/5xWngt7HRIvRtebHLnr+FEXE0NjbKkWwRjjGcH61QRob2dpWJEank9RXl9Z10otYun3b7lMeP1PdPgKnvJ7x8biFqa1tgpG7kn9ahj9Cny1JA74xRC293d8KuAB1zjisuDpt9U92WlJJUtkRzXccTHbjaD+NVtzfNPxEGPv9aK/wAKyxE0/Gahudd0fRLyzsnKPcXL7EQMC3TOSB0FX0SlfZCucY0RxaXc3eGKlQe5oLxNfReELKO6ezur8u2DHbpu2juT7cVsYUkuot6REDsOmaRLYuh+1+WhHOFG7P40Y4UmrOjnWq5K14MloX7RvB2plUF8tvP/APZux5TA+3PFaqfWLZIojZp5gblmXBX8KovENho88Xktocd9M4J/eRDaAPc9u9VkPg7QIYkurG4uNIlx961uWjXPttbIP0xWuWiMaW1/qB+nKVq0a176WYDbx75oX7ekqu/nKFjYqxJxgjrVZbf41ZBlTUbe7hVc7p7VfO/DBAb8qj0S60/VGmhiuRdzb9ksTw+WQfbZx+fOfess4yaTjuc4ad7L5ELKDuyDyOeKDvIpo7qGaORBHGcugHrb6c9KZPqdrbyQ2ywyBg2zZuVNmP8ASSDj6VWeKdYttCtmE9xbIZ1L4CbpCoHx+AHvXPXjqSjZGc1FXLZFb431bVvEksNjpunT/Zl5Zn9Klvc/FH+EfDl1o9li4nEkjncdowM/Fef3P7WNUiuZIdOSG1gjjK7GAdk5B3sxyM4BGO2e5qibxjqF3P8AbBq90JzlDNJMVwjdQvPAJ+nSrZYucnNrdmL8fjhtBH0Esc3bAPyKVpWjHrjz8jpXzlH4u1K1ukuotSvWeNgy+bI7IxHYru5Fbjw3+1zU55RbahaW96B96WL9yV78g5B/CkeCVbD4+vxy+pUepxtHO+5GY/GeBUxQDgkfShbSYX1rBcpF5Xmxq4UgZAIzzipPOeNtrZGejVDeP1G7Z8EpGOQeexHanzANaJDG2xgwdmJPI+lRleBt3fJPNRB/VwP96tDI4cCuCkDato1pq6CKOBRKBkylsEt7CsPqWj3WjXJiuF3Ifuvjhv8AevRlkYMMFdvUjHNF32mw69puy4VHPdwPUv8Az3r0unyrLtLkhJvFxweXWlyYnWWFykkZ3DtVh4wsl17SP/Emnxf/AJhaAC8jUf8AVj/zY9x/L6UHqukXGi3pgnG6Mn0SDuP71eeGblrOcucSxONrqeQynjn+Va8cqemXB2VJrXHk81nvImQSbs5GQKqLm+kkJVBxV54v0OLRPEF3aIT9nVhJCfeJuV/Lp+FUBZVJCDNFw0umaMU9cU0CiEu2+Q/nUksoCgLThGxOGNO8jcOB06muci0Yi26ELkjr2orYrJmQigWuTF6RXCdpRlqRpj2h8rGQ7Y+nvUS2mT6+frU8ZJGQKdyx4FdbFdEBSOAHC81FDAbyQ54UdqOa239RUK2zxEkcCu1JCkbS/ZyY41B+aDnAbLP19qMcheB6mrhYGT1ScVyfdgfwUiwSTuVXIGafPbLAu04LVdGGOEcDA96Akh+0SHHb2o6rYNNclYlqxO4jinSxhR0ouUSRNs28UiQeYeabV5OrwMLUhambqaWr0TyWx7NxUTNipIIZruQRwRtIx7KM1sfD37NLzUGWS+zGn+WusFNmJjgluHCxIzE+1bbwr+z6O523Oo5I67T0FegWvg3TNOiVI4k3DuRTbu3lt1KRL6ewFUjHyB/BYaZZaXYQhLWOPKjsKllMb5bkY7e1Z3Q/PF25nJC5/Crm4lAG1ea5pLgaLb5B7k7uhJoMlwMCjOME1BL0yBzUpS7FooBdZWPLHFNWDB4OTRgiLjninpCqD3NSlMqkBCMjrTlYKMYyaIe3Lc1xiWJckc1CUrKoDdSivKw9KgsfwrRQwFNcs7FP/wCWaepYf/1pBuY/XL/pVJMfPCxdFd0Q/QsBWksvX458Ssf4XVR9B/8AApZ7YZP7EMjvJFE0Niby6WKMEIuB+FXd3cR6VAYIyN7feIp2nQi1t3nP3uoHzVLeyG4mZmPfjJr5z+o9RKEFjx8y/sasUVOVvhEMiPeSqFLNk9K0VjYCGFFwAr8N1OMfAqs02F1czKu4R4ycjjJq61C6UWwMMoVpOOPvYHvQ6DpceKDyPkfPNtqCB727tbDKxuJSpwGxwBWauvE0ckxiW5VW/wAoPP5UXd2dzMoEWQeCM1nR+y68udRF8t1JbkZJdSGZiTnBBxkde/FRnmy5cjgvau2za/U09Piw1eWRq9Bsm1XJVyR7nPP0rQ2+h2Nttmkhi3rnErKC30FZvT7298LWZuNXEVzGh27oTh4k9yn0HOCaOvPFMGoWyT2sgMZXKsGBH5e1Xw5YYcWrOvf/AHMufFOU/Z9Pktbi8wvpwiL1PQCs9qviW3tIvMhlS5mLbI4U581z0UN0+Sc8AH2qhvNZjlbfcytNGhLYb7ij3I6ce5qpg1WfVtcxPDKI4od9nAfvyqx2l8dvYDrz84rNi6yXUpyS2Xk0w6SMFcgu98b6xpDMINFS5mk5e5ur5VXPssag7VHYD8STR+n+IJdd/wDLkQpKjYfDBk3DrtJ6gHvQeqeEVgaKWdJRLK4Qr5oDRg9PRnk5xx1p62NpoOjPq904tXjG04hG/fj7uP1qyjOaue32/wDf8E82THpTgWGpC7tkmi892kaB3XDbQM8DBHQc1kfDvjXVLO/hsLy7s02riSedwZD8q3AOOhqTSynjBLzW7bXcxBPX5uAwcA4UjtnnmsJdXJvL6K2k05/NAEYdACB2yf7/ABV9MrpL/kz9ubPTP2nnQNS0S2kmkd9RVxLG0PLOpOGznsc4z7kcV5rdXozeNLAkQgxHGkwx68ckLnnAACjt3xR+pDaIpjfPEscBYiNSWG07VH4ZyB7kVn5raWG2ZVDQl55CQx3OQMY3nsO2O5PxWvHjuO54XUdTLL7XwuAd7cpp6yBmaRyWZEHB56ufzwPxoSeKSB/syLI84ATYnJcnrx8DitDaWCuUbULuDTrC2UYkuCA8pGfuJ1Iz3PWrS3/8N24aKG6lkLIXumhctJz0DFRksT/CDjrnGKvjg+/BlbopLDw1IJIY7+WO1BhMmxnxwBliW6AfSrWwto/si3VvEWgRXCfuWVXzx5h915wB1Y57CiUtlS3kuzpX2C4dt32vUB5sqRcbAEZjjI/zbRgd8VeWniFra4/hlhhULA8rEsSBgvyByR/FgccDApeonHBHV3L9Nhlmmorg9C0gm0020idJEdIUUiQhmXCjrjvVnG+9VBO4n461hLLxXZrOIrq9gj5ww3bsYxnp7Zo3T/EMlzrJjtwWt1bDSZzx8V5GpxpyXJ9HS4RrJCYVyzIE6cmoy6nGJUUkcc4z9KZ4o0J/EdpALe/ax8s+kovMmR/zmsXd+DNRtJIpI9avpjHg7ZWyrHtkVry4owW7FxvV3o3scgQjdtZj+tWNrdPbusqIAOhHuKyljc3GxfP5focfzq4tpiWAGcY5O7v7YqMM2l2jp475LXX9Bi1qyZBxxvibH3D/AG/lWBsLX7PdPbSq8c65BK9/nFekQ3Dz2KrDzJGPu5xn647f2rN+KbIW9/BeAA7xtYpwc47e1e85RnFTRgg3FuLMB+06z3W1jdfxK0lsT7jh1/m1eeKyouc816Z+0icS6fCgJKtJHKuRznEgryidhFK4zyD0qslqSZfpZaW0FLIzvlulPN5sBVO9VRu33c/dqISyzybYgaXQbNYcSGY8jNcHYNgKT9KWCxIIMjkGriztYo13YDGlbSO1gUKScFlIFH26LnIFSAx7iWUAUxpVViYqm7YLHzSxxDkc+1Vt1cSXHpjUgfSnTb5GLMOR2rluo0X1jBFK1QUmzoYFgXdJy1Q3FyznC9BStciYd8U+K3RgSTmlvuyqVcEALzqN3AFdsA4j7UUkDSnYg4p5hS3GBgtXWCwNo1YAPyaFn2RcL0o2cHdnacnt3rZ+DP2bPqbLfaohWLqsR7/WrY8bm6RHJljBWzypFeZwkaM7HoFGTWx8Ofs11DVist2DBCedvc16P4d/Z/pehoHdFkl7s3JrQPMkI2xqFX2Ar0t2eXSRSaL4R0rQowEiUuOpI5q3lkAGI1AHxQ0lyjvgdaZJKduBTKuwab5Gy3JRsHmh5Jg7cmklJkXGOfeoWjEaZzlqLbCqXBEzZlwBj5p7HPANIkDyEs3AqeKNVHHJpGxkNiiJBJ6U144169amZy3oH6U9LVQNzcmotlEChQw4GBSFMdKKcBRjGKElfng8VNjWKWCjBqCQhxzQ90ZZVIjOD71BbR3EUZ86TJoOI6YRIMDI6qVf8iD/AErQxzJH+0bWYhkC6tkmUHv908fmaysNwRcJv+5uAP0PBq916cWE/h/xGRhYWOn3pH8I5AJ+ME/lXSjqxSj+pnzbZIyNTqd2LaFYjnhOgHes4twZJiAdwHvR+vSF5iA2ARjNCafbsh6kkjt1r47NkeTO49ketgio47LrTSArByB6eAelWGn6a14CzkiNTjfnr8CgtOtjeTxwKMbjyR7VrFhjCiGIYCnAH0r1ukw+orfC/kx58ml7cgn2eGMAsFVQOvv/AHqs1XX4LGNymNq8Zo3xBfJYwiFUYvjLE968f8X+KIraRvtBMUa8nJ4qHX5pY5eli3kV6Pp3mdstNd8RXWoI4jcwp0JB5rL6TZajpdqsYdv8Nld2SRzgR4Iyv0GR9M0HZ+J9Fugd+rW4ZjwvmDGK2utyjxPY2VnoNm9/Cm1Iru8iMFs7DrtHDSDjPpH1asnR9Nklrjni2vnbf4PYmlhSilsyfWl0vRtBsniUahf3jCWDzn2xBR1dwvWNfxySADnplNa1q8sY7O+tbKO/vrWV2kuApj+0xsCGGzqBjaQAeCvyaNv9I1HSrpp9a1Swu52jDkMnlMw/hVF7KBnAHA575q/0bRW1zyhBa+YgBZpi2FPsMdgPzOau1OORY8Udl/JheSMFcnqKDRLHVfFF5a6i2qgQKu/y8fum/qfoatNf8PXfiq2NomomW3gcxOkSkgvk7ucc/J/+KGTT0bX5nhDRWSxObiGJxGWmGf8ALlcY9utYnUf2k+KdMmubU3sllNE+1bcIAQBnOFx6R0/MVTH0tr28fBjyvvHc9B0XwFo/hHSLueaOVLYhSzygIsu05G1c5PP8qzUsOlTWt7qdhcTtL5hVY5WHTttOOF5Bx8Y5rPW/jifWf3Wp3ckryD0ySPnr2orRLh//ADWmSQie1lcZUjCBvg+/envJrtozyjrg1fJWi8hjugYLczvGBHH5mX53AKAO5wpP1PwK0tjoUdosUupo01yimVYRtKxMTnc2WALZPAJwKbZ6Np+gzPPKT9pckqpYBYl/7uQDjPX2rLar4kkubryYzPHbK5m8lvL8o7RgFsAFuffgfNbcVS3Z4uXG4PSjQX+sXbRma30qOcyMLeIPcweuQdXZx178Lx6SSeKr08UXFnAlzqWokW9smwLYKSbuUjBBlYbeM9gccVUaRNfeKvElvaWDT31yVwgu0jaGKMcM7IowFVSfzq1/ax4W1rTtQ3G7uNQtYgpTKiIRjpgKvpA/AVoeVJqL7gxdPKe/YZYeIP8AEoS9tZxRRqHCxO7SFmz13MfvcdSPyFU93reoG9CR2+Xwd8bKRg5/hP59aqdPvLvRYkjkRpEf1Ko4K57fJ+asL621C5czJayWx2ZkUsFIX3J/hP1rI8KeS3vZ7OCChFJOi307QY9Zk+0ut6CvXyiSoI+On4Vv/BtjZ6TE0kEjESkktITkmsP4cuRqIa206+a1aNQTFOcSNxn7pwea9G0Xw7+4QSNMCBjqQeetefneRe1m6Ma3PQtDu14jYjawwG9qlv7RULDg46Cq3S4jbqqgMNvT3q31a5tbaFJJZlXzMf8AUIHNaMbc8NPsZ2qn7e5n3QpKcAAdMUbaLuPGMfFDz4c7vSATxt9qJ0+byskdTnkjOKxqm9y74Le0LWzCRCc9/Y1F4iVb2yeQLgptcZ7kGgbCOS3A864kuZRn944AJHsccVb6uymwuJdyiF49xyMbAAcn/ntXrdBPVGUVx4MXUR0yTPGv2m3Sf4rHAh4jgXPwcE//APQrzu9t3e8lVVJ24B+uBWm1i+bxF4lcgYjlk3E/5Yx/sKqpLsK0zrHlpWLfTJr0La2Q3TrdyZVCxIHrwBToo1gOY8E+9ELDJMCSSD7UPHBMjNjLf0o/dmhyDLdkb7/Wj4ofTuRx9KrI+UI/jqWLzouCTzUpIKC5JJVb1Jle571JB5b/APT4PfNE2CqRmU5HzXXzQbSsShD7ikeRcDLG+RrpBAPVhmNVN5bLOxKcGo7pbhDujfdTIrt4gBMhFLpfKZROtmLHD5CncM1Ipc9AQKc1zCy7gwJ9qDuL8nhBigk2xrDDfGFSo6060aa+mWG2heWZjwAKf4X8Maj4nuwkCERg+uQjgV7T4d8Iad4ZhGyNXuCPU5HJrXi6Zz5MmfqY49u5nfB/7PTEy32qhWkHKp2WvQUCJGFjACrxgVGJd4Ipm0qnLda9KEIwVRPJyZJTdyKKS6dj8VE1wxOAMmgnuWUHHNMjuWlcKvBpLL0Exxqrlj941zgM/XilQc4PJp0RRXINCw0ccRjpxUEsSgGRgce1E49XTg9KljVMESDI9qXUGgKONp1yvC1KLYIBgZNFB0yVVcAe1RpIwyCOPeptjIgYKjYI5pWmwpHFPkgAG885qFtkY3OcmkYyBpJCxINQmMKpZzUlxMTyo5oZmA9UrZ+K6hhpcDoMCoJZ0wc80+WXeuFGBUSWgIy1dSXISIp5vQYFbSysrbWNKk068P7jUYAN2PuSAfe+vAP4N71kwgQewFabQ5PtGlquSDG5UEdRg5BH50ryaGpCZIa40VOnzXAV9K1I7dQ04+TID/Gg+649wRjmrm0ToAMk/rUXiHSZtXSLU9P2JrNkNoXot1H/APbP17HsePaodG1KK/gE8W4YO142GGjfurDsRXz3X9D6WX1sf0yNfTZ9cNEuUbXwuENzJ6QHUA9c/lV95SxO0nvzjPv2rI6BeLb3qMcBSCp4xgVqbhiQreojrlTjNen0GSLwV3TMnUwev7lRr1vvYSlAATt/D5/WvNvF/hWz1T1O6iQYyR1APvXqN81xeRGKO1YruyHLY/nWX1S1iQrHO0ZeVSwTPJFeV/Usb1OcP3+Tb0WaUKp7nmml+AtL0e/huJbKOREcMQejjPNevhLDVwrxXU2xYfIJgOML3Cnt05x8VmpdNleIFFDqv54q10fUo9Nt3gYIA2TuA5U4/WvJ6X+qS6fLp6q6fdm3rG88FK7aMzfW7apqVtaWy6sYt3lxzOMKpPAX1nPPX8KTxD420/wBpH+DadtubuQEzHfuOT1Gf+cVcpo7anM++9uEhBJ81jyCfb5NV7eBfD9qw1G7tjOZwyqZmyikHGeOpr0un63Jmwt7pffsYckccat/oee+C9ZvLq/khXzrWOY5Jj4bdnIweo+oq68ZeErPUbmCfU9SNxeiMlTdSgFVHIXOBnOfcU240y70y/utNgsIizASxMkmyTb2wf8AnaoLfSFazkOoM8f2cmUyiX0QBuQHJ/iYnPuOvTFNju7hyc46lcSjk/ZjpqHy4rmcSsof7oIbd0C/PbjpWvk8G/8Ah3w1DHpUdsrxgS3V7dzgOrjOAikYUEcEE/rTLjwPaPeWeqG9vDDC6OkLXOI0fOAwHYc9qufEuii9tbd7nX18pcrO10hKSIB6QqjHIOSMD4Oa3eopxTvjmzO3FNWWdpbapq2n2N3fWsKtKEJ8yIAlSvJbn0g/OaoNUbT7e6ubu4ihulgljRmiTdCsXQjpwACSce2cVRyLf+J7tbCHxBGthAiQFCvlPJgcHGec49xS2Utrouq382m2uqS/ZVHmLczKYYzxlhj3xwvPes0ZK/a/9/8A4MqXO5qtF/8ADvgVXu5rFYrm+j3B4odwki3ZUADpk4474FY3xh+1uz1qO4ie3ia0RjsCg+YMfTv/AHqLUb6PQka71a+a1ubfMlvA3qjjVs4VADx+GMdcVnJPG+kaq1tbQ6G19JGzBrsqQmSuNwQDrgdWPbOKrHHKcbadFYdLKW8FaLXwN4kt49Ok1G30wySzTLaqZLYNgY4RTjr0+vHtV/r1rLrBea5VbdrqTyZt8RV1RcDeD/ECeOnau8L+Fo49KgNtdt52RNDbAnaMDAZs8Z75/DPeipbm+t9WdtS0k31zEgKCCUpHECMnA7nOeensKj1M1quLJQxNPYi07wlpwVYbqaHUXP7zZIFLsoODjPsaP/8AAFpcK32CXU9OU87be8kjA/8AaGx+lF6UjXupm4m0g2siKACQC474zj5rWaepu4yywT2/usq7Tms6yzbuLdGuM5QWxhx+zG+YFD4x16GN/wCFrsnJ/GoJ/wBiDpKsyeItQmI5xMAx/PrV14m8Oa3PGEsnhDPJuluZWy6oMEIoI459sVo9KM9tZRpdXLTyAcs3c1uedwgkp3f8DR6nL9Sf9gW0sbqztI4Z5PMZFA3DjOKNtmyRio7i5MrbQeDx1oywtDncwI+ory1u6iLJurkG2qZ/hJ+ayv7WPFy6Voq6NBKDd3YzLg/ci7A/X+Q+atPFviq08H6V9rnbfcMCsFsCMzN7n2UdzXj+j2N94y1WXUdQkJQuZbiVumPYfAHAr2+ji8cdbPPyrW6F0rS5rXQb/WJgRJMphhz7Hgt/Sqq1tJG54Y/Nb3xfKiaHbWsa7EaX0p7ADp+H8zWMMotVypyT2rTqZfFGojnsNi7yce9V1xM8eYoU6/xUbFcSTkhj+FTR2wH3wBQ1VyWUbKq2hKDJ5ajFVAN0jYp12rNnykwB8VHbW7P/ANT9aVu92USSRJd7fs6NE5J74qOBllhIduRU0qxwKY+oPcdqrLjYkmyM5PtXLfY4IZFPMbZqG4U4G7BpIYZpmAHHxU81tKwEeMueAB3oqLC5IpZ7UyPiJtprReEfAd/4jvEADJaqfXKR1+BWn8G/srudQlS81TdFb9RF3b6165ZWUGl26wWsSxoowMCvRw4HLeXB5ufqVF1DkG0fQ7Pw9YJa2saqVGM4ps4JclmwKnnnCHLGqq6u2ml2x8gDJNbNlsefu3bCd5c+k4A6mqXWPECWp8tGz81X3fiR1uPsy8AfeIqpuPLv59qtkk8n2oOXgZR8luYpGz6OO9SQxIo6AGppLtEGwHJPXFM2k42g81A1ERyWwvWpobVi24nmnIiqwzge9FY8wfu+AO9A45IwqksQTXKpbnGB70oRYx6iSaeCdoB4FCziCUhSAhz70yWX04Uc1KYRnOcAdaGmljVwB1oUEiZ5mGDwKglAHqkP0FS3F2xIVEyaF2F2zI3PtXafIdXgjmPGcfShhCzMcjOaJlfc/lp+dP2iBc5yaDYyRD5AjALdKinlKYCDNESJNcdcKlI8AjUDOakx0Qxxl1zJxV74aYf+Yi+Vcfy/tWeurto/SozR/he7f/EmjcAGSJgPqCD/AEqOVNxbHpGnZvJkEmAQvuP+cVVa5o8t1OdX0Yql+B+9jJwlyo/hf59n/OrRzuVveh0kaGQFHKEdGrLDqKThJXF8onLHb1R2aBdD1WG/V1AkhuYiBLbSDEkZ+R7fI4NbrRbwNZMJH9UbcDHQVgtZsEvvLnUNBfRcRTxHa6j47EfB4+lRaZ4vu9KmSHWkERHAu4h+6Yf616of0+anjx+hP1MLteO40pPItM9mejXV8QwWJtzvwE2/mTVbeaakMm4lHbHqJAGCe1Qpci9Czxz+llzuQ5Hxj4oi3nECqwRSxb1SPyfoBS5MizP3gjFw+kDktmjBwqg+3NZPWDf2s0qwW0L78bfMJAX5BFbe5vIpZyApABOSTlif5VDNCkkSF4xh/wDOM4FeZ1XT698bVx8qzTjyV9S5Mn4K0q8GsS6jqVwjySfwIMKB7hegOPatRrpTT7ZI55rKzhlkC2iSNu3tgnAB6HGeBQ5tbe1k/dymJh2BrGeNfHmjRXttbwWdtrGsx+mADkIe5J6D8Kp0WXI4yx5Y+7yuP18Ib8O801oWxJ4mvZotQsryUW32pQ0dtEp5lbHU+yKOSf6kVYaPDAdO+xS2xmBJd5JFBEzscl2+Se3sAO1UWheE77UJm1PVrxnvpSHaSPomDlY0HZQcfXrVjomntb+IL64vtUuLq9uPUYyAIoBnIRR+tOox0OUZf9lJwUF6cexT+MNbu/DUsVvC6S3cgOycn0qgJAKKegPTPwawt7q+o3Ur3GoXLTnkBic59+Pxr2fVPB1rr7xvcCSQx8LycCqafwBYQlztTrgsT3+tNPNF17djPDHG7b3PN/BtxNPeyySxFAzj0lc7cdCK1MaWq3Mlpofli53FJ766UyRxMeqog/6kg+oVe5zxVpF4BvLi6KWV39ntAu6QRLiQ/G/sD8c0fpFhovlCCCJUlhHlmJhtZMfHt80qnGMtSW7LP01te55zP4Ckuxc6jKlxqdws6Rq9wpkd1Ocnj0oBxwB+NCDRL/QGhuROYoJbgxzupPlwv0ViD0wCVJ7cV6nPpUuqwNbWV88EaMygqSpRu/PvQGn+GhaSPDc2d3e+azBnuHBAGOHPYsckdOlCPVZG6mdck/cybRvCyXEdw11ue2AIiunm2EsOCVAOduec96sdF0i2juLpbeTfghVYsXyMdcn3/Sq+LwNqNgojsGmurNF/+iaQoR/2N0z8H860/hP7BdWsq2JMbRkxtHMpV4nHXcvf+tSlimpJpLSBqk5J2Cab4Qu/t0dzLfzOImYqFLAHPY88j8K1jxNbxegKzD/NUguEtowrspfuRwKrr/VVweRVJOMF8krlNgeq3pYBM4J6imWkPmxEseAOp7VVyTNe3SqMkZq8Se30qyaa6ljt4U53u3GKz4m8kmWmtEaJYrNQIygj29cleTVP4s8b2XhC3Kti4vWH7u3U9PlvYfqaoNZ/ac18/wBh8PxSEk4a5Kcn/tHb6mqzRvBE2q3IvNRzLIzbsMcj8T3r0cfTxhvP9jM5ORS2Wl6v4+1c6jqjsQ5GOOAOyqOwFeiW+kQWGnrbWiKsQYLntIw6k/6Vxk++KMe0i0q3jt4UJd8LhByfgVWeK9UGmaULVWQTzeltvRB/lH9a1TyaY6pfoJGOp1ExHi28a8ure3tSfLiQ4J6nJ6/U9fxqjW2YDk7mqyuWWa6eNWHowgb6Cm+WlopdW3uexqkb0pM1JJcAkCR2+Xc5NOV5LpwAMRjvUkdst04aQhBnpRdyUgxFBgj3rq7hvsRSRCIAORt+KHZPVuHCinTzbF3zKR7UIbjzxkEhR2oUxlXcgv7ggeXGOT3qKKFAOT6/eumlDOAkZJ6Zpkt7a6fkTsGkPO1e1UUXWwsskVyWejaTe6lcrBaxM7sevt8mvVvDH7PbXSWW71FhPc9cHov0rA+F/wBrWj6BbiIaY5f+KQYzWysP2paFreEjuDDI3aTit2DHCO8uTzeozTk6jwbaW9S3UKNoXsBQF5rO2MlRgVmr7UzJcKVk3RfB60WrLOhcn0gdOwrZqsx6SRb83ko3MVTHJqo1rWFtwIrZ9ueCaA1HVHeUW1qQBnBYUHdWMzKsjsWC9SaWxqGJY3FxIZTyp5Joy2s2imVY0wO5qJb+aMKhXCDj61NJqTwuAQATXKgl3Baxs2F5Pc0asQjGDyTS20PlE5wKdLOqsAgyaiXsj8uJTvk/KmtckH0gKlRzO0jcjaBQcpI9RfiuCg37Uo9TEVFNqangDmgPtMf3OpNPhty3B5+a6g7Erai8oKgYAqOPdK2VXn3NS+TGud2AK4Txr6SMDtRugDXUJ6Qw3VBtUnP8VSnG4sqEk96QICDxgnvSOQ6Q3yA2Sq4PvTfsp6ls0rzbBjJJ6VG1xtIA5NT3HFnl8sBRQod3JOcClllCn1n1HtUXrk9PRaCQwyUooJ6tUmkMbfUILlj91wMe4PB/nSLEoBUZY1zDyjnqRyAKSVVQyZsJ8xMR+FDMyyDGefmiZW8+COUc+Ygb8xVXMxUn4rwsknCRaMdSCY5TGdjruT2J6fT2p0+nJdR5gIlz1RvvD+9QwXKOAsh/GjoCE5wMHuK6E+6BJdmZ02V7o8rPpVy9m+cmBhmJj8qen1GKsLPxrJC23WbB7d+huIQZIz9R1H61evJDOAkyCUfI5/Oh5NCtpQTCzRk/wt0p3PVyLSQZZXlpqCeZa3cUseP/AEyCfpjtUl3PL5bOxZ2UcZNZS68KOjmWKIhx0eFijCoDda7pw2tdyTR9NlzHu/Uc1DJG4tQ2Y8VvuZD9pN34putSu7PS5QNP2lgqgq0g49Jbv9BjpT/AXgJtPRbq8/fXkuC7sOnwPYCtdDr8ZYC8sARnloGB/Q1b2mu+GxgtLJCe4mjK4/LivNy/jcmL8PGKiu7Xc9R9bFQUYqixs9JMW1YrnaRyVFTrosa3DzpEnmscsw6muttU0u6A+zX1s+faQZotZ0UAxzDr2IOfiq9P0yxR0tfyeZKbbshksHkjKEyBc5wCRUCaWd6wup8luCDzz+NHi5kI5b8AKRrrOVJOfpWmOhSUmI9VUF3Qh0jQ55yB5mwtg8+rFfO9ze3Vz4oieKcvdTSr5aq33VzzkjjHwa9U8ZaBceIlKxX13AmMGKKQhfyqm8M+CrbRZd5j3yg/9RuT+dNlzqU+NuP+yePp3Vtm20uxRYlMmM4GeatY4bWLkqGPyKqop1gUF5Y1+WIFDXWvabADv1GHd1wJMn9KKkvyodxbe7L2fUFhUqgxuGCRWcE0dnPJOhcu5yzO2Sx96qLzxVZscRvcTf8AZGQPzNV0niV5DiCzBPvI/wDQV045clbVXkeMYwLy51OeVyclR/Oq2+1HZHmWZIR3LnFCxpruqAbVaCI/5E2fqeali8HRk7ridGkPwZW/XilXSQX+ZK/t/wC/2H9X/SgeLxLHBldMge7m/wDusNsa/jQq6Bqnia5+06jdSTjoEU7YlHtk8flWssvDltAFYW5kK9Gl9R/Begq+gtRGoZjwO7dB/atGOSh7capEZu95bmf0nwfBZhfRGfcgYH+/41fxBLUCOJN0hH6e5PYVPPMkMe53ESYzvbqfoKyuqeJkZmgtf+ln1ZPLfU005Rxby3fgSKll2XAVrWsw6csgiYSXJBBl7KPZf71ifEk/229tUX+AAHnvQus38jy7VycnJx2oRLgyyXE7cbInYZ98YH866DlkktRpWNY47FVLeje2zlmJpYppc8rz80PDbfZgJHIOOlWFujXUbykqoTkk16PHBz+SaCZAG8wAP2FQGVY2Z3YFj0qP7bGEIVAzH+I0CzgSettwznaK5Rs7gKmm83/qnIFOtrWSeQRwKX3cBQMk0dovhDUPEk6vYxPFB3dx6a9a8O+EtP8ADNsG2ie4/ikb3+K1YuncjLm6mMNu55b4o8OyeEPDD6xdlRcyYjii9ia8hE8k0peVyzNySe9e2f8A4h5pJNO0ePJWOSR2I+QOP514XE25gO4NWcFHZGRTct5BpV9vpxipIElVSyMQVNPskEowTVnDaKRwDU5Sooo2WXh7xXeWrCOVmePI4JzXpEXiVNSsUtrMhGbhs9a8s+x7FLABDVroF3tkWSF8lTyPY10c2n7CvHf3PSbTTo4ojI3DDknuaKmRxCfTkdQDQ+kXwvtvmrlwMgdjR9/IscZ2HJatsWmrRnezpmWvb5IsgL6845qaztpLhBNL+RohdNVphLcLnJ9IIq7h0qFk/eHGOiiuSA2SG7lPqdcA9AKcziMbmOKjeb1cLyPaoUPnyMGG7HvXKFlNVDZblpAdgzQTJI5AZyR3x2qxdY4h5aDBPU1BFahcupJPsa5pR4Cm2V7WLJJvik3MecGrG2up4h+8g3H4qSNGVvMkUAUaLmNFBMYYHpSN+RkvBWzGS6uUURNEvUk0SywQjfgSMO9Oa6QPJzg44FATSpEMlmbJ6CpyfgpGPkne7KxlmAC+wFBte7shSPpTLibap7fBqsknOdkSEseppUilBxlklJCjkCmxu6rkAlj79qZDbO0is0hDY6CjY7aVsBFyTQbOSoGWJWbMnJqdLU9d3HtRcGnHkykUrQt/ByBxn2qbYeQSYCPhDTIoN3Lg0X9mCEg8jqSaQSrs2qCOetJyOXen4k0uLBzsBQ/h/tQN4p52jI96J0XcLeeIjGGDD8R/tUd6h9hjpXjdXGpsviZTtIVYjkYoq21N4SPVx3FB3AxQTO2M8A5rznado0aU+TYWupW0wHIVj79KsUkDDIPX25FeexXpDZDcirKz154CPWRVF1LW00Sl07/KbmFcjOf1p0loJH2xyBiBknHAqgtPEqSELIEPPU8VYR6zaSEhZWU9+4rRDJhktmZ5RyJ7ohl0gTPloLaVD327TUMnhexlHqtmQ/6Wq3gmWYZjkR/+01NuOQuCPk8VyxvlHazKzeC7Bj6Q4NQf+C4U+7cTxn4/2rWTBVVmOfTzxzUKI0oDANg+4xSytDqRmD4XuFX93q9yh7epv70o8O3g4/xufP8A3NWqFs/TBNItkxPPBpbkHUZk+GrluX124/F2qM+Ekf8A6mtM31c/3rXnTw/pkJPFImj2iMP3MeffGaf3A1/Jk08F2Lf9S8kl+mKmj8HabCfT9ob/AN2P5VsIrOFTyFHwBimpbNlt4Dc8bAelUUMj4EeVGZTw5pinP2FZG93JP86Oh0/yeIYYoF/0oM1cG02nc6Ko7FmFJvt4+ssQx85oPFJfUwequwClh5nLs7/U0VHarEuFVQaiuNe0+2B/eFyOy8VQ6l41EalbYKme4HNQllw4+ZW/gdRyT4Rqj5UC7nKxqO78fpVPqHie2ibZb/vHHV26D6CsNfeI7m53F5WOevNVD6mVYktyfmlfVTmqxql/JaHSJbzdl7rniKW5LbpSQT3NZ5b9zuG/qaDuLsynJzj2xUAfv780cWLe3yaHUVSC7iUldxDf3pWPlaBdyqo3zyRxKOpxnJ/lUUq74Bkmi79xbaHZoSG8yRpCPbAA/rXqdNCnZlnK2kUD56O2D808CV7VljIYZ5INIWVgXk79Fqy0LR7rWpGtLWEl2I6dAPmtijboMp0rKZDI0xjCEADlq3/7P/2errGL++DfZVOQCP8Aqf7VqND/AGZaZpaLNqJF1OBnafuj8K0h1W2s0S2gCouMKiit2Lp63kebm6rVtAIYQadbeTbxrGqDACjFZ6/v51bcZUVeuM1YGd50ZmYnPQ4/Ss9qMUMcpkuYnJPc9AK0yMkUY/8AbeJL/wAFaXfKdxtLspIR23A/7V4iV2SpIvRutfQupW0HiTw3q/h6N13zx+dbjuHXn+lfPcatG7wTgrIhKkHsR2rG+Wi8Q+xYrKMdM1pbQgoT1FZWFiHxnitJpUwPpNSyraysGXCWi3USsDz7UZp+koJgEQRlj2qXT7dtvANazRtJTzI5Nu7OM1m3eyKaq3LHQ9AluIVRQUYD0MOxp1nbyLfPHeKVkiO0gj9a9N0XT7eKyjbYAcZrJ/tChjsJbfU4iArt5UuP0NbunWjYyZJamV93HbkB19TD37VNa2vmtkE/U0Ja7LlAcgk+3arFHMI2ICWI4PYVtIFH52RksFHsO9Jvy42+kVXrqCbSSASvAFEWyvdIJXJUE9KTVZoUK5CAwEhGd2etPCKr5Ucmnm3AQbeAeM0qIFUuFyV4HPWkb8Djgm5PUM1BI24japwKSSSXzPWdqnsKSWcR8DjIoUGwaQorswU5PUtQqkgAn1MenxU7wtNncSF6ljSx+XAvCFueppGiiZAlgbj95NkewpqWSxuWz0owSs5xjHsBREMQU+sBVxnnqTSWNYMtqwXchCjuT1ou1ndE8tVwP8x700ueka7j2z0FcqSZ3FgWH5UGAmcliFxhfjvXTHCEbcj2FRGWRwQBg+9NDboigc8clqRhOXDkj+I9vaoZT9lbbgFzT1QBNwJHf60LE2ZGLKWYmkb8FIryW+hy5unQkkumfxBoi8ixknBoPSVaG9illP3jtC+wPFWl4oyQQPqa87q43uUg6ZnLpcbs547+1VUyhVYkEHtV5dR+kgdxzj61XXkKlwIzvBGdvfNeTKJqiypbuT0PY1C0xQDn6URd5XecAEHGO/AoK8jkTBI5YZBpHGysWSreMp4YiiLfVHjbOQ3uD3qlLSNjAHzTfOKgkE1N4b4KX5NgviUqqhQseP8ALxRtr40uIjgyZHzzWAN23c09bw9zQWPKncZCPFB8o9QtvGcD8yIg/DrR0fi2wfBKbfoa8lS+Pc4/Gpl1Ag43EU/r9VHh2TfS4meup4n049yB7k04+JdMjwdzE/WvJk1EnK7+RUy3xxzIPxrn1nULsv2F/Bw8nqv/AIo08dTx9aYnia0YkIgJ9i3WvLWvj/8Ac/KmnUigJEhzSfjup+P2O/BYz1GbxOkbZQR4H3j7VXXHjF55fLSTaue3FecS6s5/jP50OdTYfxVzz9RPljLpMaPR5tYYy7pLqL7OB93q7H+lZ+9192kbynKiso+pSNwWOKjN43vQlCeT6ikcUYlzNqbseXNBy33PXJqse4J71CZie9Vh06QzkHS3ZbPNCtPzyefaoWf5pjE4IOK1RhQjkEhtxHq4+KUHnr1NRRn8KmQYGMk/WtEURkw0YaIc/U0FcXTXRAYkqmVVR2GaWaYw2zOGJY+lc+9FRwLZQIMAybRn3JrbidIjW4d4a8KTeIbkrGRHCn/Ulk/h+B8163omm6V4dsxBZGMvj1Pn1Ma8n8Y60fDvgiytIty3N+xldkOMAV5PbeN9Y0zUkuYr2dlVslHckEV6mCoq63PP6hubq9j6tluZbyQoucZ4+KIisY4ctKBk9815R4b/AG76T5Ua38BhckBn64+a9BTxVp+s22+wuopkI4dTnFa1JMyOLQdfajFZx4hQPs/hqh1LXPMRUaJJMDLqOcUDe63GszqJMH3I61m9S1rad0b4Ut6iDy1LKYYxLcaxaLdh4rVYpk5V+9eVftI0aKS/PiHTl229037+Mf8ApSd/wNbzTrlJpGmNv6JODnkioNc0FI7SR4XjZJQTJGx+98VCUXLdclU0tmeQW0jM20jr0NaDS2kACkE45BoA2CRSs0HqRW+6eqfFX2kmGTAchT2qM+CkTU6I08zRupJRThq9J8NQhpVjIwDjFedaVJHbZKsCGGDg961mk6/LaOBtJQjg9wayxaTHkrPY7SzQQ7GkYbe2ayH7VBbW3gTVGz6owsi599woe28T6pdxbY1wuMbjxXmv7YvGcjaeNC87fLOwaXHZR0FbYTjKkjM4NbsO8H6kL2BHEjYx07ZrfwASJjAORya8g/ZrI3k+rIUHivVYJJ9gWIeojrngVsiyc0Z1YYIjllRSex70chjQAkj6ChzbRiQzEb36AnoKY0ik4HpA7jvUeTUFNKX5A47CuR5FU8c+9DLKsajy+Se5rpbplT72T3o3XAKHSzMSAVLH3NIQi4Knce5oWPM8rAlipo5LbYoYkKvYGlsNCInmDLKcDkA0Nc5J5KjnotWGAVyTUBQyHKL06sRSMZMgt2xIAq4+W71Pcq3BdhjsPemfZkR924lh3NSxxu528E5xu7ClHBWuSmVIHHYVJ5m7BY4X2FEtbxwncQCe5akMfmH0hcHvSN0MiHJkJCnCHvTPsxiHLcdqkllit2Kxne9Icu2XJJ9qm2NFCCPjuVA6GmpKsRP7vHcsadNfQ2SgO+9+yDmqm+vnujlwUU/wrS6WxwqTW1Eg8jDFTnJ+K1lyRKodTwwDCvPoHjDZEfTpW5sJvtGk20g67Np+McVm6qHtCuQGY+UT6c9QQe4qnnOGRkXa4PXt+NXNyOo71V3ILKOBlT+Yrxp8mmJU3AJ83cFLMec9aAm3AJnnAO0NyKtJ9jSHaCMnjNVkkEkzOy8Khwfg1MqgCd2BMi4UqApwvWgpMAjB3Z6mrC4aRoypRQRwWHBIoOTakbdSc8GnQ6YOcgDPFRtIV709ufvEmh3GDkmmoNknnEGnCcihiSOaUk5zijpDYSLojPNKbw+9Bk00nJycjHH1pfTQbD/tjY+9TWuieh5+TQRbLA5PHauLnNFYkDUFGbJzmk83Oc/pQwfNc0gUEk8CnUUK5BXmcjBppl9RHPv9KHD5pwOe5x80aBY4tmTcXO0D7tKXz0FMJB7nFITuoitkhx0z+NKCdvSmAkHHHP6UpIzRQCTzQpI+PajbYFkXJ4xnOP8AntVWHWUNsJAXqQOtHabcsIxC7A4+7mrRJyLEWnmSR+ncEYH4zRqobfLzBWfpn2qBrryo4goyWAYqOuB0/M1ME84I8wPvg9q08IXH5J7vS7bxbpyW160kBtyfLf3BrL6n+yW2tYmmF6ZQOeB2rSXuoC0hLEDjoq9aH07WW1qzvbQqIp1XenPUVs6bM37WZuow/mR5PrGjxWEhSMkkVN4V8U3mgXOxWZ7djl4s9R8UVf2FxPPINjnaeTioYvCV1OokVGUg9cVuMZ6LPqa3sSXETM8co3rIOg+KGsbC4vZeSxXPJPT8KqPDFzJpKvYX6/unPDHkA1614b0WxeBJIJI5NwzgnoPeio7iSdIrNI0+4i2Q2sWIifWzDP5Crd/D63FuVkt2yerDjNXT+RpwYqArEZzVdPe3N8+xJMRHA69aolRK7PM/EvgK7tLzz4ozHGQSAvvWMa+FjMUuo2jYHqeM19GQ2vmRGSbLMpxtxkYqh139nmlausnmoFGOiilnjUkNHJR5Na+I7PbgT7Pkj+1a/Ror2/tRd297aXEecbUnG8f+081n9a/YReRXBfTZmVDyATjFZm+8IeJvDLbizyIp9t1ZpdKuxVZrPbLfWV06DbdTOrgfdKnNeL63Be3fiOeW5dpTM5Mbe4JrYeAv2hJMo0TxND5lo/CTEZe3PuD1I9xVj4k8PS6JerdBEmhjZZYZF+5Kp9vqKnjTxy3Gk9SNF4E0RdNsIhJ94jJBFbLJQBEwp6kj2qi0DVrS+sY5rdidw5x1U+2KuN+yNjJuJ69eBXoxexklyUsk8Ea5yfxqsurhxIjldqHoKK8oFt8jbvr3+lNmgM6sgHHbvUGm0a00mDQSmCVvNACNyOaPaEzRKIsFm5+lANaPgrcAKOgH8Ro7Tnxb7FygTj5IqcZdh5LuEW8S27bUPmSY5J6CntLhx1dj3octM7BEXaDREbJCnB3ydznpTOQqjY0qfvSHaq+5ppuzPlYFyBxmlgmhveD6wDgqPeiTHHBygKDH3MUrvuOqGQQB/vjLewPepsovoJGR7UCbiZ5OCqxdsdakUlSuwh26kmlbOokkG8ZmOQDwBTSzyLhdqJ+pqURqgy7YJ55oK6vUgJVBvYjoOg+tT5HQ2d44QTwq92J5oCXVZHIjthkd3I60kvmXLASqznvgYAqeO2KKGUKPYe1DZFEmVrQzMxZhtz1JqSK0Z1YlgwHtREtuVVWK+bg5JzTTLgYIVAOy12psNUV5RyeAI/gVrPC0hbTHhJ3eVIf15rMzL5g9gelXXhG4CXNxb5B3IGAHxx/Wo5lqgwvYs7lSAxOMVVXZ9LdBgA/Wri6GGOOvtVVdJuBXnGMV4WRF4FNOQ2Qw680FJmMMEJUN1xVncruYAkgBcDFVrIZGZAQXHbPWolivlBIIySDQUygR7NnIPDZ61YTqVJDLjHGPag5AB05p4joEnYBVAQZxQ0nTmipBjqKHbgZI4p0EhHPB796a+cbW/SnFgenTtUckgRsMDTIB2cjNNH504HI4pCMDgUwBByOhH1pMY61B9uhEvllgr+xNEo4dQVOQaLi0CxBkdK7rSkcV23HQDFA44AdT1pe/WlGOATgfFKfUehrjhPrSiu2ZxkjH1pT7LXHCBfXnOc9aXGTXAe+K7HQZooUUnIxXRjD5zjHcUnepI8k5PeqRYGi78NRJumnmf7ienceTmiry9jjIZAGc/wAPtVZbLiE/J7dqMtmaVMPEhgHBLj1GtMVatg4B8/bixjALfxE9h8UHJMujXsd1Fjeh5B/iHcVY3EtmrqLR2iJPCEdT9aAnsp3cyTgFj0x0UVSPtdnPdUzbaRb6F4mQ3MSqkuMNBjBBp1z4eZT5KQrvzxgcV5y97cWVyklpMY5k6Mv9a2Gh/tqihuI7DXLI28pwonUZU/2r1cOVTVPk8vPglB3HgluvAwkQ+YvJPtVRNFqPhe4+1Qu4iXAZSeCBXpv+I2uowC5tpFljYcFTWY8R24uonWQLt28J2H1q9IypsH07VoPFU4dbj1ABTGueSe1ayHTWswnlKB3ORk14lc2l/o+pLdaa0npOfR90/BrTaF+2C4tJfL1WFnbpleh9s1ydBavg9cgtpZE2/dXuf60SYYoU2ktJ3yTkk1j9F/anourhF84Ry5IMbDBX5NXM2uRvHmMbwx9OKdNEXFht6GZSochsdD2qiubUylllgVgwwM8ioNR1+NN0W5WbBOM4JqfSDPex4YMF65Bxj86F3sFKkZrVfANnckvAipLjPpHQiobE3Elg3hbUQDLy1i8h4Ld4s/PUfNehsPsikqnJGc9TWe8S6TFq1ozDEU49SMBhlYdMVPLiUlsPCbXJ53oWry+Gtaa2uWaO1lbDg9VbOM/0NenNfwSwoI5Meyjv+NYHWLIeKLFr0qq31v8Au7xQOS3aT6MOD80H4M8SNFKdHvzumi/6bsfvqO31FSwZPyspkh3N3Fp0bKVJctnC5Y0WC0YCW6KXA5bsKhZiG8oAr3Pufqa6CNsH98GIPLdl+BVG0iiiQ3sc6ZkQAsfvE8nFC26vayCSST0tzt65q3k8iNdvqkJ5+KEMBdyzHLH7uOiioSVuysWkqC0lE3POzsB1NPRBHzIERfYDJoO2YRAxLkH/ADnrU24OGDZCgeo55opgocEgWVXt4dhBPqzipWPmblyfVxnqTTFlRQi7cljhc9TUpTZGXmZVX/Jn+dBnEVtbLjavpQHlmNPmCIpCMR8jv9Kg8/7QCEI2L/F2FL5ayJ1y443Gl5GQx97EDdtHcdSfxod49vGUA9hUzvtzjnHHJoN33ZO5WPsO1dpY6GSXElvwOc9zQr6nICQ4OT0x0rnvFAw+EOe44oR7sSelhGADjIptHwHUP+2uS65YnsKRLhkbMzZB6r7igbuRoFWSEblJ5+DTF8yb1sRu9j1FHRsDXuWZj89FcSbQc5Udqs9AQ2moxyMVO7KcH3qii86NcFVU5HIOcirCxWWORHc7mDAqF7c96lOOzQyNheDL54xVZP34qzuPWoOOvNV9wvJ96+fzLcvB7FXPzgjAIqtZhBcQygB2QnK+9WlwACeOTVbKuAQB+GKzcF0VmsXUd5OZEjMJ6Fc5zQCL5jmM9e1WF2mUOQASOuP1oF8IVGeR0PtTIouKRBdRNC21uh96DcncQQMUTeyzTAbmUhfYc0KrBxnrToKGMoH3Rge1MPIp7jBHtUfTp+QpwUJgg/FISVxnoTS7sn5FRNNsbDIR7HIooAskEMjBnAYjoSORSqqqMKMD2pn2mNuNy0okVu/SjuAk475pCajZh25J4p4yevFA4cWHtTsHr0x3NIAAOKcoAGSPzrgDeVxxkZ4wKXrXFjn3PvSE9cdaPJw7PAFJ1+abn3PNOXpTAHKMk1Ipxk+wqMHFSDBU5NPFCtlnbQyoqu4/d4yFB6/WntcvMhhjPB6KKCtr3zpFAZlVuM/FEPNb2yuVYFgfv56Vt0VsImOit44gWmP73oWPaopbqVj5FucoR6if4aDN9Lfehfu9M00aja28ZTzFUKfUCcHPzRUH3G1IcbdIG4IbcfTnqfk1X3mnDUE8hlBfPDe1WFmF1GQyglUHcjr9KsJTb2VuViG9mPJxkk0b0v5Ds0Y/Rdd1r9n+pje8txp7t+8hZs4HuK9XjlTxDHbXWnHzopsM7k/d+AK89urVb0N9qUKoHA7iovDOtap4PleWBJG092BdWHI+Vrfhz6tpHn5+nreJ6rqdnDZ2oVolBxjGP1rzzW/B8l4zPDAFXkkZxmvTdBhtPEUcepJercLIPSpfIX8Per06DbJzIU56qO9akr3MLlp2Pm+XSryDiSJpFUYyOGX8e9X/AId8a3umFbaWYzwAbNxGJIx8+4+a9qn0bS5QVNuiYGPuis1rvgLTNRiaKGBY5MZV1GDmu0naztFsbLUZI7wyGXI5dm4B+K16SwQIVUkHHYV5HPYeJfAkomBN3aAcqnJUfP5VeaJ4+t9dARX8q4U+uN8Ar/t/aituQNWbia49IkmIVFzhVPU+5qtl1eAGWFmCkYK5b1Y/tVFe65OkgP8AGTgd8j4+tZ6615/3kcsYwxKnHU454PWg5Ucoll4ieDRp01ezHmR/cuolOBJGetZTX9KW2mS+smbDYuLe4H8aHv8Ah0NWEF5PqYKxxxliPunlUXpkmnaZbyxmTw1d4YNun02Q9Cf4o/x6j5+tZs0fzxLQf5WehCA4BkU7T0TP6mudipCou9s9B0FTRo5yTwP8xOSfwpfMigGzJUEEnu1MVIWjdsSFgMHoR/SmechDRx5b3A9/k1wYTEqoPq/T60kUJjYoihYh1OME0DhISRJ6mG7vjoPpREaKJCwkLKeo+aGAiZCASF9geR9TStlbUJChUH8zQSbC3QULiOBWVVLSjn3ag5N0+TISeenaoyvkk7WJJHIPYfNMlvBgjDBQP+GurwFBdqCeMBV7KO1ESzIi7VYdMFqq7O+VYdhfBY8H3pk9x5OQSckdfamjB3uc2dd3gjJ2AZPvyfxqlN4/mPIDz3we/wA0RcyFADk+rknrmqK8keC4V4Iy7MQHTOAwz1+orQoLglKbD5rmRoyxfcOp+Kg8xLgDBYSZ60++iSEjyzk5yGB4pLKAsC+3OegHc0JRUUGEnJkkKhd0c+HTI57VMtu8Db8h426E0r6fOfQwxkkbalgVrSPypDvjB+6fes8pIuosdAyBiv3HJ5z3qZ5gH75HY024hjWWF1j2nG5h14p7Azn0RkKerN3qTaHVmts5hc2EEgOdyYP1FDz8GotEmUW7W5x6DlQPY1POME14/VQqTopjfYqrlSD0JqtmYDJOcDrVtc9Tg8/NVsyjJ6HNec0akytuEDg0BLCH3EdhkZqzmxtOOnzQE6E4XqQa5DIrygZWJPHahZBxx16Yo/iJycblI+780FJyScY56U6HRA3LD6U0ilcH+EgUwkgU4Rp3bunp981zKGGCAR80/cCOKac546VwCFoIyPugU0W6g5xUxJ9qQ8/FMKNAC9Kd1x04pNgPc0pDZABH41wBw/Gl4zgdKYSelKAOelcAdmkpAa7vTIBwpeT0HFKoye1KBzjimSFbO5pLiTyYTIeijn5JpRlnCjk9qH8Ur9j0EzA4Amjj6feY5P8AIVp6eGqaRLLPTGzotTDAIoO7oMdabbiSSVhKSyDnaDzVNY3Ksm4jPue9HxXbs3oQOBwSegFem4VwRjJvktZLmBB5QOWPARetdHpqMNlwqvGQMoeSv1NNhjt3QsQAccseST7ClmvDEoSLaU4G1c1D4Rb7hbRfYI1WyIBXnynOc/jUdpdGS5IchWIyAe30oNrtUZclncjOPanrJBERujDzpzGMjK57UunydfgO+zRRuzucqvVyOB/vSzyPdBVOTC33UI5b5+lCJqFx9oCSIroBneD6VP070v2iRz5USnL/AH5T1b6ewoNNHXZRawup6DuutCupLbnLIhyBQ+hftx8QaXqCrqbG4ts+sHqPkVe30g/+njTJA55/T5NY/XPDaTB2jT94OqqOlbeny0qmZM+HVvE+g/DXi/TvFduktrewkSAEJuG4fGKu5b2K1UohO0HG88c+/wCtfH1jfaj4Vu3uLWSSKQrt3L7Zr2PwJ+01fEFksF84iu4hwB/Ef+YrZe1rgwuG9Hpl5cx3ULBm3I3UkZrzrxX4HaO5/wAT0nMTJkn2Naf/ABKUh1gSR2PBbOPqT7DpU1zfLb2uycl5AudwGVx8ChYKMTpviC41S3NrcRgXacMG5YfT4oJ2d5pYgEUYJXd356VH4hDC6N7GwFwp3KmMbx7EDtWg8HXtjr8SySLCJYxtaNuCD7D4pavgYO8O6Fcz2/lLuEZAJ2nB4561Y+JvD0s9qkcKyrc2+JIJy+WLg9Cew4rUWsS20SxrHsJ42hf1qr1XxA9nJhYA8aAly+MdcY/5701KqFt2WD3LQsN2S7dFHvUZnXzCHG1iOFHU/U02fzLgFI1aIMcFmGS30FQ21vHZwssbcqcZc5Le/WpUjTbCoELMGc7WxnEf96SW/wD3oiX1kHkHsKGn88xnygqKByWbBNCQxhF80qMsAP8Au/GhXkZfA+WaSOY7UzFkYU9QaUXDwxvOpJ74b3qUMdhd1Pr44PFQySIVJVhsXjBHU+1Bu9hkqEkKFMKWEjYLAGgzK5kKSH0rwe2Kngk8xtznb8KOn41DdxxbjvbhjkIp5NNCPk6T8Ec0UoAEMbD3I5FNLlh+8LM5HGRzU8Ec5j3eayKevufinpEJHYvxjC59hVFJIRpsDcPKqnkcYxjrQ4tZN/3TnHU0bcnbLtgfIHQt702KO7Y4cDLcAgdK5zrcGhMEi08neoxnOT7L71YWttFbuqEkFe47mnW1mI2kDfebqCxP/DV1aaVtZXwBjoW7Vmy5bL446QZIMHfNIAOoA65oKWBZZ/WQqhueOtXFxFEoAyXbkgj/AJ+tMjhiUb5EB28+r3rOpd2W+wIqGDzWlALEcE87R7UP5ZZ8pk9wSPu0WyNJIyqVCdTnt8/7UyYiKJnD4GOAOS1C22dwRC6NhNHMSQAdjLjqKuZZVkQOjZB71lLq6EwZCCWYcKB9wVJpOrNFi2uGAXPpY1HqMdoCe5c3PJB/Cq+bv2o6Vg8bc89aCm5Ga8aapmmLAJuvTigJCHUMG4IyDmrGXBzVfKoA4A4PFToomBSjPPH4UNMMHsaJkXDAHvzzQ7D1EH9adFEwaRcnOfwqIrnjGanmYZGBtx89ahY06CR8DIANRiTnBBB+RUp/Wm/NFAGnIGcZ+KRWJGSCuexpfpSZwMURRc4rvnrSZ7VwOOhrgD9uO/NJggdeKQdsk13ck96ZIVsXHHNLwMmkLE1wNNQtkmdq/rxTMlm45NOHrPA5NF2lp/FjJP6U6QjYtjbEyDIyW4/Cof212o0Kx0TRWKrdOHvrof5WbCqv4Dj869P/AGdeElbd4iv0xZWRJjDf+rIOw9wD1+QB714X+1nWn8S+Ob+6ZyyRERKD7D/5r2OmwaIa5cs87Jl1z0rhGas7t8hNxC//AO1aK0u44lHLAnt2rKghADjkdaOs7ksFbeBjsTVmrHjLSalLiWWQB9wQjPPGPwqSC3e4mLQSbY/4jnj8Kqobt3w0zgKegPf61cW0ySphV2qB0Bxn+1RkmuC0XYyZQG2wAjafW+eB/eueBIoN0Zky5HfBYfXsKY8qqTI7CVl5VFPCj4H9TU29QFuJlJbAIxyF/ChudZLbxm6g27WRVOTjpUlzI8WI7d8uV/L60JDcmVyi4VM5C5wfqaWULgKp2J3K8sxpXHcZPYjVmgGDzz6mPLE1KzRxJljuLc/hTQixMQQDJ2DdqeYdyttXe5HXpn4rmMig1zSI72IyqoA7KOpNY94LnRLmO6hdkdGyoBxXo9xcwWMeJdsso6InGD81l9biFyGeU4YnsO3sK0YZyW3YzZoJ7npHhPxnHr+lfum8q4ChGA/gx/w0RdXvlrhrtWfoev4Y9xXi+i6ldeG9TS4UsImO10HQr9K9pstNj1e0iurSVGWVc7s5K5/v7VeS8GX7gLafLqLlvNXLHhmbBA+lA6j4Lu7Fo9SsLmSO7Ub/AEg5bHc/FekaVoKWsayMQgxnL8E/2/nVk0MCAqF8wkckDOPpTRVE27POfDP7Tr5Zm0/WMRXjEKJHOFb2P61pZ9Ml1qQNLL+7JG1x1bGef1/4an13wHYa9bTTXEMccjMSrIcEfIP5VmLebXv2dOiagkmpaPuBWUDJj9s01AN/PeGVVW3fccYY98UKJTneIzIVABJPGf60zE0j+WrkY4Krjg/P/M1IrxqpgkV5So+7tx8Covbg1JXydKDImxwVIOSw5/8AilIEcirGwOBjZ1/lSvuVcCHZ7cfyFDveyZaGBN2cbnAwPpS02PwSyXA8wqSABxjOefpULPvlRCNx/wAqjoP6U5PSQ0r7j/Dt965pAUOF2ZP4n5qihQjkKCFbEMQRzkbmIJH9BUUccMJ2uQZOfV7/AE96SMKRx90e5pHAkcdTxycdD71zlXAVEmdmfILcdcdOPmhLuckYHPYADAFRz3LpwzhjnAOfvf71LBGkw3AHOcDPFdslYfggRWDDgk9SBRtsxBADMrHsRU0VqnfGAOStTwW20BgmR7sajPIUjElil2hTsB9icVOkkz4LNweQuc/8FQtEqJkBic556VC1wgXaAGI7Y4rO1fBRBaSs+7zV46Ljqf8AaoLi6UR8vuP8IXoKEnuJNpMkgRf8i8YFQtKjk+WW2Ht3/wDiuUPIbJiQEdA52tznNAXrfa1+8UVcYI6kjvStIpYNIrMeqQJyzfLew+tI0TE+azodp7D0/T5+lUjFRBdjFEv/AKEbOCOpOAR3LGqrUle2cnIwDwR2Pt9K0UaSElFIIb1E9QKpL+zkjmkiYFo36Mf81TyvawpBOlayGj2SsdnTcf4fg/3qy8xWTgisUkj6dclnBaLucdKsLbUjHuaKUNHziM9R9D7fFYM3TalqiNDJWzLmTIznGKDl606LUIrrIVgGHVT1FNlI7YrzpQae5pi7AphjvihZD1NFzcA9qDkzn4rkiiIXPGfeoG+KmfGe1QyEAUwbItyhsEgGkcj4riffmmM3q701AsUtiuZuKZuA9812cjmjQLFzml6U36UnP40VEVscZAKTcSenFcsLMc0RHbA9TT0LZENzDAFTw2p4z+tFwWuccYotkhtU3zSBVHbqSfaiotukTlNIggs89AQPpWz8DeB7jxPcGbJg0y2fbcXGcEnrtT3Pue2aZ4V8IXGtAXmqJJY6WDnyVJWe4HsT/wCmvz1PbFeh3Gpm3sorCyiW0s4gI4oIxy3wP6mvZ6PoEv8AEy/seX1PVt+zGVP7RfFFloXh97K0RbfT7GHAVTxgDgD5PT8a+Sbi6N9dyzyZLzMXOPcmvRv23eLTd3w0CymEkcDeZduv3TJ2X6L/ADrzK3Vhu2dCOWPetWWWp2DBDTEfgA8AsacpEZDYG7sKfs8kEqdzN+tMMRVucZPUVGy1B1rdNKweXARTwT/SrSG/d2CRhsD7qk8t8ms/HIRIMAEjox7UdBcbSWUnGeXIzn6e9GrCmX4tVjyQ2XPUA8E+5NTsV2KDIT8qP0FVQuTMcucnHpjHb60QssjYCjqPUx7D6VPS+5VNE7SLGWZEVcHGTzj6n3p0UhiyA43npkfd98fNCyKIwRGpYnoM/qfairZ47UKzJmU8E4+6P6Vz4CmT+W446A88dR9aSXUIYPMEZLyKNoLdFz/Wq6/1US5jtAVXOC3cig23omdxKjkjHJPtXLHfIXPwOlCtvlOTgZPyaAiilnnIkDFSc7farCG2j2gMMHOW56mrmz0d5o5FtyodIzIT1/D6n+lU1VshdN7szlzpSPGzyAKfcj9KM8IeN7nwTfGOZfOspDll25MfyP61NISwXIHlr0z3NCXVkkv7t413EcKOx+a6E6e4uTFa2Pc7DU01uCOa2kSUSDgbxwD7/hVxa2SxbfMkOe/TuR/evmvS9b1jwNfedaOZLdmBkU8jHfHtXsnhj9ouleKbdpIZSk0Qw8e3DL8/OeK0xaaswzi4ujZT6jFakKrJkdDnuO36UFcsZjs2CYzEq27kEYPX4oDd9sbzbgYUH0jHXr296nmuorOJpCodQTjceM89ulGxaEC+UBukhXP8KNlmP1pru8ZB9bO2T5cYzgVGMrGuZQcnG4D9KazD0htuW6gZJaoVZruuBLqae5Mf2eV4EDfvGYAlh8fjRKx2yLkkF2AGAcfnQ+8HMjZUA5Gckn6D2p8aSHLMBGvJ3EYY/wBqZSpUhdNu2K6KAPUDg5IqC4CphHUsT0XqBTpLnZEC4wvbcefqc0KxBcFTtkP3cgnFNwgrdhJBLAnk+3c0tzcAIeMbRg9qYsjwgCJdzPnIx9386jFvKGLyKQpO0Z4596T5GI2gNzEQ4wD3A/I596ktVltdiSyLKi8K3Jz/AL04eYqHg5XnA9qnIYqUb0pkL8/JpZOx4qghZokK+YUQgcL70puAQQrY2kkMRwT9KC+z+UNwjLhsjPVv70TarFGu5sHJ64zzUWkUG+Zwu4AvjC00zTSMVd0UDjAPT6U6d2mIZGG1eijOTQjxszlVjkxk8Dp/vXHD98WwNhUXnax5Zh7ge3zTFd5yVjzGnUE/eb+341FKgU4dclQSCx4znpxS2MslzLIrqy7Tl3ZMDH+n3/GiGhVCw5LnaDgEDq5/rUofzCA8R2HhUB6/7VK1syELbFXx9+V+ufYH+gp0UccCbw4cknLnpn69/wAOKRyORPDE7SKh6KM7F4A+pqn8YKWtmw6rtGCVbnH9P51cLI5iEacEjOBwTnufao723tliLOBM6ghccrn4HekfA0dnZ57a3xvW8i4BRwMI7DHmj3p5tSmSjEFehHapde09twuJMx7RlW6BT75qqs/EK+eLe+Pkv0SU8K5/pUPdzEaUV3DHmBYCTMUg6Ohwf9/pUx1S7tVzJH58X/3IhyPqP7UUqRSgBwM9anjtUxgdKlJxl9SAtUeAKHV7e7BVJFJHUZ5H4UrSq3Iou50O3vAPNgRmHRhlWH0I5oOTwzcLj7JfOnTCzDcPz61F4IvgdZq5I2bJyDUTerrzTJtO162PNlFcr7wSjP5NihJL25ts/atPvIMd2iJH5il/Dy7FFmiTldpOCcexppFB/wCOWhJBkAPsQQa46vaHrcRD6sBXejPwd6sfIVtyelKRxQZ1iyAybuD/APWKYdbtGOEmVz7J6v5UVhl4A8i8lgoHvmpFUUDDLeXJxa6Zfzk9NsDAfmcCrax8LeKb8qfsENnGTy1xMCQPfauc/SqR6ab7E5ZoobHGCeSKK822t/vvknACgEkn6Vp/D37HbvUJVbUtWmMfeO2QRg/+45OK9V0LwJ4Y8NQrHBa2yOvV/vyEnuznJPt1rfg/pc57yMObr4x2R49pvhvxJrBX7Hp5s4mOPNucqce4Xqa9A8N/sxg0plvbhXurxR/15j90n/KvQVqtS8XeH9DRyHV5FHRecGsdc+Ldd8WTbNPRrSzLYExU+v4UdWP06fFelj6THh+5ilnyZPhF5rt9a6eiWkQNzeSkBYY+efc15p+0v9og8G28kUc6T67dIREgOVtYz/Ef6e/06i+Nf2r6b4QtrjS9BZL7WJAUmu2IdYT3yejN/pHpHcmvBr2e41S9kuruaSe5mYu7ucsxPc12SaTHxYm92L5kt5K0sztI8jb2Y8lyTkk0ZFED93gDpUdtYPkEkqD/AAjqaPysSZ9KKP4j2+Kyyfg2xXkHdTuKRj1dyf4aHmCoMk8578kn+tSy3K7sIMD9SajUZ9TAl/f3+lBHPcG2MWPqwvtRMUwiIC+ojuei1GyeYDtOAOpH9KjAC8Ac9x7/AFpuROC3troZ/d8dDuJ5JopJXYnaSF6Ej/nNU1o5LbQBkHkmrRZ0ii8yRgiJyPr/AFNcMmXCIkUPmOVAHPNUl/rLXAaKMlYuhcD73+1V9/qkl+5j3FEGMLn+fvUUB2AgYcDtmq48Nby5JzzW6iWVoykgBxge9WiJDIMMwPIJ55/Cqa1RGYbUbLe/Q0Wtu9uTtYKpOOucikmlZWDdF3p9p/iN35fmW8Uh9WZTgKPcDv8AStvp+nW2m2qwwg5OXaRvvOfc/wBq84hzHApcBmbKkcZ+c1otB8RQ+XcQ3MxIgjLxljzgDlc96WNWNO6sn1/QobcPdW9zFEW/9KVsID32ms9Z2zu2dvBGSx701r251S9M15KsYbnI5AXsoz0q2eBEtwxYogU8McZx3/GpZJJbIpjtrcE1CGFrbynRGyucKckn+1Ye5s7rQtQW9052yhDZX/athNnZ5ZQs8gzlj1z8VElnGytHIAWOAWxwKbFPQLkx6zeeDPGlt4k0tNpP22JR50bfw9efgfSp9TnuL2fyIWO44AI7/wDM15I0V74c1NdS0jduXh17Mp6rXr/gXxPomu2ZvNzC4XHmwMMGM+3z+Fak9StGGcXF0y23fvdkcZJ7UhUIxLyZYjGecfQYqWRtke07RnsBjA9yT0NJKQw3nmNE4JGFx8Dv9aW7LJUSRSKxO0k57kEux/tTmAQEne7YyFOPSfp3NMRpDEiqzxRDksBjPxT4z6yrxM7E8KOSR7k+1FNI7dkO3dIHBDEDJBHSuaLz4mOApbjeMEgfFEN5hJHlRxKAOBz+fYUxmCDAIUHpxz+vNI2OglLW3SLERDOoC5zzUKeYcRlGwOTxjArrRWhEiAAbznnjHXP51IsTXAZgc7hzkYA+P/ilbCkMEEm7d5iHcNwjQYznuSKle3RSN45zgrnn8f7CuUDLKsjAg54wD+Pt+PNKXDHbHk4HJzxj5NI3ZRDpShjGWZMde1Ayr5pLR7256EcH8KkYpEWLqZHHPX0j6f3NMaYRPueQYXkqvWhQbIpzM+Ujfym6ZwOMfzqOOb7GZNrPOzY5c5YnucDhR8Uy7aS7bYE8rcuRj7wp0NoE2gjJJGxSDn8f50XS5O+wvkyXG2Zg24YKgkYHyaKML7NszqVVvUIx+S0scJklzGVZuhcngVKIVVTGjM75zngBfk+w/WpOVjUNMJTdLcsAu30QL90Y6fU02G2nuPVu24PLsOMfApyRAyIkp8yY9COw+B7fJoyO3kYFpW2xjqvv/wA9qFnWDOUjxBbqxO7LHPLfU9qmURW0Zfask5U85+6v9BTiAfSoCof4R95/r7Co7l1CYRhNKeABwi/h3PzQoFmT1/Fzl5ixboo6A/T+9YjUNINw2ZY8MeFUdP8Ac16FqcE0shZ9kjYwxY4Cg/8AOneqTULdJsgh8A8kgBnxx/7RU708F4pNbmLttcv9EbynH2q0Q4xnlPhW/pWm0fxPY6phbe5/eDrG/pcfh3/CqHUlhRmiSME9Aq9P+fNZ250Q7xKoZXHOV4I/tTaIzVvYnJNPY9ghvHjX7m9e5Xt9RRMep2zAbh0/SvHbbxZr2hMFaVbtB/BLyR+NaKw/aXp15tXULV4HPG4ruH5jmpvp5pXHdE3KPDPRkvbZuRIPo3Fc08WfSw/A1lrbVdGv1zBeqc9klU/o2D+tEmJeqXYx/rjYfyyKW5LlA0p9y2uriB8LkBlIJbAJx7DI71C9xpczuzWsTDP8casfxJHNVTiYKVFzA/fAlA/Q4oaSO4/0HHs6/wB6ZT+Aen8l59r0SLO60t1+RAmf5VIuvadEv/lAyk91AWsu8Uzfwpn5kX+9RCGfpvhAHHL5/lT+o/APTXk0/wD4gVX9bSEg87jzRS+MPLQFVOO1ZaKwuJsASOR7xxk4/E4FFwWWjWREmp6lbQoDz9pu1T//ABTc361bG5N7E5xiuTTj9oV8sflw71LYwQRz9T2/CiIpPF+uBAqzwRufS0x8sN9B95vwBrNx/tS8DeFzu0+K81a4wcC2h+zRg/8A9x8uR9MVReIf2/8AijUYXh0WO20CCThzZqWncf6pmy35Yrem0vfIyONv2R/c9PvbDw34GjS+8baxG1wBujtGG+V/+2EHP4vgfFeYftA/bTf+Jlk0/QrdtH0sjYxD5uJ19ncfdX/QuB9a84uZbi5ma5upZJ5pOWeVizMfck8mlhtnkOSrEnpSSy7VErDCruW7IPLLEDnr2qws7WQYZPSo6u3QVNFaJGu+XAA7nvXTXKkAIdqds/2qN2aKolaXaNqnIH3j3PwKHe4ZmxtBxxjsPj60wKCcliVPVvf6UySRYhz17Cl+xw4KiAsSfkN1pGDMoL5weiZ5NJE5Zgzgbu2T0pfvOTnBJ5+nxXAIyzZ+8AfcdB8VxiDruIwv86nZwi8gMBwABSPLsAygMh6AnhfrRAQyyrbKC3XHCr3oNruS5bL4wPurnpSzqzZd2LN3NQqpPOKvBJKyU7YSsTSrub0H/MT1qSOGSIk7lYHg5qGDDMNzHjijfPPRUX6imcmjlFMPsY3RQWIQex44oyOXzG5GFGRnHJ+ap/NwAWZix+elEpdlkGOD0NSkr3LRklsFS7TIyJkenOD1z3qawHn7zIihQvO70tmhrSASzAyjgHI4/XNXyQLaMJIWyXUAgdQPfnvUpyrYpFN7hUNnHHHsdFkSVeQM+lf+f84oG/eRpNqyMYt5J+Pp8CklvZI4xGZpDhck9856UxU+04cpltxO48Y464/pUopp2ylp7Ifbq8mJiwBYnGR2HanySYjEUKEyv2A4A7kntXSny2QAHaMDC87vj6Ux41ZnkWTYxHrYHIVR2rudw8bArxyPMLdXHlx4Lse7e5qjv4p7C9F/pEjxSpyXA4PwR/SrvLOcIwQMfyFRyxrICB6Y04OD1NVjJxZKUFJUezSAsvLIEB+9n9Md/wA8Uqf+YkKhBJxyWbk/XHb4pduYt5iRePQCgHPx9O5NS5Jj2xquOuc4H0q5AmUB4gynACkZCgfgPmnRExgrGFUMOcdSfcnvUAjd59qucr6mXGQB/Mmng+a+BlsZJUD0/Vj7fFKxkhBNLLgIT5f+b+fxSCKJm3FU4b7x65+M/wA6Y0oVR5jli3A44+nx9Ke7LGQxcbh1Ldc4pWMkSbwBu5dv9R4HzTGuZCwCqCp6yP2+lNDl/SFCgHGW/tUc0pQZxjAzuOOn9KFWNdD2IQtHkgcbj+vFOmuNsZw6rF7ngUGkpuCTGmcdWft/z2p6WwkfGTI46l+QW+B2o0kC2xBdFyY4kKZwxYjnH9B+tQwWtyPMkuHUb8hQuQUHz70aENuSsSje3IUHnJ7s3bp2pHfypASxk49TdApHYfH60kp9kMo92OgUMxODtA+99OlOkdI1zt9bHhQu5iaG+2l5EWNc853keke31NGQu59Mau+Dzzgkn+VScXyxrArmG6eEBcWsJ69dzD5Ioy1tnigWKDAjQ8s3OCecgd/qfwFErlV3TYLj7qjop+Pf6/yoee4ljHlQDcB0wf60G+x1XuTxeRalwh3ykgsSf5mlkuFY+YZA69AcHn/tHf8AlVf56xyYy0spO4qg4H4f3p5heSYPLjdj0QqeT9T7Cu+4aCFlZkd8+XEeS2cs/wBT/wAH1pbfbKAq/u1xlUAy5HuajM0o2xxJ5pHBb+BSOwpWuYtPgd24B5OTkk/ND7Boi1GKG3YyswAUZGelYrXJ7m5lZYoyUY9AOWOf0+tX95NPqBWQmREByGbjP0H/AD8KDazVGaUNtUt6vV6s9c/FK0ou2UjbVIzkdgFxtRQwHJPOPcVW36RQMAiebO3THAHz9K0V+8s6+VaW5kG8gsqek/T3NV0trDp6FpMtITlscsx9voKVXyyja4Mumkfaj1BYH1ADg/SgbjSlmYpFCQq/xY5Na2W1nvpEEsZt1c4VQOWb5qvuomuJGiYB36My5x/7/f8AnVFNtk5RVGNudNKSbIvU49u340sU+paeNyXU8eO6yEAVqfsYt2kjZUdlOHlz6B9MVXXNtFLIwDHAGVB6N81ZZL2ZKWPuVyeMNdjcD/EJ2HbcAc/mKlPjbXAQGuI2+DEp/pTm06PAO0Ox7gdf9qGm0xYyAACW6CmvG+xPRIkbxprB58+JT/piWom8Ua5N1vZR7BABTP8ACnByBnPsKT7OIQSDlv8AnAo3j7I7S+5FNqF9OD9ou7h/9LSE1AI2f19T2+KJWB2G914/lUyIoIwMgfhmjqrgWgWKxedwyg4HVqsIrB1XywBnuP70+O7YEKANn/O9TRTmbLA+kngDq3xXN3yCvB0OmiMc4dvfsK6WUIWCDaq9SD+lRTXjkmNADnqf6Co0JUhpMHH3U7D+5pfkPwPkuW2qzDLnpntQpZW5xuxyecZNOkJkPJBJ5wO1QMdh2jAPc9q5AJ3nIUDADkZxnpUSIx3SMAc/5ugrol2tljnngY5JoiNNzbmGSOi9l/3ruDuSMBl6jB6gN/M/2qTHGAdx/SnsVXJfHPIB/nQc0uxHZZNoPUnkt/YUUrYG6JQ7Rtx62APqH8P0odtxPqBA67qeJV4VB1ApWkDAhfxNMcRhdw9uw+aZ5LK3AJp2SzlQ455zRWI1O3qO/PJo3QKsFEOSAOcjn4qRQ8bc8j271I0quQigc9scfWlELk59jzk5xXavINKODKxOEKnH50VFblkA46c02JBjaODnPHYe9ERu4B8sg+/Xmg5eBlHyFwkRIqFwOcADkn4+lEm8KhDglj2J/U/JoATCItjBkxzkcIKbEpzw2Sevz8mkavkdOuCwjTDYJUtJkYyeMdqI89Y9qZ2KBwpzzQqOkA3nAbGOfanxyeeWkJ3MchQ3Uf2pGh0EJdNgIduScnnlB/eoJZAw8uABojgEn+f50ySYKDjc2OTjox9z3/D2oe0mzLh8qZCWDEZAHbP/ADvRUe52rsThHZgijGfU5B7fWpo40WUq6rtbksTnHsK6EqLcysSzOcK5/nREUSljK7dfu54znn86VsZJM9h8iMZZtvmEDAx0A6fQfl+NQlyMxQr5eeu3AIHfPt/P2FdXVoM9D1UxjYiBQgOeeTx3PvTBMWj2DATjIQ/ePz8V1dQCLjDhiGYngAEYA+PYUjKcjcoGORgcfgP6murqJ1kFxOIwN20bj0JyW9x/zioRHJcHcwIAAIUY9P0z/M11dReyAtwpodkZ3gRRkgKi9W/qe/sPip8FNwXMakZ2qcsecc+1dXVBuysRu47mRSxcj7ingf7/AI1C8KxsQQJWA4ReFX6+/wDKurqCC2GW1k4j826k2s+GPY/SnS3q28WyFdgUkdOSfiurqC3e4O1gq3LyON6sGBwFzkge7e30FRSmcqVdY41+M7j9Pj9a6uoPkZDoQI8JCgUD0t3PwPrRiRrbnaVw7rkoTlvqT2FdXUkhkNlucR7UI45wOAo+P71XhPtMqNJ62xnYBkD54/57V1dRjsghAgmdRu3OoO2NDyPwA/l+dV09gpaRpmOMELGnRvr7811dSTDFgN7eSIPLiQqRhZNvZfg/87UKtjDbFnI2NjcZW6MPqe4/rxXV1JJVshovuV0+65AEbMsK8hsYLH2X2+poY2qmzjIkEUeWDAdWwff8+a6upeNii3KiZmTbG6boiTsi6H6/A/nUP2Bd3n3DkoSSsa8BgOgz2HxXV1WukJW41N9xuEYAYenaBwM/7Uk+kqihwTszg4PUj5rq6lba2QVFMFlZo+AMt0PGD9Pmh2tAWLSY4wAAOg+K6upk6EaI2tecsCI++BUE0CpHksAOmMV1dVI8k2tiNo+gxgnoD0H96UlmwNuV+vLGurqexGhcEsXZg0h6ey04wvj94fwFdXULOoifO3HVT97H8vmm+WWfcV9Y6A9BXV1NwIKq85VSQf4uhP09hU4wIi7jYOwPtXV1ccCzTGUhQpC9cf1NQbdxJ9q6up0AQIzH7uOMmlMYJwBz7Zrq6jYB3lBHAXBbOS39qcFZgdp+pPU11dQs6iRIioAX0/A5JqV42XA4APt1HxXV1Cw0PjkwnIJHTp1PxXSTEfcYDkcCurqKQGxiSM/QflRMU+z73B9h0/GurqZo5MmVuQzBjnlVx975NI85Mm3Bz0IHWurqVDCiZSFBUt3UZzzRkMAmwrNuBOW9jj+ldXUs9lsPDcnEreYYNokBG44PJqeOf9wEJO5ctl+nXH9q6uqUkUhyf//Z',
    name: {
      en: 'Alphonso Mango Lassi',
      hi: 'अल्फांसो मैंगो लस्सी',
      gu: 'હાફૂસ કેરીની લસ્સી',
    },
    desc: {
      en: 'Thick churned yogurt blended with ripe Alphonso mango pulp, topped with saffron strands & pistachios.',
      hi: 'ताज़ा दही और पके अल्फांसो आम की गाढ़ी लस्सी, केसर और पिस्ता के साथ।',
      gu: 'તાજું દહીં અને પાકી હાફૂસ કેરીની ઘટ્ટ લસ્સી, કેસર અને પિસ્તા સાથે.',
    },
  },
  {
    id: 'gulab-jamun',
    category: 'desserts',
    isVeg: true,
    price: 110,
    prepTime: 5,
    spice: 0,
    tag: null,
    isHidden: false,
    image: 'data:image/jpeg;base64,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',
    name: {
      en: 'Warm Gulab Jamun (2 pcs)',
      hi: 'गरमा-गरम गुलाब जामुन (2 पीस)',
      gu: 'ગરમા-ગરમ ગુલાબ જાંબુ (2 નંગ)',
    },
    desc: {
      en: 'Melt-in-mouth khoya dumplings soaked in warm cardamom & rose-water syrup, garnished with pistachios.',
      hi: 'इलायची और गुलाब जल की चाशनी में डूबे नरम खोया गुलाब जामुन, पिस्ता के साथ।',
      gu: 'એલચી અને ગુલાબજળની ચાસણીમાં બોળેલા નરમ માવાના ગુલાબ જાંબુ, પિસ્તા સાથે.',
    },
  },
];

const INITIAL_TABLES = [
  { id: 'T02', number: '02', seats: 2, zone: 'Window', token: 'qr_9f2a8c' },
  { id: 'T04', number: '04', seats: 4, zone: 'Main Hall', token: 'qr_4e7b1d' },
  { id: 'T07', number: '07', seats: 6, zone: 'Courtyard', token: 'qr_8c3e5a' },
];

const BASE_DAILY_SALES = [
  { label: 'Sun', revenue: 18450, bills: 28 },
  { label: 'Mon', revenue: 11200, bills: 17 },
  { label: 'Tue', revenue: 12850, bills: 19 },
  { label: 'Wed', revenue: 14100, bills: 22 },
  { label: 'Thu', revenue: 15900, bills: 24 },
  { label: 'Fri', revenue: 21300, bills: 31 },
  { label: 'Today', revenue: 9420, bills: 14 },
];

const BASE_MONTHLY_SALES = [
  { label: 'Jul', revenue: 312000 },
  { label: 'Aug', revenue: 348000 },
  { label: 'Sep', revenue: 365000 },
  { label: 'Oct', revenue: 428000 },
  { label: 'Nov', revenue: 451000 },
  { label: 'Dec', revenue: 486500 },
];

const BASE_ITEM_SALES = {
  'paneer-butter-masala': 42,
  'hyderabadi-biryani': 38,
  'garlic-naan': 94,
  'paneer-tikka': 36,
  'butter-chicken': 29,
  'mango-lassi': 48,
  'samosa-chaat': 25,
  'gulab-jamun': 31,
};

const ORDER_STATUSES = ['received', 'preparing', 'ready', 'served'];

// ============================================================================
// HELPERS: PRICING, AUDIO, DETERMINISTIC QR MATRIX & PNG DOWNLOAD
// ============================================================================
function calculateBillTotals(lineItems, catalog) {
  let subtotal = 0;
  for (const line of lineItems) {
    const menuItem = catalog.find((m) => m.id === line.itemId);
    const price = line.unitPrice !== undefined ? line.unitPrice : menuItem?.price || 0;
    if (line.qty > 0) {
      subtotal += price * line.qty;
    }
  }
  const cgst = Math.round(subtotal * 0.025 * 100) / 100;
  const sgst = Math.round(subtotal * 0.025 * 100) / 100;
  const grandTotal = Math.round((subtotal + cgst + sgst) * 100) / 100;
  return { subtotal, cgst, sgst, grandTotal };
}

function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function generateSessionToken() {
  const chars = 'abcdef0123456789';
  let out = 'qr_';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function generateRazorpayId(prefix) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let out = `${prefix}_`;
  for (let i = 0; i < 10; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function buildQrMatrix(seedText) {
  const size = 21;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCore;
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextBit = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return (hash >>> 0) % 100 < 52;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft || r === 6 || c === 6) continue;
      grid[r][c] = nextBit();
    }
  }
  return grid;
}

function QrSvg({ value, size = 148 }) {
  const matrix = useMemo(() => buildQrMatrix(value), [value]);
  const n = matrix.length;
  const cell = size / (n + 2);
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="rounded-xl bg-white"
      role="img"
      aria-label={`QR Code for ${value}`}
    >
      <rect width={size} height={size} fill="#FFFFFF" rx="10" />
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={(c + 1) * cell}
              y={(r + 1) * cell}
              width={cell + 0.2}
              height={cell + 0.2}
              fill="#1F1612"
              rx={cell * 0.14}
            />
          ) : null
        )
      )}
    </svg>
  );
}

function downloadPrintableQrPng(table, brandSub) {
  try {
    const canvas = document.createElement('canvas');
    const w = 640;
    const h = 860;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFBF5';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#D94E1F';
    ctx.fillRect(0, 0, w, 145);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ScanDine', w / 2, 72);

    ctx.fillStyle = '#FDE6D8';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(brandSub, w / 2, 112);

    ctx.fillStyle = '#1F1612';
    ctx.font = 'bold 48px sans-serif';
    ctx.fillText(`TABLE ${table.number}`, w / 2, 222);

    ctx.fillStyle = '#7A6356';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(`${table.zone} · ${table.seats} Seats`, w / 2, 258);

    const qrBox = 380;
    const qrX = (w - qrBox) / 2;
    const qrY = 290;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E8D9C5';
    ctx.lineWidth = 4;
    ctx.fillRect(qrX, qrY, qrBox, qrBox);
    ctx.strokeRect(qrX, qrY, qrBox, qrBox);

    const url = `https://scandine.in/t/${table.id}?token=${table.token}`;
    const matrix = buildQrMatrix(url);
    const n = matrix.length;
    const pad = 28;
    const cell = (qrBox - pad * 2) / n;
    ctx.fillStyle = '#1F1612';
    matrix.forEach((row, r) => {
      row.forEach((on, c) => {
        if (on) {
          ctx.fillRect(qrX + pad + c * cell, qrY + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      });
    });

    ctx.fillStyle = '#1F1612';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('Scan to Order · No App Needed', w / 2, 735);

    ctx.fillStyle = '#8C7060';
    ctx.font = '500 18px monospace';
    ctx.fillText(url, w / 2, 775);

    ctx.fillStyle = '#D94E1F';
    ctx.font = '600 16px sans-serif';
    ctx.fillText('English · हिन्दी · ગુજરાતી', w / 2, 818);

    const link = document.createElement('a');
    link.download = `ScanDine-Table-${table.number}-QR.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch {
    // ignore download failure
  }
}

function playKitchenChime(audioCtxRef) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const now = ctx.currentTime;
    const notes = [
      { freq: 880, start: 0, dur: 0.22 },
      { freq: 1174.66, start: 0.16, dur: 0.38 },
    ];
    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.28, now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    });
  } catch {
    // Audio playback blocked before user gesture
  }
}

function VegBadge({ isVeg }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[4px] border-[1.5px] flex-shrink-0 ${
        isVeg ? 'border-emerald-700 bg-white' : 'border-red-700 bg-white'
      }`}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isVeg ? 'bg-emerald-700' : 'bg-red-700'
        }`}
      />
    </span>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const [appMode, setAppMode] = useState('customer'); // 'customer' | 'kitchen' | 'admin'

  // Dynamic Restaurant Catalog & Tables
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  const [tables, setTables] = useState(INITIAL_TABLES);

  const initialTableId = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('table');
      if (q) {
        const match = INITIAL_TABLES.find(
          (t) => t.id.toLowerCase() === q.toLowerCase() || t.number === q.padStart(2, '0')
        );
        if (match) return match.id;
      }
    } catch {
      // ignore
    }
    return 'T04';
  }, []);

  const [activeTableId, setActiveTableId] = useState(initialTableId);
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' | 'orders' | 'bill'

  // Customer Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dietFilter, setDietFilter] = useState('all');

  // Isolated per-table sessions (now includes counterPaymentRequested & paidReceipt)
  const [tableSessions, setTableSessions] = useState(() => ({
    T02: { cart: {}, kitchenNote: '', orders: [], waiterCall: null, counterPayment: null, paidReceipt: null },
    T04: { cart: {}, kitchenNote: '', orders: [], waiterCall: null, counterPayment: null, paidReceipt: null },
    T07: { cart: {}, kitchenNote: '', orders: [], waiterCall: null, counterPayment: null, paidReceipt: null },
  }));

  // Settled bills (feeds Admin live sales & best-sellers)
  const [settledBills, setSettledBills] = useState([]);

  // Phase 2: Kitchen Auth & Display State
  const [kitchenUser, setKitchenUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState('chef@scandine.in');
  const [loginPin, setLoginPin] = useState('1234');
  const [loginError, setLoginError] = useState('');
  const [kitchenFilter, setKitchenFilter] = useState('active');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [kitchenAlertFlash, setKitchenAlertFlash] = useState(null);
  const audioCtxRef = useRef(null);

  // Phase 3: Admin Auth & Management State
  const [ownerUser, setOwnerUser] = useState(null);
  const [ownerEmail, setOwnerEmail] = useState('owner@scandine.in');
  const [ownerPin, setOwnerPin] = useState('9999');
  const [ownerError, setOwnerError] = useState('');
  const [adminTab, setAdminTab] = useState('live');
  const [salesPeriod, setSalesPeriod] = useState('daily');
  const [dishModalOpen, setDishModalOpen] = useState(false);
  const [editingDishId, setEditingDishId] = useState(null);
  const [dishForm, setDishForm] = useState({
    nameEn: '',
    nameHi: '',
    nameGu: '',
    descEn: '',
    category: 'mains',
    price: '220',
    isVeg: true,
    prepTime: '15',
    spice: '1',
    image: INITIAL_MENU_ITEMS[0].image,
  });
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [tableForm, setTableForm] = useState({ number: '08', seats: '4', zone: 'Courtyard' });
  const [qrPreviewTable, setQrPreviewTable] = useState(null);

  // Phase 4: Razorpay Test Mode Checkout State
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [payMethod, setPayMethod] = useState('upi'); // 'upi' | 'card'
  const [upiApp, setUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('success@razorpay');
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCvv, setCardCvv] = useState('123');
  const [cardName, setCardName] = useState('Guest Diner');
  const [payStage, setPayStage] = useState('idle'); // 'idle' | 'gateway' | 'verifying' | 'failed'
  const [payError, setPayError] = useState('');
  const [razorpayOrderId, setRazorpayOrderId] = useState('');

  // Customer Modals & UI feedback
  const [cartOpen, setCartOpen] = useState(false);
  const [noteModalItem, setNoteModalItem] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [waiterModalOpen, setWaiterModalOpen] = useState(false);
  const [selectedWaiterReason, setSelectedWaiterReason] = useState(0);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [orderCounter, setOrderCounter] = useState(401);

  const t = TRANSLATIONS[lang];
  const currentTable = tables.find((tbl) => tbl.id === activeTableId) || tables[0];
  const session = tableSessions[currentTable.id] || {
    cart: {},
    kitchenNote: '',
    orders: [],
    waiterCall: null,
    counterPayment: null,
    paidReceipt: null,
  };

  const showToast = (message) => setToast(message);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!kitchenAlertFlash) return;
    const timer = setTimeout(() => setKitchenAlertFlash(null), 3500);
    return () => clearTimeout(timer);
  }, [kitchenAlertFlash]);

  const updateTableSession = (tableId, updater) => {
    setTableSessions((prev) => {
      const current = prev[tableId] || {
        cart: {},
        kitchenNote: '',
        orders: [],
        waiterCall: null,
        counterPayment: null,
        paidReceipt: null,
      };
      return {
        ...prev,
        [tableId]: updater(current),
      };
    });
  };

  const updateCurrentSession = (updater) => updateTableSession(currentTable.id, updater);

  // Cart actions
  const incrementItem = (itemId) => {
    updateCurrentSession((s) => {
      const existing = s.cart[itemId] || { qty: 0, note: '' };
      return {
        ...s,
        paidReceipt: null,
        cart: {
          ...s.cart,
          [itemId]: { ...existing, qty: existing.qty + 1 },
        },
      };
    });
  };

  const decrementItem = (itemId) => {
    updateCurrentSession((s) => {
      const existing = s.cart[itemId];
      if (!existing) return s;
      const nextCart = { ...s.cart };
      if (existing.qty <= 1) {
        delete nextCart[itemId];
      } else {
        nextCart[itemId] = { ...existing, qty: existing.qty - 1 };
      }
      return { ...s, cart: nextCart };
    });
  };

  const openNoteModal = (item) => {
    const existing = session.cart[item.id];
    setNoteDraft(existing?.note || '');
    setNoteModalItem(item);
  };

  const saveItemNote = () => {
    if (!noteModalItem) return;
    const trimmed = noteDraft.trim();
    updateCurrentSession((s) => {
      const existing = s.cart[noteModalItem.id] || { qty: 1, note: '' };
      return {
        ...s,
        cart: {
          ...s.cart,
          [noteModalItem.id]: {
            qty: existing.qty > 0 ? existing.qty : 1,
            note: trimmed,
          },
        },
      };
    });
    setNoteModalItem(null);
    setNoteDraft('');
  };

  const appendQuickNote = (chip) => {
    setNoteDraft((prev) => {
      if (!prev.trim()) return chip;
      if (prev.toLowerCase().includes(chip.toLowerCase())) return prev;
      return `${prev.trim()}, ${chip}`;
    });
  };

  // Derived cart lines & totals
  const cartLines = useMemo(() => {
    return Object.entries(session.cart)
      .filter(([, val]) => val.qty > 0)
      .map(([itemId, val]) => {
        const menuItem = menuItems.find((m) => m.id === itemId);
        return menuItem ? { itemId, qty: val.qty, note: val.note || '', menuItem } : null;
      })
      .filter(Boolean);
  }, [session.cart, menuItems]);

  const cartItemCount = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.qty, 0),
    [cartLines]
  );

  const cartTotals = useMemo(
    () => calculateBillTotals(cartLines, menuItems),
    [cartLines, menuItems]
  );

  // Derived running table bill
  const allOrderedLines = useMemo(() => {
    const combined = [];
    for (const ord of session.orders) {
      for (const line of ord.items) {
        combined.push(line);
      }
    }
    return combined;
  }, [session.orders]);

  const billTotals = useMemo(
    () => calculateBillTotals(allOrderedLines, menuItems),
    [allOrderedLines, menuItems]
  );

  const activeOrderCount = useMemo(
    () => session.orders.filter((o) => o.status !== 'served').length,
    [session.orders]
  );

  // Derived Kitchen Queue across ALL tables
  const allKitchenOrders = useMemo(() => {
    const list = [];
    for (const tbl of tables) {
      const s = tableSessions[tbl.id];
      if (!s) continue;
      for (const ord of s.orders) {
        list.push({
          ...ord,
          tableId: tbl.id,
          tableNumber: tbl.number,
          tableZone: tbl.zone,
        });
      }
    }
    return list.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
  }, [tableSessions, tables]);

  const kitchenCounts = useMemo(() => {
    const counts = { active: 0, received: 0, preparing: 0, ready: 0, served: 0 };
    for (const ord of allKitchenOrders) {
      if (counts[ord.status] !== undefined) counts[ord.status] += 1;
      if (ord.status !== 'served') counts.active += 1;
    }
    return counts;
  }, [allKitchenOrders]);

  const filteredKitchenOrders = useMemo(() => {
    if (kitchenFilter === 'active') {
      return allKitchenOrders.filter((o) => o.status !== 'served');
    }
    return allKitchenOrders.filter((o) => o.status === kitchenFilter);
  }, [allKitchenOrders, kitchenFilter]);

  const activeWaiterAlerts = useMemo(() => {
    return tables
      .map((tbl) => {
        const call = tableSessions[tbl.id]?.waiterCall;
        return call ? { tableId: tbl.id, tableNumber: tbl.number, tableZone: tbl.zone, ...call } : null;
      })
      .filter(Boolean);
  }, [tableSessions, tables]);

  // Filtered Customer Menu
  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (item.isHidden) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'nonveg' && item.isVeg) return false;
      if (!q) return true;
      const haystack = [
        item.name.en,
        item.name.hi,
        item.name.gu,
        item.desc.en,
        item.desc.hi,
        item.desc.gu,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [menuItems, searchQuery, selectedCategory, dietFilter]);

  // Derived Admin Live Sales Analytics
  const analytics = useMemo(() => {
    const liveRevenue = settledBills.reduce((s, b) => s + b.totals.grandTotal, 0);
    const liveBillCount = settledBills.length;

    const dailyData = BASE_DAILY_SALES.map((d) =>
      d.label === 'Today'
        ? { ...d, revenue: Math.round(d.revenue + liveRevenue), bills: d.bills + liveBillCount }
        : d
    );
    const monthlyData = BASE_MONTHLY_SALES.map((m) =>
      m.label === 'Dec' ? { ...m, revenue: Math.round(m.revenue + liveRevenue) } : m
    );

    const todayObj = dailyData[dailyData.length - 1];
    const decObj = monthlyData[monthlyData.length - 1];
    const totalBillsToday = todayObj.bills;
    const avgBill = totalBillsToday > 0 ? Math.round(todayObj.revenue / totalBillsToday) : 0;

    const countsById = { ...BASE_ITEM_SALES };
    for (const bill of settledBills) {
      for (const line of bill.items) {
        countsById[line.itemId] = (countsById[line.itemId] || 0) + line.qty;
      }
    }
    const bestSellers = menuItems
      .map((item) => {
        const units = countsById[item.id] || 0;
        return {
          ...item,
          units,
          revenue: units * item.price,
        };
      })
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 6);

    const maxRev = bestSellers[0]?.revenue || 1;
    return {
      todayRevenue: todayObj.revenue,
      monthlyRevenue: decObj.revenue,
      totalBillsToday,
      avgBill,
      dailyData,
      monthlyData,
      bestSellers,
      maxRev,
    };
  }, [settledBills, menuItems]);

  // Place Order action
  const handlePlaceOrder = () => {
    if (cartLines.length === 0) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newOrder = {
      id: `SD-${orderCounter}`,
      batchNumber: session.orders.length + 1,
      placedAt: timeStr,
      createdAtMs: now.getTime(),
      status: 'received',
      kitchenNote: session.kitchenNote.trim(),
      items: cartLines.map((l) => ({
        itemId: l.itemId,
        qty: l.qty,
        note: l.note,
        unitPrice: l.menuItem.price,
      })),
      totals: cartTotals,
    };

    setOrderCounter((c) => c + 1);
    updateCurrentSession((s) => ({
      ...s,
      cart: {},
      kitchenNote: '',
      paidReceipt: null,
      orders: [newOrder, ...s.orders],
    }));
    setCartOpen(false);
    setActiveTab('orders');
    if (soundEnabled) playKitchenChime(audioCtxRef);
    showToast(`${t.orderPlacedTitle} (#${newOrder.id})`);
  };

  // Update order status
  const updateOrderStatus = (tableId, orderId, direction = 1) => {
    updateTableSession(tableId, (s) => ({
      ...s,
      orders: s.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        const idx = ORDER_STATUSES.indexOf(ord.status);
        const nextIdx = idx + direction;
        if (idx === -1 || nextIdx < 0 || nextIdx >= ORDER_STATUSES.length) return ord;
        return { ...ord, status: ORDER_STATUSES[nextIdx] };
      }),
    }));
  };

  // Simulate incoming order in Kitchen
  const handleSimulateKitchenOrder = () => {
    const targetTable = tables[orderCounter % tables.length] || tables[0];
    const visibleItems = menuItems.filter((m) => !m.isHidden);
    const first = visibleItems[0] || menuItems[0];
    const second = visibleItems[2] || visibleItems[1] || first;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const itemsWithPrices = [
      { itemId: first.id, qty: 1, note: 'Less spicy', unitPrice: first.price },
      { itemId: second.id, qty: 2, note: 'Serve hot', unitPrice: second.price },
    ];
    const totals = calculateBillTotals(itemsWithPrices, menuItems);
    const existingCount = tableSessions[targetTable.id]?.orders?.length || 0;
    const newOrder = {
      id: `SD-${orderCounter}`,
      batchNumber: existingCount + 1,
      placedAt: timeStr,
      createdAtMs: now.getTime(),
      status: 'received',
      kitchenNote: 'Serve together',
      items: itemsWithPrices,
      totals,
    };

    setOrderCounter((c) => c + 1);
    updateTableSession(targetTable.id, (s) => ({
      ...s,
      paidReceipt: null,
      orders: [newOrder, ...s.orders],
    }));

    if (soundEnabled) playKitchenChime(audioCtxRef);
    setKitchenAlertFlash(`${t.newOrderAlert} · ${t.tableLabel} ${targetTable.number} (#${newOrder.id})`);
    if (kitchenFilter === 'served') setKitchenFilter('active');
  };

  // Phase 4: Open Razorpay Test Mode Checkout
  const openRazorpayCheckout = () => {
    if (allOrderedLines.length === 0) return;
    setRazorpayOrderId(generateRazorpayId('order_RzTest'));
    setPayStage('idle');
    setPayError('');
    setPayModalOpen(true);
  };

  // Phase 4: Execute Razorpay Test Mode Payment + Server-Side Verification
  const handleExecuteRazorpayPayment = (e) => {
    e.preventDefault();
    if (payStage === 'gateway' || payStage === 'verifying') return;

    // Basic input validation
    if (payMethod === 'upi' && !upiId.trim().includes('@')) {
      setPayError('Enter a valid UPI ID (e.g., success@razorpay)');
      return;
    }
    if (payMethod === 'card' && cardNumber.replace(/\s+/g, '').length < 12) {
      setPayError('Enter a valid test card number');
      return;
    }

    setPayError('');
    setPayStage('gateway');

    setTimeout(() => {
      setPayStage('verifying');
      setTimeout(() => {
        // Test failure path if customer enters failure@razorpay
        if (payMethod === 'upi' && upiId.trim().toLowerCase().includes('fail')) {
          setPayStage('failed');
          setPayError(t.paymentFailedMsg);
          return;
        }

        // Server-side authoritative total recomputation & HMAC verification simulation
        const serverVerifiedTotals = calculateBillTotals(allOrderedLines, menuItems);
        const paymentId = generateRazorpayId('pay_Test');
        const invoiceNo = `INV-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}`;
        const methodText = payMethod === 'upi' ? `Razorpay UPI (${upiApp})` : 'Razorpay Card';
        const settledAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const receiptRecord = {
          id: invoiceNo,
          paymentId,
          orderId: razorpayOrderId,
          tableNumber: currentTable.number,
          method: methodText,
          settledAt,
          items: allOrderedLines,
          totals: serverVerifiedTotals,
        };

        setSettledBills((prev) => [receiptRecord, ...prev]);

        // Clear active table orders, store verified paid receipt for guest, rotate QR token
        updateCurrentSession(() => ({
          cart: {},
          kitchenNote: '',
          orders: [],
          waiterCall: null,
          counterPayment: null,
          paidReceipt: receiptRecord,
        }));
        setTables((prev) =>
          prev.map((x) => (x.id === currentTable.id ? { ...x, token: generateSessionToken() } : x))
        );

        setPayModalOpen(false);
        setPayStage('idle');
        showToast(`${t.paymentSuccessTitle} (${paymentId})`);
      }, 650);
    }, 700);
  };

  // Phase 4: Choose "Pay at Counter"
  const handleSelectPayAtCounter = () => {
    if (allOrderedLines.length === 0) return;
    const token = `CNT-${currentTable.number}-${Date.now().toString().slice(-2)}`;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateCurrentSession((s) => ({
      ...s,
      counterPayment: { token, time },
    }));
    showToast(`${t.counterPendingTitle} (${token})`);
  };

  // Kitchen Staff Login
  const handleKitchenLogin = (e) => {
    e.preventDefault();
    if (loginEmail.trim().toLowerCase() === 'chef@scandine.in' && loginPin.trim() === '1234') {
      setKitchenUser({ name: 'Chef Rajesh', email: 'chef@scandine.in', role: 'kitchen_staff' });
      setLoginError('');
      showToast('Signed in as Kitchen Staff');
    } else {
      setLoginError(t.staffInvalidCreds);
    }
  };

  // Owner Admin Login
  const handleOwnerLogin = (e) => {
    e.preventDefault();
    if (ownerEmail.trim().toLowerCase() === 'owner@scandine.in' && ownerPin.trim() === '9999') {
      setOwnerUser({ name: 'Vikram Patel', email: 'owner@scandine.in', role: 'owner' });
      setOwnerError('');
      showToast('Signed in as Restaurant Owner');
    } else {
      setOwnerError(t.ownerInvalidCreds);
    }
  };

  // Admin: Mark Cash Paid & Rotate Table Session Token
  const handleMarkCashPaid = (tableId) => {
    const s = tableSessions[tableId];
    if (!s || s.orders.length === 0) return;
    const combinedItems = s.orders.flatMap((o) => o.items);
    const totals = calculateBillTotals(combinedItems, menuItems);
    const tbl = tables.find((x) => x.id === tableId);
    const invoiceNo = `INV-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}`;
    const settledAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const receiptRecord = {
      id: invoiceNo,
      paymentId: `CASH-${Date.now().toString().slice(-5)}`,
      tableNumber: tbl?.number || tableId,
      method: 'Cash (Counter)',
      settledAt,
      items: combinedItems,
      totals,
    };

    setSettledBills((prev) => [receiptRecord, ...prev]);

    updateTableSession(tableId, () => ({
      cart: {},
      kitchenNote: '',
      orders: [],
      waiterCall: null,
      counterPayment: null,
      paidReceipt: receiptRecord,
    }));
    setTables((prev) =>
      prev.map((x) => (x.id === tableId ? { ...x, token: generateSessionToken() } : x))
    );
    showToast(`${t.tableLabel} ${tbl?.number} · ${t.cashPaidSuccess}`);
  };

  // Admin: Menu CRUD
  const openAddDishModal = () => {
    setEditingDishId(null);
    setDishForm({
      nameEn: '',
      nameHi: '',
      nameGu: '',
      descEn: '',
      category: 'mains',
      price: '220',
      isVeg: true,
      prepTime: '15',
      spice: '1',
      image: INITIAL_MENU_ITEMS[0].image,
    });
    setDishModalOpen(true);
  };

  const openEditDishModal = (item) => {
    setEditingDishId(item.id);
    setDishForm({
      nameEn: item.name.en,
      nameHi: item.name.hi,
      nameGu: item.name.gu,
      descEn: item.desc.en,
      category: item.category,
      price: String(item.price),
      isVeg: item.isVeg,
      prepTime: String(item.prepTime),
      spice: String(item.spice),
      image: item.image,
    });
    setDishModalOpen(true);
  };

  const handleSaveDish = (e) => {
    e.preventDefault();
    const cleanName = dishForm.nameEn.trim();
    const numericPrice = Math.max(1, Math.round(Number(dishForm.price) || 0));
    const numericPrep = Math.max(1, Math.round(Number(dishForm.prepTime) || 10));
    const numericSpice = Math.min(3, Math.max(0, Math.round(Number(dishForm.spice) || 0)));
    if (!cleanName) return;

    const payload = {
      category: dishForm.category,
      isVeg: dishForm.isVeg,
      price: numericPrice,
      prepTime: numericPrep,
      spice: numericSpice,
      image: dishForm.image,
      name: {
        en: cleanName,
        hi: dishForm.nameHi.trim() || cleanName,
        gu: dishForm.nameGu.trim() || cleanName,
      },
      desc: {
        en: dishForm.descEn.trim() || 'Freshly prepared to order in our kitchen.',
        hi: dishForm.descEn.trim() || 'ताज़ा तैयार किया गया स्वादिष्ट व्यंजन।',
        gu: dishForm.descEn.trim() || 'તાજી બનાવેલી સ્વાદિષ્ટ વાનગી.',
      },
    };

    if (editingDishId) {
      setMenuItems((prev) =>
        prev.map((m) => (m.id === editingDishId ? { ...m, ...payload } : m))
      );
      showToast(`Updated "${cleanName}"`);
    } else {
      const newId = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
      setMenuItems((prev) => [
        { id: newId, tag: null, isHidden: false, ...payload },
        ...prev,
      ]);
      showToast(`Added "${cleanName}" to menu`);
    }
    setDishModalOpen(false);
  };

  const toggleDishVisibility = (dishId) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === dishId ? { ...m, isHidden: !m.isHidden } : m))
    );
  };

  // Admin: Table CRUD
  const handleAddTable = (e) => {
    e.preventDefault();
    const numStr = tableForm.number.trim().padStart(2, '0');
    if (!numStr) return;
    const id = `T${numStr}`;
    if (tables.some((tbl) => tbl.id === id)) {
      showToast(`Table ${numStr} already exists`);
      return;
    }
    const newTbl = {
      id,
      number: numStr,
      seats: Math.max(1, Math.min(20, Number(tableForm.seats) || 4)),
      zone: tableForm.zone.trim() || 'Main Hall',
      token: generateSessionToken(),
    };
    setTables((prev) => [...prev, newTbl]);
    setTableSessions((prev) => ({
      ...prev,
      [id]: { cart: {}, kitchenNote: '', orders: [], waiterCall: null, counterPayment: null, paidReceipt: null },
    }));
    setTableModalOpen(false);
    setTableForm({ number: String(Number(numStr) + 1).padStart(2, '0'), seats: '4', zone: 'Courtyard' });
    showToast(`${t.tableLabel} ${numStr} created with unique QR`);
  };

  const handleDeleteTable = (tableId) => {
    if (tables.length <= 1) {
      showToast('At least one table must remain');
      return;
    }
    const hasOrders = (tableSessions[tableId]?.orders?.length || 0) > 0;
    if (hasOrders) {
      showToast('Settle active bill before removing this table');
      return;
    }
    const nextTables = tables.filter((x) => x.id !== tableId);
    setTables(nextTables);
    if (activeTableId === tableId) {
      setActiveTableId(nextTables[0].id);
    }
    showToast('Table removed');
  };

  // Call Waiter action
  const handleSendWaiterCall = (reasonIndex = selectedWaiterReason) => {
    const reasonText = t.waiterReasons[reasonIndex] || t.waiterReasons[0];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateCurrentSession((s) => ({
      ...s,
      waiterCall: { reason: reasonText, time: now },
    }));
    setWaiterModalOpen(false);
    if (soundEnabled) playKitchenChime(audioCtxRef);
    showToast(`${t.waiterCalled} · ${t.tableLabel} ${currentTable.number}`);
  };

  const handleClearWaiterCall = (tableId) => {
    updateTableSession(tableId, (s) => ({ ...s, waiterCall: null }));
  };

  // Copy Digital Bill / Receipt Summary
  const handleCopyBill = (receiptObj = null) => {
    const itemsToCopy = receiptObj ? receiptObj.items : allOrderedLines;
    const totalsToCopy = receiptObj ? receiptObj.totals : billTotals;
    const lines = [
      `ScanDine — ${t.brandSub}`,
      `${t.tableLabel} ${currentTable.number} · GSTIN: 24AAACS1234F1Z5`,
      receiptObj ? `PAID (${receiptObj.method}) · ${receiptObj.paymentId} · ${receiptObj.id}` : `Session ${currentTable.token}`,
      '---------------------------',
      ...itemsToCopy.map((l) => {
        const m = menuItems.find((x) => x.id === l.itemId);
        return `${l.qty}x ${m ? m.name[lang] : l.itemId} — ${formatINR((l.unitPrice || m?.price || 0) * l.qty)}`;
      }),
      '---------------------------',
      `${t.subtotal}: ${formatINR(totalsToCopy.subtotal)}`,
      `${t.cgst}: ${formatINR(totalsToCopy.cgst)}`,
      `${t.sgst}: ${formatINR(totalsToCopy.sgst)}`,
      `${t.grandTotal}: ${formatINR(totalsToCopy.grandTotal)}`,
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines);
      } else {
        const ta = document.createElement('textarea');
        ta.value = lines;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(t.billCopied);
    } catch {
      showToast(t.billCopied);
    }
  };

  const statusMeta = {
    received: {
      label: t.statusReceived,
      color: 'bg-amber-100 text-amber-800 border-amber-200',
      borderAccent: 'border-l-amber-500',
      nextLabel: t.startPreparing,
      nextBtnClass: 'bg-amber-600 hover:bg-amber-700 text-white',
      step: 0,
    },
    preparing: {
      label: t.statusPreparing,
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      borderAccent: 'border-l-[#D94E1F]',
      nextLabel: t.markReady,
      nextBtnClass: 'bg-[#D94E1F] hover:bg-[#B93815] text-white',
      step: 1,
    },
    ready: {
      label: t.statusReady,
      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      borderAccent: 'border-l-emerald-600',
      nextLabel: t.markServed,
      nextBtnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      step: 2,
    },
    served: {
      label: t.statusServed,
      color: 'bg-stone-100 text-stone-700 border-stone-200',
      borderAccent: 'border-l-stone-400',
      nextLabel: null,
      nextBtnClass: '',
      step: 3,
    },
  };

  const categories = ['all', 'starters', 'mains', 'rice_breads', 'beverages', 'desserts'];
  const occupiedCount = tables.filter((tbl) => (tableSessions[tbl.id]?.orders?.length || 0) > 0).length;

  return (
    <div className="min-h-screen bg-[#F5EDE3] text-[#1F1612] font-sans antialiased selection:bg-orange-200">
      <div
        className={`${
          appMode === 'customer' ? 'max-w-md pb-24' : 'max-w-5xl pb-12'
        } mx-auto min-h-screen bg-[#FFFBF5] shadow-2xl shadow-orange-950/10 flex flex-col relative transition-all duration-200`}
      >
        {/* Top Role Switcher Ribbon */}
        <div className="bg-[#2B1B14] text-amber-100 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center bg-[#3D281F] p-0.5 rounded-xl border border-amber-200/15">
            <button
              type="button"
              onClick={() => setAppMode('customer')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition ${
                appMode === 'customer'
                  ? 'bg-[#D94E1F] text-white shadow-sm'
                  : 'text-amber-200/80 hover:text-white'
              }`}
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              {t.customerMode}
            </button>
            <button
              type="button"
              onClick={() => setAppMode('kitchen')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition ${
                appMode === 'kitchen'
                  ? 'bg-[#D94E1F] text-white shadow-sm'
                  : 'text-amber-200/80 hover:text-white'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              {t.kitchenMode}
              {kitchenCounts.active > 0 && (
                <span className="px-1.5 rounded-full bg-amber-300 text-[#2B1B14] text-[10px] font-extrabold leading-tight">
                  {kitchenCounts.active}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setAppMode('admin')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition ${
                appMode === 'admin'
                  ? 'bg-[#D94E1F] text-white shadow-sm'
                  : 'text-amber-200/80 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {t.adminMode}
              {occupiedCount > 0 && (
                <span className="px-1.5 rounded-full bg-emerald-400 text-[#1F1612] text-[10px] font-extrabold leading-tight">
                  {occupiedCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {appMode === 'customer' ? (
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-white underline underline-offset-2 flex-shrink-0"
              >
                <QrCode className="w-3 h-3" />
                {t.switchTable}
              </button>
            ) : (
              <span className="text-[11px] font-semibold text-amber-200/80 hidden sm:inline">
                {t.phaseBanner}
              </span>
            )}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* MODE A: CUSTOMER VIEW (PHASES 1 & 4)                                 */}
        {/* ==================================================================== */}
        {appMode === 'customer' && (
          <>
            <header className="sticky top-0 z-30 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-[#EFE3D4] px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#B93815] text-white flex items-center justify-center shadow-md shadow-orange-600/25 flex-shrink-0">
                    <UtensilsCrossed className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h1 className="text-base font-extrabold tracking-tight text-[#1F1612] leading-none">
                        ScanDine
                      </h1>
                      <button
                        type="button"
                        onClick={() => setQrModalOpen(true)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-100 text-[#B93815] text-[11px] font-bold border border-orange-200 hover:bg-orange-200/70 transition"
                      >
                        <QrCode className="w-3 h-3" />
                        {t.tableLabel} {currentTable.number}
                      </button>
                    </div>
                    <p className="text-[11px] text-[#7A6356] truncate mt-0.5">{t.brandSub}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setWaiterModalOpen(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition active:scale-95 flex-shrink-0 ${
                    session.waiterCall
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-amber-100 text-[#9A3412] border border-amber-300/80 hover:bg-amber-200/80'
                  }`}
                >
                  <Bell className={`w-3.5 h-3.5 ${session.waiterCall ? 'animate-bounce' : ''}`} />
                  <span>{session.waiterCall ? t.waiterCalled : t.callWaiter}</span>
                </button>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 bg-[#F5ECE0] p-0.5 rounded-xl border border-[#EADBC8]">
                  <Globe className="w-3.5 h-3.5 text-[#8C6D5A] ml-1.5 mr-0.5" />
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'gu', label: 'ગુજરાતી' },
                  ].map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLang(l.code)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                        lang === l.code
                          ? 'bg-white text-[#C2410C] shadow-sm'
                          : 'text-[#6D5547] hover:text-[#1F1612]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>

                {session.orders.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('bill')}
                    className="text-xs font-bold text-[#B93815] bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200/80 hover:bg-orange-100 transition"
                  >
                    {t.billTab}: {formatINR(billTotals.grandTotal)}
                  </button>
                )}
              </div>
            </header>

            {session.waiterCall && (
              <div className="mx-4 mt-3 px-3.5 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-emerald-900 leading-tight">
                      {t.waiterCalled} ({session.waiterCall.time})
                    </p>
                    <p className="text-[11px] text-emerald-700 truncate">
                      {session.waiterCall.reason}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleClearWaiterCall(currentTable.id)}
                  className="text-[11px] font-semibold text-emerald-800 hover:text-emerald-950 px-2 py-1 rounded-lg bg-emerald-100/80 flex-shrink-0"
                >
                  {t.cancelWaiter}
                </button>
              </div>
            )}

            {/* MENU TAB */}
            {activeTab === 'menu' && (
              <main className="flex-1 px-4 pt-3 pb-8">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#9A7D6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-10 pr-9 py-3 rounded-2xl bg-white border border-[#E8D9C5] text-sm text-[#1F1612] placeholder-[#A08575] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C] shadow-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A7D6B] hover:text-[#1F1612] p-1"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 mt-3">
                  {[
                    { id: 'all', label: t.all, badge: null },
                    { id: 'veg', label: t.vegOnly, badge: 'veg' },
                    { id: 'nonveg', label: t.nonVegOnly, badge: 'nonveg' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDietFilter(opt.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition active:scale-95 ${
                        dietFilter === opt.id
                          ? 'bg-[#1F1612] text-white border-[#1F1612] shadow-sm'
                          : 'bg-white text-[#523E32] border-[#E8D9C5] hover:border-[#D6BEA3]'
                      }`}
                    >
                      {opt.badge === 'veg' && <VegBadge isVeg={true} />}
                      {opt.badge === 'nonveg' && <VegBadge isVeg={false} />}
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar -mx-4 px-4">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition active:scale-95 ${
                        selectedCategory === cat
                          ? 'bg-[#D94E1F] text-white shadow-md shadow-orange-600/20'
                          : 'bg-[#F5ECE0] text-[#5C4436] hover:bg-[#EADBC8]'
                      }`}
                    >
                      {t.categories[cat]}
                    </button>
                  ))}
                </div>

                {filteredMenu.length === 0 ? (
                  <div className="mt-10 text-center py-10 px-6 bg-white rounded-3xl border border-[#EFE3D4]">
                    <Search className="w-8 h-8 text-[#C9B39B] mx-auto mb-2" />
                    <p className="text-sm font-bold text-[#3D2C22]">No matching dishes found</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                        setDietFilter('all');
                      }}
                      className="mt-3 px-4 py-2 rounded-xl bg-orange-50 text-[#D94E1F] text-xs font-bold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5 mt-1">
                    {filteredMenu.map((item) => {
                      const inCart = session.cart[item.id];
                      const qty = inCart?.qty || 0;
                      return (
                        <article
                          key={item.id}
                          className="bg-white rounded-3xl border border-[#EFE3D4] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="flex gap-3 p-3">
                            <div className="relative w-28 h-28 sm:w-32 sm:h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-[#F5ECE0]">
                              <img
                                src={item.image}
                                alt={item.name[lang]}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                              {item.tag && (
                                <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#1F1612]/85 text-amber-300 text-[10px] font-bold backdrop-blur-sm">
                                  <Sparkles className="w-2.5 h-2.5" />
                                  {item.tag === 'bestseller' ? t.bestseller : t.chefSpecial}
                                </span>
                              )}
                            </div>

                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <VegBadge isVeg={item.isVeg} />
                                  <h2 className="text-[15px] font-extrabold text-[#1F1612] leading-snug truncate">
                                    {item.name[lang]}
                                  </h2>
                                </div>
                                <p className="text-xs text-[#735C4F] line-clamp-2 mt-1 leading-relaxed">
                                  {item.desc[lang]}
                                </p>
                                <div className="flex items-center gap-2.5 mt-1.5 text-[11px] text-[#8C7060]">
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {item.prepTime} {t.prepMins}
                                  </span>
                                  {item.spice > 0 && (
                                    <span className="inline-flex items-center gap-0.5 text-orange-600">
                                      {Array.from({ length: item.spice }).map((_, idx) => (
                                        <Flame key={idx} className="w-3 h-3 fill-orange-500" />
                                      ))}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-2 mt-2.5">
                                <span className="text-base font-extrabold text-[#1F1612]">
                                  {formatINR(item.price)}
                                </span>

                                {qty === 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => incrementItem(item.id)}
                                    className="px-5 py-2 rounded-xl bg-[#FFF3EB] border border-[#F5B89A] text-[#C2410C] text-xs font-extrabold tracking-wide hover:bg-[#D94E1F] hover:text-white hover:border-[#D94E1F] transition active:scale-95"
                                  >
                                    {t.add} +
                                  </button>
                                ) : (
                                  <div className="inline-flex items-center bg-[#D94E1F] text-white rounded-xl overflow-hidden shadow-sm">
                                    <button
                                      type="button"
                                      onClick={() => decrementItem(item.id)}
                                      className="px-2.5 py-2 hover:bg-[#B93815] transition active:scale-95"
                                      aria-label="Decrease quantity"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="px-2.5 text-xs font-extrabold min-w-[24px] text-center">
                                      {qty}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => incrementItem(item.id)}
                                      className="px-2.5 py-2 hover:bg-[#B93815] transition active:scale-95"
                                      aria-label="Increase quantity"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {qty > 0 && (
                            <div className="px-3 pb-2.5 pt-0.5 flex items-center justify-between gap-2 border-t border-[#F7EFE4] bg-[#FFFDF9]">
                              <button
                                type="button"
                                onClick={() => openNoteModal(item)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B93815] hover:underline py-1 truncate"
                              >
                                <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                                {inCart?.note ? (
                                  <span className="truncate text-[#4E392E]">
                                    “{inCart.note}” · <span className="text-[#B93815]">{t.editNote}</span>
                                  </span>
                                ) : (
                                  <span>{t.customize}</span>
                                )}
                              </button>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </main>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <main className="flex-1 px-4 pt-4 pb-8 space-y-4">
                {session.orders.length === 0 ? (
                  <div className="text-center py-14 px-6 bg-white rounded-3xl border border-[#EFE3D4] mt-2">
                    <div className="w-16 h-16 rounded-full bg-orange-50 text-[#D94E1F] flex items-center justify-center mx-auto mb-4">
                      <ChefHat className="w-8 h-8" />
                    </div>
                    <h2 className="text-base font-extrabold text-[#1F1612]">{t.noOrdersTitle}</h2>
                    <p className="text-xs text-[#7A6356] mt-1.5 leading-relaxed max-w-xs mx-auto">
                      {t.noOrdersSub}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('menu')}
                      className="mt-5 px-6 py-3 rounded-2xl bg-[#D94E1F] text-white text-sm font-bold shadow-md shadow-orange-600/20 active:scale-95 transition"
                    >
                      {t.browseMenu}
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab('menu')}
                      className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#D94E1F] text-white font-bold text-sm shadow-md shadow-orange-600/20 flex items-center justify-between active:scale-[0.99] transition"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        {t.addMoreItems}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {session.orders.map((ord) => {
                      const meta = statusMeta[ord.status] || statusMeta.received;
                      const currentStepIdx = meta.step;
                      return (
                        <section
                          key={ord.id}
                          className="bg-white rounded-3xl border border-[#EFE3D4] p-4 shadow-sm space-y-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-extrabold text-[#1F1612]">
                                  {t.orderBatch} #{ord.batchNumber}
                                </span>
                                <span className="text-[11px] font-mono text-[#8C7060]">
                                  ({ord.id})
                                </span>
                              </div>
                              <p className="text-[11px] text-[#8C7060] mt-0.5">
                                {t.tableLabel} {currentTable.number} · {ord.placedAt}
                              </p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-extrabold border ${meta.color}`}
                            >
                              {meta.label}
                            </span>
                          </div>

                          <div className="pt-1">
                            <div className="grid grid-cols-4 gap-1.5">
                              {ORDER_STATUSES.map((st, idx) => {
                                const done = idx <= currentStepIdx;
                                const isCurrent = idx === currentStepIdx;
                                return (
                                  <div key={st} className="flex flex-col items-center">
                                    <div
                                      className={`w-full h-2 rounded-full transition-colors ${
                                        done
                                          ? st === 'served'
                                            ? 'bg-emerald-600'
                                            : 'bg-[#D94E1F]'
                                          : 'bg-[#EFE3D4]'
                                      }`}
                                    />
                                    <span
                                      className={`text-[10px] mt-1.5 text-center leading-tight ${
                                        isCurrent
                                          ? 'font-extrabold text-[#1F1612]'
                                          : done
                                          ? 'font-semibold text-[#6E5649]'
                                          : 'text-[#B29B8B]'
                                      }`}
                                    >
                                      {statusMeta[st].label}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          <div className="bg-[#FFFBF5] rounded-2xl p-3 space-y-2 border border-[#F3E8D8]">
                            {ord.items.map((line, i) => {
                              const m = menuItems.find((x) => x.id === line.itemId);
                              return (
                                <div key={`${line.itemId}-${i}`} className="flex items-start justify-between gap-2 text-xs">
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <VegBadge isVeg={m ? m.isVeg : true} />
                                      <span className="font-bold text-[#1F1612]">
                                        {line.qty} × {m ? m.name[lang] : line.itemId}
                                      </span>
                                    </div>
                                    {line.note && (
                                      <p className="text-[11px] text-[#B93815] mt-0.5 pl-5">
                                        Note: {line.note}
                                      </p>
                                    )}
                                  </div>
                                  <span className="font-bold text-[#4A372D] flex-shrink-0">
                                    {formatINR(line.unitPrice * line.qty)}
                                  </span>
                                </div>
                              );
                            })}
                            {ord.kitchenNote && (
                              <div className="pt-2 border-t border-[#EFE3D4] text-[11px] text-[#7A6356]">
                                <span className="font-bold">{t.kitchenNoteLabel}:</span> {ord.kitchenNote}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1">
                            {ord.status !== 'served' ? (
                              <button
                                type="button"
                                onClick={() => updateOrderStatus(currentTable.id, ord.id, 1)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#4E392E] text-xs font-bold transition active:scale-95"
                              >
                                <RefreshCw className="w-3.5 h-3.5 text-[#D94E1F]" />
                                {t.simulateNext}
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                                <CheckCircle2 className="w-4 h-4" />
                                {t.allServed}
                              </span>
                            )}
                            <span className="text-xs font-extrabold text-[#1F1612]">
                              {formatINR(ord.totals.grandTotal)}
                            </span>
                          </div>
                        </section>
                      );
                    })}
                  </>
                )}
              </main>
            )}

            {/* BILL & PAYMENTS TAB (PHASE 4 COMPLETE) */}
            {activeTab === 'bill' && (
              <main className="flex-1 px-4 pt-4 pb-8 space-y-4">
                <div className="px-3.5 py-2.5 rounded-2xl bg-[#2B1B14] text-amber-100 flex items-center gap-2.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="leading-snug">
                    {t.sessionProtected} <strong>{currentTable.number}</strong> {t.sessionProtectedEnd}
                  </span>
                </div>

                {/* Case 1: Verified Paid Digital GST Receipt */}
                {session.paidReceipt && allOrderedLines.length === 0 ? (
                  <section className="bg-white rounded-3xl border-2 border-emerald-200 p-5 shadow-md space-y-4">
                    <div className="text-center space-y-2 pb-3 border-b border-dashed border-[#DFCDB8]">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold tracking-wider">
                        {t.paidStamp}
                      </span>
                      <h2 className="text-lg font-extrabold text-[#1F1612]">
                        {t.paymentSuccessTitle}
                      </h2>
                      <p className="text-xs text-[#7A6356]">{t.paymentSuccessSub}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#FFFBF5] p-3 rounded-2xl border border-[#F3E8D8]">
                      <div>
                        <p className="text-[#8C7060]">{t.invoiceNoLabel}</p>
                        <p className="font-mono font-bold text-[#1F1612]">{session.paidReceipt.id}</p>
                      </div>
                      <div>
                        <p className="text-[#8C7060]">{t.paymentIdLabel}</p>
                        <p className="font-mono font-bold text-[#1F1612] truncate">
                          {session.paidReceipt.paymentId}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#8C7060]">{t.methodLabel}</p>
                        <p className="font-bold text-emerald-800">{session.paidReceipt.method}</p>
                      </div>
                      <div>
                        <p className="text-[#8C7060]">GSTIN</p>
                        <p className="font-mono font-bold text-[#1F1612]">24AAACS1234F1Z5</p>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      {session.paidReceipt.items.map((line, i) => {
                        const m = menuItems.find((x) => x.id === line.itemId);
                        return (
                          <div key={`paid-${i}`} className="flex justify-between">
                            <span className="text-[#2E2019]">
                              {line.qty} × {m ? m.name[lang] : line.itemId}
                            </span>
                            <span className="font-bold text-[#1F1612]">
                              {formatINR((line.unitPrice || m?.price || 0) * line.qty)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-t border-dashed border-[#DFCDB8] pt-3 space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.subtotal}</span>
                        <span>{formatINR(session.paidReceipt.totals.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.cgst}</span>
                        <span>{formatINR(session.paidReceipt.totals.cgst)}</span>
                      </div>
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.sgst}</span>
                        <span>{formatINR(session.paidReceipt.totals.sgst)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#EFE3D4] text-base font-extrabold text-emerald-800">
                        <span>{t.grandTotal}</span>
                        <span>{formatINR(session.paidReceipt.totals.grandTotal)}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleCopyBill(session.paidReceipt)}
                        className="py-3 px-3 rounded-2xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#3B2A21] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {t.copyBill}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateCurrentSession((s) => ({ ...s, paidReceipt: null }));
                          setActiveTab('menu');
                        }}
                        className="py-3 px-3 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-bold"
                      >
                        {t.startNewSessionBtn}
                      </button>
                    </div>
                  </section>
                ) : allOrderedLines.length === 0 ? (
                  /* Case 2: No Orders Yet */
                  <div className="text-center py-14 px-6 bg-white rounded-3xl border border-[#EFE3D4]">
                    <div className="w-16 h-16 rounded-full bg-orange-50 text-[#D94E1F] flex items-center justify-center mx-auto mb-4">
                      <Receipt className="w-8 h-8" />
                    </div>
                    <h2 className="text-base font-extrabold text-[#1F1612]">{t.noBillYet}</h2>
                    <p className="text-xs text-[#7A6356] mt-1.5 max-w-xs mx-auto leading-relaxed">
                      {t.noBillSub}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('menu')}
                      className="mt-5 px-6 py-3 rounded-2xl bg-[#D94E1F] text-white text-sm font-bold shadow-md shadow-orange-600/20"
                    >
                      {t.browseMenu}
                    </button>
                  </div>
                ) : (
                  /* Case 3: Active Running Bill + Razorpay & Pay at Counter Checkout */
                  <section className="bg-white rounded-3xl border border-[#EFE3D4] p-5 shadow-sm space-y-4">
                    <div className="flex items-start justify-between border-b border-dashed border-[#DFCDB8] pb-3.5">
                      <div>
                        <h2 className="text-base font-extrabold text-[#1F1612]">
                          {t.digitalBillTitle}
                        </h2>
                        <p className="text-xs text-[#7A6356] mt-0.5">
                          {t.brandSub} · {t.tableLabel} {currentTable.number}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono bg-[#F5ECE0] text-[#5E4638] px-2.5 py-1 rounded-lg font-bold">
                        GSTIN: 24AAACS1234F1Z5
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {session.orders.map((ord) => (
                        <div key={ord.id} className="space-y-1.5">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A7D6B]">
                            {t.orderBatch} #{ord.batchNumber} · {ord.placedAt}
                          </p>
                          {ord.items.map((line, i) => {
                            const m = menuItems.find((x) => x.id === line.itemId);
                            return (
                              <div
                                key={`${ord.id}-${line.itemId}-${i}`}
                                className="flex items-center justify-between text-xs"
                              >
                                <span className="text-[#2E2019] font-medium">
                                  {line.qty} × {m ? m.name[lang] : line.itemId}
                                </span>
                                <span className="font-bold text-[#1F1612]">
                                  {formatINR((line.unitPrice || m?.price || 0) * line.qty)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-dashed border-[#DFCDB8] pt-3.5 space-y-2 text-xs">
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.subtotal}</span>
                        <span className="font-semibold">{formatINR(billTotals.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.cgst}</span>
                        <span className="font-semibold">{formatINR(billTotals.cgst)}</span>
                      </div>
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.sgst}</span>
                        <span className="font-semibold">{formatINR(billTotals.sgst)}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2.5 border-t border-[#EFE3D4] text-base font-extrabold text-[#1F1612]">
                        <span>{t.grandTotal}</span>
                        <span className="text-[#C2410C]">{formatINR(billTotals.grandTotal)}</span>
                      </div>
                    </div>

                    {/* Pay at Counter Pending Banner OR Payment Buttons */}
                    {session.counterPayment ? (
                      <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 space-y-2.5 text-center">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200/80 text-amber-950 text-xs font-extrabold">
                          <Store className="w-3.5 h-3.5" />
                          {t.counterPendingTitle}
                        </div>
                        <p className="text-xl font-mono font-extrabold text-[#1F1612] tracking-wider">
                          {session.counterPayment.token}
                        </p>
                        <p className="text-xs text-amber-900 leading-relaxed">
                          {t.counterPendingSub}
                        </p>
                        <button
                          type="button"
                          onClick={openRazorpayCheckout}
                          className="text-xs font-bold text-[#C2410C] underline underline-offset-2"
                        >
                          {t.switchToOnlineBtn}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2.5 pt-1">
                        <button
                          type="button"
                          onClick={openRazorpayCheckout}
                          className="w-full py-4 px-4 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-sm font-extrabold shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 transition active:scale-[0.99]"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>{t.payOnlineBtn}</span>
                          <span>·</span>
                          <span>{formatINR(billTotals.grandTotal)}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleSelectPayAtCounter}
                          className="w-full py-3.5 px-4 rounded-2xl bg-[#2B1B14] hover:bg-[#1F1612] text-amber-200 text-xs font-extrabold flex items-center justify-center gap-2 transition active:scale-[0.99]"
                        >
                          <Store className="w-4 h-4" />
                          {t.payAtCounterBtn}
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleCopyBill(null)}
                        className="py-2.5 px-3 rounded-2xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#3B2A21] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {t.copyBill}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSendWaiterCall(4)}
                        className="py-2.5 px-3 rounded-2xl bg-[#FFF3EB] hover:bg-orange-100 text-[#B93815] border border-[#F5C9B0] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        {t.requestBill}
                      </button>
                    </div>
                  </section>
                )}
              </main>
            )}

            {cartItemCount > 0 && !cartOpen && activeTab === 'menu' && (
              <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-30">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#D94E1F] hover:bg-[#C2410C] text-white shadow-xl shadow-orange-900/25 flex items-center justify-between transition active:scale-[0.99]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-extrabold text-sm">
                      {cartItemCount}
                    </span>
                    <div className="text-left">
                      <p className="text-xs font-bold leading-none opacity-90">
                        {cartItemCount} {cartItemCount === 1 ? t.item : t.items}
                      </p>
                      <p className="text-sm font-extrabold mt-0.5">
                        {formatINR(cartTotals.grandTotal)}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                    {t.viewCart}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            )}

            <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-[#EFE3D4] px-3 py-2 z-30">
              <div className="grid grid-cols-3 gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('menu')}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                    activeTab === 'menu'
                      ? 'text-[#D94E1F] bg-orange-50/80'
                      : 'text-[#8C7060] hover:text-[#1F1612]'
                  }`}
                >
                  <UtensilsCrossed className="w-5 h-5" />
                  <span className="text-[11px] font-bold mt-0.5">{t.menuTab}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                    activeTab === 'orders'
                      ? 'text-[#D94E1F] bg-orange-50/80'
                      : 'text-[#8C7060] hover:text-[#1F1612]'
                  }`}
                >
                  <div className="relative">
                    <ChefHat className="w-5 h-5" />
                    {activeOrderCount > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D94E1F] text-white text-[10px] font-extrabold flex items-center justify-center">
                        {activeOrderCount}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold mt-0.5">{t.ordersTab}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('bill')}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                    activeTab === 'bill'
                      ? 'text-[#D94E1F] bg-orange-50/80'
                      : 'text-[#8C7060] hover:text-[#1F1612]'
                  }`}
                >
                  <Receipt className="w-5 h-5" />
                  <span className="text-[11px] font-bold mt-0.5">{t.billTab}</span>
                </button>
              </div>
            </nav>
          </>
        )}

        {/* ==================================================================== */}
        {/* MODE B: KITCHEN DISPLAY SYSTEM (PHASE 2)                             */}
        {/* ==================================================================== */}
        {appMode === 'kitchen' && (
          <div className="flex-1 flex flex-col">
            {!kitchenUser ? (
              <main className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-sm bg-white rounded-3xl border border-[#EFE3D4] p-6 shadow-lg space-y-5">
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#B93815] text-white flex items-center justify-center mx-auto shadow-md shadow-orange-600/20">
                      <ChefHat className="w-7 h-7" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 text-[#B93815] text-[11px] font-bold border border-orange-200">
                      <Lock className="w-3 h-3" />
                      {t.staffRoleBadge}
                    </span>
                    <h2 className="text-xl font-extrabold text-[#1F1612]">{t.staffLoginTitle}</h2>
                    <p className="text-xs text-[#7A6356] leading-relaxed">{t.staffLoginSub}</p>
                  </div>

                  <form onSubmit={handleKitchenLogin} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#4E392E] mb-1">
                        {t.staffEmailLabel}
                      </label>
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                        className="w-full px-3.5 py-3 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm text-[#1F1612]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4E392E] mb-1">
                        {t.staffPinLabel}
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={6}
                        value={loginPin}
                        onChange={(e) => setLoginPin(e.target.value)}
                        required
                        className="w-full px-3.5 py-3 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-mono tracking-widest text-[#1F1612]"
                      />
                    </div>
                    {loginError && (
                      <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                        {loginError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white font-extrabold text-sm shadow-md transition"
                    >
                      {t.staffSignIn}
                    </button>
                  </form>

                  <p className="text-[11px] text-center text-[#8C7060] bg-[#FFFBF5] py-2 px-3 rounded-xl border border-[#EFE3D4]">
                    {t.staffDemoHint}
                  </p>
                </div>
              </main>
            ) : (
              <>
                <header className="sticky top-0 z-30 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-[#EFE3D4] px-4 py-3 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#2B1B14] text-amber-300 flex items-center justify-center shadow-sm">
                        <ChefHat className="w-5 h-5" />
                      </div>
                      <div>
                        <h1 className="text-base font-extrabold text-[#1F1612] leading-tight">
                          {t.kitchenTitle}
                        </h1>
                        <p className="text-[11px] text-[#7A6356] flex items-center gap-1">
                          <UserCheck className="w-3 h-3 text-emerald-700" />
                          {kitchenUser.name} · {t.kitchenSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const next = !soundEnabled;
                          setSoundEnabled(next);
                          if (next) playKitchenChime(audioCtxRef);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition active:scale-95 ${
                          soundEnabled
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-stone-100 text-stone-600 border-stone-200'
                        }`}
                      >
                        {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                        {soundEnabled ? t.soundOn : t.soundMuted}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          playKitchenChime(audioCtxRef);
                          showToast('Kitchen bell tested');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-amber-100 text-[#9A3412] border border-amber-200 text-xs font-bold hover:bg-amber-200/80 transition active:scale-95"
                      >
                        <BellRing className="w-3.5 h-3.5" />
                        {t.testBell}
                      </button>

                      <button
                        type="button"
                        onClick={handleSimulateKitchenOrder}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-bold shadow-sm transition active:scale-95"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        {t.simulateIncoming}
                      </button>

                      <button
                        type="button"
                        onClick={() => setKitchenUser(null)}
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#5C4436] text-xs font-bold transition"
                        title={t.logout}
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{t.logout}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                      {[
                        { id: 'active', label: t.filterActive, count: kitchenCounts.active },
                        { id: 'received', label: t.statusReceived, count: kitchenCounts.received },
                        { id: 'preparing', label: t.statusPreparing, count: kitchenCounts.preparing },
                        { id: 'ready', label: t.statusReady, count: kitchenCounts.ready },
                        { id: 'served', label: t.statusServed, count: kitchenCounts.served },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setKitchenFilter(tab.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                            kitchenFilter === tab.id
                              ? 'bg-[#1F1612] text-white shadow-sm'
                              : 'bg-[#F5ECE0] text-[#5C4436] hover:bg-[#EADBC8]'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`px-1.5 rounded-full text-[10px] font-extrabold ${
                              kitchenFilter === tab.id
                                ? 'bg-white/20 text-white'
                                : 'bg-white text-[#5C4436]'
                            }`}
                          >
                            {tab.count}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-0.5 bg-[#F5ECE0] p-0.5 rounded-xl border border-[#EADBC8]">
                      {[
                        { code: 'en', label: 'EN' },
                        { code: 'hi', label: 'हिं' },
                        { code: 'gu', label: 'ગુજ' },
                      ].map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          onClick={() => setLang(l.code)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold transition ${
                            lang === l.code ? 'bg-white text-[#C2410C] shadow-sm' : 'text-[#6D5547]'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </header>

                <main className="flex-1 px-4 pt-4 space-y-4">
                  {kitchenAlertFlash && (
                    <div className="px-4 py-3 rounded-2xl bg-[#D94E1F] text-white font-bold text-sm flex items-center justify-between shadow-lg animate-pulse">
                      <span className="inline-flex items-center gap-2">
                        <BellRing className="w-5 h-5" />
                        {kitchenAlertFlash}
                      </span>
                      <button
                        type="button"
                        onClick={() => setKitchenAlertFlash(null)}
                        className="p-1 rounded-lg hover:bg-white/20"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {activeWaiterAlerts.length > 0 && (
                    <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3.5 space-y-2">
                      <p className="text-xs font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Bell className="w-3.5 h-3.5 text-amber-700" />
                        {t.waiterAlertsHeading} ({activeWaiterAlerts.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeWaiterAlerts.map((alert) => (
                          <div
                            key={alert.tableId}
                            className="bg-white rounded-xl px-3 py-2.5 border border-amber-200 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-[#1F1612]">
                                {t.tableLabel} {alert.tableNumber} ·{' '}
                                <span className="font-normal text-[#7A6356]">{alert.time}</span>
                              </p>
                              <p className="text-xs text-amber-900 truncate">{alert.reason}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                handleClearWaiterCall(alert.tableId);
                                showToast(`${t.tableLabel} ${alert.tableNumber} acknowledged`);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex-shrink-0 transition active:scale-95"
                            >
                              {t.acknowledge}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredKitchenOrders.length === 0 ? (
                    <div className="text-center py-16 px-6 bg-white rounded-3xl border border-[#EFE3D4]">
                      <div className="w-16 h-16 rounded-full bg-orange-50 text-[#D94E1F] flex items-center justify-center mx-auto mb-4">
                        <ChefHat className="w-8 h-8" />
                      </div>
                      <h2 className="text-base font-extrabold text-[#1F1612]">
                        {t.noKitchenOrdersTitle}
                      </h2>
                      <p className="text-xs text-[#7A6356] mt-1.5 max-w-sm mx-auto leading-relaxed">
                        {t.noKitchenOrdersSub}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleSimulateKitchenOrder}
                          className="px-5 py-3 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-extrabold shadow-md shadow-orange-600/20 inline-flex items-center gap-1.5 transition active:scale-95"
                        >
                          <Zap className="w-4 h-4" />
                          {t.simulateIncoming}
                        </button>
                        <button
                          type="button"
                          onClick={() => setAppMode('customer')}
                          className="px-5 py-3 rounded-2xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#3B2A21] text-xs font-bold transition"
                        >
                          {t.customerMode} ({t.tableLabel} {currentTable.number})
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredKitchenOrders.map((ord) => {
                        const meta = statusMeta[ord.status] || statusMeta.received;
                        const canUndo = meta.step > 0;
                        return (
                          <article
                            key={ord.id}
                            className={`bg-white rounded-3xl border border-[#EFE3D4] border-l-4 ${meta.borderAccent} p-4 shadow-sm flex flex-col justify-between space-y-4`}
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <div className="px-3 py-1.5 rounded-2xl bg-[#2B1B14] text-amber-200 text-center">
                                    <p className="text-[9px] font-bold uppercase tracking-wider leading-none opacity-80">
                                      {t.tableLabel}
                                    </p>
                                    <p className="text-lg font-extrabold leading-tight">
                                      {ord.tableNumber}
                                    </p>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-sm font-extrabold text-[#1F1612]">
                                        #{ord.id}
                                      </span>
                                      <span className="text-[11px] text-[#8C7060]">
                                        · {t.orderBatch} #{ord.batchNumber}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-[#7A6356] flex items-center gap-1 mt-0.5">
                                      <Clock className="w-3 h-3" />
                                      {ord.placedAt} · {ord.tableZone}
                                    </p>
                                  </div>
                                </div>
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${meta.color}`}
                                >
                                  {meta.label}
                                </span>
                              </div>

                              <div className="bg-[#FFFBF5] rounded-2xl p-3 border border-[#F3E8D8] space-y-2.5">
                                {ord.items.map((line, i) => {
                                  const m = menuItems.find((x) => x.id === line.itemId);
                                  return (
                                    <div key={`${ord.id}-${line.itemId}-${i}`} className="space-y-1">
                                      <div className="flex items-center gap-2">
                                        <span className="min-w-[26px] h-6 px-1.5 rounded-lg bg-[#2B1B14] text-white text-xs font-extrabold inline-flex items-center justify-center">
                                          {line.qty}×
                                        </span>
                                        <VegBadge isVeg={m ? m.isVeg : true} />
                                        <span className="text-sm font-extrabold text-[#1F1612]">
                                          {m ? m.name[lang] : line.itemId}
                                        </span>
                                      </div>
                                      {line.note && (
                                        <div className="ml-8 px-2.5 py-1 rounded-lg bg-amber-100/90 border border-amber-300/80 text-[11px] font-bold text-amber-950 inline-flex items-center gap-1">
                                          <MessageSquare className="w-3 h-3 text-amber-800 flex-shrink-0" />
                                          {line.note}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}

                                {ord.kitchenNote && (
                                  <div className="pt-2 border-t border-dashed border-[#DFCDB8] text-xs text-[#9A3412] font-semibold">
                                    <span className="inline-block px-1.5 py-0.5 rounded bg-orange-100 text-[10px] font-extrabold uppercase mr-1.5">
                                      {t.chefNoteBadge}
                                    </span>
                                    {ord.kitchenNote}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                              {canUndo && (
                                <button
                                  type="button"
                                  onClick={() => updateOrderStatus(ord.tableId, ord.id, -1)}
                                  className="px-3 py-3 rounded-2xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#5C4436] text-xs font-bold inline-flex items-center gap-1 transition active:scale-95"
                                  title={t.undoStatus}
                                >
                                  <Undo2 className="w-4 h-4" />
                                  <span className="sr-only">{t.undoStatus}</span>
                                </button>
                              )}
                              {meta.nextLabel ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateOrderStatus(ord.tableId, ord.id, 1);
                                    showToast(
                                      `${t.tableLabel} ${ord.tableNumber} (#${ord.id}) → ${
                                        statusMeta[ORDER_STATUSES[meta.step + 1]].label
                                      }`
                                    );
                                  }}
                                  className={`flex-1 py-3 px-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] ${meta.nextBtnClass}`}
                                >
                                  <span>{meta.nextLabel}</span>
                                  <ArrowRight className="w-4 h-4" />
                                </button>
                              ) : (
                                <div className="flex-1 py-3 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-1.5">
                                  <CheckCircle2 className="w-4 h-4" />
                                  {t.statusServed}
                                </div>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </main>
              </>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* MODE C: OWNER ADMIN PANEL (PHASE 3 + LIVE PAYMENT RECEIPTS)          */}
        {/* ==================================================================== */}
        {appMode === 'admin' && (
          <div className="flex-1 flex flex-col">
            {!ownerUser ? (
              <main className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-sm bg-white rounded-3xl border border-[#EFE3D4] p-6 shadow-lg space-y-5">
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 rounded-2xl bg-[#2B1B14] text-amber-300 flex items-center justify-center mx-auto shadow-md">
                      <LayoutDashboard className="w-7 h-7" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-[#9A3412] text-[11px] font-bold border border-amber-300/70">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {t.ownerRoleBadge}
                    </span>
                    <h2 className="text-xl font-extrabold text-[#1F1612]">{t.ownerLoginTitle}</h2>
                    <p className="text-xs text-[#7A6356] leading-relaxed">{t.ownerLoginSub}</p>
                  </div>

                  <form onSubmit={handleOwnerLogin} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#4E392E] mb-1">
                        {t.ownerEmailLabel}
                      </label>
                      <input
                        type="email"
                        value={ownerEmail}
                        onChange={(e) => setOwnerEmail(e.target.value)}
                        required
                        className="w-full px-3.5 py-3 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm text-[#1F1612]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4E392E] mb-1">
                        {t.ownerPinLabel}
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={6}
                        value={ownerPin}
                        onChange={(e) => setOwnerPin(e.target.value)}
                        required
                        className="w-full px-3.5 py-3 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-mono tracking-widest text-[#1F1612]"
                      />
                    </div>
                    {ownerError && (
                      <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                        {ownerError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl bg-[#2B1B14] hover:bg-[#1F1612] text-amber-200 font-extrabold text-sm shadow-md transition"
                    >
                      {t.ownerSignIn}
                    </button>
                  </form>

                  <p className="text-[11px] text-center text-[#8C7060] bg-[#FFFBF5] py-2 px-3 rounded-xl border border-[#EFE3D4]">
                    {t.ownerDemoHint}
                  </p>
                </div>
              </main>
            ) : (
              <>
                <header className="sticky top-0 z-30 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-[#EFE3D4] px-4 py-3 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#2B1B14] text-amber-300 flex items-center justify-center shadow-sm">
                        <LayoutDashboard className="w-5 h-5" />
                      </div>
                      <div>
                        <h1 className="text-base font-extrabold text-[#1F1612] leading-tight">
                          {t.adminTitle}
                        </h1>
                        <p className="text-[11px] text-[#7A6356] flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-700" />
                          {ownerUser.name} · {t.adminSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center gap-0.5 bg-[#F5ECE0] p-0.5 rounded-xl border border-[#EADBC8]">
                        {[
                          { code: 'en', label: 'EN' },
                          { code: 'hi', label: 'हिं' },
                          { code: 'gu', label: 'ગુજ' },
                        ].map((l) => (
                          <button
                            key={l.code}
                            type="button"
                            onClick={() => setLang(l.code)}
                            className={`px-2 py-1 rounded-lg text-[11px] font-bold transition ${
                              lang === l.code ? 'bg-white text-[#C2410C] shadow-sm' : 'text-[#6D5547]'
                            }`}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setOwnerUser(null)}
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#5C4436] text-xs font-bold transition"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{t.logout}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {[
                      { id: 'live', label: t.adminTabLive, icon: Banknote, badge: occupiedCount },
                      { id: 'menu', label: t.adminTabMenu, icon: UtensilsCrossed, badge: menuItems.length },
                      { id: 'tables', label: t.adminTabTables, icon: QrCode, badge: tables.length },
                      { id: 'sales', label: t.adminTabSales, icon: TrendingUp, badge: null },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setAdminTab(tab.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                            adminTab === tab.id
                              ? 'bg-[#D94E1F] text-white shadow-sm'
                              : 'bg-[#F5ECE0] text-[#5C4436] hover:bg-[#EADBC8]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{tab.label}</span>
                          {tab.badge !== null && (
                            <span
                              className={`px-1.5 rounded-full text-[10px] font-extrabold ${
                                adminTab === tab.id
                                  ? 'bg-white/20 text-white'
                                  : 'bg-white text-[#5C4436]'
                              }`}
                            >
                              {tab.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </header>

                <main className="flex-1 px-4 pt-4 space-y-5">
                  {adminTab === 'live' && (
                    <div className="space-y-4">
                      {occupiedCount === 0 && (
                        <div className="px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
                          <span>{t.noActiveBillsHint}</span>
                          <button
                            type="button"
                            onClick={handleSimulateKitchenOrder}
                            className="px-3 py-1.5 rounded-xl bg-[#D94E1F] text-white font-bold inline-flex items-center gap-1"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            {t.simulateIncoming}
                          </button>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tables.map((tbl) => {
                          const s = tableSessions[tbl.id] || { orders: [], counterPayment: null };
                          const lines = s.orders.flatMap((o) => o.items);
                          const totals = calculateBillTotals(lines, menuItems);
                          const isOccupied = s.orders.length > 0;
                          return (
                            <div
                              key={tbl.id}
                              className={`bg-white rounded-3xl border p-4 shadow-sm flex flex-col justify-between space-y-3 ${
                                s.counterPayment
                                  ? 'border-amber-400 ring-2 ring-amber-200'
                                  : isOccupied
                                  ? 'border-[#EA580C]/40'
                                  : 'border-[#EFE3D4]'
                              }`}
                            >
                              <div className="space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <h3 className="text-base font-extrabold text-[#1F1612]">
                                        {t.tableLabel} {tbl.number}
                                      </h3>
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                          isOccupied
                                            ? 'bg-orange-100 text-[#B93815]'
                                            : 'bg-emerald-50 text-emerald-700'
                                        }`}
                                      >
                                        {isOccupied ? t.occupied : t.vacant}
                                      </span>
                                      {s.counterPayment && (
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-200 text-amber-950">
                                          {t.counterBadgeAdmin} · {s.counterPayment.token}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[11px] text-[#7A6356] mt-0.5">
                                      {tbl.zone} · {tbl.seats} seats · <span className="font-mono">{tbl.token}</span>
                                    </p>
                                  </div>
                                  <span className="text-base font-extrabold text-[#C2410C]">
                                    {formatINR(totals.grandTotal)}
                                  </span>
                                </div>

                                {isOccupied ? (
                                  <div className="bg-[#FFFBF5] rounded-2xl p-3 border border-[#F3E8D8] space-y-1.5 text-xs">
                                    {lines.map((line, i) => {
                                      const m = menuItems.find((x) => x.id === line.itemId);
                                      return (
                                        <div key={`${tbl.id}-${i}`} className="flex justify-between gap-2">
                                          <span className="truncate text-[#3B2A21]">
                                            {line.qty}× {m ? m.name[lang] : line.itemId}
                                          </span>
                                          <span className="font-bold text-[#1F1612] flex-shrink-0">
                                            {formatINR((line.unitPrice || m?.price || 0) * line.qty)}
                                          </span>
                                        </div>
                                      );
                                    })}
                                    <div className="pt-1.5 mt-1.5 border-t border-dashed border-[#DFCDB8] flex justify-between text-[11px] text-[#7A6356]">
                                      <span>GST (5%)</span>
                                      <span>{formatINR(totals.cgst + totals.sgst)}</span>
                                    </div>
                                  </div>
                                ) : (
                                  <p className="text-xs text-[#9A7D6B] py-4 text-center bg-[#FFFBF5] rounded-2xl border border-dashed border-[#E8D9C5]">
                                    Ready for next guest
                                  </p>
                                )}
                              </div>

                              {isOccupied && (
                                <button
                                  type="button"
                                  onClick={() => handleMarkCashPaid(tbl.id)}
                                  className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-[0.98]"
                                >
                                  <Banknote className="w-4 h-4" />
                                  {t.markCashPaid} ({formatINR(totals.grandTotal)})
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {settledBills.length > 0 && (
                        <div className="bg-white rounded-3xl border border-[#EFE3D4] p-4 space-y-2.5">
                          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#7A6356]">
                            Recently Settled Bills ({settledBills.length})
                          </h3>
                          <div className="divide-y divide-[#F3E8D8]">
                            {settledBills.map((b) => (
                              <div key={b.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-extrabold text-[#1F1612]">
                                    {t.tableLabel} {b.tableNumber}
                                  </span>
                                  <span className="text-[#8C7060] font-mono">({b.id})</span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                      b.method.includes('Razorpay')
                                        ? 'bg-blue-50 text-blue-800 border border-blue-200'
                                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    }`}
                                  >
                                    {b.method}
                                  </span>
                                  {b.paymentId && (
                                    <span className="text-[10px] font-mono text-[#8C7060]">
                                      {b.paymentId}
                                    </span>
                                  )}
                                  <span className="text-[#8C7060]">· {b.settledAt}</span>
                                </div>
                                <span className="font-extrabold text-[#1F1612]">
                                  {formatINR(b.totals.grandTotal)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {adminTab === 'menu' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-[#7A6356]">
                          Changes here update the Customer menu immediately.
                        </p>
                        <button
                          type="button"
                          onClick={openAddDishModal}
                          className="px-4 py-2.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-extrabold shadow-sm inline-flex items-center gap-1.5 transition active:scale-95"
                        >
                          <Plus className="w-4 h-4" />
                          {t.addDish}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {menuItems.map((item) => (
                          <div
                            key={item.id}
                            className={`bg-white rounded-3xl border p-3 flex gap-3 shadow-sm transition ${
                              item.isHidden
                                ? 'opacity-65 border-dashed border-[#D6BEA3]'
                                : 'border-[#EFE3D4]'
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.name[lang]}
                              className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 bg-[#F5ECE0]"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <VegBadge isVeg={item.isVeg} />
                                  <h3 className="text-sm font-extrabold text-[#1F1612] truncate">
                                    {item.name[lang]}
                                  </h3>
                                </div>
                                <p className="text-xs font-extrabold text-[#C2410C] mt-0.5">
                                  {formatINR(item.price)} ·{' '}
                                  <span className="font-normal text-[#7A6356]">
                                    {t.categories[item.category]}
                                  </span>
                                </p>
                                {item.isHidden && (
                                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-stone-200 text-stone-700 text-[10px] font-bold">
                                    {t.hiddenBadge}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  type="button"
                                  onClick={() => openEditDishModal(item)}
                                  className="px-3 py-1.5 rounded-xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#3B2A21] text-xs font-bold inline-flex items-center gap-1"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  {t.editDish}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleDishVisibility(item.id)}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 border ${
                                    item.isHidden
                                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                      : 'bg-stone-100 text-stone-700 border-stone-200'
                                  }`}
                                >
                                  {item.isHidden ? (
                                    <>
                                      <Eye className="w-3.5 h-3.5" />
                                      {t.showDish}
                                    </>
                                  ) : (
                                    <>
                                      <EyeOff className="w-3.5 h-3.5" />
                                      {t.hideDish}
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'tables' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-[#7A6356]">
                          Each table has a unique QR session URL. Download printable table tent PNGs below.
                        </p>
                        <button
                          type="button"
                          onClick={() => setTableModalOpen(true)}
                          className="px-4 py-2.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-extrabold shadow-sm inline-flex items-center gap-1.5 transition active:scale-95"
                        >
                          <Plus className="w-4 h-4" />
                          {t.addTable}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tables.map((tbl) => {
                          const qrUrl = `https://scandine.in/t/${tbl.id}?token=${tbl.token}`;
                          return (
                            <div
                              key={tbl.id}
                              className="bg-white rounded-3xl border border-[#EFE3D4] p-4 shadow-sm flex flex-col items-center text-center space-y-3"
                            >
                              <div className="w-full flex items-center justify-between">
                                <div className="text-left">
                                  <h3 className="text-base font-extrabold text-[#1F1612]">
                                    {t.tableLabel} {tbl.number}
                                  </h3>
                                  <p className="text-[11px] text-[#7A6356] inline-flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    {tbl.seats} · {tbl.zone}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteTable(tbl.id)}
                                  className="p-2 rounded-xl text-[#9A7D6B] hover:text-red-600 hover:bg-red-50 transition"
                                  title="Remove table"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="p-2.5 rounded-2xl bg-[#FFFBF5] border border-[#EFE3D4]">
                                <QrSvg value={qrUrl} size={136} />
                              </div>

                              <p className="text-[10px] font-mono text-[#8C7060] truncate w-full">
                                {qrUrl}
                              </p>

                              <div className="grid grid-cols-2 gap-2 w-full">
                                <button
                                  type="button"
                                  onClick={() => setQrPreviewTable(tbl)}
                                  className="py-2.5 px-3 rounded-xl bg-[#F5ECE0] hover:bg-[#EADBC8] text-[#3B2A21] text-xs font-bold"
                                >
                                  {t.previewQr}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    downloadPrintableQrPng(tbl, t.brandSub);
                                    showToast(`Downloaded QR for Table ${tbl.number}`);
                                  }}
                                  className="py-2.5 px-3 rounded-xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  {t.downloadQr}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {adminTab === 'sales' && (
                    <div className="space-y-5">
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                          { label: t.todaySales, val: formatINR(analytics.todayRevenue), icon: IndianRupee, accent: 'text-[#D94E1F] bg-orange-50' },
                          { label: t.monthlySales, val: formatINR(analytics.monthlyRevenue), icon: TrendingUp, accent: 'text-emerald-700 bg-emerald-50' },
                          { label: t.settledBillsLabel, val: String(analytics.totalBillsToday), icon: Receipt, accent: 'text-amber-700 bg-amber-50' },
                          { label: t.avgBillLabel, val: formatINR(analytics.avgBill), icon: Award, accent: 'text-[#2B1B14] bg-[#F5ECE0]' },
                        ].map((kpi) => {
                          const Icon = kpi.icon;
                          return (
                            <div
                              key={kpi.label}
                              className="bg-white rounded-3xl border border-[#EFE3D4] p-4 shadow-sm"
                            >
                              <div className={`w-9 h-9 rounded-xl ${kpi.accent} flex items-center justify-center mb-2.5`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <p className="text-[11px] font-semibold text-[#7A6356]">{kpi.label}</p>
                              <p className="text-lg font-extrabold text-[#1F1612] mt-0.5">{kpi.val}</p>
                            </div>
                          );
                        })}
                      </div>

                      <section className="bg-white rounded-3xl border border-[#EFE3D4] p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-extrabold text-[#1F1612]">
                            {salesPeriod === 'daily' ? t.dailyChart : t.monthlyChart}
                          </h3>
                          <div className="inline-flex bg-[#F5ECE0] p-0.5 rounded-xl border border-[#EADBC8]">
                            <button
                              type="button"
                              onClick={() => setSalesPeriod('daily')}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                                salesPeriod === 'daily'
                                  ? 'bg-white text-[#C2410C] shadow-sm'
                                  : 'text-[#6D5547]'
                              }`}
                            >
                              {t.dailyChart}
                            </button>
                            <button
                              type="button"
                              onClick={() => setSalesPeriod('monthly')}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                                salesPeriod === 'monthly'
                                  ? 'bg-white text-[#C2410C] shadow-sm'
                                  : 'text-[#6D5547]'
                              }`}
                            >
                              {t.monthlyChart}
                            </button>
                          </div>
                        </div>

                        <div className="relative h-64 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={salesPeriod === 'daily' ? analytics.dailyData : analytics.monthlyData}
                              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" stroke="#F0E4D4" vertical={false} />
                              <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#7A6356' }} axisLine={false} tickLine={false} />
                              <YAxis
                                tick={{ fontSize: 11, fill: '#7A6356' }}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(v) => (v >= 1000 ? `₹${Math.round(v / 1000)}k` : `₹${v}`)}
                              />
                              <Tooltip
                                formatter={(value) => [formatINR(value), 'Revenue']}
                                contentStyle={{
                                  borderRadius: '14px',
                                  border: '1px solid #EFE3D4',
                                  fontSize: '12px',
                                }}
                              />
                              <Bar dataKey="revenue" fill="#D94E1F" radius={[10, 10, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </section>

                      <section className="bg-white rounded-3xl border border-[#EFE3D4] p-5 shadow-sm space-y-3.5">
                        <h3 className="text-sm font-extrabold text-[#1F1612] flex items-center gap-2">
                          <Award className="w-4 h-4 text-[#D94E1F]" />
                          {t.bestSellersTitle}
                        </h3>
                        <div className="space-y-3">
                          {analytics.bestSellers.map((dish, idx) => (
                            <div key={dish.id} className="flex items-center gap-3">
                              <span className="w-6 text-xs font-extrabold text-[#9A7D6B] text-center">
                                #{idx + 1}
                              </span>
                              <img
                                src={dish.image}
                                alt={dish.name[lang]}
                                className="w-11 h-11 rounded-xl object-cover flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <span className="font-extrabold text-[#1F1612] truncate">
                                    {dish.name[lang]}
                                  </span>
                                  <span className="font-extrabold text-[#C2410C] flex-shrink-0">
                                    {formatINR(dish.revenue)}
                                  </span>
                                </div>
                                <div className="mt-1.5 flex items-center gap-2">
                                  <div className="flex-1 h-2 rounded-full bg-[#F5ECE0] overflow-hidden">
                                    <div
                                      className="h-full rounded-full bg-[#D94E1F]"
                                      style={{ width: `${Math.round((dish.revenue / analytics.maxRev) * 100)}%` }}
                                    />
                                  </div>
                                  <span className="text-[11px] font-semibold text-[#7A6356] flex-shrink-0">
                                    {dish.units} {t.unitsSold}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  )}
                </main>
              </>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHASE 4 MODAL: RAZORPAY TEST MODE CHECKOUT (UPI & CARD)              */}
        {/* ==================================================================== */}
        {payModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
              {/* Razorpay Header */}
              <div className="bg-[#0F2447] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold tracking-tight">ScanDine</span>
                    <span className="px-2 py-0.5 rounded bg-amber-400 text-[#0F2447] text-[10px] font-extrabold uppercase">
                      {t.razorpayTestBadge}
                    </span>
                  </div>
                  <p className="text-[11px] text-blue-200 mt-0.5 font-mono">
                    {t.tableLabel} {currentTable.number} · {razorpayOrderId}
                  </p>
                </div>
                <div className="text-right flex items-center gap-3">
                  <span className="text-lg font-extrabold">{formatINR(billTotals.grandTotal)}</span>
                  <button
                    type="button"
                    disabled={payStage === 'gateway' || payStage === 'verifying'}
                    onClick={() => setPayModalOpen(false)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {payStage === 'gateway' || payStage === 'verifying' ? (
                  <div className="py-10 text-center space-y-3">
                    <Loader2 className="w-10 h-10 text-[#0F2447] animate-spin mx-auto" />
                    <p className="text-sm font-extrabold text-[#1F1612]">
                      {payStage === 'gateway' ? t.verifyingGateway : t.verifyingServer}
                    </p>
                    <p className="text-[11px] text-[#7A6356] font-mono">
                      Amount: {formatINR(billTotals.grandTotal)} · GST Included
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleExecuteRazorpayPayment} className="space-y-4">
                    {/* Method Tabs */}
                    <div className="grid grid-cols-2 gap-2 bg-[#F5ECE0] p-1 rounded-2xl">
                      <button
                        type="button"
                        onClick={() => {
                          setPayMethod('upi');
                          setPayError('');
                        }}
                        className={`py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                          payMethod === 'upi'
                            ? 'bg-white text-[#0F2447] shadow-sm'
                            : 'text-[#6D5547]'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        {t.upiTab}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPayMethod('card');
                          setPayError('');
                        }}
                        className={`py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                          payMethod === 'card'
                            ? 'bg-white text-[#0F2447] shadow-sm'
                            : 'text-[#6D5547]'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        {t.cardTab}
                      </button>
                    </div>

                    {payMethod === 'upi' ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-4 gap-1.5">
                          {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setUpiApp(app)}
                              className={`py-2 px-1 rounded-xl border text-[11px] font-bold transition ${
                                upiApp === app
                                  ? 'bg-blue-50 border-blue-600 text-blue-900'
                                  : 'bg-[#FFFBF5] border-[#E8D9C5] text-[#5C4436]'
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#4E392E] mb-1">
                            {t.upiIdLabel}
                          </label>
                          <input
                            type="text"
                            required
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            className="w-full px-3.5 py-3 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-mono text-[#1F1612]"
                          />
                          <p className="text-[11px] text-[#7A6356] mt-1">{t.upiTestHint}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-[#4E392E] mb-1">
                            {t.cardNumberLabel}
                          </label>
                          <input
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-mono text-[#1F1612]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-xs font-bold text-[#4E392E] mb-1">
                              {t.cardExpiryLabel}
                            </label>
                            <input
                              type="text"
                              required
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#4E392E] mb-1">
                              {t.cardCvvLabel}
                            </label>
                            <input
                              type="password"
                              maxLength={4}
                              required
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-mono"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#4E392E] mb-1">
                            {t.cardNameLabel}
                          </label>
                          <input
                            type="text"
                            required
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {payError && (
                      <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>{payError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 rounded-2xl bg-[#0F2447] hover:bg-[#19376D] text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition active:scale-[0.99]"
                    >
                      <Lock className="w-4 h-4" />
                      <span>{t.payNowBtn}</span>
                      <span>·</span>
                      <span>{formatINR(billTotals.grandTotal)}</span>
                    </button>

                    <p className="text-[10px] text-center text-emerald-700 font-semibold flex items-center justify-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {t.serverVerifiedFooter}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* ADMIN MODALS: ADD/EDIT DISH, ADD TABLE, PRINTABLE QR PREVIEW         */}
        {/* ==================================================================== */}
        {dishModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#1F1612]">
                  {editingDishId ? t.editDish : t.newDish}
                </h3>
                <button
                  type="button"
                  onClick={() => setDishModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#F5ECE0]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveDish} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#4E392E] mb-1">
                    Dish Name (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={dishForm.nameEn}
                    onChange={(e) => setDishForm((f) => ({ ...f, nameEn: e.target.value }))}
                    placeholder="e.g., Dal Makhani"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-[#4E392E] mb-1">
                      Hindi Name (optional)
                    </label>
                    <input
                      type="text"
                      value={dishForm.nameHi}
                      onChange={(e) => setDishForm((f) => ({ ...f, nameHi: e.target.value }))}
                      placeholder="दाल मखनी"
                      className="w-full px-3 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4E392E] mb-1">
                      Gujarati Name (optional)
                    </label>
                    <input
                      type="text"
                      value={dishForm.nameGu}
                      onChange={(e) => setDishForm((f) => ({ ...f, nameGu: e.target.value }))}
                      placeholder="દાળ મખની"
                      className="w-full px-3 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-[#4E392E] mb-1">Price (₹) *</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={dishForm.price}
                      onChange={(e) => setDishForm((f) => ({ ...f, price: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4E392E] mb-1">Category</label>
                    <select
                      value={dishForm.category}
                      onChange={(e) => setDishForm((f) => ({ ...f, category: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-xs font-semibold"
                    >
                      <option value="starters">Starters</option>
                      <option value="mains">Main Course</option>
                      <option value="rice_breads">Biryani & Breads</option>
                      <option value="beverages">Beverages</option>
                      <option value="desserts">Desserts</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDishForm((f) => ({ ...f, isVeg: true }))}
                    className={`flex-1 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 ${
                      dishForm.isVeg ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-white border-[#E8D9C5]'
                    }`}
                  >
                    <VegBadge isVeg={true} /> Veg
                  </button>
                  <button
                    type="button"
                    onClick={() => setDishForm((f) => ({ ...f, isVeg: false }))}
                    className={`flex-1 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 ${
                      !dishForm.isVeg ? 'bg-red-50 border-red-600 text-red-800' : 'bg-white border-[#E8D9C5]'
                    }`}
                  >
                    <VegBadge isVeg={false} /> Non-Veg
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4E392E] mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={dishForm.descEn}
                    onChange={(e) => setDishForm((f) => ({ ...f, descEn: e.target.value }))}
                    placeholder="Short appetizing description..."
                    className="w-full px-3 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4E392E] mb-1.5">Dish Photo</label>
                  <div className="grid grid-cols-4 gap-2">
                    {INITIAL_MENU_ITEMS.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setDishForm((f) => ({ ...f, image: sample.image }))}
                        className={`rounded-xl overflow-hidden border-2 transition ${
                          dishForm.image === sample.image ? 'border-[#D94E1F]' : 'border-transparent opacity-70'
                        }`}
                      >
                        <img src={sample.image} alt="" className="w-full h-12 object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white font-extrabold text-sm transition"
                >
                  {t.saveDish}
                </button>
              </form>
            </div>
          </div>
        )}

        {tableModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#1F1612]">{t.addTable}</h3>
                <button
                  type="button"
                  onClick={() => setTableModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#F5ECE0]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleAddTable} className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-[#4E392E] mb-1">
                      {t.tableNumLabel}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={3}
                      value={tableForm.number}
                      onChange={(e) => setTableForm((f) => ({ ...f, number: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4E392E] mb-1">
                      {t.seatsLabel}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      required
                      value={tableForm.seats}
                      onChange={(e) => setTableForm((f) => ({ ...f, seats: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4E392E] mb-1">
                    {t.zoneLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={tableForm.zone}
                    onChange={(e) => setTableForm((f) => ({ ...f, zone: e.target.value }))}
                    placeholder="e.g., Rooftop, Courtyard, AC Hall"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8D9C5] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white font-extrabold text-sm"
                >
                  {t.addTable}
                </button>
              </form>
            </div>
          </div>
        )}

        {qrPreviewTable && (
          <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4">
            <div className="w-full max-w-xs bg-[#FFFBF5] rounded-3xl overflow-hidden shadow-2xl border border-[#EFE3D4]">
              <div className="bg-[#D94E1F] text-white px-5 py-4 text-center relative">
                <button
                  type="button"
                  onClick={() => setQrPreviewTable(null)}
                  className="absolute right-3 top-3 p-1.5 rounded-full bg-white/15 hover:bg-white/25"
                >
                  <X className="w-4 h-4" />
                </button>
                <p className="text-xl font-extrabold">ScanDine</p>
                <p className="text-xs text-orange-100">{t.brandSub}</p>
              </div>
              <div className="p-6 flex flex-col items-center text-center space-y-3">
                <div>
                  <h3 className="text-2xl font-extrabold text-[#1F1612]">
                    {t.tableLabel} {qrPreviewTable.number}
                  </h3>
                  <p className="text-xs text-[#7A6356]">
                    {qrPreviewTable.zone} · {qrPreviewTable.seats} seats
                  </p>
                </div>
                <div className="p-3 bg-white rounded-2xl border border-[#E8D9C5] shadow-sm">
                  <QrSvg
                    value={`https://scandine.in/t/${qrPreviewTable.id}?token=${qrPreviewTable.token}`}
                    size={188}
                  />
                </div>
                <p className="text-xs font-extrabold text-[#1F1612]">
                  Scan to Order · No App Needed
                </p>
                <p className="text-[10px] font-mono text-[#8C7060]">
                  scandine.in/t/{qrPreviewTable.id}?token={qrPreviewTable.token}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    downloadPrintableQrPng(qrPreviewTable, t.brandSub);
                    showToast(`Downloaded QR for Table ${qrPreviewTable.number}`);
                  }}
                  className="w-full py-3 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  {t.downloadQr} (PNG)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* CUSTOMER MODALS (CART, NOTES, WAITER, QR SWITCHER)                   */}
        {/* ==================================================================== */}
        {cartOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end justify-center">
            <div className="w-full max-w-md bg-[#FFFBF5] rounded-t-3xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
              <div className="px-5 py-4 bg-white border-b border-[#EFE3D4] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#D94E1F]" />
                  <h2 className="text-base font-extrabold text-[#1F1612]">
                    {t.yourCart} · {t.tableLabel} {currentTable.number}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F5ECE0] text-[#5C4436]"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {cartLines.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-sm font-bold text-[#1F1612]">{t.emptyCartTitle}</p>
                    <p className="text-xs text-[#7A6356] mt-1">{t.emptyCartSub}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cartLines.map(({ itemId, qty, note, menuItem }) => (
                        <div
                          key={itemId}
                          className="bg-white rounded-2xl p-3 border border-[#EFE3D4] space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <VegBadge isVeg={menuItem.isVeg} />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#1F1612] truncate">
                                  {menuItem.name[lang]}
                                </p>
                                <p className="text-xs text-[#7A6356]">
                                  {formatINR(menuItem.price)} × {qty} ={' '}
                                  <strong className="text-[#1F1612]">
                                    {formatINR(menuItem.price * qty)}
                                  </strong>
                                </p>
                              </div>
                            </div>

                            <div className="inline-flex items-center bg-[#FFF3EB] border border-[#F5B89A] rounded-xl overflow-hidden flex-shrink-0">
                              <button
                                type="button"
                                onClick={() => decrementItem(itemId)}
                                className="px-2.5 py-1.5 text-[#C2410C] hover:bg-orange-100"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2 text-xs font-extrabold text-[#1F1612]">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementItem(itemId)}
                                className="px-2.5 py-1.5 text-[#C2410C] hover:bg-orange-100"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openNoteModal(menuItem)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B93815] hover:underline"
                          >
                            <MessageSquare className="w-3 h-3" />
                            {note ? `“${note}” (${t.editNote})` : t.customize}
                          </button>
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4E392E] mb-1.5">
                        {t.kitchenNoteLabel}
                      </label>
                      <textarea
                        rows={2}
                        value={session.kitchenNote}
                        onChange={(e) =>
                          updateCurrentSession((s) => ({ ...s, kitchenNote: e.target.value }))
                        }
                        placeholder={t.kitchenNotePlaceholder}
                        className="w-full rounded-2xl bg-white border border-[#E8D9C5] px-3.5 py-2.5 text-xs text-[#1F1612] placeholder-[#A08575] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30"
                      />
                    </div>

                    <div className="bg-white rounded-2xl p-4 border border-[#EFE3D4] space-y-2 text-xs">
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.subtotal}</span>
                        <span className="font-semibold">{formatINR(cartTotals.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.cgst}</span>
                        <span className="font-semibold">{formatINR(cartTotals.cgst)}</span>
                      </div>
                      <div className="flex justify-between text-[#6E5649]">
                        <span>{t.sgst}</span>
                        <span className="font-semibold">{formatINR(cartTotals.sgst)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#EFE3D4] text-sm font-extrabold text-[#1F1612]">
                        <span>{t.grandTotal}</span>
                        <span className="text-[#C2410C]">{formatINR(cartTotals.grandTotal)}</span>
                      </div>
                      <p className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 pt-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {t.serverCalcBadge}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {cartLines.length > 0 && (
                <div className="p-4 bg-white border-t border-[#EFE3D4]">
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="w-full py-4 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white font-extrabold text-sm shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 transition active:scale-[0.99]"
                  >
                    <span>{t.placeOrder}</span>
                    <span>·</span>
                    <span>{formatINR(cartTotals.grandTotal)}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {noteModalItem && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-[#1F1612]">
                    {noteModalItem.name[lang]}
                  </h3>
                  <p className="text-xs text-[#7A6356] mt-0.5">{t.specialInstructions}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setNoteModalItem(null)}
                  className="p-1.5 rounded-full hover:bg-[#F5ECE0] text-[#5C4436]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {t.quickNotes.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => appendQuickNote(chip)}
                    className="px-3 py-1.5 rounded-full bg-[#FFF3EB] border border-[#F5C9B0] text-[#B93815] text-xs font-semibold hover:bg-orange-100 transition"
                  >
                    + {chip}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder={t.specialPlaceholder}
                className="w-full rounded-2xl bg-[#FFFBF5] border border-[#E8D9C5] px-3.5 py-2.5 text-sm text-[#1F1612] placeholder-[#A08575] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30"
              />

              <button
                type="button"
                onClick={saveItemNote}
                className="w-full py-3.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white font-bold text-sm transition"
              >
                {t.saveNote}
              </button>
            </div>
          </div>
        )}

        {waiterModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-[#1F1612]">{t.waiterModalTitle}</h3>
                  <p className="text-xs text-[#7A6356] mt-0.5">{t.waiterModalSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaiterModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#F5ECE0] text-[#5C4436]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                {t.waiterReasons.map((reason, idx) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setSelectedWaiterReason(idx)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition ${
                      selectedWaiterReason === idx
                        ? 'bg-orange-50 border-[#D94E1F] text-[#B93815]'
                        : 'bg-[#FFFBF5] border-[#EFE3D4] text-[#3B2A21] hover:border-[#DFCDB8]'
                    }`}
                  >
                    <span>{reason}</span>
                    {selectedWaiterReason === idx && <Check className="w-4 h-4 text-[#D94E1F]" />}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleSendWaiterCall(selectedWaiterReason)}
                className="w-full py-3.5 rounded-2xl bg-[#D94E1F] hover:bg-[#B93815] text-white font-extrabold text-sm shadow-md shadow-orange-600/20 flex items-center justify-center gap-2 transition"
              >
                <Bell className="w-4 h-4" />
                {t.sendAlert} · {t.tableLabel} {currentTable.number}
              </button>
            </div>
          </div>
        )}

        {qrModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-[#1F1612]">{t.qrModalTitle}</h3>
                  <p className="text-xs text-[#7A6356] mt-0.5 leading-relaxed">{t.qrModalSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#F5ECE0] text-[#5C4436]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-[60vh] overflow-y-auto">
                {tables.map((tbl) => {
                  const s = tableSessions[tbl.id] || { cart: {}, orders: [] };
                  const tblCartQty = Object.values(s.cart).reduce((a, b) => a + b.qty, 0);
                  const tblOrdCount = s.orders.length;
                  const isActive = tbl.id === currentTable.id;
                  return (
                    <button
                      key={tbl.id}
                      type="button"
                      onClick={() => {
                        setActiveTableId(tbl.id);
                        setQrModalOpen(false);
                        showToast(`${t.tableLabel} ${tbl.number} (${tbl.zone})`);
                      }}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition ${
                        isActive
                          ? 'bg-orange-50 border-[#D94E1F]'
                          : 'bg-[#FFFBF5] border-[#EFE3D4] hover:border-[#D9BFA3]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                            isActive ? 'bg-[#D94E1F] text-white' : 'bg-[#F5ECE0] text-[#6E5649]'
                          }`}
                        >
                          <QrCode className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-[#1F1612]">
                              {t.tableLabel} {tbl.number}
                            </span>
                            {isActive && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D94E1F] text-white">
                                {t.activeTag}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#7A6356] mt-0.5">
                            {tbl.zone} · {tbl.seats} seats · <span className="font-mono">{tbl.token}</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-[11px] font-bold text-[#6E5649]">
                        <div>{tblOrdCount} {t.ordersCount}</div>
                        <div className="text-[#B93815]">{tblCartQty} {t.cartCount}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#1F1612] text-white text-xs font-bold shadow-xl flex items-center gap-2 whitespace-nowrap">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}
      </div>
      <Analytics />
    </div>
  );
}
