import React, { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  doc,
  where,
} from 'firebase/firestore';
import {
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  LogIn,
  LogOut,
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  Settings,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import { OrderDraft, OrderMessage, ProjectOrder } from '../types';

interface ClientDashboardProps {
  onOrder: (draft?: OrderDraft) => void;
}

export function ClientDashboard({ onOrder }: ClientDashboardProps) {
  const { user, profile, authReady, isAdmin, signingIn, authError, signInWithGoogle, signOut, updateProfileFields } =
    useAuth();

  const [orders, setOrders] = useState<ProjectOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [tab, setTab] = useState<'orders' | 'profile'>('orders');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Order sub-messages
  const [messages, setMessages] = useState<OrderMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);

  // Revision request state
  const [revisionInput, setRevisionInput] = useState('');
  const [submittingRevision, setSubmittingRevision] = useState(false);
  const [revisionFeedback, setRevisionFeedback] = useState<string | null>(null);

  // Profile form state
  const [displayName, setDisplayName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [location, setLocation] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setWhatsapp(profile.whatsapp || '');
      setCompanyName(profile.companyName || '');
      setLocation(profile.location || '');
    }
  }, [profile]);

  const uid = user?.uid;

  // Scoped client orders subscription
  useEffect(() => {
    if (!authReady || !uid) {
      setOrders([]);
      setLoadingOrders(false);
      return;
    }

    setLoadingOrders(true);
    const q = query(
      collection(db, 'orders'),
      where('clientId', '==', uid),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: ProjectOrder[] = [];
        snapshot.forEach((docSnap) => {
          list.push({
            id: docSnap.id,
            ...(docSnap.data() as Omit<ProjectOrder, 'id'>),
          });
        });
        setOrders(list);
        setSelectedOrderId((prev) => prev || list[0]?.id || null);
        setLoadingOrders(false);
      },
      (error) => {
        setLoadingOrders(false);
        handleFirestoreError(error, OperationType.LIST, 'orders');
      }
    );

    return unsubscribe;
  }, [authReady, uid]);

  // Selected order messages listener
  useEffect(() => {
    if (!authReady || !uid || !selectedOrderId) {
      setMessages([]);
      return;
    }
    const msgPath = `orders/${selectedOrderId}/messages`;
    const q = query(collection(db, msgPath), orderBy('createdAt', 'asc'), limit(50));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const loaded: OrderMessage[] = [];
        snap.forEach((d) => {
          loaded.push({ id: d.id, ...(d.data() as Omit<OrderMessage, 'id'>) });
        });
        setMessages(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, msgPath);
      }
    );
    return unsubscribe;
  }, [authReady, uid, selectedOrderId]);

  if (!authReady) {
    return (
      <div className="min-h-[70vh] bg-[#0A0A0B] flex items-center justify-center">
        <p className="text-sm text-[#BEB7A8]">Loading Client Portal...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#0A0A0B] py-20 px-5 flex items-center justify-center">
        <div className="max-w-md w-full border border-[#2A2D36] bg-[#141519] p-8 sm:p-10 space-y-6 text-center">
          <div className="w-12 h-12 mx-auto flex items-center justify-center border border-[#C8A45D]/40 bg-[#0A0A0B] text-[#C8A45D]">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-mono text-[#C8A45D]">ZEVORA Client Portal</p>
            <h1 className="font-display text-3xl font-semibold text-[#F5F1E8]">
              Sign In to Your Workspace
            </h1>
            <p className="text-sm text-[#BEB7A8] leading-relaxed">
              Access your active project milestones, delivery links, payment status, revision
              requests, and direct agency support messages.
            </p>
          </div>

          {authError && (
            <div className="p-3 border border-red-500/40 bg-red-500/10 text-xs text-red-200">
              {authError}
            </div>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={() => void signInWithGoogle()}
            className="w-full py-3.5 px-6 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors flex items-center justify-center gap-2.5 disabled:opacity-60"
          >
            <LogIn className="w-4 h-4" />
            <span>{signingIn ? 'Signing in...' : 'Continue with Google'}</span>
          </button>

          <p className="text-xs text-[#BEB7A8]">
            Each client account is isolated so only you and your ZEVORA project lead can view your
            orders.
          </p>
        </div>
      </div>
    );
  }

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0] || null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !messageInput.trim()) return;
    setSendingMsg(true);
    const msgPath = `orders/${selectedOrder.id}/messages`;
    try {
      await addDoc(collection(db, msgPath), {
        orderId: selectedOrder.id,
        senderId: user.uid,
        senderName: (profile?.displayName || user.displayName || 'Client').slice(0, 120),
        senderRole: 'client',
        body: messageInput.trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      });
      setMessageInput('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, msgPath);
    } finally {
      setSendingMsg(false);
    }
  };

  const handleRevisionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !revisionInput.trim()) return;
    setSubmittingRevision(true);
    setRevisionFeedback(null);
    const path = `orders/${selectedOrder.id}`;
    try {
      await updateDoc(doc(db, 'orders', selectedOrder.id), {
        status: 'Revision Requested',
        revisionNotes: revisionInput.trim().slice(0, 1500),
        updatedAt: serverTimestamp(),
      });
      setRevisionInput('');
      setRevisionFeedback('Revision request submitted to your ZEVORA project manager.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setSubmittingRevision(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSaved(false);
    try {
      await updateProfileFields({ displayName, whatsapp, companyName, location });
      setProfileSaved(true);
    } finally {
      setSavingProfile(false);
    }
  };

  const canRequestRevision =
    selectedOrder &&
    ['In Progress', 'Awaiting Feedback', 'Revision Requested'].includes(selectedOrder.status);

  return (
    <div className="bg-[#0A0A0B] min-h-screen py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Top Portal Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#2A2D36] pb-8">
          <div>
            <p className="text-xs font-mono text-[#C8A45D]">My Orders</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8] mt-1">
              Welcome, {profile?.displayName || user.displayName || 'Partner'}
            </h1>
            <p className="text-xs text-[#BEB7A8] mt-1">
              {user.email} · View the projects you have ordered with ZEVORA
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <a
                href="#/admin"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C8A45D]/60 bg-[#C8A45D]/10 text-xs font-semibold text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B]"
              >
                <span>Open Owner Dashboard</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onOrder({ serviceCategory: 'Web Development' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D]"
            >
              <Plus className="w-4 h-4" />
              <span>New Project Order</span>
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#2A2D36] text-xs text-[#BEB7A8] hover:text-[#F5F1E8] hover:border-[#C8A45D]"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#2A2D36] pb-4">
          {[
            { id: 'orders', label: 'My Orders' },
            { id: 'profile', label: 'Profile Settings' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`px-4 py-2 text-xs font-medium border transition-colors ${
                tab === item.id
                  ? 'bg-[#C8A45D] text-[#0A0A0B] border-[#C8A45D] font-semibold'
                  : 'bg-[#141519] text-[#BEB7A8] border-[#2A2D36] hover:text-[#F5F1E8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* PROFILE SETTINGS VIEW */}
        {tab === 'profile' ? (
          <form
            onSubmit={handleProfileSave}
            className="max-w-xl border border-[#2A2D36] bg-[#141519] p-7 space-y-5"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F5F1E8]">
              <Settings className="w-4 h-4 text-[#C8A45D]" />
              <span>Account & Contact Preferences</span>
            </div>

            {profileSaved && (
              <div className="p-3 border border-emerald-500/40 bg-emerald-500/10 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Profile settings updated.</span>
              </div>
            )}

            <div>
              <label className="block text-xs text-[#BEB7A8] mb-1.5">Display Name</label>
              <input
                type="text"
                required
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#BEB7A8] mb-1.5">WhatsApp Number</label>
              <input
                type="tel"
                maxLength={40}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#BEB7A8] mb-1.5">Company / Brand Name</label>
              <input
                type="text"
                maxLength={150}
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#BEB7A8] mb-1.5">City / Country</label>
              <input
                type="text"
                maxLength={120}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D]"
            >
              {savingProfile ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        ) : loadingOrders ? (
          <div className="border border-[#2A2D36] bg-[#141519] p-10 text-center text-sm text-[#BEB7A8]">
            Loading your orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="border border-[#2A2D36] bg-[#141519] p-12 text-center space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
              No Orders Placed Yet
            </h2>
            <p className="text-sm text-[#BEB7A8] max-w-md mx-auto">
              Start your first digital project with ZEVORA to view your order status, delivery
              links, and support messages here.
            </p>
            <button
              type="button"
              onClick={() => onOrder({ serviceCategory: 'Web Development' })}
              className="px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D]"
            >
              Start Your First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Orders List */}
            <div className="lg:col-span-5 space-y-3">
              {orders.map((order) => {
                const isSelected = selectedOrder?.id === order.id;
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => setSelectedOrderId(order.id)}
                    className={`w-full text-left p-5 border transition-colors ${
                      isSelected
                        ? 'border-[#C8A45D] bg-[#141519]'
                        : 'border-[#2A2D36] bg-[#141519]/60 hover:border-[#C8A45D]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#C8A45D]">{order.packageTier}</span>
                      <span className="text-[#F5F1E8] font-medium">{order.status}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#F5F1E8] mt-2">
                      {order.serviceCategory} — {order.serviceOption}
                    </h3>
                    <div className="mt-2 flex items-center justify-between text-xs text-[#BEB7A8]">
                      <span>Payment: {order.paymentStatus}</span>
                      <span className="font-mono tabular-nums">{order.budget}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Order Workspace */}
            {selectedOrder && (
              <div className="lg:col-span-7 border border-[#2A2D36] bg-[#141519] p-6 sm:p-8 space-y-8">
                <div className="border-b border-[#2A2D36] pb-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#BEB7A8]">
                    <span>Order ID: {selectedOrder.id}</span>
                    <span className="text-[#C8A45D]">Status: {selectedOrder.status}</span>
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-[#F5F1E8]">
                    {selectedOrder.serviceCategory}
                  </h2>
                  <p className="text-sm text-[#BEB7A8]">
                    Option: {selectedOrder.serviceOption} · Tier: {selectedOrder.packageTier}
                    {selectedOrder.industryType ? ` · Vertical: ${selectedOrder.industryType}` : ''}
                  </p>
                </div>

                {/* Status / Payment / Deadline Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 border border-[#2A2D36] bg-[#0A0A0B]">
                    <span className="text-[#BEB7A8] block">Project Status</span>
                    <span className="text-sm font-semibold text-[#F5F1E8] mt-1 block">
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div className="p-4 border border-[#2A2D36] bg-[#0A0A0B]">
                    <span className="text-[#BEB7A8] block">Payment Status</span>
                    <span className="text-sm font-semibold text-[#C8A45D] mt-1 block">
                      {selectedOrder.paymentStatus}
                    </span>
                  </div>
                  <div className="p-4 border border-[#2A2D36] bg-[#0A0A0B]">
                    <span className="text-[#BEB7A8] block">Target Deadline</span>
                    <span className="text-sm font-semibold text-[#F5F1E8] mt-1 block">
                      {selectedOrder.preferredDeadline}
                    </span>
                  </div>
                </div>

                {/* Project Brief */}
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C8A45D]">
                    Submitted Brief
                  </h3>
                  <p className="text-sm text-[#BEB7A8] leading-relaxed bg-[#0A0A0B] border border-[#2A2D36] p-4">
                    {selectedOrder.projectDescription}
                  </p>
                </div>

                {/* Delivery Information */}
                <div className="space-y-3 border-t border-[#2A2D36] pt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C8A45D]">
                    Delivery Information
                  </h3>
                  {selectedOrder.deliveryUrl || selectedOrder.deliveryNotes ? (
                    <div className="p-4 border border-[#C8A45D]/50 bg-[#0A0A0B] space-y-3">
                      {selectedOrder.deliveryNotes && (
                        <p className="text-sm text-[#F5F1E8]">{selectedOrder.deliveryNotes}</p>
                      )}
                      {selectedOrder.deliveryUrl && (
                        <a
                          href={selectedOrder.deliveryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D]"
                        >
                          <span>Open Final Deliverable</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-[#BEB7A8]">
                      Final delivery links and handoff notes will appear here once your ZEVORA team
                      uploads completed work.
                    </p>
                  )}
                </div>

                {/* Revision Requests */}
                <div className="space-y-3 border-t border-[#2A2D36] pt-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8A45D]">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Revision Requests</span>
                  </div>
                  {selectedOrder.revisionNotes && (
                    <p className="text-xs text-[#BEB7A8] bg-[#0A0A0B] border border-[#2A2D36] p-3">
                      Latest Revision Note: {selectedOrder.revisionNotes}
                    </p>
                  )}
                  {revisionFeedback && (
                    <p className="text-xs text-emerald-300">{revisionFeedback}</p>
                  )}
                  {canRequestRevision ? (
                    <form onSubmit={handleRevisionSubmit} className="space-y-3">
                      <textarea
                        rows={2}
                        maxLength={1500}
                        value={revisionInput}
                        onChange={(e) => setRevisionInput(e.target.value)}
                        placeholder="Describe specific adjustments or refinements needed..."
                        className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                      />
                      <button
                        type="submit"
                        disabled={submittingRevision || !revisionInput.trim()}
                        className="px-4 py-2 border border-[#C8A45D] text-xs font-semibold text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B] disabled:opacity-50"
                      >
                        {submittingRevision ? 'Sending Request...' : 'Submit Revision Request'}
                      </button>
                    </form>
                  ) : (
                    <p className="text-xs text-[#BEB7A8]">
                      Revision requests unlock once your project moves into active production (`In
                      Progress` or `Awaiting Feedback`).
                    </p>
                  )}
                </div>

                {/* Messages & Support */}
                <div className="space-y-4 border-t border-[#2A2D36] pt-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8A45D]">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Messages & Support</span>
                  </div>

                  <div className="space-y-2.5 max-h-60 overflow-y-auto bg-[#0A0A0B] border border-[#2A2D36] p-4">
                    {messages.length === 0 ? (
                      <p className="text-xs text-[#BEB7A8]">
                        Send a message below to reach your dedicated ZEVORA project lead directly.
                      </p>
                    ) : (
                      messages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-3 border text-xs ${
                            m.senderRole === 'admin'
                              ? 'border-[#C8A45D]/40 bg-[#141519] text-[#F5F1E8]'
                              : 'border-[#2A2D36] bg-[#1B1D23] text-[#F5F1E8]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] text-[#BEB7A8] mb-1">
                            <span className="font-semibold text-[#C8A45D]">
                              {m.senderRole === 'admin' ? 'ZEVORA Desk' : m.senderName}
                            </span>
                            <span>{m.senderRole === 'admin' ? 'Agency' : 'Client'}</span>
                          </div>
                          <p className="leading-relaxed">{m.body}</p>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      maxLength={2000}
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Write a message to ZEVORA support..."
                      className="flex-1 px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8]"
                    />
                    <button
                      type="submit"
                      disabled={sendingMsg || !messageInput.trim()}
                      className="px-4 py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D] disabled:opacity-50 inline-flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send</span>
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
