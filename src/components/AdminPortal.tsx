import React, { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  CheckCircle2,
  FolderPlus,
  Layers,
  Lock,
  MessageSquare,
  Send,
  Shield,
  Sliders,
  Trash2,
  Users,
} from 'lucide-react';
import { useAgencyData } from '../context/AgencyDataContext';
import { useAuth } from '../context/AuthContext';
import {
  AGENCY_PRICING_GOVERNANCE,
  FREE_LAUNCH_STACK_GUIDE,
} from '../data/servicesData';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import {
  OrderMessage,
  OrderStatus,
  PaymentStatus,
  ProjectOrder,
  ServiceDefinition,
  UserProfile,
} from '../types';

const ORDER_STATUSES: OrderStatus[] = [
  'Enquiry Received',
  'In Review',
  'In Progress',
  'Awaiting Feedback',
  'Revision Requested',
  'Completed',
  'Cancelled',
];

const PAYMENT_STATUSES: PaymentStatus[] = [
  'Pending',
  'Invoice Sent',
  'Deposit Paid',
  'Paid in Full',
];

export function AdminPortal() {
  const { user, authReady, isAdmin, signInWithGoogle } = useAuth();
  const { services, bundles, serviceOverrides, portfolio, testimonials, refreshCatalog } =
    useAgencyData();

  const [adminTab, setAdminTab] = useState<
    'orders' | 'customers' | 'pricing' | 'portfolio' | 'launch'
  >('orders');

  // Orders management state
  const [orders, setOrders] = useState<ProjectOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<OrderStatus>('Enquiry Received');
  const [editPayment, setEditPayment] = useState<PaymentStatus>('Pending');
  const [editBudget, setEditBudget] = useState('');
  const [editDeadline, setEditDeadline] = useState('');
  const [editDeliveryUrl, setEditDeliveryUrl] = useState('');
  const [editDeliveryNotes, setEditDeliveryNotes] = useState('');
  const [savingOrder, setSavingOrder] = useState(false);
  const [orderNotice, setOrderNotice] = useState<string | null>(null);

  // Order messages
  const [messages, setMessages] = useState<OrderMessage[]>([]);
  const [replyText, setReplyText] = useState('');

  // Customers state
  const [customers, setCustomers] = useState<UserProfile[]>([]);

  // Pricing editor state
  const [editingService, setEditingService] = useState<ServiceDefinition | null>(null);
  const [priceForm, setPriceForm] = useState({
    startingPriceInr: '',
    startingPriceUsd: '',
    silverPrice: '',
    silverDelivery: '',
    silverRevisions: '',
    goldPrice: '',
    goldDelivery: '',
    goldRevisions: '',
    diamondPrice: '',
    diamondDelivery: '',
    diamondRevisions: '',
    active: true,
  });
  const [savingPricing, setSavingPricing] = useState(false);
  const [pricingSaved, setPricingSaved] = useState(false);

  // Portfolio & Testimonial add forms
  const [portForm, setPortForm] = useState({
    title: '',
    category: 'Web Development',
    industry: 'Real Estate',
    summary: '',
    deliverables: '',
    imageUrl: '',
    isSample: false,
  });
  const [testForm, setTestForm] = useState({
    clientName: '',
    roleAndCompany: '',
    serviceUsed: 'Web Development',
    quote: '',
    outcome: '',
  });
  const [catalogNotice, setCatalogNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!authReady || !isAdmin) return;

    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(100));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list: ProjectOrder[] = [];
        snap.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<ProjectOrder, 'id'>) });
        });
        setOrders(list);
        setSelectedOrderId((prev) => prev || list[0]?.id || null);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'orders');
      }
    );
    return unsubscribe;
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (!authReady || !isAdmin || adminTab !== 'customers') return;
    const loadCustomers = async () => {
      try {
        const snap = await getDocs(query(collection(db, 'users'), limit(100)));
        const loaded: UserProfile[] = [];
        snap.forEach((d) => loaded.push(d.data() as UserProfile));
        setCustomers(loaded);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'users');
      }
    };
    void loadCustomers();
  }, [authReady, isAdmin, adminTab]);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || null;

  useEffect(() => {
    if (!selectedOrder) return;
    setEditStatus(selectedOrder.status);
    setEditPayment(selectedOrder.paymentStatus);
    setEditBudget(selectedOrder.budget);
    setEditDeadline(selectedOrder.preferredDeadline);
    setEditDeliveryUrl(selectedOrder.deliveryUrl || '');
    setEditDeliveryNotes(selectedOrder.deliveryNotes || '');
    setOrderNotice(null);

    if (!isAdmin) return;
    const msgPath = `orders/${selectedOrder.id}/messages`;
    const q = query(collection(db, msgPath), orderBy('createdAt', 'asc'), limit(50));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const loaded: OrderMessage[] = [];
        snap.forEach((d) => loaded.push({ id: d.id, ...(d.data() as Omit<OrderMessage, 'id'>) }));
        setMessages(loaded);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, msgPath);
      }
    );
    return unsub;
  }, [selectedOrder?.id, isAdmin]);

  useEffect(() => {
    if (!editingService && services.length > 0) {
      selectServiceForEdit(services[0]);
    }
  }, [services]);

  const selectBundlesForEdit = () => {
    const bundleMeta: ServiceDefinition = {
      ...services[0],
      index: '00',
      slug: 'business-bundles',
      name: 'Business Bundles (Silver / Gold / Diamond)',
      shortName: 'Bundles',
      tagline: 'Combined launch bundles across web, brand, and social media.',
    };
    setEditingService(bundleMeta);
    setPricingSaved(false);
    const override = serviceOverrides['business-bundles'];
    const silver = bundles.find((b) => b.tier === 'Silver')!;
    const gold = bundles.find((b) => b.tier === 'Gold')!;
    const diamond = bundles.find((b) => b.tier === 'Diamond')!;
    setPriceForm({
      startingPriceInr: override?.startingPriceInr || silver.priceInr,
      startingPriceUsd: override?.startingPriceUsd || silver.priceUsd,
      silverPrice: override?.silverPrice || silver.priceInr,
      silverDelivery: override?.silverDelivery || silver.deliveryTime,
      silverRevisions: override?.silverRevisions || silver.revisions,
      goldPrice: override?.goldPrice || gold.priceInr,
      goldDelivery: override?.goldDelivery || gold.deliveryTime,
      goldRevisions: override?.goldRevisions || gold.revisions,
      diamondPrice: override?.diamondPrice || diamond.priceInr,
      diamondDelivery: override?.diamondDelivery || diamond.deliveryTime,
      diamondRevisions: override?.diamondRevisions || diamond.revisions,
      active: true,
    });
  };

  const selectServiceForEdit = (svc: ServiceDefinition) => {
    setEditingService(svc);
    setPricingSaved(false);
    const override = serviceOverrides[svc.slug];
    const starter = svc.tiers.find((t) => t.tier === 'Starter')!;
    const professional = svc.tiers.find((t) => t.tier === 'Professional')!;
    const custom = svc.tiers.find((t) => t.tier === 'Custom')!;
    setPriceForm({
      startingPriceInr: override?.startingPriceInr || svc.startingPriceInr,
      startingPriceUsd: override?.startingPriceUsd || svc.startingPriceUsd,
      silverPrice: override?.silverPrice || starter.priceInr,
      silverDelivery: override?.silverDelivery || starter.deliveryTime,
      silverRevisions: override?.silverRevisions || starter.revisions,
      goldPrice: override?.goldPrice || professional.priceInr,
      goldDelivery: override?.goldDelivery || professional.deliveryTime,
      goldRevisions: override?.goldRevisions || professional.revisions,
      diamondPrice: override?.diamondPrice || custom.priceInr,
      diamondDelivery: override?.diamondDelivery || custom.deliveryTime,
      diamondRevisions: override?.diamondRevisions || custom.revisions,
      active: override?.active ?? true,
    });
  };

  if (!authReady) {
    return (
      <div className="min-h-[70vh] bg-[#0A0A0B] flex items-center justify-center">
        <p className="text-sm text-[#BEB7A8]">Verifying agency credentials...</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-[75vh] bg-[#0A0A0B] py-20 px-5 flex items-center justify-center">
        <div className="max-w-md w-full border border-[#2A2D36] bg-[#141519] p-8 sm:p-10 text-center space-y-5">
          <div className="w-12 h-12 mx-auto flex items-center justify-center border border-[#C8A45D]/40 bg-[#0A0A0B] text-[#C8A45D]">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F5F1E8]">
            Restricted Agency Administration
          </h1>
          <p className="text-sm text-[#BEB7A8] leading-relaxed">
            {user
              ? 'This account does not hold ZEVORA administrator privileges. Only authorized agency directors can manage orders, pricing, and deliverables.'
              : 'Sign in with an authorized ZEVORA administrator account to open the management console.'}
          </p>
          {!user && (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D]"
            >
              Sign in as Administrator
            </button>
          )}
        </div>
      </div>
    );
  }

  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSavingOrder(true);
    setOrderNotice(null);
    const path = `orders/${selectedOrder.id}`;
    try {
      await updateDoc(doc(db, 'orders', selectedOrder.id), {
        status: editStatus,
        paymentStatus: editPayment,
        budget: editBudget.trim().slice(0, 80),
        preferredDeadline: editDeadline.trim().slice(0, 80),
        deliveryUrl: editDeliveryUrl.trim().slice(0, 500),
        deliveryNotes: editDeliveryNotes.trim().slice(0, 1500),
        updatedAt: serverTimestamp(),
      });
      setOrderNotice('Order status, payment, and deliverables saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setSavingOrder(false);
    }
  };

  const handleAdminReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !replyText.trim()) return;
    const msgPath = `orders/${selectedOrder.id}/messages`;
    try {
      await addDoc(collection(db, msgPath), {
        orderId: selectedOrder.id,
        senderId: user.uid,
        senderName: 'ZEVORA Agency Desk',
        senderRole: 'admin',
        body: replyText.trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      });
      setReplyText('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, msgPath);
    }
  };

  const handleSavePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setSavingPricing(true);
    setPricingSaved(false);
    const path = `services/${editingService.slug}`;
    try {
      await setDoc(doc(db, 'services', editingService.slug), {
        slug: editingService.slug,
        name: editingService.name,
        tagline: editingService.tagline,
        startingPriceInr: priceForm.startingPriceInr.trim().slice(0, 60),
        startingPriceUsd: priceForm.startingPriceUsd.trim().slice(0, 60),
        silverPrice: priceForm.silverPrice.trim().slice(0, 60),
        silverDelivery: priceForm.silverDelivery.trim().slice(0, 60),
        silverRevisions: priceForm.silverRevisions.trim().slice(0, 40),
        goldPrice: priceForm.goldPrice.trim().slice(0, 60),
        goldDelivery: priceForm.goldDelivery.trim().slice(0, 60),
        goldRevisions: priceForm.goldRevisions.trim().slice(0, 40),
        diamondPrice: priceForm.diamondPrice.trim().slice(0, 60),
        diamondDelivery: priceForm.diamondDelivery.trim().slice(0, 60),
        diamondRevisions: priceForm.diamondRevisions.trim().slice(0, 40),
        active: priceForm.active,
        updatedAt: serverTimestamp(),
      });
      await refreshCatalog();
      setPricingSaved(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setSavingPricing(false);
    }
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatalogNotice(null);
    try {
      await addDoc(collection(db, 'portfolio'), {
        title: portForm.title.trim().slice(0, 160),
        category: portForm.category.trim().slice(0, 80),
        industry: portForm.industry.trim().slice(0, 80),
        summary: portForm.summary.trim().slice(0, 600),
        deliverables: portForm.deliverables.trim().slice(0, 400),
        imageUrl: portForm.imageUrl.trim().slice(0, 500),
        isSample: portForm.isSample,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setPortForm({
        title: '',
        category: 'Web Development',
        industry: 'Real Estate',
        summary: '',
        deliverables: '',
        imageUrl: '',
        isSample: false,
      });
      await refreshCatalog();
      setCatalogNotice('Portfolio project added.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'portfolio');
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatalogNotice(null);
    try {
      await addDoc(collection(db, 'testimonials'), {
        clientName: testForm.clientName.trim().slice(0, 120),
        roleAndCompany: testForm.roleAndCompany.trim().slice(0, 160),
        serviceUsed: testForm.serviceUsed.trim().slice(0, 80),
        quote: testForm.quote.trim().slice(0, 1000),
        outcome: testForm.outcome.trim().slice(0, 200),
        createdAt: serverTimestamp(),
      });
      setTestForm({
        clientName: '',
        roleAndCompany: '',
        serviceUsed: 'Web Development',
        quote: '',
        outcome: '',
      });
      await refreshCatalog();
      setCatalogNotice('Verified client testimonial published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'testimonials');
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    if (id.startsWith('sample-')) return;
    try {
      await deleteDoc(doc(db, 'portfolio', id));
      await refreshCatalog();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `portfolio/${id}`);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      await refreshCatalog();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
    }
  };

  const totalOrdersCount = orders.length;
  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'Completed' && o.status !== 'Cancelled'
  ).length;
  const completedOrdersCount = orders.filter((o) => o.status === 'Completed').length;
  const awaitingFeedbackCount = orders.filter(
    (o) => o.status === 'Awaiting Feedback' || o.status === 'Revision Requested'
  ).length;

  const visibleOrders =
    statusFilter === 'All' ? orders : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="bg-[#0A0A0B] min-h-screen py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <div className="border-b border-[#2A2D36] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C8A45D]">
              <Shield className="w-3.5 h-3.5" />
              <span>ZEVORA Owner Dashboard</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8] mt-1">
              Agency Operations & Order Dashboard
            </h1>
          </div>
          <p className="text-xs text-[#BEB7A8] font-mono tabular-nums">
            Signed in as {user.email}
          </p>
        </div>

        {/* Owner-Only Agency Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#2A2D36] bg-[#141519] divide-y sm:divide-y-0 sm:divide-x divide-[#2A2D36]">
          {[
            { label: 'Total Orders', value: totalOrdersCount, filter: 'All' },
            { label: 'Active Orders', value: activeOrdersCount, filter: 'In Progress' },
            { label: 'Completed Orders', value: completedOrdersCount, filter: 'Completed' },
            { label: 'Awaiting Feedback', value: awaitingFeedbackCount, filter: 'Awaiting Feedback' },
          ].map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => {
                setAdminTab('orders');
                setStatusFilter(stat.filter);
              }}
              className="p-5 sm:p-6 text-left hover:bg-[#1B1D23] transition-colors"
            >
              <p className="text-xs text-[#BEB7A8]">{stat.label}</p>
              <p className="font-mono text-2xl font-semibold text-[#F5F1E8] tabular-nums mt-1">
                {stat.value}
              </p>
            </button>
          ))}
        </div>

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'orders', label: `Enquiries & Orders (${orders.length})`, icon: Layers },
            { id: 'customers', label: 'Customers', icon: Users },
            { id: 'pricing', label: 'Services & Pricing', icon: Sliders },
            { id: 'portfolio', label: 'Portfolio & Reviews', icon: FolderPlus },
            { id: 'launch', label: 'Free Launch Stack Guide', icon: CheckCircle2 },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setAdminTab(t.id as typeof adminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors ${
                  adminTab === t.id
                    ? 'bg-[#C8A45D] text-[#0A0A0B] border-[#C8A45D] font-semibold'
                    : 'bg-[#141519] text-[#BEB7A8] border-[#2A2D36] hover:text-[#F5F1E8]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS & ENQUIRIES */}
        {adminTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {['All', ...ORDER_STATUSES].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 text-xs border ${
                    statusFilter === st
                      ? 'border-[#C8A45D] text-[#C8A45D] bg-[#C8A45D]/10'
                      : 'border-[#2A2D36] text-[#BEB7A8] bg-[#141519]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {visibleOrders.length === 0 ? (
              <div className="p-10 border border-[#2A2D36] bg-[#141519] text-center text-sm text-[#BEB7A8]">
                No orders match this status filter yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  {visibleOrders.map((order) => (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => setSelectedOrderId(order.id)}
                      className={`w-full text-left p-5 border transition-colors ${
                        selectedOrder?.id === order.id
                          ? 'border-[#C8A45D] bg-[#141519]'
                          : 'border-[#2A2D36] bg-[#141519]/60 hover:border-[#C8A45D]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#F5F1E8]">{order.clientName}</span>
                        <span className="text-[#C8A45D]">{order.status}</span>
                      </div>
                      <p className="font-display text-lg text-[#F5F1E8] mt-1">
                        {order.serviceCategory} · {order.packageTier}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs text-[#BEB7A8]">
                        <span>{order.whatsappNumber}</span>
                        <span className="font-mono">{order.budget}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedOrder && (
                  <div className="lg:col-span-7 border border-[#2A2D36] bg-[#141519] p-6 sm:p-8 space-y-7">
                    <div className="border-b border-[#2A2D36] pb-5 space-y-2">
                      <p className="font-mono text-xs text-[#C8A45D]">
                        Order {selectedOrder.id}
                      </p>
                      <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                        {selectedOrder.clientName} — {selectedOrder.serviceCategory}
                      </h2>
                      <p className="text-xs text-[#BEB7A8]">
                        Email: {selectedOrder.clientEmail} · WhatsApp: {selectedOrder.whatsappNumber}
                        {selectedOrder.businessName ? ` · Business: ${selectedOrder.businessName}` : ''}
                      </p>
                    </div>

                    <div className="text-sm text-[#BEB7A8] bg-[#0A0A0B] border border-[#2A2D36] p-4 space-y-2">
                      <p className="text-xs font-semibold text-[#F5F1E8]">
                        Option: {selectedOrder.serviceOption} ({selectedOrder.packageTier})
                      </p>
                      <p>{selectedOrder.projectDescription}</p>
                      {selectedOrder.referenceLinks && (
                        <p className="text-xs text-[#C8A45D]">
                          References: {selectedOrder.referenceLinks}
                        </p>
                      )}
                      {selectedOrder.revisionNotes && (
                        <p className="text-xs text-amber-300">
                          Client Revision Request: {selectedOrder.revisionNotes}
                        </p>
                      )}
                    </div>

                    {/* Update Order Form */}
                    <form onSubmit={handleSaveOrder} className="space-y-4">
                      {orderNotice && (
                        <div className="p-3 border border-emerald-500/40 bg-emerald-500/10 text-xs text-emerald-200">
                          {orderNotice}
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-[#BEB7A8] mb-1">
                            Project Status
                          </label>
                          <select
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                            className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                          >
                            {ORDER_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-[#BEB7A8] mb-1">
                            Payment Status
                          </label>
                          <select
                            value={editPayment}
                            onChange={(e) => setEditPayment(e.target.value as PaymentStatus)}
                            className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                          >
                            {PAYMENT_STATUSES.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-[#BEB7A8] mb-1">
                            Confirmed Budget
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={editBudget}
                            onChange={(e) => setEditBudget(e.target.value)}
                            className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs text-[#BEB7A8] mb-1">
                            Confirmed Deadline
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={editDeadline}
                            onChange={(e) => setEditDeadline(e.target.value)}
                            className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-[#BEB7A8] mb-1">
                          Final Deliverable Link (Google Drive / Staging / File URL)
                        </label>
                        <input
                          type="url"
                          maxLength={500}
                          value={editDeliveryUrl}
                          onChange={(e) => setEditDeliveryUrl(e.target.value)}
                          placeholder="https://drive.google.com/..."
                          className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#BEB7A8] mb-1">
                          Delivery Notes for Client
                        </label>
                        <textarea
                          rows={2}
                          maxLength={1500}
                          value={editDeliveryNotes}
                          onChange={(e) => setEditDeliveryNotes(e.target.value)}
                          placeholder="Instructions, credentials, or review notes..."
                          className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={savingOrder}
                        className="px-5 py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D]"
                      >
                        {savingOrder ? 'Saving...' : 'Update Order & Deliverables'}
                      </button>
                    </form>

                    {/* Respond to Customer */}
                    <div className="pt-5 border-t border-[#2A2D36] space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A45D]">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Client Messages</span>
                      </div>
                      <div className="space-y-2 max-h-48 overflow-y-auto bg-[#0A0A0B] border border-[#2A2D36] p-3">
                        {messages.length === 0 ? (
                          <p className="text-xs text-[#BEB7A8]">No messages yet.</p>
                        ) : (
                          messages.map((m) => (
                            <div key={m.id} className="p-2.5 border border-[#2A2D36] text-xs">
                              <span className="font-semibold text-[#C8A45D]">{m.senderName}: </span>
                              <span className="text-[#F5F1E8]">{m.body}</span>
                            </div>
                          ))
                        )}
                      </div>
                      <form onSubmit={handleAdminReply} className="flex gap-2">
                        <input
                          type="text"
                          maxLength={2000}
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Reply to client..."
                          className="flex-1 px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                        />
                        <button
                          type="submit"
                          disabled={!replyText.trim()}
                          className="px-4 py-2 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold inline-flex items-center gap-1"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Reply</span>
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CUSTOMERS */}
        {adminTab === 'customers' && (
          <div className="border border-[#2A2D36] bg-[#141519] overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#2A2D36] bg-[#0A0A0B] text-xs text-[#BEB7A8]">
                <tr>
                  <th className="py-3.5 px-5">Client Name</th>
                  <th className="py-3.5 px-5">Email</th>
                  <th className="py-3.5 px-5">WhatsApp</th>
                  <th className="py-3.5 px-5">Business</th>
                  <th className="py-3.5 px-5 text-right">Orders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2D36]">
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 px-5 text-center text-[#BEB7A8]">
                      No registered client profiles yet.
                    </td>
                  </tr>
                ) : (
                  customers.map((c) => (
                    <tr key={c.uid} className="hover:bg-[#1B1D23]">
                      <td className="py-3.5 px-5 font-medium text-[#F5F1E8]">{c.displayName}</td>
                      <td className="py-3.5 px-5 text-[#BEB7A8]">{c.email}</td>
                      <td className="py-3.5 px-5 text-[#BEB7A8]">{c.whatsapp || '—'}</td>
                      <td className="py-3.5 px-5 text-[#BEB7A8]">{c.companyName || '—'}</td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums text-[#C8A45D]">
                        {orders.filter((o) => o.clientId === c.uid).length}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: EDITABLE SERVICE LISTINGS & PRICING */}
        {adminTab === 'pricing' && editingService && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <button
                type="button"
                onClick={selectBundlesForEdit}
                className={`w-full text-left px-4 py-3 border text-sm ${
                  editingService.slug === 'business-bundles'
                    ? 'border-[#C8A45D] bg-[#141519] text-[#F5F1E8] font-semibold'
                    : 'border-[#2A2D36] bg-[#141519]/60 text-[#C8A45D]'
                }`}
              >
                00. Overall Business Bundles (Silver / Gold / Diamond)
              </button>
              {services.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => selectServiceForEdit(svc)}
                  className={`w-full text-left px-4 py-3 border text-sm ${
                    editingService.slug === svc.slug
                      ? 'border-[#C8A45D] bg-[#141519] text-[#F5F1E8] font-semibold'
                      : 'border-[#2A2D36] bg-[#141519]/60 text-[#BEB7A8]'
                  }`}
                >
                  {svc.index}. {svc.name}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSavePricing}
              className="lg:col-span-8 border border-[#2A2D36] bg-[#141519] p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#2A2D36] pb-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                    Edit Pricing — {editingService.name}
                  </h2>
                  <p className="text-xs text-[#BEB7A8]">
                    Changes save to Firestore and update live on all public service & pricing pages.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs text-[#F5F1E8]">
                  <input
                    type="checkbox"
                    checked={priceForm.active}
                    onChange={(e) => setPriceForm({ ...priceForm, active: e.target.checked })}
                  />
                  <span>Listing Active</span>
                </label>
              </div>

              {pricingSaved && (
                <div className="p-3 border border-emerald-500/40 bg-emerald-500/10 text-xs text-emerald-200">
                  Live pricing saved for {editingService.name}.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#BEB7A8] mb-1">Starting Price (INR)</label>
                  <input
                    type="text"
                    required
                    value={priceForm.startingPriceInr}
                    onChange={(e) =>
                      setPriceForm({ ...priceForm, startingPriceInr: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#BEB7A8] mb-1">Starting Price (USD)</label>
                  <input
                    type="text"
                    required
                    value={priceForm.startingPriceUsd}
                    onChange={(e) =>
                      setPriceForm({ ...priceForm, startingPriceUsd: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#2A2D36]">
                {/* Tier 1 */}
                <div className="p-4 border border-[#2A2D36] bg-[#0A0A0B] space-y-3">
                  <p className="font-display text-lg font-semibold text-[#F5F1E8]">
                    {editingService.slug === 'business-bundles' ? 'Silver Bundle' : 'Starter Tier'}
                  </p>
                  <input
                    type="text"
                    required
                    value={priceForm.silverPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, silverPrice: e.target.value })}
                    placeholder="Price"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs font-mono text-[#F5F1E8]"
                  />
                  <input
                    type="text"
                    required
                    value={priceForm.silverDelivery}
                    onChange={(e) => setPriceForm({ ...priceForm, silverDelivery: e.target.value })}
                    placeholder="Delivery Time"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs text-[#F5F1E8]"
                  />
                  <input
                    type="text"
                    required
                    value={priceForm.silverRevisions}
                    onChange={(e) =>
                      setPriceForm({ ...priceForm, silverRevisions: e.target.value })
                    }
                    placeholder="Revisions"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs text-[#F5F1E8]"
                  />
                </div>

                {/* Tier 2 */}
                <div className="p-4 border border-[#C8A45D]/60 bg-[#0A0A0B] space-y-3">
                  <p className="font-display text-lg font-semibold text-[#C8A45D]">
                    {editingService.slug === 'business-bundles'
                      ? 'Gold Bundle'
                      : 'Professional Tier'}
                  </p>
                  <input
                    type="text"
                    required
                    value={priceForm.goldPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, goldPrice: e.target.value })}
                    placeholder="Price"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs font-mono text-[#F5F1E8]"
                  />
                  <input
                    type="text"
                    required
                    value={priceForm.goldDelivery}
                    onChange={(e) => setPriceForm({ ...priceForm, goldDelivery: e.target.value })}
                    placeholder="Delivery Time"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs text-[#F5F1E8]"
                  />
                  <input
                    type="text"
                    required
                    value={priceForm.goldRevisions}
                    onChange={(e) => setPriceForm({ ...priceForm, goldRevisions: e.target.value })}
                    placeholder="Revisions"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs text-[#F5F1E8]"
                  />
                </div>

                {/* Tier 3 */}
                <div className="p-4 border border-[#2A2D36] bg-[#0A0A0B] space-y-3">
                  <p className="font-display text-lg font-semibold text-[#F5F1E8]">
                    {editingService.slug === 'business-bundles' ? 'Diamond Bundle' : 'Custom Tier'}
                  </p>
                  <input
                    type="text"
                    required
                    value={priceForm.diamondPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, diamondPrice: e.target.value })}
                    placeholder="Price"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs font-mono text-[#F5F1E8]"
                  />
                  <input
                    type="text"
                    required
                    value={priceForm.diamondDelivery}
                    onChange={(e) =>
                      setPriceForm({ ...priceForm, diamondDelivery: e.target.value })
                    }
                    placeholder="Delivery Time"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs text-[#F5F1E8]"
                  />
                  <input
                    type="text"
                    required
                    value={priceForm.diamondRevisions}
                    onChange={(e) =>
                      setPriceForm({ ...priceForm, diamondRevisions: e.target.value })
                    }
                    placeholder="Revisions"
                    className="w-full px-3 py-2 bg-[#141519] border border-[#2A2D36] text-xs text-[#F5F1E8]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingPricing}
                className="px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D]"
              >
                {savingPricing ? 'Saving Live Rates...' : 'Save Live Service Pricing'}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: PORTFOLIO & TESTIMONIALS MANAGER */}
        {adminTab === 'portfolio' && (
          <div className="space-y-10">
            {catalogNotice && (
              <div className="p-3 border border-emerald-500/40 bg-emerald-500/10 text-xs text-emerald-200">
                {catalogNotice}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Add Portfolio Project */}
              <form
                onSubmit={handleAddPortfolio}
                className="border border-[#2A2D36] bg-[#141519] p-6 space-y-4"
              >
                <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                  Publish Portfolio Project
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Project Title"
                  value={portForm.title}
                  onChange={(e) => setPortForm({ ...portForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={portForm.category}
                    onChange={(e) => setPortForm({ ...portForm, category: e.target.value })}
                    className="px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                  >
                    {services.map((s) => (
                      <option key={s.slug} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Industry (e.g. Hospitality)"
                    value={portForm.industry}
                    onChange={(e) => setPortForm({ ...portForm, industry: e.target.value })}
                    className="px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Project Summary"
                  value={portForm.summary}
                  onChange={(e) => setPortForm({ ...portForm, summary: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <input
                  type="text"
                  required
                  placeholder="Deliverables (e.g. Custom Site · Brand Kit)"
                  value={portForm.deliverables}
                  onChange={(e) => setPortForm({ ...portForm, deliverables: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <label className="inline-flex items-center gap-2 text-xs text-[#BEB7A8]">
                  <input
                    type="checkbox"
                    checked={portForm.isSample}
                    onChange={(e) => setPortForm({ ...portForm, isSample: e.target.checked })}
                  />
                  <span>Label as Concept Project</span>
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D]"
                >
                  Add Portfolio Item
                </button>
              </form>

              {/* Add Genuine Client Testimonial */}
              <form
                onSubmit={handleAddTestimonial}
                className="border border-[#2A2D36] bg-[#141519] p-6 space-y-4"
              >
                <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                  Publish Verified Client Review
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Client Full Name"
                  value={testForm.clientName}
                  onChange={(e) => setTestForm({ ...testForm, clientName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <input
                  type="text"
                  required
                  placeholder="Role & Company (e.g. Founder, Kora Homes)"
                  value={testForm.roleAndCompany}
                  onChange={(e) => setTestForm({ ...testForm, roleAndCompany: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <input
                  type="text"
                  required
                  placeholder="Service Delivered"
                  value={testForm.serviceUsed}
                  onChange={(e) => setTestForm({ ...testForm, serviceUsed: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <textarea
                  rows={3}
                  required
                  minLength={10}
                  placeholder="Verified client quote..."
                  value={testForm.quote}
                  onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <input
                  type="text"
                  required
                  placeholder="Concrete Outcome (e.g. Launched in 14 days)"
                  value={testForm.outcome}
                  onChange={(e) => setTestForm({ ...testForm, outcome: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D]"
                >
                  Publish Verified Testimonial
                </button>
              </form>
            </div>

            {/* Active Live Portfolio & Testimonials Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="border border-[#2A2D36] bg-[#141519] p-6 space-y-3">
                <h3 className="text-sm font-semibold text-[#F5F1E8]">Current Portfolio Items</h3>
                {portfolio.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 border border-[#2A2D36] bg-[#0A0A0B] flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#F5F1E8]">{p.title}</p>
                      <p className="text-[#BEB7A8]">
                        {p.category} · {p.isSample ? 'Concept Project' : 'Client Project'}
                      </p>
                    </div>
                    {!p.id.startsWith('sample-') && (
                      <button
                        type="button"
                        onClick={() => void handleDeletePortfolio(p.id)}
                        className="p-1.5 text-red-400 hover:text-red-300"
                        aria-label={`Delete ${p.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="border border-[#2A2D36] bg-[#141519] p-6 space-y-3">
                <h3 className="text-sm font-semibold text-[#F5F1E8]">Published Client Reviews</h3>
                {testimonials.length === 0 ? (
                  <p className="text-xs text-[#BEB7A8]">
                    No testimonials published yet. Add verified reviews as client projects finish.
                  </p>
                ) : (
                  testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 border border-[#2A2D36] bg-[#0A0A0B] flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-medium text-[#F5F1E8]">
                          {t.clientName} ({t.roleAndCompany})
                        </p>
                        <p className="text-[#BEB7A8] truncate max-w-sm">“{t.quote}”</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteTestimonial(t.id)}
                        className="p-1.5 text-red-400 hover:text-red-300"
                        aria-label={`Delete testimonial from ${t.clientName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PRICING GOVERNANCE & FREE LAUNCH STRATEGY */}
        {adminTab === 'launch' && (
          <div className="space-y-8">
            <div className="border border-[#2A2D36] bg-[#141519] p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                Agency Pricing & Delivery Governance Rules
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AGENCY_PRICING_GOVERNANCE.map((item) => (
                  <div
                    key={item.rule}
                    className="p-4 border border-[#2A2D36] bg-[#0A0A0B] space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[#C8A45D]">{item.rule}</p>
                    <p className="text-xs text-[#BEB7A8] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#2A2D36] bg-[#141519] p-6 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                ZEVORA Free & Low-Budget Launch Stack
              </h2>
              <p className="text-sm text-[#BEB7A8]">
                Operational blueprint separating genuinely free infrastructure from optional paid
                upgrades as client revenue scales.
              </p>
            </div>

            <div className="border border-[#2A2D36] bg-[#141519] overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#2A2D36] bg-[#0A0A0B] text-xs text-[#BEB7A8]">
                  <tr>
                    <th className="py-3.5 px-5">Function</th>
                    <th className="py-3.5 px-5">Genuinely Free Option</th>
                    <th className="py-3.5 px-5">Paid Upgrade Trigger</th>
                    <th className="py-3.5 px-5">Agency Recommendation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2D36]">
                  {FREE_LAUNCH_STACK_GUIDE.map((row) => (
                    <tr key={row.area} className="align-top hover:bg-[#1B1D23]/60">
                      <td className="py-4 px-5 font-semibold text-[#C8A45D] whitespace-nowrap">
                        {row.area}
                      </td>
                      <td className="py-4 px-5 text-[#F5F1E8]">{row.freeTools}</td>
                      <td className="py-4 px-5 text-[#BEB7A8]">{row.paidUpgrade}</td>
                      <td className="py-4 px-5 text-[#BEB7A8]">{row.recommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
