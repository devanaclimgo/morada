import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { iso, today, MoradaCtx } from './utils';
import { createClient } from './supabase/client';
import type { Ctx } from './types';

export type LivingMode = 'roommates' | 'solo';

export type Member = { id: string; name: string };

export type Frequency = 'once' | 'daily' | 'weekly' | 'biweekly' | 'monthly';

export type Task = {
  id: string;
  title: string;
  assignee: string | null;
  date: string; // yyyy-mm-dd (TO-DO)
  frequency: Frequency;
  done: boolean;
  participants: string[];
};

export type Bill = {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  paid: boolean;
  paidAt: string | null;
  payer: string | null;
  split: { memberId: string; amount: number }[];
};

export type ShoppingItem = {
  id: string;
  name: string;
  category: 'Mercado' | 'Limpeza' | 'Casa';
  bought: boolean;
};

export type Maintenance = { id: string; title: string; date: string };

export type Profile = {
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
};

export type MoradaState = {
  onboarded: boolean;
  mode: LivingMode;
  profile: Profile;
  houseName: string | null;
  members: Member[];
  tasks: Task[];
  bills: Bill[];
  shopping: ShoppingItem[];
  maintenance: Maintenance[];
  notifications: { tasks: boolean; bills: boolean; shopping: boolean };
};

const uid = () => Math.random().toString(36).slice(2, 10);

function emptyState(): MoradaState {
  return {
    onboarded: false,
    mode: 'roommates',
    profile: {
      name: '',
      email: '',
      phone: '',
      avatar: null,
    },
    houseName: null,
    members: [],
    tasks: [],
    bills: [],
    shopping: [],
    maintenance: [],
    notifications: { tasks: true, bills: true, shopping: false },
  };
}

const KEY_PREFIX = 'morada.state.v1';

export function MoradaProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MoradaState>(() => emptyState());
  const [ready, setReady] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = useMemo(() => createClient(), []);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;

    const hydrateFromUser = (user: { id: string; email?: string; user_metadata?: Record<string, unknown> } | null) => {
      if (!active) return;
      if (!user) {
        setUserId(null);
        setState(emptyState());
        setReady(true);
        return;
      }

      setUserId(user.id);
      const remote = user.user_metadata?.morada_state as Partial<MoradaState> | undefined;
      const metaName = typeof user.user_metadata?.name === 'string' ? user.user_metadata.name : '';

      if (remote && typeof remote === 'object') {
        setState({
          ...emptyState(),
          ...remote,
          profile: {
            ...emptyState().profile,
            ...(remote.profile ?? {}),
            name: remote.profile?.name || metaName,
            email: remote.profile?.email || user.email || '',
          },
        });
      } else {
        let local: Partial<MoradaState> | null = null;
        try {
          const raw = localStorage.getItem(`${KEY_PREFIX}.${user.id}`);
          if (raw) local = JSON.parse(raw) as Partial<MoradaState>;
        } catch {
          /* ignora dados inválidos */
        }
        setState({
          ...emptyState(),
          ...(local ?? {}),
          profile: {
            ...emptyState().profile,
            ...(local?.profile ?? {}),
            name: local?.profile?.name || metaName,
            email: local?.profile?.email || user.email || '',
          },
        });
      }
      setReady(true);
    };

    supabase.auth.getSession().then(({ data }) => {
      hydrateFromUser(data.session?.user ?? null);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      hydrateFromUser(session?.user ?? null);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!ready || !userId) return;

    try {
      localStorage.setItem(`${KEY_PREFIX}.${userId}`, JSON.stringify(state));
    } catch {
      /* ignora erro de armazenamento */
    }

    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      supabase.auth.updateUser({
        data: {
          name: state.profile.name,
          morada_state: state,
        },
      });
    }, 400);

    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [state, ready, userId, supabase]);

  const value = useMemo<Ctx>(() => {
    const update = (patch: Partial<MoradaState>) =>
      setState((s) => ({ ...s, ...patch }));

    return {
      state,
      ready,
      update,
      memberName: (id) =>
        state.members.find((m) => m.id === id)?.name ?? state.profile.name,
      toggleTask: (id) =>
        setState((s) => ({
          ...s,
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, done: !t.done } : t,
          ),
        })),
      addTask: (t) =>
        setState((s) => ({
          ...s,
          tasks: [{ ...t, id: uid(), done: false }, ...s.tasks],
        })),
      removeTask: (id) =>
        setState((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== id) })),
      redistribute: () =>
        setState((s) => {
          const pool = s.members.map((m) => m.id);
          return {
            ...s,
            tasks: s.tasks.map((t) => ({
              ...t,
              assignee: pool.length
                ? (pool[Math.floor(Math.random() * pool.length)] ?? null)
                : null,
            })),
          };
        }),
      toggleBillPaid: (id) =>
        setState((s) => ({
          ...s,
          bills: s.bills.map((b) =>
            b.id === id
              ? { ...b, paid: !b.paid, paidAt: b.paid ? null : iso(today()) }
              : b,
          ),
        })),
      addBill: (b) =>
        setState((s) => {
          const people = s.mode === 'solo' ? [] : s.members;
          const share = people.length
            ? Number((b.amount / people.length).toFixed(2))
            : 0;
          return {
            ...s,
            bills: [
              {
                ...b,
                id: uid(),
                paid: false,
                paidAt: null,
                split: people.map((m) => ({ memberId: m.id, amount: share })),
              },
              ...s.bills,
            ],
          };
        }),
      addItem: (name, category) =>
        setState((s) => ({
          ...s,
          shopping: [
            { id: uid(), name, category, bought: false },
            ...s.shopping,
          ],
        })),
      toggleItem: (id) =>
        setState((s) => ({
          ...s,
          shopping: s.shopping.map((i) =>
            i.id === id ? { ...i, bought: !i.bought } : i,
          ),
        })),
      removeItem: (id) =>
        setState((s) => ({
          ...s,
          shopping: s.shopping.filter((i) => i.id !== id),
        })),
      clearBought: () =>
        setState((s) => ({
          ...s,
          shopping: s.shopping.filter((i) => !i.bought),
        })),
      reset: () => {
        if (userId) localStorage.removeItem(`${KEY_PREFIX}.${userId}`);
        const fresh = emptyState();
        setState(fresh);
        if (userId) {
          supabase.auth.updateUser({
            data: { name: '', morada_state: fresh },
          });
        }
      },
    };
  }, [state, ready]);

  return <MoradaCtx.Provider value={value}>{children}</MoradaCtx.Provider>;
}
