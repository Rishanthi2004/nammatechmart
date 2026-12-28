"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DAILY_ENQUIRY_CLICKS,
  INITIAL_ADMIN_BANNERS,
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_OFFERS,
  INITIAL_ADMIN_PRODUCTS,
  INITIAL_ADMIN_USERS,
  INITIAL_CONTACT_SETTINGS,
  INITIAL_STOCK_MOVEMENTS,
  INITIAL_WHATSAPP_SETTINGS,
  MONTHLY_ENQUIRY_CLICKS,
} from "@/lib/admin/mockData";
import {
  LIVE_OFFERS_EVENT,
  LIVE_OFFERS_STORAGE_KEY,
} from "@/lib/liveOffers";
import {
  LIVE_BANNERS_STORAGE_KEY,
  LIVE_CATEGORIES_STORAGE_KEY,
  LIVE_CONTACT_STORAGE_KEY,
  LIVE_PRODUCTS_STORAGE_KEY,
  LIVE_WHATSAPP_STORAGE_KEY,
  dispatchLiveStorefrontUpdate,
} from "@/lib/liveStorefront";
import {
  apiFetch,
  clearStoredAdminAuth,
  getStoredAdminToken,
  getStoredAdminUser,
  setStoredAdminAuth,
  uploadAdminImage,
} from "@/lib/api";
import type {
  AdminBanner,
  AdminCategory,
  AdminOffer,
  AdminProduct,
  AdminRole,
  AdminUser,
  ContactSettingsData,
  StockMovement,
  StockMovementType,
  ToastItem,
  WhatsAppSettingsData,
} from "@/lib/admin/types";

export interface AnalyticsSeriesPoint {
  label: string;
  clicks: number;
}

interface AdminContextValue {
  // Auth & Connection State
  currentAdminEmail: string;
  currentAdminName: string;
  authMode: "api" | "demo";
  apiToken: string | null;
  isHydratingApi: boolean;
  isDemoLoggedOut: boolean;
  loginWithCredentials: (
    email: string,
    password: string,
    rememberMe?: boolean
  ) => Promise<{ ok: boolean; mode: "api" | "demo"; error?: string }>;
  loginDemo: (email: string) => void;
  logoutDemo: () => void;

  // Media upload
  uploadImageFile: (file: File) => Promise<string>;

  // Analytics Series
  analyticsSeries: {
    daily: AnalyticsSeriesPoint[];
    monthly: AnalyticsSeriesPoint[];
  };

  // Products & Pricing
  products: AdminProduct[];
  addProduct: (
    data: Omit<AdminProduct, "id" | "createdAt" | "updatedAt" | "whatsappClicks">
  ) => AdminProduct;
  updateProduct: (id: string, patch: Partial<AdminProduct>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;
  togglePublish: (id: string) => void;
  toggleFeatured: (id: string) => void;

  // Categories
  categories: AdminCategory[];
  addCategory: (data: Omit<AdminCategory, "id" | "displayOrder">) => void;
  updateCategory: (id: string, patch: Partial<AdminCategory>) => void;
  deleteCategory: (id: string) => void;
  moveCategoryOrder: (id: string, direction: "up" | "down") => void;

  // Inventory
  stockMovements: StockMovement[];
  adjustStock: (
    productId: string,
    type: StockMovementType,
    quantity: number,
    reason: string
  ) => { ok: boolean; error?: string };

  // Banners
  banners: AdminBanner[];
  addBanner: (data: Omit<AdminBanner, "id" | "displayOrder">) => void;
  updateBanner: (id: string, patch: Partial<AdminBanner>) => void;
  deleteBanner: (id: string) => void;
  moveBannerOrder: (id: string, direction: "up" | "down") => void;

  // Offers
  offers: AdminOffer[];
  addOffer: (data: Omit<AdminOffer, "id" | "displayOrder">) => void;
  updateOffer: (id: string, patch: Partial<AdminOffer>) => void;
  deleteOffer: (id: string) => void;
  moveOfferOrder: (id: string, direction: "up" | "down") => void;

  // WhatsApp Settings
  whatsappSettings: WhatsAppSettingsData;
  updateWhatsAppSettings: (data: WhatsAppSettingsData) => void;

  // Contact Us & Store Info
  contactSettings: ContactSettingsData;
  updateContactSettings: (data: ContactSettingsData) => void;

  // Admin Users
  adminUsers: AdminUser[];
  addAdminUser: (data: {
    name: string;
    email: string;
    role: AdminRole;
    active: boolean;
  }) => void;
  updateAdminUser: (id: string, patch: Partial<AdminUser>) => void;
  resetAdminPassword: (id: string) => void;

  // Toasts
  toasts: ToastItem[];
  pushToast: (type: ToastItem["type"], message: string) => void;
  dismissToast: (id: string) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

function saveStorageJson(key: string, data: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [currentAdminEmail, setCurrentAdminEmail] = useState(
    "admin@nammatechmart.com"
  );
  const [currentUserNameOverride, setCurrentUserNameOverride] = useState<
    string | null
  >(null);
  const [authMode, setAuthMode] = useState<"api" | "demo">("demo");
  const [apiToken, setApiToken] = useState<string | null>(null);
  const [isHydratingApi, setIsHydratingApi] = useState(false);
  const [isDemoLoggedOut, setIsDemoLoggedOut] = useState(false);

  const [products, setProducts] = useState<AdminProduct[]>(
    INITIAL_ADMIN_PRODUCTS
  );
  const [categories, setCategories] = useState<AdminCategory[]>(
    INITIAL_ADMIN_CATEGORIES
  );
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(
    INITIAL_STOCK_MOVEMENTS
  );
  const [banners, setBanners] = useState<AdminBanner[]>(INITIAL_ADMIN_BANNERS);
  const [offers, setOffers] = useState<AdminOffer[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(LIVE_OFFERS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AdminOffer[];
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // fallback
      }
    }
    return INITIAL_ADMIN_OFFERS;
  });
  const [whatsappSettings, setWhatsAppSettings] =
    useState<WhatsAppSettingsData>(INITIAL_WHATSAPP_SETTINGS);
  const [contactSettings, setContactSettings] = useState<ContactSettingsData>(
    () => {
      if (typeof window !== "undefined") {
        try {
          const raw = window.localStorage.getItem(LIVE_CONTACT_STORAGE_KEY);
          if (raw) return JSON.parse(raw) as ContactSettingsData;
        } catch {
          // fallback
        }
      }
      return INITIAL_CONTACT_SETTINGS;
    }
  );
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(
    INITIAL_ADMIN_USERS
  );
  const [analyticsSeries, setAnalyticsSeries] = useState<{
    daily: AnalyticsSeriesPoint[];
    monthly: AnalyticsSeriesPoint[];
  }>({
    daily: DAILY_ENQUIRY_CLICKS,
    monthly: MONTHLY_ENQUIRY_CLICKS,
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const syncLiveOffers = useCallback((nextOffers: AdminOffer[]) => {
    saveStorageJson(LIVE_OFFERS_STORAGE_KEY, nextOffers);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(LIVE_OFFERS_EVENT));
    }
  }, []);

  const syncLiveProducts = useCallback((nextProducts: AdminProduct[]) => {
    saveStorageJson(LIVE_PRODUCTS_STORAGE_KEY, nextProducts);
    dispatchLiveStorefrontUpdate();
  }, []);

  const syncLiveCategories = useCallback((nextCategories: AdminCategory[]) => {
    saveStorageJson(LIVE_CATEGORIES_STORAGE_KEY, nextCategories);
    dispatchLiveStorefrontUpdate();
  }, []);

  const syncLiveBanners = useCallback((nextBanners: AdminBanner[]) => {
    saveStorageJson(LIVE_BANNERS_STORAGE_KEY, nextBanners);
    dispatchLiveStorefrontUpdate();
  }, []);

  const syncLiveWhatsApp = useCallback((nextSettings: WhatsAppSettingsData) => {
    saveStorageJson(LIVE_WHATSAPP_STORAGE_KEY, nextSettings);
    dispatchLiveStorefrontUpdate();
  }, []);

  const syncLiveContact = useCallback((nextContact: ContactSettingsData) => {
    saveStorageJson(LIVE_CONTACT_STORAGE_KEY, nextContact);
    dispatchLiveStorefrontUpdate();
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (type: ToastItem["type"], message: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const hydrateFromApi = useCallback(
    async (token: string, role?: string) => {
      setIsHydratingApi(true);
      try {
        const requests = await Promise.allSettled([
          apiFetch<{ products: AdminProduct[] }>("/admin/products", { token }),
          apiFetch<{ categories: AdminCategory[] }>("/admin/categories", { token }),
          apiFetch<{ movements: StockMovement[] }>("/admin/inventory", { token }),
          apiFetch<{ banners: AdminBanner[] }>("/admin/banners", { token }),
          apiFetch<{ offers: AdminOffer[] }>("/admin/offers", { token }),
          apiFetch<{ settings: WhatsAppSettingsData | null }>(
            "/admin/whatsapp-settings",
            { token }
          ),
          apiFetch<{
            dailyClicks?: AnalyticsSeriesPoint[];
            monthlyClicks?: AnalyticsSeriesPoint[];
          }>("/admin/analytics", { token }),
          apiFetch<{ settings: ContactSettingsData | null }>(
            "/admin/contact-settings",
            { token }
          ),
          role === "Super Admin"
            ? apiFetch<{ users: AdminUser[] }>("/admin/users", { token })
            : Promise.resolve(null),
        ]);

        if (requests[0].status === "fulfilled" && Array.isArray(requests[0].value.products)) {
          const dbProducts = requests[0].value.products;
          if (dbProducts.length > 0) {
            setProducts(dbProducts);
            syncLiveProducts(dbProducts);
          }
        }
        if (requests[1].status === "fulfilled" && Array.isArray(requests[1].value.categories)) {
          const dbCategories = requests[1].value.categories;
          if (dbCategories.length > 0) {
            setCategories(dbCategories);
            syncLiveCategories(dbCategories);
          }
        }
        if (requests[2].status === "fulfilled" && Array.isArray(requests[2].value.movements)) {
          setStockMovements(requests[2].value.movements);
        }
        if (requests[3].status === "fulfilled" && Array.isArray(requests[3].value.banners)) {
          const dbBanners = requests[3].value.banners;
          if (dbBanners.length > 0) {
            setBanners(dbBanners);
            syncLiveBanners(dbBanners);
          }
        }
        if (requests[4].status === "fulfilled" && Array.isArray(requests[4].value.offers)) {
          const dbOffers = requests[4].value.offers;
          if (dbOffers.length > 0) {
            setOffers(dbOffers);
            syncLiveOffers(dbOffers);
          }
        }
        if (requests[5].status === "fulfilled" && requests[5].value.settings) {
          setWhatsAppSettings(requests[5].value.settings);
          syncLiveWhatsApp(requests[5].value.settings);
        }
        if (requests[6].status === "fulfilled") {
          const { dailyClicks = [], monthlyClicks = [] } = requests[6].value;
          if (dailyClicks.length > 0 || monthlyClicks.length > 0) {
            setAnalyticsSeries({
              daily:
                dailyClicks.length > 0 ? dailyClicks : DAILY_ENQUIRY_CLICKS,
              monthly:
                monthlyClicks.length > 0
                  ? monthlyClicks
                  : MONTHLY_ENQUIRY_CLICKS,
            });
          }
        }
        if (requests[7].status === "fulfilled" && requests[7].value.settings) {
          setContactSettings(requests[7].value.settings);
          syncLiveContact(requests[7].value.settings);
        }
        if (
          requests[8].status === "fulfilled" &&
          requests[8].value &&
          Array.isArray(requests[8].value.users)
        ) {
          setAdminUsers(requests[8].value.users);
        }
      } finally {
        setIsHydratingApi(false);
      }
    },
    [
      syncLiveBanners,
      syncLiveCategories,
      syncLiveContact,
      syncLiveOffers,
      syncLiveProducts,
      syncLiveWhatsApp,
    ]
  );

  // Restore saved JWT admin session on mount if backend & PostgreSQL are active
  useEffect(() => {
    let ignore = false;
    async function restoreSession() {
      const token = getStoredAdminToken();
      if (!token) return;
      try {
        const res = await apiFetch<{
          user: { id: string; email: string; name: string; role: string };
        }>("/admin/auth/me", { token });
        if (ignore || !res?.user) return;
        setApiToken(token);
        setAuthMode("api");
        setCurrentAdminEmail(res.user.email);
        setCurrentUserNameOverride(res.user.name);
        setIsDemoLoggedOut(false);
        await hydrateFromApi(token, res.user.role);
      } catch {
        const storedUser = getStoredAdminUser();
        if (!ignore && storedUser) {
          clearStoredAdminAuth();
        }
      }
    }
    void restoreSession();
    return () => {
      ignore = true;
    };
  }, [hydrateFromApi]);

  const loginWithCredentials = useCallback(
    async (
      email: string,
      password: string,
      rememberMe = true
    ): Promise<{ ok: boolean; mode: "api" | "demo"; error?: string }> => {
      try {
        const data = await apiFetch<{
          token: string;
          user: { id: string; name: string; email: string; role: string };
        }>("/admin/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        });

        setStoredAdminAuth(data.token, data.user, rememberMe);
        setApiToken(data.token);
        setAuthMode("api");
        setCurrentAdminEmail(data.user.email);
        setCurrentUserNameOverride(data.user.name);
        setIsDemoLoggedOut(false);
        pushToast("success", "Signed in to PostgreSQL Admin API.");
        void hydrateFromApi(data.token, data.user.role);
        return { ok: true, mode: "api" };
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Authentication failed.";
        const isCredentialError =
          /invalid email|disabled|required/i.test(msg);

        if (isCredentialError) {
          return { ok: false, mode: "api", error: msg };
        }

        // Backend or PostgreSQL is offline/uninitialized: allow explicit Demo fallback credentials
        if (
          email.toLowerCase() === "admin@nammatechmart.com" &&
          password === "Demo@2026"
        ) {
          clearStoredAdminAuth();
          setApiToken(null);
          setAuthMode("demo");
          setCurrentAdminEmail(email);
          setCurrentUserNameOverride("Arjun Menon");
          setIsDemoLoggedOut(false);
          pushToast(
            "info",
            "PostgreSQL offline — signed in using local Demo Admin Mode."
          );
          return { ok: true, mode: "demo" };
        }

        return {
          ok: false,
          mode: "api",
          error:
            "Backend/PostgreSQL connection unavailable. Check PostgreSQL settings in backend/.env or use demo credentials.",
        };
      }
    },
    [hydrateFromApi, pushToast]
  );

  const loginDemo = useCallback(
    (email: string) => {
      clearStoredAdminAuth();
      setApiToken(null);
      setAuthMode("demo");
      setCurrentAdminEmail(email || "admin@nammatechmart.com");
      setCurrentUserNameOverride(null);
      setIsDemoLoggedOut(false);
      pushToast("success", "Signed in to NAMMA TECH MART Demo Admin.");
    },
    [pushToast]
  );

  const logoutDemo = useCallback(() => {
    clearStoredAdminAuth();
    setApiToken(null);
    setAuthMode("demo");
    setIsDemoLoggedOut(true);
    pushToast("info", "Signed out of admin session.");
  }, [pushToast]);

  const currentAdminName = useMemo(() => {
    if (currentUserNameOverride) return currentUserNameOverride;
    const found = adminUsers.find(
      (u) => u.email.toLowerCase() === currentAdminEmail.toLowerCase()
    );
    return found?.name ?? "Arjun Menon";
  }, [adminUsers, currentAdminEmail, currentUserNameOverride]);

  const uploadImageFile = useCallback(
    async (file: File): Promise<string> => {
      if (authMode === "api" && apiToken) {
        try {
          return await uploadAdminImage(file, apiToken);
        } catch {
          pushToast(
            "info",
            "Backend upload unavailable; stored inline image preview."
          );
        }
      }
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") resolve(reader.result);
          else reject(new Error("Could not read image."));
        };
        reader.onerror = () => reject(new Error("Image read failed."));
        reader.readAsDataURL(file);
      });
    },
    [apiToken, authMode, pushToast]
  );

  const addProduct = useCallback(
    (
      data: Omit<
        AdminProduct,
        "id" | "createdAt" | "updatedAt" | "whatsappClicks"
      >
    ) => {
      const slugBase = data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const now = new Date().toISOString();
      const created: AdminProduct = {
        ...data,
        id: `${slugBase || "product"}-${Date.now().toString(36)}`,
        stockQuantity: Math.max(0, data.stockQuantity),
        whatsappClicks: 0,
        createdAt: now,
        updatedAt: now,
      };
      setProducts((prev) => {
        const next = [created, ...prev];
        syncLiveProducts(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch("/admin/products", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify(created),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", `Product "${created.name}" created.`);
      return created;
    },
    [apiToken, authMode, pushToast, syncLiveProducts]
  );

  const updateProduct = useCallback(
    (id: string, patch: Partial<AdminProduct>) => {
      setProducts((prev) => {
        const next = prev.map((p) =>
          p.id === id
            ? {
                ...p,
                ...patch,
                stockQuantity:
                  patch.stockQuantity !== undefined
                    ? Math.max(0, patch.stockQuantity)
                    : p.stockQuantity,
                updatedAt: new Date().toISOString(),
              }
            : p
        );
        syncLiveProducts(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/products/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(patch),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Product details updated.");
    },
    [apiToken, authMode, pushToast, syncLiveProducts]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        syncLiveProducts(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/products/${encodeURIComponent(id)}`, {
          method: "DELETE",
          token: apiToken,
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("info", "Product removed from catalog.");
    },
    [apiToken, authMode, pushToast, syncLiveProducts]
  );

  const duplicateProduct = useCallback(
    (id: string) => {
      let createdCopy: AdminProduct | null = null;
      setProducts((prev) => {
        const target = prev.find((p) => p.id === id);
        if (!target) return prev;
        const now = new Date().toISOString();
        const copy: AdminProduct = {
          ...target,
          id: `${target.id}-copy-${Date.now().toString(36)}`,
          name: `${target.name} (Copy)`,
          sku: `${target.sku}-COPY`,
          publishStatus: "Draft",
          featured: false,
          whatsappClicks: 0,
          createdAt: now,
          updatedAt: now,
        };
        createdCopy = copy;
        const next = [copy, ...prev];
        syncLiveProducts(next);
        return next;
      });
      if (createdCopy && authMode === "api" && apiToken) {
        void apiFetch("/admin/products", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify(createdCopy),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Product duplicated as Draft.");
    },
    [apiToken, authMode, pushToast, syncLiveProducts]
  );

  const togglePublish = useCallback(
    (id: string) => {
      let nextStatus: AdminProduct["publishStatus"] | null = null;
      setProducts((prev) => {
        const next = prev.map((p) => {
          if (p.id !== id) return p;
          nextStatus = p.publishStatus === "Published" ? "Draft" : "Published";
          return {
            ...p,
            publishStatus: nextStatus,
            updatedAt: new Date().toISOString(),
          };
        });
        syncLiveProducts(next);
        return next;
      });
      if (nextStatus && authMode === "api" && apiToken) {
        void apiFetch(`/admin/products/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify({ publishStatus: nextStatus }),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Product publish status updated.");
    },
    [apiToken, authMode, pushToast, syncLiveProducts]
  );

  const toggleFeatured = useCallback(
    (id: string) => {
      let nextFeatured: boolean | null = null;
      setProducts((prev) => {
        const next = prev.map((p) => {
          if (p.id !== id) return p;
          nextFeatured = !p.featured;
          return {
            ...p,
            featured: nextFeatured,
            updatedAt: new Date().toISOString(),
          };
        });
        syncLiveProducts(next);
        return next;
      });
      if (nextFeatured !== null && authMode === "api" && apiToken) {
        void apiFetch(`/admin/products/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify({ featured: nextFeatured }),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Featured status updated.");
    },
    [apiToken, authMode, pushToast, syncLiveProducts]
  );

  const addCategory = useCallback(
    (data: Omit<AdminCategory, "id" | "displayOrder">) => {
      const tempId = `cat-${Date.now().toString(36)}`;
      setCategories((prev) => {
        const nextOrder =
          prev.length > 0
            ? Math.max(...prev.map((c) => c.displayOrder)) + 1
            : 1;
        const next = [
          ...prev,
          {
            ...data,
            id: tempId,
            displayOrder: nextOrder,
          },
        ];
        syncLiveCategories(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch<{ id: string }>("/admin/categories", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify(data),
        })
          .then((res) => {
            if (!res?.id) return;
            setCategories((prev) => {
              const next = prev.map((c) =>
                c.id === tempId ? { ...c, id: res.id } : c
              );
              syncLiveCategories(next);
              return next;
            });
          })
          .catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", `Category "${data.name}" added.`);
    },
    [apiToken, authMode, pushToast, syncLiveCategories]
  );

  const updateCategory = useCallback(
    (id: string, patch: Partial<AdminCategory>) => {
      setCategories((prev) => {
        const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c));
        syncLiveCategories(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/categories/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(patch),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Category updated.");
    },
    [apiToken, authMode, pushToast, syncLiveCategories]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => {
        const next = prev.filter((c) => c.id !== id);
        syncLiveCategories(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/categories/${encodeURIComponent(id)}`, {
          method: "DELETE",
          token: apiToken,
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("info", "Category deleted.");
    },
    [apiToken, authMode, pushToast, syncLiveCategories]
  );

  const moveCategoryOrder = useCallback(
    (id: string, direction: "up" | "down") => {
      const updates: Array<{ id: string; displayOrder: number }> = [];
      setCategories((prev) => {
        const sorted = [...prev].sort((a, b) => a.displayOrder - b.displayOrder);
        const idx = sorted.findIndex((c) => c.id === id);
        if (idx === -1) return prev;
        const swapIdx = direction === "up" ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
        const currentOrder = sorted[idx].displayOrder;
        const swapOrder = sorted[swapIdx].displayOrder;
        sorted[idx] = { ...sorted[idx], displayOrder: swapOrder };
        sorted[swapIdx] = { ...sorted[swapIdx], displayOrder: currentOrder };
        updates.push(
          { id: sorted[idx].id, displayOrder: swapOrder },
          { id: sorted[swapIdx].id, displayOrder: currentOrder }
        );
        const next = sorted.sort((a, b) => a.displayOrder - b.displayOrder);
        syncLiveCategories(next);
        return next;
      });
      if (updates.length > 0 && authMode === "api" && apiToken) {
        for (const item of updates) {
          void apiFetch(`/admin/categories/${encodeURIComponent(item.id)}`, {
            method: "PUT",
            token: apiToken,
            body: JSON.stringify({ displayOrder: item.displayOrder }),
          }).catch(() => {});
        }
      }
    },
    [apiToken, authMode, syncLiveCategories]
  );

  const adjustStock = useCallback(
    (
      productId: string,
      type: StockMovementType,
      quantity: number,
      reason: string
    ): { ok: boolean; error?: string } => {
      const target = products.find((p) => p.id === productId);
      if (!target) {
        return { ok: false, error: "Product not found." };
      }
      if (!Number.isFinite(quantity) || quantity < 0) {
        return { ok: false, error: "Quantity must be zero or positive." };
      }

      const prevStock = target.stockQuantity;
      let nextStock = prevStock;

      if (type === "Add") {
        if (quantity === 0) {
          return { ok: false, error: "Enter a quantity greater than 0." };
        }
        nextStock = prevStock + quantity;
      } else if (type === "Reduce") {
        if (quantity === 0) {
          return { ok: false, error: "Enter a quantity greater than 0." };
        }
        nextStock = prevStock - quantity;
      } else {
        nextStock = quantity;
      }

      if (nextStock < 0) {
        pushToast("error", "Stock quantity cannot be negative.");
        return {
          ok: false,
          error: `Cannot reduce by ${quantity}; current stock is ${prevStock}.`,
        };
      }

      const nextAvailability: AdminProduct["availability"] =
        nextStock === 0
          ? "Out of Stock"
          : nextStock <= 3
          ? "Limited Stock"
          : "In Stock";

      setProducts((prev) => {
        const next = prev.map((p) =>
          p.id === productId
            ? {
                ...p,
                stockQuantity: nextStock,
                availability: nextAvailability,
                updatedAt: new Date().toISOString(),
              }
            : p
        );
        syncLiveProducts(next);
        return next;
      });

      const delta = nextStock - prevStock;
      const nowLabel = new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });

      const movement: StockMovement = {
        id: `mov-${Date.now().toString(36)}`,
        productId: target.id,
        productName: target.name,
        sku: target.sku,
        type,
        quantityDelta: delta,
        previousStock: prevStock,
        newStock: nextStock,
        reason: reason.trim() || `${type} stock update`,
        performedBy: currentAdminName,
        timestamp: nowLabel,
      };

      setStockMovements((prev) => [movement, ...prev]);
      if (authMode === "api" && apiToken) {
        void apiFetch("/admin/inventory/adjust", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify({ productId, type, quantity, reason }),
        }).catch((err: Error) => pushToast("error", err.message));
      }

      pushToast(
        "success",
        `Updated "${target.name}" stock: ${prevStock} → ${nextStock}.`
      );
      return { ok: true };
    },
    [products, currentAdminName, authMode, apiToken, pushToast, syncLiveProducts]
  );

  const addBanner = useCallback(
    (data: Omit<AdminBanner, "id" | "displayOrder">) => {
      const tempId = `ban-${Date.now().toString(36)}`;
      setBanners((prev) => {
        const nextOrder =
          prev.length > 0
            ? Math.max(...prev.map((b) => b.displayOrder)) + 1
            : 1;
        const next = [
          ...prev,
          {
            ...data,
            id: tempId,
            displayOrder: nextOrder,
          },
        ];
        syncLiveBanners(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch<{ id: string }>("/admin/banners", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify(data),
        })
          .then((res) => {
            if (!res?.id) return;
            setBanners((prev) => {
              const next = prev.map((b) =>
                b.id === tempId ? { ...b, id: res.id } : b
              );
              syncLiveBanners(next);
              return next;
            });
          })
          .catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Promotional banner added.");
    },
    [apiToken, authMode, pushToast, syncLiveBanners]
  );

  const updateBanner = useCallback(
    (id: string, patch: Partial<AdminBanner>) => {
      setBanners((prev) => {
        const next = prev.map((b) => (b.id === id ? { ...b, ...patch } : b));
        syncLiveBanners(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/banners/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(patch),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Banner updated.");
    },
    [apiToken, authMode, pushToast, syncLiveBanners]
  );

  const deleteBanner = useCallback(
    (id: string) => {
      setBanners((prev) => {
        const next = prev.filter((b) => b.id !== id);
        syncLiveBanners(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/banners/${encodeURIComponent(id)}`, {
          method: "DELETE",
          token: apiToken,
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("info", "Banner deleted.");
    },
    [apiToken, authMode, pushToast, syncLiveBanners]
  );

  const moveBannerOrder = useCallback(
    (id: string, direction: "up" | "down") => {
      const updates: Array<{ id: string; displayOrder: number }> = [];
      setBanners((prev) => {
        const sorted = [...prev].sort((a, b) => a.displayOrder - b.displayOrder);
        const idx = sorted.findIndex((b) => b.id === id);
        if (idx === -1) return prev;
        const swapIdx = direction === "up" ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
        const currentOrder = sorted[idx].displayOrder;
        const swapOrder = sorted[swapIdx].displayOrder;
        sorted[idx] = { ...sorted[idx], displayOrder: swapOrder };
        sorted[swapIdx] = { ...sorted[swapIdx], displayOrder: currentOrder };
        updates.push(
          { id: sorted[idx].id, displayOrder: swapOrder },
          { id: sorted[swapIdx].id, displayOrder: currentOrder }
        );
        const next = sorted.sort((a, b) => a.displayOrder - b.displayOrder);
        syncLiveBanners(next);
        return next;
      });
      if (updates.length > 0 && authMode === "api" && apiToken) {
        for (const item of updates) {
          void apiFetch(`/admin/banners/${encodeURIComponent(item.id)}`, {
            method: "PUT",
            token: apiToken,
            body: JSON.stringify({ displayOrder: item.displayOrder }),
          }).catch(() => {});
        }
      }
    },
    [apiToken, authMode, syncLiveBanners]
  );

  const addOffer = useCallback(
    (data: Omit<AdminOffer, "id" | "displayOrder">) => {
      const tempId = `off-${Date.now().toString(36)}`;
      setOffers((prev) => {
        const nextOrder =
          prev.length > 0
            ? Math.max(...prev.map((o) => o.displayOrder)) + 1
            : 1;
        const next = [
          ...prev,
          {
            ...data,
            id: tempId,
            displayOrder: nextOrder,
          },
        ];
        syncLiveOffers(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch<{ id: string }>("/admin/offers", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify(data),
        })
          .then((res) => {
            if (!res?.id) return;
            setOffers((prev) => {
              const next = prev.map((o) =>
                o.id === tempId ? { ...o, id: res.id } : o
              );
              syncLiveOffers(next);
              return next;
            });
          })
          .catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", `Offer "${data.title}" published to Live Offers.`);
    },
    [apiToken, authMode, pushToast, syncLiveOffers]
  );

  const updateOffer = useCallback(
    (id: string, patch: Partial<AdminOffer>) => {
      setOffers((prev) => {
        const next = prev.map((o) => (o.id === id ? { ...o, ...patch } : o));
        syncLiveOffers(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/offers/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(patch),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Live offer updated.");
    },
    [apiToken, authMode, pushToast, syncLiveOffers]
  );

  const deleteOffer = useCallback(
    (id: string) => {
      setOffers((prev) => {
        const next = prev.filter((o) => o.id !== id);
        syncLiveOffers(next);
        return next;
      });
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/offers/${encodeURIComponent(id)}`, {
          method: "DELETE",
          token: apiToken,
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("info", "Offer removed from Live Offers.");
    },
    [apiToken, authMode, pushToast, syncLiveOffers]
  );

  const moveOfferOrder = useCallback(
    (id: string, direction: "up" | "down") => {
      const updates: Array<{ id: string; displayOrder: number }> = [];
      setOffers((prev) => {
        const sorted = [...prev].sort((a, b) => a.displayOrder - b.displayOrder);
        const idx = sorted.findIndex((o) => o.id === id);
        if (idx === -1) return prev;
        const swapIdx = direction === "up" ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
        const currentOrder = sorted[idx].displayOrder;
        const swapOrder = sorted[swapIdx].displayOrder;
        sorted[idx] = { ...sorted[idx], displayOrder: swapOrder };
        sorted[swapIdx] = { ...sorted[swapIdx], displayOrder: currentOrder };
        updates.push(
          { id: sorted[idx].id, displayOrder: swapOrder },
          { id: sorted[swapIdx].id, displayOrder: currentOrder }
        );
        const next = sorted.sort((a, b) => a.displayOrder - b.displayOrder);
        syncLiveOffers(next);
        return next;
      });
      if (updates.length > 0 && authMode === "api" && apiToken) {
        for (const item of updates) {
          void apiFetch(`/admin/offers/${encodeURIComponent(item.id)}`, {
            method: "PUT",
            token: apiToken,
            body: JSON.stringify({ displayOrder: item.displayOrder }),
          }).catch(() => {});
        }
      }
    },
    [apiToken, authMode, syncLiveOffers]
  );

  const updateWhatsAppSettings = useCallback(
    (data: WhatsAppSettingsData) => {
      setWhatsAppSettings(data);
      syncLiveWhatsApp(data);
      if (authMode === "api" && apiToken) {
        void apiFetch("/admin/whatsapp-settings", {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(data),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast(
        "success",
        authMode === "api"
          ? "WhatsApp settings saved to PostgreSQL."
          : "WhatsApp configuration saved locally."
      );
    },
    [apiToken, authMode, pushToast, syncLiveWhatsApp]
  );

  const addAdminUser = useCallback(
    (data: { name: string; email: string; role: AdminRole; active: boolean }) => {
      const tempId = `usr-${Date.now().toString(36)}`;
      const created: AdminUser = {
        id: tempId,
        name: data.name,
        email: data.email,
        role: data.role,
        active: data.active,
        lastLogin: "Never (Newly Created)",
      };
      setAdminUsers((prev) => [created, ...prev]);
      if (authMode === "api" && apiToken) {
        void apiFetch<{ id: string }>("/admin/users", {
          method: "POST",
          token: apiToken,
          body: JSON.stringify(data),
        })
          .then((res) => {
            if (!res?.id) return;
            setAdminUsers((prev) =>
              prev.map((u) => (u.id === tempId ? { ...u, id: res.id } : u))
            );
          })
          .catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", `Admin account created for ${data.name}.`);
    },
    [apiToken, authMode, pushToast]
  );

  const updateAdminUser = useCallback(
    (id: string, patch: Partial<AdminUser>) => {
      setAdminUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...patch } : u))
      );
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/users/${encodeURIComponent(id)}`, {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(patch),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast("success", "Staff account updated.");
    },
    [apiToken, authMode, pushToast]
  );

  const resetAdminPassword = useCallback(
    (id: string) => {
      const target = adminUsers.find((u) => u.id === id);
      if (authMode === "api" && apiToken) {
        void apiFetch(`/admin/users/${encodeURIComponent(id)}/reset-password`, {
          method: "POST",
          token: apiToken,
          body: JSON.stringify({ newPassword: "TempPassword@2026" }),
        })
          .then(() =>
            pushToast(
              "success",
              `Temporary password set for ${target?.email ?? "user"} (TempPassword@2026).`
            )
          )
          .catch((err: Error) => pushToast("error", err.message));
        return;
      }
      pushToast(
        "info",
        `Demo password reset simulated for ${target?.email ?? "user"}.`
      );
    },
    [adminUsers, apiToken, authMode, pushToast]
  );

  const updateContactSettings = useCallback(
    (data: ContactSettingsData) => {
      setContactSettings(data);
      syncLiveContact(data);
      if (authMode === "api" && apiToken) {
        void apiFetch("/admin/contact-settings", {
          method: "PUT",
          token: apiToken,
          body: JSON.stringify(data),
        }).catch((err: Error) => pushToast("error", err.message));
      }
      pushToast(
        "success",
        authMode === "api"
          ? "Contact Us & store details saved to PostgreSQL."
          : "Contact Us page details updated live."
      );
    },
    [apiToken, authMode, pushToast, syncLiveContact]
  );

  const value = useMemo<AdminContextValue>(
    () => ({
      currentAdminEmail,
      currentAdminName,
      authMode,
      apiToken,
      isHydratingApi,
      isDemoLoggedOut,
      loginWithCredentials,
      loginDemo,
      logoutDemo,
      uploadImageFile,
      analyticsSeries,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      duplicateProduct,
      togglePublish,
      toggleFeatured,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      moveCategoryOrder,
      stockMovements,
      adjustStock,
      banners,
      addBanner,
      updateBanner,
      deleteBanner,
      moveBannerOrder,
      offers,
      addOffer,
      updateOffer,
      deleteOffer,
      moveOfferOrder,
      whatsappSettings,
      updateWhatsAppSettings,
      contactSettings,
      updateContactSettings,
      adminUsers,
      addAdminUser,
      updateAdminUser,
      resetAdminPassword,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      currentAdminEmail,
      currentAdminName,
      authMode,
      apiToken,
      isHydratingApi,
      isDemoLoggedOut,
      loginWithCredentials,
      loginDemo,
      logoutDemo,
      uploadImageFile,
      analyticsSeries,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      duplicateProduct,
      togglePublish,
      toggleFeatured,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      moveCategoryOrder,
      stockMovements,
      adjustStock,
      banners,
      addBanner,
      updateBanner,
      deleteBanner,
      moveBannerOrder,
      offers,
      addOffer,
      updateOffer,
      deleteOffer,
      moveOfferOrder,
      whatsappSettings,
      updateWhatsAppSettings,
      contactSettings,
      updateContactSettings,
      adminUsers,
      addAdminUser,
      updateAdminUser,
      resetAdminPassword,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used inside AdminProvider");
  }
  return ctx;
}
