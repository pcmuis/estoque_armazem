<script lang="ts">
  import { onMount } from 'svelte';
  import type { QueryDocumentSnapshot } from 'firebase/firestore';
  import {
    ArrowDownLeft, ArrowLeft, ArrowRight, Boxes, Check, ChevronDown, CircleAlert, ClipboardList,
    LockKeyhole, LogIn, LogOut, Mic, Minus, PackagePlus, Plus, Search, Settings2, ShieldCheck, Trash2, Upload,
    UserRound, Users, Warehouse, Wrench, X
  } from '@lucide/svelte';
  import GeminiLiveChat from './lib/GeminiLiveChat.svelte';
  import { onAuthStateChanged, type User } from 'firebase/auth';
  import { auth, db, firebaseConfigured } from './lib/firebase';
  import {
    completeItemWithAi, deleteEmployee, deleteItem, deleteStoredImages, getAiCadastroStatus, getDashboardSummary, getStoredImageForAi, listItems, listMovements, loadAccessProfile, loadActiveItem, loadAllAdminItems, loadEmployees, passwordReset, recordMovement, reindexMissingSearchText, undoMovement,
    buscarHistoricoPeca, diagnoseAlmoxarifado, getGeminiStatus, recordAlmoxMovement, recordLoginLog, resumirHistoricoPeca, saveEmployee, saveItem, searchAlmoxarifado, searchAlmoxarifadoWithAi, signInAdmin, signInEmployee, signOutUser, testGeminiStatus, uploadLegacyImage, uploadOptimizedImage
  } from './lib/api';
  import { AlmoxApiError, type AiCadastroChatMessage, type AiCadastroSuggestion, type AlmoxAiSearchResult, type GeminiStatus, type MaintenanceHistoryResult, type MovableWarehouseItem, type WarehouseDiagnosis, type WarehouseSearchItem, type WarehouseSearchResult } from './lib/api';
  import type { CustomField, Employee, InventoryItem, StockMovement } from './lib/types';
  import { filterInventoryItems } from './lib/item-search';
  import { canUndoMovement } from './lib/movement-undo';

  type UserRole = 'admin' | 'employee' | null;
  type Page = 'overview' | 'items' | 'employees' | 'movements';
  type AlmoxMovementType = 'retirada' | 'entrada';
  type AlmoxMovementCard = {
    item: MovableWarehouseItem;
    nome: string;
    tipo: AlmoxMovementType;
    chave: string;
  };
  type ItemDraft = Omit<InventoryItem, 'id' | 'searchTokens' | 'createdAt' | 'updatedAt' | 'imageUrls' | 'imageObjectKeys'> & { imageUrls: string[]; imageObjectKeys: string[] };
  type AiImageChoice = { label: string; source: string | File; preview: string; objectKey?: string };
  const emptyItem = () => ({
    name: '', code: '', description: '', category: '', itemType: 'piece' as const,
    trackingMode: 'quantity' as const, unit: 'UN', quantity: 0, minimumStock: 0,
    rackNumber: '', shelfNumber: '', locationNote: '', imageUrl: '', imageUrls: [] as string[], imageObjectKeys: [] as string[], imageObjectKey: '',
    customFields: [] as CustomField[], active: true
  });

  let user = $state<User | null>(null);
  let userRole = $state<UserRole>(null);
  let employee = $state<{ id: string; name: string; matricula: string; canAdd: boolean; canWithdraw: boolean } | null>(null);
  let page = $state<Page>('overview');
  let adminLogin = $state(false);
  let matricula = $state('');
  let employeePassword = $state('');
  let email = $state('');
  let password = $state('');
  let busy = $state(false);
  let authLoading = $state(true);
  let errorMessage = $state('');
  let indexCreationUrl = $state('');
  let firestoreRulesUrl = $state('');
  let adminSetupUrl = $state('');
  let adminSetupUid = $state('');
  let successMessage = $state('');
  let search = $state('');
  let liveChatOpen = $state(false);
  let liveChatScope = $state<'stock' | 'history'>('stock');
  let maintenanceHistoryOpen = $state(false);
  let maintenanceHistorySearch = $state('');
  let maintenanceHistoryLoading = $state(false);
  let maintenanceHistoryResult = $state<MaintenanceHistoryResult | null>(null);
  let maintenanceHistoryError = $state('');
  let maintenanceHistoryVisibleLimit = $state(20);
  let maintenanceHistorySummary = $state('');
  let maintenanceHistorySummaryError = $state('');
  let maintenanceHistorySummaryLoading = $state(false);
  let maintenanceHistoryAiEnabled = $state(false);
  let maintenanceHistoryAbortController: AbortController | null = null;
  let maintenanceHistorySummaryAbortController: AbortController | null = null;
  let maintenanceHistoryDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  let warehouseSearch = $state<WarehouseSearchResult | null>(null);
  let warehouseLoading = $state(false);
  let warehouseLoadingMore = $state(false);
  let warehouseError = $state('');
  let warehouseAbortController: AbortController | null = null;
  let warehouseMoreAbortController: AbortController | null = null;
  let warehouseAiSearch = $state<AlmoxAiSearchResult | null>(null);
  let warehouseAiLoading = $state(false);
  let warehouseAiNotice = $state('');
  let warehouseAiAbortController: AbortController | null = null;
  let warehouseAiDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  let warehouseAiCooldownTimer: ReturnType<typeof setTimeout> | null = null;
  let warehouseAiCooldownUntil = $state(0);
  let warehouseAiDisabledReason = $state<AlmoxAiSearchResult['fallbackReason']>(null);
  let warehouseDiagnosis = $state<WarehouseDiagnosis | null>(null);
  let warehouseDiagnosisLoading = $state(false);
  let warehouseDiagnosisError = $state('');
  let geminiStatus = $state<GeminiStatus | null>(null);
  let geminiStatusUnavailable = $state(false);
  let geminiStatusOpen = $state(false);
  let geminiStatusLoading = $state(false);
  let geminiTestBusy = $state(false);
  let geminiTestMessage = $state('');
  let geminiStatusAbortController: AbortController | null = null;
  let almoxMovementCard = $state<AlmoxMovementCard | null>(null);
  let almoxMovementQuantity = $state(1);
  let almoxMovementDate = $state('');
  let almoxMovementReason = $state('');
  let almoxMovementBusy = $state(false);
  let almoxMovementError = $state('');
  let almoxMovementConfirmation = $state<'negative' | 'oldDate' | null>(null);
  let almoxConfirmedNegative = $state(false);
  let almoxConfirmedOldDate = $state(false);
  let locationFilter = $state('');
  let items = $state<InventoryItem[]>([]);
  let aiSiteItems = $state<Record<string, InventoryItem>>({});
  let hasMoreItems = $state(false);
  let loadingMore = $state(false);
  let itemDisplayLimit = $state(40);
  let adminItems = $state<InventoryItem[]>([]);
  let adminSearchResults = $state<InventoryItem[]>([]);
  let employees = $state<Employee[]>([]);
  let movements = $state<StockMovement[]>([]);
  let movementCursor = $state<QueryDocumentSnapshot | undefined>();
  let hasMoreMovements = $state(false);
  let loadingMoreMovements = $state(false);
  let dashboardSummary = $state({ itemCount: 0, activeItemCount: 0, stockOutCount: 0, lowStockCount: 0, movementCount: 0, todayEntries: 0, todayWithdrawals: 0 });
  let selectedItem = $state<InventoryItem | null>(null);
  let movementType = $state<'entry' | 'withdrawal'>('withdrawal');
  let movementQuantity = $state(1);
  let pendingMovementKey = $state('');
  let pendingMovementFingerprint = $state('');
  let movementReason = $state('');
  let itemDialog = $state(false);
  let imageZoom = $state(false);
  let imageZoomScale = $state(1);
  let employeeDialog = $state(false);
  let adminMovementDialog = $state(false);
  let adminMovementItem = $state<InventoryItem | null>(null);
  let adminMovementType = $state<'entry' | 'withdrawal'>('entry');
  let adminMovementQuantity = $state(1);
  let adminMovementReason = $state('');
  let itemDraft = $state<ItemDraft>(emptyItem());
  let itemDraftId = $state('');
  let itemIsEditing = $state(false);
  let aiCadastroStatus = $state<'checking' | 'enabled' | 'disabled' | 'error'>('checking');
  let aiCadastroError = $state('');
  let aiCadastroBusy = $state(false);
  let aiCadastroPickerOpen = $state(false);
  let aiCadastroStage = $state<'picker' | 'results'>('picker');
  let aiImageBase64 = $state('');
  let aiChatInput = $state('');
  let aiChatMessages = $state<AiCadastroChatMessage[]>([]);
  let aiImageChoices = $state<AiImageChoice[]>([]);
  let aiSelectedImageIndex = $state(0);
  let aiSuggestions = $state<(AiCadastroSuggestion & { selected: boolean })[]>([]);
  let aiSuggestedDescription = $state('');
  let aiCadastroWarnings = $state<string[]>([]);
  let aiReindexBusy = $state(false);
  let aiReindexProgress = $state({ completed: 0, total: 0 });
  let employeeDraft = $state({ name: '', matricula: '', password: '', active: true, canAdd: true, canWithdraw: true, accessStart: '', accessEnd: '' });
  let employeeDraftId = $state('');
  let employeeNeedsAccount = $state(true);
  let chosenImages = $state<File[]>([]);
  let selectedImageIndex = $state(0);
  let historySearch = $state('');
  let movementTypeFilter = $state<'all' | 'entry' | 'withdrawal' | 'item_created' | 'item_deleted' | 'item_restored' | 'login'>('all');
  let historyFromDate = $state('');
  let historyToDate = $state('');
  let reversedMovementIds = $state<string[]>([]);
  let undoingMovementId = $state('');

  onMount(() => {
    if (!auth) {
      authLoading = false;
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    user = currentUser;
    userRole = null;
    employee = null;
    geminiStatusAbortController?.abort();
    geminiStatus = null;
    geminiStatusUnavailable = false;
    geminiStatusOpen = false;
    if (!currentUser) {
      userRole = null;
      employee = null;
      items = [];
      authLoading = false;
      return;
    }
    authLoading = true;
    errorMessage = '';
    let profile: Awaited<ReturnType<typeof loadAccessProfile>>;
    try {
      profile = await loadAccessProfile(currentUser);
    } catch (error) {
      showError(error);
      if ((error as { code?: string }).code === 'app/admin-profile-required') {
        adminSetupUid = currentUser.uid;
        adminSetupUrl = getAdminSetupUrl(currentUser.uid);
      }
      try { await signOutUser(); }
      finally { authLoading = false; }
      return;
    }
    try {
      userRole = profile.role;
      employee = profile.role === 'employee' ? profile.employee : null;
      void recordLoginLog(currentUser, profile);
      void refreshGeminiStatus();
      if (employee?.canAdd && !employee.canWithdraw) movementType = 'entry';
      else if (employee?.canWithdraw) movementType = 'withdrawal';
      await refreshItems();
      if (userRole === 'admin') await loadAdminData();
    } catch (error) {
      showError(error);
    } finally {
      authLoading = false;
    }
    });
    window.addEventListener('popstate', handleBrowserBack);
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible' && userRole) {
        void refreshGeminiStatus();
        if (userRole === 'employee' && auth?.currentUser) {
          void loadAccessProfile(auth.currentUser).catch(async (error) => {
            showError(error);
            await signOutUser();
          });
        }
      }
    };
    const statusInterval = window.setInterval(() => {
      if (userRole) void refreshGeminiStatus();
      if (userRole === 'employee' && auth?.currentUser) {
        void loadAccessProfile(auth.currentUser).catch(async (error) => {
          showError(error);
          await signOutUser();
        });
      }
    }, 60_000);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      unsubscribe();
      window.removeEventListener('popstate', handleBrowserBack);
      window.clearInterval(statusInterval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
      geminiStatusAbortController?.abort();
    };
  });

  $effect(() => {
    const term = search;
    if (!user || !userRole || selectedItem) return;
    const timer = setTimeout(() => refreshItems(term), 250);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    const term = search.trim();
    const searchPage = (userRole === 'employee' && page === 'overview') ||
      (userRole === 'admin' && page === 'items');
    if (!user || !userRole || !searchPage || selectedItem || !term) {
      warehouseAiAbortController?.abort();
      warehouseAiSearch = null;
      warehouseAiNotice = '';
      warehouseAiLoading = false;
      return;
    }

    warehouseAiAbortController?.abort();
    warehouseAiSearch = null;
    warehouseAiNotice = '';
    if (warehouseAiCooldownUntil > Date.now()) {
      warehouseAiSearch = { mode: 'fallback', fallbackReason: warehouseAiDisabledReason };
      return;
    }

    warehouseAiDebounceTimer = setTimeout(() => {
      warehouseAiDebounceTimer = null;
      void requestWarehouseAi(term);
    }, 1_500);
    return () => {
      if (warehouseAiDebounceTimer) clearTimeout(warehouseAiDebounceTimer);
      warehouseAiDebounceTimer = null;
      warehouseAiAbortController?.abort();
    };
  });

  $effect(() => {
    const term = search.trim();
    const searchPage = (userRole === 'employee' && page === 'overview') ||
      (userRole === 'admin' && page === 'items');
    if (!user || !userRole || !searchPage || selectedItem || !term) {
      warehouseMoreAbortController?.abort();
      warehouseLoadingMore = false;
      warehouseSearch = null;
      warehouseLoading = false;
      warehouseError = '';
      warehouseDiagnosis = null;
      warehouseDiagnosisError = '';
      return;
    }

    warehouseSearch = null;
    warehouseMoreAbortController?.abort();
    warehouseLoadingMore = false;
    warehouseLoading = false;
    warehouseError = '';
    warehouseDiagnosis = null;
    warehouseDiagnosisError = '';
    warehouseLoading = true;
    const controller = new AbortController();
    warehouseAbortController?.abort();
    warehouseAbortController = controller;
    const timer = setTimeout(async () => {
      try {
        const result = await searchAlmoxarifado(term, controller.signal);
        if (!controller.signal.aborted) warehouseSearch = result;
      } catch (error) {
        if (!controller.signal.aborted) {
          warehouseError = error instanceof Error ? error.message : 'Não foi possível consultar o almoxarifado.';
        }
      } finally {
        if (!controller.signal.aborted) warehouseLoading = false;
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
      warehouseMoreAbortController?.abort();
      warehouseLoadingMore = false;
      if (warehouseAbortController === controller) warehouseAbortController = null;
    };
  });

  $effect(() => {
    if (userRole !== 'admin') return;
    if (page === 'employees') loadEmployeesPage();
    if (page === 'movements') loadMovementPage();
  });

  async function refreshItems(term = search) {
    try {
      itemDisplayLimit = 40;
      if (userRole === 'admin') {
        const all = await loadAllAdminItems();
        adminItems = all;
        adminSearchResults = term.trim() ? filterItems(all, term) : [...all];
        items = term.trim()
          ? filterItems(all.filter((item) => item.active), term)
          : all.filter((item) => item.active);
      } else {
        const result = await listItems(term);
        items = term.trim() ? filterItems(result.items, term) : result.items;
      }
      hasMoreItems = items.length > itemDisplayLimit;
    } catch (error) {
      showError(error);
    }
  }

  async function loadMoreItems() {
    if (loadingMore) return;
    loadingMore = true;
    itemDisplayLimit += 40;
    hasMoreItems = items.length > itemDisplayLimit;
    loadingMore = false;
  }

  function filterItems(source: InventoryItem[], term: string) {
    return filterInventoryItems(source, term);
  }

  function normalize(value: string) {
    return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function formatWarehouseDate(value: string) {
    const parts = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date(value));
    const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((entry) => entry.type === type)?.value ?? '';
    return `${part('day')}/${part('month')} ${part('hour')}:${part('minute')}`;
  }

  function formatPhotoReadDate(value: string) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit'
    }).format(date);
  }

  function formatWarehouseQuantity(value: number) {
    return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 3 }).format(value);
  }

  function formatWarehouseVariation(value: number) {
    if (value > 0) return `+${formatWarehouseQuantity(value)}`;
    if (value < 0) return `−${formatWarehouseQuantity(Math.abs(value))}`;
    return formatWarehouseQuantity(0);
  }

  function localDateTimeValue(date = new Date()) {
    return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
  }

  function canMoveWarehouseItem(item: WarehouseSearchItem): item is MovableWarehouseItem {
    return item.quantidadeExportada !== null && item.variacao !== null &&
      item.quantidadeAtual !== null && item.quantidadeInvalidaLinha === null &&
      item.linhasAjustesInvalidas.length === 0;
  }

  function warehouseItemName(item: WarehouseSearchItem) {
    const nameColumn = item.colunas.find((column) =>
      ['nome', 'nomedoitem', 'nomedapeca', 'item', 'material', 'peca']
        .includes(normalize(column.nome).replace(/[^a-z0-9]/g, ''))
    );
    return nameColumn?.valor || item.codigo;
  }

  function openAlmoxMovement(item: MovableWarehouseItem, nome: string, tipo: AlmoxMovementType, quantidade = 1) {
    almoxMovementCard = { item, nome, tipo, chave: crypto.randomUUID() };
    almoxMovementQuantity = quantidade;
    almoxMovementDate = localDateTimeValue();
    almoxMovementReason = '';
    almoxMovementBusy = false;
    almoxMovementError = '';
    almoxMovementConfirmation = null;
    almoxConfirmedNegative = false;
    almoxConfirmedOldDate = false;
  }

  async function showWarehouseDiagnosis() {
    if (userRole !== 'admin' || warehouseDiagnosisLoading) return;
    warehouseDiagnosisLoading = true;
    warehouseDiagnosisError = '';
    try {
      warehouseDiagnosis = await diagnoseAlmoxarifado();
    } catch (error) {
      warehouseDiagnosisError = error instanceof Error ? error.message : 'Não foi possível gerar o diagnóstico do almoxarifado.';
    } finally {
      warehouseDiagnosisLoading = false;
    }
  }

  async function refreshGeminiStatus() {
    if (!user || !userRole || geminiStatusLoading) return;
    geminiStatusAbortController?.abort();
    const controller = new AbortController();
    geminiStatusAbortController = controller;
    geminiStatusLoading = true;
    try {
      geminiStatus = await getGeminiStatus(controller.signal);
      geminiStatusUnavailable = false;
      geminiTestMessage = '';
    } catch (error) {
      if (!controller.signal.aborted) {
        console.warn('Gemini status is unavailable:', error);
        geminiStatus = null;
        geminiStatusUnavailable = true;
      }
    } finally {
      if (geminiStatusAbortController === controller) {
        geminiStatusLoading = false;
        geminiStatusAbortController = null;
      }
    }
  }

  async function runGeminiStatusTest() {
    if (userRole !== 'admin' || geminiTestBusy) return;
    geminiTestBusy = true;
    geminiTestMessage = '';
    try {
      const result = await testGeminiStatus();
      const when = result.quando ?? new Date().toISOString();
      const usage = result.usoHoje ?? 0;
      const limit = result.limiteDia ?? geminiStatus?.limiteDia ?? 0;
      const state = !result.ok
        ? 'erro'
        : limit > 0 && usage >= limit
          ? 'erro'
          : limit > 0 && usage >= limit * 0.8
            ? 'atencao'
            : 'ativo';
      geminiStatus = {
        estado: state,
        titulo: state === 'ativo' ? 'Gemini ativo' :
          state === 'atencao' ? 'Gemini perto do limite' :
            'Gemini com erro',
        motivo: result.motivo,
        modelo: result.modelo ?? geminiStatus?.modelo ?? null,
        usoHoje: usage,
        limiteDia: limit,
        ultimoResultado: result.chamadaReal === false
          ? geminiStatus?.ultimoResultado ?? null
          : { quando: when, ok: result.ok, motivo: result.motivo ?? null },
        verificadoEm: when
      };
      geminiStatusUnavailable = false;
      geminiTestMessage = result.chamadaReal === false
        ? `Teste não enviado: ${result.motivo ?? 'cota diária esgotada'}.`
        : result.ok ? 'Teste concluído: Gemini respondeu.' : result.motivo ?? 'O teste do Gemini falhou.';
    } catch (error) {
      geminiTestMessage = error instanceof Error ? error.message : 'Não foi possível testar o Gemini.';
    } finally {
      geminiTestBusy = false;
    }
  }

  function formatGeminiStatusDate(value: string | undefined) {
    if (!value || !Number.isFinite(Date.parse(value))) return 'Ainda não verificado';
    return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));
  }

  function openAiSiteMovement(item: InventoryItem, intent: 'retirar' | 'entrada', quantity = 1) {
    openItemDetails(item);
    movementType = intent === 'retirar' ? 'withdrawal' : 'entry';
    movementQuantity = quantity;
    movementReason = '';
    pendingMovementKey = '';
    pendingMovementFingerprint = '';
  }

  function getPacificDate(date: Date) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(date);
    const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? '';
    return `${part('year')}-${part('month')}-${part('day')}`;
  }

  function nextPacificMidnight() {
    const now = new Date();
    const [year, month, day] = getPacificDate(now).split('-').map(Number);
    const nextDayUtc = new Date(Date.UTC(year, month - 1, day + 1));
    const utcMidnight = Date.UTC(nextDayUtc.getUTCFullYear(), nextDayUtc.getUTCMonth(), nextDayUtc.getUTCDate());
    const getOffsetMinutes = (date: Date) => {
      const zone = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', timeZoneName: 'shortOffset' })
        .formatToParts(date).find((part) => part.type === 'timeZoneName')?.value ?? 'GMT+0';
      const match = zone.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
      if (!match) return 0;
      const minutes = Number(match[2]) * 60 + Number(match[3] ?? 0);
      return (match[1] === '+' ? 1 : -1) * minutes;
    };
    let target = utcMidnight - getOffsetMinutes(now) * 60_000;
    target = utcMidnight - getOffsetMinutes(new Date(target)) * 60_000;
    return target;
  }

  function disableWarehouseAi(reason: NonNullable<AlmoxAiSearchResult['fallbackReason']>) {
    if (reason === 'provider_busy' || reason === 'timeout') {
      warehouseAiDisabledReason = null;
      warehouseAiCooldownUntil = 0;
      if (warehouseAiCooldownTimer) clearTimeout(warehouseAiCooldownTimer);
      warehouseAiCooldownTimer = null;
      return;
    }
    warehouseAiDisabledReason = reason;
    const delay = reason === 'rate_limit'
      ? 60_000
      : reason === 'quota' || reason === 'disabled'
        ? Math.max(1_000, nextPacificMidnight() - Date.now())
        : 10 * 60_000;
    warehouseAiCooldownUntil = Date.now() + delay;
    if (warehouseAiCooldownTimer) clearTimeout(warehouseAiCooldownTimer);
    warehouseAiCooldownTimer = setTimeout(() => {
      warehouseAiCooldownUntil = 0;
      warehouseAiDisabledReason = null;
      warehouseAiCooldownTimer = null;
    }, delay);
  }

  async function loadMoreWarehouseResults() {
    const term = search.trim();
    if (!term || !warehouseSearch || warehouseLoadingMore ||
        warehouseSearch.itens.length >= warehouseSearch.totalEncontrados) return;
    warehouseMoreAbortController?.abort();
    const controller = new AbortController();
    warehouseMoreAbortController = controller;
    warehouseLoadingMore = true;
    try {
      const pageResult = await searchAlmoxarifado(term, controller.signal, warehouseSearch.itens.length);
      if (controller.signal.aborted || search.trim() !== term || !warehouseSearch) return;
      warehouseSearch = { ...pageResult, itens: [...warehouseSearch.itens, ...pageResult.itens] };
    } catch (error) {
      if (!controller.signal.aborted && search.trim() === term) {
        warehouseError = error instanceof Error ? error.message : 'Não foi possível carregar mais itens.';
      }
    } finally {
      if (!controller.signal.aborted) warehouseLoadingMore = false;
      if (warehouseMoreAbortController === controller) warehouseMoreAbortController = null;
    }
  }

  async function requestWarehouseAi(term = search.trim()) {
    if (!term || term.length > 200 || warehouseAiCooldownUntil > Date.now()) return;
    warehouseAiAbortController?.abort();
    const controller = new AbortController();
    warehouseAiAbortController = controller;
    warehouseAiLoading = true;
    try {
      const result = await searchAlmoxarifadoWithAi(term, controller.signal);
      if (controller.signal.aborted || search.trim() !== term) return;
      warehouseAiSearch = result;
      if (result.mode === 'fallback' && result.fallbackReason) {
        disableWarehouseAi(result.fallbackReason);
        return;
      }

      if (result.mode !== 'ai') return;
      const isAction = result.intencao === 'retirar' || result.intencao === 'entrada';
      const siteResults = result.resultados?.filter((item) => item.fonte === 'site') ?? [];
      const itemsToLoad = siteResults.filter((item) =>
        !findSiteInventoryItem(item.id) && (item.fotos.length > 0 || (isAction && result.permitido === true))
      );
      await Promise.all(itemsToLoad.map(async (item) => {
        try {
          const loaded = await loadActiveItem(item.id);
          if (loaded) aiSiteItems = { ...aiSiteItems, [loaded.id]: loaded };
        } catch (error) {
          console.error('Could not load a site search result:', { itemId: item.id, error });
          warehouseAiNotice = 'Alguns produtos não puderam ser carregados para exibir fotos ou movimentações.';
        }
      }));
      if (controller.signal.aborted || search.trim() !== term ||
          (result.intencao !== 'retirar' && result.intencao !== 'entrada') ||
          result.resultados?.length !== 1) return;
      if (result.permitido !== true) {
        warehouseAiNotice = 'Você não tem permissão para esta operação';
        return;
      }
      const item = result.resultados[0];
      if (!item) return;
      if (warehouseSearch) warehouseSearch = { ...warehouseSearch, dataExportacao: result.dataExportacao ?? null };
      else warehouseSearch = {
        dataExportacao: result.dataExportacao ?? null,
        avisos: result.avisos ?? [],
        itens: [],
        totalItens: 0,
        totalEncontrados: 0,
        termosUsados: [],
        termosNaoEncontrados: [],
        sugestoes: [],
        offset: 0,
        limite: 40,
        mensagemSemResultado: null
      };
      if (item.fonte === 'almox') {
        openAlmoxMovement(item.item, item.nome, result.intencao === 'retirar' ? 'retirada' : 'entrada', result.quantidadeSugerida ?? 1);
      } else {
        let siteItem: InventoryItem | null | undefined = findSiteInventoryItem(item.id);
        if (!siteItem) {
          try {
            siteItem = await loadActiveItem(item.id);
          } catch (error) {
            console.error('Could not load the selected site item:', error);
            warehouseAiNotice = 'Não foi possível abrir o produto para movimentação.';
            return;
          }
        }
        if (controller.signal.aborted || search.trim() !== term) return;
        if (!siteItem) {
          warehouseAiNotice = 'Atualize a busca para abrir a movimentação deste item.';
          return;
        }
        openAiSiteMovement(siteItem, result.intencao, result.quantidadeSugerida ?? 1);
      }
    } catch (error) {
      if (!controller.signal.aborted && search.trim() === term) {
        console.error('AI warehouse request failed:', error);
        warehouseAiSearch = { mode: 'fallback', fallbackReason: 'provider_error' };
        disableWarehouseAi('provider_error');
      }
    } finally {
      if (warehouseAiAbortController === controller) {
        warehouseAiLoading = false;
        warehouseAiAbortController = null;
      }
    }
  }

  async function checkMaintenanceHistoryAiAvailability() {
    try {
      const status = await getGeminiStatus();
      maintenanceHistoryAiEnabled = status.estado === 'ativo' || status.estado === 'atencao';
    } catch (error) {
      console.warn('Could not check AI availability for history summaries:', error);
      maintenanceHistoryAiEnabled = false;
    }
  }

  function openMaintenanceHistory() {
    maintenanceHistoryOpen = true;
    maintenanceHistorySearch = '';
    maintenanceHistoryResult = null;
    maintenanceHistoryError = '';
    maintenanceHistoryVisibleLimit = 20;
    maintenanceHistorySummary = '';
    maintenanceHistorySummaryError = '';
    maintenanceHistoryAiEnabled = false;
    void checkMaintenanceHistoryAiAvailability();
  }

  function scheduleMaintenanceHistorySearch() {
    if (maintenanceHistoryDebounceTimer) clearTimeout(maintenanceHistoryDebounceTimer);
    maintenanceHistoryDebounceTimer = null;
    maintenanceHistoryAbortController?.abort();
    maintenanceHistoryAbortController = null;
    maintenanceHistorySummaryAbortController?.abort();
    maintenanceHistoryLoading = false;
    maintenanceHistorySummaryLoading = false;
    maintenanceHistoryResult = null;
    maintenanceHistoryError = '';
    maintenanceHistorySummary = '';
    maintenanceHistorySummaryError = '';
    maintenanceHistoryVisibleLimit = 20;

    const term = maintenanceHistorySearch.trim();
    if (!term) return;
    maintenanceHistoryLoading = true;
    maintenanceHistoryDebounceTimer = setTimeout(() => {
      maintenanceHistoryDebounceTimer = null;
      void requestMaintenanceHistory(term);
    }, 300);
  }

  async function requestMaintenanceHistory(term = maintenanceHistorySearch.trim()) {
    if (maintenanceHistoryDebounceTimer) clearTimeout(maintenanceHistoryDebounceTimer);
    maintenanceHistoryDebounceTimer = null;
    if (term.length > 200) return;
    maintenanceHistoryAbortController?.abort();
    const controller = new AbortController();
    maintenanceHistoryAbortController = controller;
    maintenanceHistoryLoading = true;
    maintenanceHistoryError = '';
    try {
      const result = await buscarHistoricoPeca(term, controller.signal);
      if (!controller.signal.aborted) {
        maintenanceHistoryResult = result;
        maintenanceHistoryVisibleLimit = 20;
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        maintenanceHistoryError = error instanceof Error
          ? error.message
          : 'Não foi possível consultar o histórico.';
      }
    } finally {
      if (maintenanceHistoryAbortController === controller) {
        maintenanceHistoryLoading = false;
        maintenanceHistoryAbortController = null;
      }
    }
  }

  async function summarizeMaintenanceHistory() {
    const result = maintenanceHistoryResult;
    if (!result?.registros.length || !maintenanceHistoryAiEnabled) return;
    maintenanceHistorySummaryAbortController?.abort();
    const controller = new AbortController();
    maintenanceHistorySummaryAbortController = controller;
    maintenanceHistorySummaryLoading = true;
    maintenanceHistorySummaryError = '';
    maintenanceHistorySummary = '';
    try {
      const summary = await resumirHistoricoPeca(
        maintenanceHistorySearch.trim(),
        result.registros.slice(0, 20),
        controller.signal
      );
      if (controller.signal.aborted) return;
      if (summary.fallbackReason) {
        maintenanceHistorySummaryError = summary.message ?? 'A IA não conseguiu resumir o histórico agora.';
      } else {
        maintenanceHistorySummary = summary.resposta ?? '';
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        maintenanceHistorySummaryError = error instanceof Error
          ? error.message
          : 'Não foi possível resumir o histórico.';
      }
    } finally {
      if (maintenanceHistorySummaryAbortController === controller) {
        maintenanceHistorySummaryLoading = false;
        maintenanceHistorySummaryAbortController = null;
      }
    }
  }

  function handleMaintenanceHistoryEnter(event: KeyboardEvent) {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    void requestMaintenanceHistory();
  }

  function handleWarehouseAiEnter(event: KeyboardEvent) {
    if (event.key !== 'Enter' || !search.trim() || warehouseAiCooldownUntil > Date.now()) return;
    event.preventDefault();
    if (warehouseAiDebounceTimer) clearTimeout(warehouseAiDebounceTimer);
    warehouseAiDebounceTimer = null;
    void requestWarehouseAi(search.trim());
  }

  function closeAlmoxMovement() {
    if (!almoxMovementBusy) almoxMovementCard = null;
  }

  function isAlmoxFactDateBeforeExport() {
    const exportDate = warehouseSearch?.dataExportacao;
    const factDate = new Date(almoxMovementDate);
    return Boolean(exportDate && Number.isFinite(factDate.getTime()) && factDate < new Date(exportDate));
  }

  function predictedAlmoxQuantity() {
    if (!almoxMovementCard) return 0;
    if (isAlmoxFactDateBeforeExport()) return almoxMovementCard.item.quantidadeAtual;
    const delta = almoxMovementCard.tipo === 'entrada' ? almoxMovementQuantity : -almoxMovementQuantity;
    return Math.round((almoxMovementCard.item.quantidadeAtual + delta) * 1000) / 1000;
  }

  function updateWarehouseQuantity(codigo: string, quantidadeAtual: number) {
    if (warehouseSearch) {
      warehouseSearch = {
        ...warehouseSearch,
        itens: warehouseSearch.itens.map((item) => item.codigo === codigo && item.quantidadeExportada !== null
          ? {
              ...item,
              quantidadeAtual,
              variacao: Math.round((quantidadeAtual - item.quantidadeExportada) * 1000) / 1000
            }
          : item)
      };
    }
    if (warehouseAiSearch?.mode === 'ai' && warehouseAiSearch.resultados) {
      warehouseAiSearch = {
        ...warehouseAiSearch,
        resultados: warehouseAiSearch.resultados.map((result) => {
          if (result.codigo !== codigo) return result;
          if (result.fonte === 'almox') {
            return {
              ...result,
              quantidade: quantidadeAtual,
              situacao: quantidadeAtual === 0 ? 'Zerado' as const : quantidadeAtual < 0 ? 'Negativo' as const : 'Disponível' as const,
              item: {
                ...result.item,
                quantidadeAtual,
                variacao: Math.round((quantidadeAtual - result.item.quantidadeExportada) * 1000) / 1000
              }
            };
          }
          const siteItem = findSiteInventoryItem(result.id);
          const situation = quantidadeAtual < 0 ? 'Negativo' as const :
            quantidadeAtual === 0 ? 'Zerado' as const :
              siteItem && quantidadeAtual <= siteItem.minimumStock ? 'Baixo' as const : 'Disponível' as const;
          return { ...result, quantidade: quantidadeAtual, situacao: situation };
        })
      };
    }
  }

  async function submitAlmoxMovement(event: SubmitEvent) {
    event.preventDefault();
    const card = almoxMovementCard;
    if (!card || almoxMovementBusy) return;

    const factDate = new Date(almoxMovementDate);
    if (!Number.isFinite(factDate.getTime())) {
      almoxMovementError = 'Informe uma data e hora válidas.';
      return;
    }

    almoxMovementBusy = true;
    almoxMovementError = '';
    try {
      const result = await recordAlmoxMovement({
        codigo: card.item.codigo,
        tipo: card.tipo,
        quantidade: almoxMovementQuantity,
        motivo: almoxMovementReason,
        dataDoFato: factDate.toISOString(),
        chave: card.chave,
        confirmarNegativo: almoxConfirmedNegative,
        confirmarDataAntiga: almoxConfirmedOldDate
      });

      if (result.precisaConfirmarDataAntiga) {
        almoxConfirmedOldDate = true;
        almoxMovementConfirmation = 'oldDate';
        almoxMovementError = 'A data tem mais de 30 dias. Confirmar?';
        return;
      }
      if (result.precisaConfirmarNegativo) {
        almoxConfirmedNegative = true;
        almoxMovementConfirmation = 'negative';
        almoxMovementError = `Isso deixa o saldo negativo em ${formatWarehouseQuantity(result.quantidadePrevista ?? predictedAlmoxQuantity())}. Confirmar mesmo assim?`;
        return;
      }
      if (typeof result.quantidadeAtual !== 'number') {
        throw new Error('A resposta do servidor não informou a quantidade atual.');
      }

      updateWarehouseQuantity(card.item.codigo, result.quantidadeAtual);
      successMessage = result.duplicado
        ? 'Esta operação já estava registrada. Nada foi alterado.'
        : `Registrado. Quantidade atual: ${formatWarehouseQuantity(result.quantidadeAtual)}.`;
      almoxMovementCard = null;
    } catch (error) {
      almoxMovementError = error instanceof AlmoxApiError
        ? error.message
        : 'Não foi possível confirmar. Tocar de novo para tentar outra vez';
    } finally {
      almoxMovementBusy = false;
    }
  }

  async function loadAdminData() {
    try {
      const [nextItems, nextEmployees, nextMovements, summary] = await Promise.all([loadAllAdminItems(), loadEmployees(), listMovements(), getDashboardSummary()]);
      adminItems = nextItems;
      employees = nextEmployees;
      movements = nextMovements.movements;
      reversedMovementIds = nextMovements.reversedMovementIds;
      movementCursor = nextMovements.cursor;
      hasMoreMovements = nextMovements.movements.length === 100;
      dashboardSummary = summary.data;
      itemDisplayLimit = 40;
      adminSearchResults = search.trim() ? filterItems(adminItems, search) : [...adminItems];
      items = search.trim()
        ? filterItems(adminItems.filter((item) => item.active), search)
        : adminItems.filter((item) => item.active);
      hasMoreItems = items.length > itemDisplayLimit;
    } catch (error) {
      showError(error);
    }
  }

  async function loadEmployeesPage() {
    try { employees = await loadEmployees(); } catch (error) { showError(error); }
  }

  async function loadMovementPage() {
    movementCursor = undefined;
    try {
      const result = await listMovements();
      movements = result.movements;
      reversedMovementIds = result.reversedMovementIds;
      movementCursor = result.cursor;
      hasMoreMovements = result.movements.length === 100;
    } catch (error) { showError(error); }
  }

  async function loadMoreMovements() {
    if (!movementCursor || loadingMoreMovements) return;
    loadingMoreMovements = true;
    try {
      const result = await listMovements(undefined, movementCursor);
      movements = [...movements, ...result.movements];
      reversedMovementIds = [...new Set([...reversedMovementIds, ...result.reversedMovementIds])];
      movementCursor = result.cursor;
      hasMoreMovements = result.movements.length === 100;
    } catch (error) { showError(error); }
    finally { loadingMoreMovements = false; }
  }

  async function undoHistoryMovement(movement: StockMovement) {
    if (!canUndoMovement(movement) || reversedMovementIds.includes(movement.id) || undoingMovementId) return;
    const action = movement.movementType === 'entry'
      ? `retirar ${movement.quantity} unidade(s) adicionada(s)`
      : movement.movementType === 'withdrawal'
        ? `devolver ${movement.quantity} unidade(s) retirada(s)`
        : movement.movementType === 'item_created'
          ? 'remover o item cadastrado (somente se ele não tiver sido alterado)'
          : 'restaurar o item excluído';
    if (!window.confirm(`Reverter esta ação e ${action}? O estorno ficará registrado no histórico.`)) return;
    undoingMovementId = movement.id;
    clearMessages();
    try {
      await undoMovement(movement.id);
      successMessage = 'Ação revertida. O estorno foi registrado no histórico.';
      await loadAdminData();
    } catch (error) {
      showError(error);
    } finally {
      undoingMovementId = '';
    }
  }

  async function submitEmployeeAccess(event: SubmitEvent) {
    event.preventDefault();
    busy = true;
    clearMessages();
    try {
      await signInEmployee(matricula.trim(), employeePassword);
      matricula = '';
      employeePassword = '';
    } catch (error) { showError(error); }
    finally { busy = false; }
  }

  async function submitAdminAccess(event: SubmitEvent) {
    event.preventDefault();
    busy = true;
    clearMessages();
    try { await signInAdmin(email.trim(), password); }
    catch (error) { showError(error); }
    finally { busy = false; }
  }

  async function resetAdminPassword() {
    if (!email.trim()) { errorMessage = 'Informe o e-mail administrativo para recuperar a senha.'; return; }
    busy = true;
    try { await passwordReset(email.trim()); successMessage = 'Enviamos as instruções de recuperação para o e-mail.'; }
    catch (error) { showError(error); }
    finally { busy = false; }
  }

  async function logout() {
    await signOutUser();
    selectedItem = null;
    page = 'overview';
    clearMessages();
  }

  async function submitMovement(event: SubmitEvent) {
    event.preventDefault();
    if (!selectedItem || movementQuantity <= 0) return;
    if (movementType === 'withdrawal' && movementQuantity > selectedItem.quantity) {
      errorMessage = 'Não há quantidade suficiente para essa retirada.';
      return;
    }
    busy = true;
    clearMessages();
    try {
      const fingerprint = JSON.stringify([selectedItem.id, movementType, movementQuantity, movementReason.trim()]);
      if (fingerprint !== pendingMovementFingerprint) {
        pendingMovementFingerprint = fingerprint;
        pendingMovementKey = crypto.randomUUID();
      }
      const result = await recordMovement({
        itemId: selectedItem.id, movementType, quantity: movementQuantity,
        reason: movementReason.trim(), idempotencyKey: pendingMovementKey
      });
      pendingMovementKey = '';
      pendingMovementFingerprint = '';
      successMessage = movementType === 'entry' ? 'Entrada registrada.' : 'Retirada registrada.';
      movementQuantity = 1;
      movementReason = '';
      await refreshItems();
      selectedItem = { ...selectedItem, quantity: result.data.quantityAfter };
      const refreshedItem = items.find((item) => item.id === selectedItem?.id);
      if (refreshedItem) selectedItem = refreshedItem;
      if (userRole === 'admin') await loadMovementPage();
    } catch (error) { showError(error); }
    finally { busy = false; }
  }

  function openNewItem() {
    itemDraft = emptyItem();
    itemDraftId = crypto.randomUUID();
    itemIsEditing = false;
    chosenImages = [];
    itemDialog = true;
    void refreshAiCadastroStatus();
  }

  function openEditItem(item: InventoryItem) {
    itemDraft = {
      name: item.name, code: item.code, description: item.description, category: item.category,
      itemType: item.itemType, trackingMode: item.trackingMode, unit: item.unit, quantity: item.quantity,
      minimumStock: item.minimumStock, rackNumber: item.rackNumber, shelfNumber: item.shelfNumber,
      locationNote: item.locationNote, imageUrl: item.imageUrl,
      imageUrls: item.imageUrls?.length ? [...item.imageUrls] : item.imageUrl ? [item.imageUrl] : [],
      imageObjectKeys: item.imageObjectKeys?.length === (item.imageUrls?.length ?? 0)
        ? [...item.imageObjectKeys]
        : (item.imageUrls?.length ? item.imageUrls : item.imageUrl ? [item.imageUrl] : []).map(() => ''),
      imageObjectKey: item.imageObjectKey,
      customFields: item.customFields.map((field) => ({ ...field })), active: item.active
    };
    itemDraftId = item.id;
    itemIsEditing = true;
    chosenImages = [];
    selectedImageIndex = 0;
    selectedItem = null;
    itemDialog = true;
    void refreshAiCadastroStatus();
  }

  async function refreshAiCadastroStatus() {
    aiCadastroStatus = 'checking';
    aiCadastroError = '';
    try {
      const status = await getAiCadastroStatus();
      aiCadastroStatus = status.ativo ? 'enabled' : 'disabled';
    } catch (error) {
      aiCadastroStatus = 'error';
      aiCadastroError = error instanceof Error ? error.message : 'Não foi possível verificar a disponibilidade da IA.';
    }
  }

  function openAiCadastroPicker() {
    const savedImages = itemDraft.imageUrls.length ? itemDraft.imageUrls : itemDraft.imageUrl ? [itemDraft.imageUrl] : [];
    aiImageChoices = [
      ...savedImages.map((source, index) => ({
        label: `Imagem salva ${index + 1}`,
        source,
        preview: source,
        objectKey: itemDraft.imageObjectKeys[index] || storedImageObjectKey(source, itemDraftId) || undefined
      })),
      ...chosenImages.map((source, index) => ({
        label: source.name || `Imagem selecionada ${index + 1}`,
        source,
        preview: URL.createObjectURL(source)
      }))
    ];
    aiSelectedImageIndex = 0;
    aiCadastroStage = 'picker';
    aiSuggestions = [];
    aiSuggestedDescription = '';
    aiCadastroWarnings = [];
    aiImageBase64 = '';
    aiChatInput = '';
    aiChatMessages = [];
    aiCadastroError = '';
    aiCadastroPickerOpen = true;
  }

  function storedImageObjectKey(source: string, itemId: string) {
    try {
      const path = new URL(source).pathname.split('/').filter(Boolean);
      const itemsIndex = path.lastIndexOf('items');
      if (itemsIndex < 0) return null;
      const objectKey = path.slice(itemsIndex).map(decodeURIComponent).join('/');
      return objectKey.startsWith(`items/${itemId}/`) &&
        /^items\/[A-Za-z0-9_-]{1,128}\/[0-9a-f-]{36}\.webp$/i.test(objectKey)
        ? objectKey
        : null;
    } catch {
      return null;
    }
  }

  function closeAiCadastroPicker() {
    for (const choice of aiImageChoices) {
      if (choice.preview.startsWith('blob:')) URL.revokeObjectURL(choice.preview);
    }
    aiImageChoices = [];
    aiImageBase64 = '';
    aiChatInput = '';
    aiChatMessages = [];
    aiCadastroPickerOpen = false;
    aiCadastroBusy = false;
  }

  async function webpForAi(source: string | File, objectKey?: string) {
    const imageBlob = source instanceof File
      ? source
      : objectKey
        ? await getStoredImageForAi(objectKey)
      : await fetch(source).then((response) => {
        if (!response.ok) throw new Error('Não foi possível carregar a imagem.');
        return response.blob();
      });
    const bitmap = await createImageBitmap(imageBlob);
    try {
      let width = Math.min(bitmap.width, 1600);
      let height = Math.max(1, Math.round(bitmap.height * width / bitmap.width));
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Não foi possível preparar a imagem.');
      let quality = 0.8;
      const sizeLimit = 800 * 1024;
      while (true) {
        canvas.width = width;
        canvas.height = height;
        context.clearRect(0, 0, width, height);
        context.drawImage(bitmap, 0, 0, width, height);
        const compressed = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Não foi possível comprimir a imagem.')), 'image/webp', quality);
        });
        if (compressed.type !== 'image/webp') throw new Error('O navegador não conseguiu gerar WebP.');
        if (compressed.size <= sizeLimit) return compressed;
        if (quality > 0.5) {
          quality = Math.max(0.5, Math.round((quality - 0.1) * 10) / 10);
        } else {
          const scale = Math.min(0.9, Math.sqrt(sizeLimit / compressed.size) * 0.9);
          const nextWidth = Math.max(1, Math.floor(width * scale));
          const nextHeight = Math.max(1, Math.floor(height * scale));
          if (nextWidth === width && nextHeight === height) {
            throw new Error('A imagem não pôde ser reduzida para o limite de envio.');
          }
          width = nextWidth;
          height = nextHeight;
        }
      }
    } finally {
      bitmap.close();
    }
  }

  async function startAiCadastro() {
    const choice = aiImageChoices[aiSelectedImageIndex];
    if (!choice || aiCadastroStatus !== 'enabled' || aiCadastroBusy) return;
    aiCadastroBusy = true;
    aiCadastroError = '';
    try {
      const compressed = await webpForAi(choice.source, choice.objectKey);
      const bytes = new Uint8Array(await compressed.arrayBuffer());
      let binary = '';
      for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
      }
      aiImageBase64 = btoa(binary);
      const result = await completeItemWithAi({
        imageBase64: aiImageBase64,
        name: itemDraft.name.slice(0, 200),
        category: itemDraft.category.slice(0, 200)
      });
      if (result.mode === 'fallback') {
        aiCadastroError = result.message ?? (result.fallbackReason === 'disabled'
          ? 'Recurso desligado.'
          : result.fallbackReason === 'quota'
            ? 'Limite diário atingido.'
            : 'IA ocupada, tente em instantes.');
        return;
      }
      const suggestions = (result.campos ?? []).filter((field) => field.confianca >= 0.6);
      if (!suggestions.length && !result.descricao) {
        aiCadastroError = 'Não foi possível ler a imagem.';
        return;
      }
      aiSuggestions = suggestions.map((field) => ({ ...field, selected: true }));
      aiSuggestedDescription = result.descricao ?? '';
      aiCadastroWarnings = result.avisos ?? [];
      aiCadastroStage = 'results';
    } catch (error) {
      console.error('AI item completion failed:', error);
      aiCadastroError = error instanceof Error && error.message.includes('IA')
        ? 'IA ocupada, tente em instantes.'
        : 'Não foi possível ler a imagem.';
    } finally {
      aiCadastroBusy = false;
    }
  }

  async function refineAiCadastro(event: SubmitEvent) {
    event.preventDefault();
    const message = aiChatInput.trim();
    if (!message || !aiImageBase64 || aiCadastroBusy) return;
    aiCadastroBusy = true;
    aiCadastroError = '';
    try {
      const result = await completeItemWithAi({
        imageBase64: aiImageBase64,
        name: itemDraft.name.slice(0, 200),
        category: itemDraft.category.slice(0, 200),
        chat: {
          message,
          history: aiChatMessages.slice(-10),
          previousResult: {
            campos: aiSuggestions.map(({ rotulo, valor, evidencia, confianca }) => ({
              rotulo, valor, evidencia, confianca
            })),
            descricao: aiSuggestedDescription || null,
            avisos: aiCadastroWarnings
          }
        }
      });
      if (result.mode === 'fallback') {
        aiCadastroError = result.message ?? (result.fallbackReason === 'quota'
          ? 'Limite diário atingido.'
          : 'IA ocupada, tente em instantes.');
        return;
      }
      const suggestions = (result.campos ?? []).filter((field) => field.confianca >= 0.6);
      if (!suggestions.length && !result.descricao) {
        aiCadastroError = 'A IA não encontrou campos para esse formato. Tente reformular o pedido.';
        return;
      }
      aiSuggestions = suggestions.map((field) => ({ ...field, selected: true }));
      aiSuggestedDescription = result.descricao ?? '';
      aiCadastroWarnings = result.avisos ?? [];
      aiChatMessages = [
        ...aiChatMessages.slice(-18),
        { role: 'user', content: message },
        { role: 'assistant', content: 'Atualizei as sugestões acima conforme seu pedido.' }
      ];
      aiChatInput = '';
    } catch (error) {
      console.error('AI item completion refinement failed:', error);
      aiCadastroError = error instanceof Error ? error.message : 'Não foi possível ajustar as sugestões.';
    } finally {
      aiCadastroBusy = false;
    }
  }

  function applyAiCadastroSuggestions() {
    if (!itemDraft.description.trim() && aiSuggestedDescription) {
      itemDraft.description = aiSuggestedDescription.slice(0, 500);
    }
    let remaining = 30 - itemDraft.customFields.length;
    for (const suggestion of aiSuggestions.filter((field) => field.selected)) {
      const label = suggestion.rotulo.trim().slice(0, 60);
      const value = suggestion.valor.trim().slice(0, 250);
      if (!label || !value) continue;
      const existing = itemDraft.customFields.find((field) => normalize(field.label) === normalize(label));
      if (existing) {
        if (!existing.value.trim()) existing.value = value;
        else if (existing.value.trim() !== value &&
          window.confirm(`O campo "${existing.label}" já tem o valor "${existing.value}". Deseja substituir por "${value}"?`)) {
          existing.value = value;
        }
        continue;
      }
      if (remaining <= 0) {
        aiCadastroError = 'Limite de 30 informações adicionais por item. Algumas sugestões não foram aplicadas.';
        break;
      }
      itemDraft.customFields = [...itemDraft.customFields, { id: crypto.randomUUID(), label, value }];
      remaining--;
    }
    if (!aiCadastroError) closeAiCadastroPicker();
  }

  async function reindexSearch() {
    if (userRole !== 'admin' || aiReindexBusy) return;
    aiReindexBusy = true;
    aiReindexProgress = { completed: 0, total: 0 };
    clearMessages();
    try {
      const result = await reindexMissingSearchText((completed, total) => {
        aiReindexProgress = { completed, total };
      });
      adminItems = await loadAllAdminItems();
      adminSearchResults = search.trim() ? filterItems(adminItems, search) : [...adminItems];
      successMessage = `Busca reindexada: ${result.updated} item(ns) atualizado(s).`;
    } catch (error) {
      showError(error);
    } finally {
      aiReindexBusy = false;
    }
  }

  function openItemDetails(item: InventoryItem) {
    selectedItem = item;
    selectedImageIndex = 0;
    clearMessages();
    window.history.pushState({ inventoryItemId: item.id }, '', `#item-${encodeURIComponent(item.id)}`);
  }

  async function openAiSiteDetails(itemId: string) {
    let item: InventoryItem | null | undefined = findSiteInventoryItem(itemId);
    if (!item) {
      try {
        item = await loadActiveItem(itemId);
      } catch (error) {
        console.error('Could not load the site search result:', { itemId, error });
        warehouseAiNotice = 'Não foi possível carregar os detalhes deste produto.';
        return;
      }
    }
    if (!item) {
      warehouseAiNotice = 'Este produto não está mais ativo no estoque.';
      return;
    }
    openItemDetails(item);
  }

  function handleBrowserBack(event: PopStateEvent) {
    if (event.state?.imageZoom && selectedItem) {
      imageZoom = true;
      return;
    }
    imageZoom = false;
    imageZoomScale = 1;
    const itemId = event.state?.inventoryItemId;
    if (typeof itemId === 'string') {
      selectedItem = [...items, ...adminItems].find((item) => item.id === itemId) ?? null;
      return;
    }
    selectedItem = null;
  }

  function openImageZoom() {
    if (!selectedItem || !itemImages(selectedItem).length) return;
    imageZoomScale = 1;
    imageZoom = true;
    window.history.pushState({ imageZoom: true }, '', `${window.location.pathname}${window.location.search}#zoom`);
  }

  function closeImageZoom() {
    if (imageZoom) window.history.back();
  }

  function changeZoom(amount: number) {
    imageZoomScale = Math.min(4, Math.max(1, imageZoomScale + amount));
  }

  function addCustomField() {
    if (itemDraft.customFields.length >= 30) { errorMessage = 'Limite de 30 informações adicionais por item.'; return; }
    itemDraft.customFields = [...itemDraft.customFields, { id: crypto.randomUUID(), label: '', value: '' }];
  }

  async function submitItem(event: SubmitEvent) {
    event.preventDefault();
    clearMessages();
    if (itemDraft.customFields.some((field) => !field.label.trim() || !field.value.trim())) {
      errorMessage = 'Preencha o nome e o valor de cada informação adicional ou remova o campo vazio.';
      return;
    }
    busy = true;
    const previousObjectKeys = [...itemDraft.imageObjectKeys];
    const uploadedObjectKeys: string[] = [];
    let itemSaved = false;
    try {
      if (itemDraft.imageUrls.length + chosenImages.length > 6) {
        throw new Error('Cada item pode ter até 6 imagens.');
      }
      const savedImageUrls = [...itemDraft.imageUrls];
      const savedObjectKeys = [...itemDraft.imageObjectKeys];
      for (let index = 0; index < savedImageUrls.length; index++) {
        if (savedImageUrls[index].startsWith('data:image/')) {
          const uploaded = await uploadLegacyImage(savedImageUrls[index], itemDraftId);
          savedImageUrls[index] = uploaded.imageUrl;
          savedObjectKeys[index] = uploaded.imageObjectKey;
          uploadedObjectKeys.push(uploaded.imageObjectKey);
        }
      }
      const newImages: string[] = [];
      const newImageObjectKeys: string[] = [];
      for (const image of chosenImages) {
        const uploaded = await uploadOptimizedImage(image, itemDraftId);
        newImages.push(uploaded.imageUrl);
        newImageObjectKeys.push(uploaded.imageObjectKey);
        uploadedObjectKeys.push(uploaded.imageObjectKey);
      }
      itemDraft.imageUrls = [...savedImageUrls, ...newImages];
      itemDraft.imageObjectKeys = [...savedObjectKeys, ...newImageObjectKeys];
      await saveItem({ ...itemDraft, itemId: itemDraftId, isUpdate: itemIsEditing });
      itemSaved = true;
      itemDialog = false;
      successMessage = itemIsEditing ? 'Alterações do item salvas.' : 'Peça cadastrada com sucesso.';
      if (userRole === 'admin') await loadAdminData();
      else {
        search = '';
        await refreshItems('');
      }
      const removedObjectKeys = previousObjectKeys.filter((key) => key && !itemDraft.imageObjectKeys.includes(key));
      await deleteStoredImages(removedObjectKeys);
    } catch (error) {
      if (!itemSaved && uploadedObjectKeys.length) {
        try {
          await deleteStoredImages(uploadedObjectKeys);
        } catch {
          showError(new Error('Não foi possível salvar o item nem limpar as imagens temporárias do R2.'));
          return;
        }
      }
      if (itemSaved) successMessage = '';
      showError(itemSaved
        ? new Error(`O item foi salvo, mas não foi possível limpar as imagens removidas do R2: ${error instanceof Error ? error.message : 'erro desconhecido'}`)
        : error);
    }
    finally { busy = false; }
  }

  function removeItemImage(index: number) {
    itemDraft.imageUrls = itemDraft.imageUrls.filter((_, imageIndex) => imageIndex !== index);
    itemDraft.imageObjectKeys = itemDraft.imageObjectKeys.filter((_, imageIndex) => imageIndex !== index);
  }

  function removeChosenImage(index: number) {
    chosenImages = chosenImages.filter((_, imageIndex) => imageIndex !== index);
  }

  async function removeItem(item: InventoryItem) {
    if (!window.confirm(`Excluir "${item.name}"? O histórico e as imagens deste item também serão removidos.`)) return;
    busy = true;
    clearMessages();
    try {
      const objectKeys = [...new Set([
        ...(item.imageObjectKeys ?? []),
        item.imageObjectKey,
        ...itemImages(item).map((imageUrl) => storedImageObjectKey(imageUrl, item.id) ?? '')
      ].filter((key): key is string => typeof key === 'string' && key.length > 0))];
      for (let offset = 0; offset < objectKeys.length; offset += 6) {
        await deleteStoredImages(objectKeys.slice(offset, offset + 6));
      }
      await deleteItem(item.id);
      if (selectedItem?.id === item.id) selectedItem = null;
      successMessage = 'Peça excluída.';
    } catch (error) { showError(error); }
    finally {
      if (userRole === 'admin') await loadAdminData();
      else await refreshItems('');
      busy = false;
    }
  }

  function openNewEmployee() {
    employeeDraft = { name: '', matricula: '', password: '', active: true, canAdd: true, canWithdraw: true, accessStart: '', accessEnd: '' };
    employeeDraftId = '';
    employeeNeedsAccount = true;
    employeeDialog = true;
  }

  function openEditEmployee(person: Employee) {
    employeeDraft = { name: person.name, matricula: person.matricula, password: '', active: person.active, canAdd: person.canAdd, canWithdraw: person.canWithdraw, accessStart: person.accessStart ?? '', accessEnd: person.accessEnd ?? '' };
    employeeDraftId = person.id;
    const expectedEmail = `${person.matricula.toLowerCase()}@staff.estoquearmazem.invalid`;
    employeeNeedsAccount = person.loginEmail !== expectedEmail;
    employeeDialog = true;
  }

  async function submitEmployee(event: SubmitEvent) {
    event.preventDefault();
    busy = true;
    clearMessages();
    try {
      await saveEmployee({ ...employeeDraft, ...(employeeDraftId ? { employeeId: employeeDraftId } : {}) });
      employeeDialog = false;
      successMessage = 'Cadastro do funcionário salvo.';
      await loadEmployeesPage();
    } catch (error) { showError(error); }
    finally { busy = false; }
  }

  async function removeEmployee(person: Employee) {
    if (!window.confirm(`Excluir ${person.name}? O acesso, o histórico e os registros de entrada também serão removidos.`)) return;
    busy = true;
    clearMessages();
    try {
      await deleteEmployee(person.id);
      successMessage = 'Funcionário excluído.';
    } catch (error) { showError(error); }
    finally {
      await loadAdminData();
      busy = false;
    }
  }

  function openAdminMovement(item: InventoryItem, type: 'entry' | 'withdrawal') {
    adminMovementItem = item;
    adminMovementType = type;
    adminMovementQuantity = 1;
    adminMovementReason = '';
    clearMessages();
    adminMovementDialog = true;
  }

  async function submitAdminMovement(event: SubmitEvent) {
    event.preventDefault();
    if (!adminMovementItem) return;
    if (adminMovementType === 'withdrawal' && adminMovementQuantity > adminMovementItem.quantity) {
      errorMessage = 'Não há quantidade suficiente para essa retirada.';
      return;
    }
    busy = true;
    clearMessages();
    try {
      await recordMovement({
        itemId: adminMovementItem.id, movementType: adminMovementType,
        quantity: adminMovementQuantity, reason: adminMovementReason.trim(), idempotencyKey: crypto.randomUUID()
      });
      adminMovementDialog = false;
      successMessage = 'Movimentação administrativa registrada no histórico.';
      await loadAdminData();
    } catch (error) { showError(error); }
    finally { busy = false; }
  }

  function showError(error: unknown) {
    const candidate = error as { message?: string; code?: string };
    const message = candidate.message ?? '';
    const code = candidate.code ?? '';
    const firestoreCode = code.replace(/^firestore\//, '').split('/').at(-1) ?? '';
    const indexRequired = /index/i.test(message) && /require|create it here/i.test(message);
    const permissionDenied = firestoreCode === 'permission-denied' ||
      /missing or insufficient permissions/i.test(message);
    indexCreationUrl = extractIndexCreationUrl(message) || (indexRequired ? getIndexConsoleUrl() : '');
    firestoreRulesUrl = permissionDenied ? getFirestoreRulesUrl() : '';
    adminSetupUrl = '';
    adminSetupUid = '';
    if (indexCreationUrl) {
      errorMessage = 'Esta consulta precisa de um índice do Firestore. Crie o índice pelo link abaixo.';
      return;
    }
    const messages: Record<string, string> = {
      'auth/invalid-credential': 'E-mail ou senha incorretos.',
      'auth/network-request-failed': 'Sem conexão com o servidor. Movimentações exigem conexão ativa.',
      'permission-denied': 'O Firestore recusou a operação. Verifique se a conta atual tem permissão para esta ação e se as regras publicadas correspondem ao projeto Firebase do aplicativo.',
      'failed-precondition': /index/i.test(message)
        ? 'Esta consulta precisa de um índice do Firestore. Abra a página de índices pelo link abaixo.'
        : message
    };
    const friendlyMessage = messages[code] ?? messages[firestoreCode] ??
      (firestoreCode ? messages[`auth/${firestoreCode}`] : undefined);
    errorMessage = friendlyMessage ?? (message || 'Ocorreu um erro. Tente novamente.');
  }

  function getIndexConsoleUrl() {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    return projectId
      ? `https://console.firebase.google.com/project/${encodeURIComponent(projectId)}/firestore/indexes`
      : '';
  }

  function extractIndexCreationUrl(message: string) {
    const match = message.match(/https:\/\/console\.firebase\.google\.com\/[^\s"'<>]+/);
    if (!match) return '';
    const candidate = match[0].replace(/[),.;\]]+$/, '');
    try {
      const url = new URL(candidate);
      if (url.hostname !== 'console.firebase.google.com' || !url.pathname.includes('/firestore/indexes')) return '';
      return url.toString();
    } catch {
      return '';
    }
  }

  function getFirestoreRulesUrl() {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    return projectId
      ? `https://console.firebase.google.com/project/${encodeURIComponent(projectId)}/firestore/databases/-default-/rules`
      : '';
  }

  function getAdminSetupUrl(uid: string) {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    return projectId
      ? `https://console.firebase.google.com/project/${encodeURIComponent(projectId)}/firestore/databases/-default-/data/~2Fadmins~2F${encodeURIComponent(uid)}`
      : '';
  }

  function clearMessages() {
    errorMessage = '';
    indexCreationUrl = '';
    firestoreRulesUrl = '';
    adminSetupUrl = '';
    adminSetupUid = '';
    successMessage = '';
  }
  function locationLabel(item: InventoryItem) {
    return item.rackNumber && item.shelfNumber ? `E-${item.rackNumber.padStart(2, '0')} / P-${item.shelfNumber.padStart(2, '0')}` : 'LOCALIZAÇÃO NÃO CADASTRADA';
  }
  function itemImages(item: InventoryItem) {
    return item.imageUrls?.length ? item.imageUrls : item.imageUrl ? [item.imageUrl] : [];
  }
  function findSiteInventoryItem(itemId: string) {
    return aiSiteItems[itemId] ?? [...items, ...adminItems].find((item) => item.id === itemId);
  }
  function warehouseAiResultMatchesLocation(result: NonNullable<AlmoxAiSearchResult['resultados']>[number]) {
    const filter = locationFilter.trim().toLocaleLowerCase('pt-BR');
    if (!filter) return true;
    const location = result.fonte === 'site'
      ? result.localizacao
      : result.item.colunas
        .filter(({ nome }) => /local|estante|prateleira|corredor|armario|gaveta|endereco/i.test(nome))
        .map(({ valor }) => valor)
        .join(' ');
    return location.toLocaleLowerCase('pt-BR').includes(filter);
  }
  function warehouseAiVisibleResultCount() {
    return warehouseAiSearch?.mode === 'ai'
      ? (warehouseAiSearch.resultados ?? []).filter(warehouseAiResultMatchesLocation).length
      : items.length;
  }
  function itemTypeLabel(type: InventoryItem['itemType']) {
    return ({ piece: 'Peça', component: 'Componente', tool: 'Ferramenta', machine: 'Máquina' })[type];
  }
  function movementLabel(type: StockMovement['movementType']) {
    return ({
      entry: 'Entrada',
      withdrawal: 'Retirada',
      item_created: 'Item cadastrado',
      item_deleted: 'Item excluído',
      item_restored: 'Item restaurado',
      login: 'Entrada no sistema'
    })[type];
  }
  function canUndoHistoryMovement(movement: StockMovement) {
    if (!canUndoMovement(movement)) return false;
    if (movement.movementType === 'entry' || movement.movementType === 'withdrawal') {
      return adminItems.some((item) => item.id === movement.itemId);
    }
    return true;
  }
  function stockStatus(item: InventoryItem) {
    if (item.quantity <= 0) return 'empty';
    if (item.quantity <= item.minimumStock) return 'low';
    return 'normal';
  }
  function formatDate(seconds?: number) {
    return seconds ? new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(seconds * 1000)) : 'Agora';
  }

  function isInMovementRange(movement: StockMovement) {
    const date = movement.createdAt?.seconds ? new Date(movement.createdAt.seconds * 1000) : new Date();
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return (!historyFromDate || dateKey >= historyFromDate) && (!historyToDate || dateKey <= historyToDate);
  }
  let filteredMovements = $derived(movements.filter((movement) =>
    normalize(`${movement.employeeNameSnapshot} ${movement.matriculaSnapshot} ${movement.itemNameSnapshot} ${movement.itemCode} ${movement.movementType}`).includes(normalize(historySearch)) &&
    (movementTypeFilter === 'all' || movement.movementType === movementTypeFilter) && isInMovementRange(movement)
  ));
  let stockOutCount = $derived(dashboardSummary.stockOutCount);
  let lowStockCount = $derived(dashboardSummary.lowStockCount);
</script>

<svelte:head>
  <meta name="apple-mobile-web-app-title" content="Estoque" />
  <meta name="theme-color" content="#f3f5f2" />
  <title>Controle de Estoque</title>
</svelte:head>

{#snippet ErrorActions()}
  {#if indexCreationUrl || firestoreRulesUrl || adminSetupUrl}
    <div class="firebase-error-actions">
      {#if indexCreationUrl}
        <a href={indexCreationUrl} target="_blank" rel="noreferrer">Abrir índices do Firestore</a>
      {/if}
      {#if firestoreRulesUrl}
        <a href={firestoreRulesUrl} target="_blank" rel="noreferrer">Abrir regras do Firestore</a>
      {/if}
      {#if adminSetupUrl}
        <p>UID da conta: <code>{adminSetupUid}</code>. No documento, adicione o campo booleano <code>active: true</code>.</p>
        <a href={adminSetupUrl} target="_blank" rel="noreferrer">Autorizar esta conta ADM no Firestore</a>
      {/if}
    </div>
  {/if}
{/snippet}

{#if authLoading && !user}
  <main class="entry-screen">
    <section class="entry-content" role="status" aria-live="polite">
      <div class="brand-mark"><Warehouse size={25} strokeWidth={1.8} /></div>
      <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p>
      <h1>VERIFICANDO<br />ACESSO</h1>
      <p class="entry-hint">Aguarde enquanto verificamos sua sessão.</p>
    </section>
  </main>
{:else if !user}
  <main class="entry-screen">
    <button class="admin-shortcut" aria-label="Acesso administrativo" title="Acesso administrativo" onclick={() => { adminLogin = !adminLogin; clearMessages(); }}>
      {#if adminLogin}<ArrowLeft size={19} />{:else}<LockKeyhole size={19} />{/if}
    </button>
    <section class="entry-content" aria-labelledby="page-title">
      <div class="brand-mark"><Warehouse size={25} strokeWidth={1.8} /></div>
      <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p>
      <h1 id="page-title">{adminLogin ? 'ACESSO\nADMINISTRATIVO' : 'CONTROLE\nDE ESTOQUE'}</h1>
      <p class="entry-hint">{adminLogin ? 'Entre com sua conta administrativa.' : 'Identifique-se para consultar os materiais.'}</p>
      {#if adminLogin}
        <form class="access-form" onsubmit={submitAdminAccess}>
          <label for="email">E-MAIL</label>
          <div class="input-wrap"><UserRound size={19} /><input id="email" type="email" bind:value={email} autocomplete="username" placeholder="nome@empresa.com" required /></div>
          <label for="password" class="second-label">SENHA</label>
          <div class="input-wrap"><LockKeyhole size={18} /><input id="password" type="password" bind:value={password} autocomplete="current-password" placeholder="Sua senha" required /></div>
          <button class="primary-button" type="submit" disabled={busy}>{busy ? 'VALIDANDO...' : 'ENTRAR'} <span aria-hidden="true">↗</span></button>
          <button class="text-button reset-button" type="button" onclick={resetAdminPassword}>Recuperar senha</button>
        </form>
      {:else}
        <form class="access-form" onsubmit={submitEmployeeAccess}>
          <label for="matricula">MATRÍCULA</label>
          <div class="input-wrap"><Search size={19} aria-hidden="true" /><input id="matricula" bind:value={matricula} inputmode="numeric" autocomplete="off" placeholder="Digite sua matrícula" required /></div>
          <label for="employee-password" class="second-label">SENHA</label>
          <div class="input-wrap"><LockKeyhole size={18} /><input id="employee-password" type="password" inputmode="numeric" bind:value={employeePassword} autocomplete="current-password" placeholder="Senha do mantenedor" required /></div>
          <button class="primary-button" type="submit" disabled={busy || !matricula.trim()}>{busy ? 'VALIDANDO...' : 'ACESSAR'} <span aria-hidden="true">↗</span></button>
        </form>
      {/if}
      {#if errorMessage}<p class="form-message error-message" role="alert">{errorMessage}</p>{@render ErrorActions()}{/if}
      {#if successMessage}<p class="form-message success-message" role="status">{successMessage}</p>{/if}
      {#if !firebaseConfigured}<p class="form-message setup-message">Configure as variáveis Firebase do arquivo `.env` para conectar este sistema.</p>{/if}
      <p class="connection-note"><span></span> ACESSO RESTRITO A USUÁRIOS AUTORIZADOS</p>
    </section>
    <footer>ESTOQUE · OPERAÇÃO E MANUTENÇÃO</footer>
  </main>
{:else if userRole === 'admin'}
  <main class="admin-layout">
    <aside class="admin-rail">
      <a class="rail-brand" href="#inicio" aria-label="Controle de estoque"><Warehouse size={22} /></a>
      <nav aria-label="Administração">
        <button class:active={page === 'overview'} title="Visão geral" aria-label="Visão geral" onclick={() => page = 'overview'}><Boxes size={20} /></button>
        <button class:active={page === 'items'} title="Itens" aria-label="Itens" onclick={() => page = 'items'}><Wrench size={20} /></button>
        <button class:active={page === 'employees'} title="Funcionários" aria-label="Funcionários" onclick={() => page = 'employees'}><Users size={20} /></button>
        <button class:active={page === 'movements'} title="Movimentações" aria-label="Movimentações" onclick={() => page = 'movements'}><ClipboardList size={20} /></button>
      </nav>
      <button class="rail-logout" aria-label="Sair" title="Sair" onclick={logout}><LogOut size={19} /></button>
    </aside>
    <section class="admin-main">
      <header class="topbar">
        <div><p class="eyebrow">ARMAZÉM / ADMINISTRAÇÃO</p><h1>{page === 'overview' ? 'Visão geral' : page === 'items' ? 'Itens do estoque' : page === 'employees' ? 'Funcionários' : 'Movimentações'}</h1></div>
        <div class="user-chip"><ShieldCheck size={17} /><span>Administrador</span><button aria-label="Sair" onclick={logout}><LogOut size={17} /></button></div>
      </header>
      {#if errorMessage}<div class="inline-message error-message" role="alert"><CircleAlert size={18} /><span>{errorMessage}</span><button aria-label="Fechar aviso" onclick={clearMessages}><X size={17} /></button></div>{@render ErrorActions()}{/if}
      {#if successMessage}<div class="inline-message success-message" role="status"><Check size={18} />{successMessage}<button aria-label="Fechar aviso" onclick={() => successMessage = ''}><X size={17} /></button></div>{/if}

      {#if page === 'overview'}
        <section class="overview-page">
          <div class="metric-grid">
            <article class="metric"><p>TOTAL DE ITENS</p><strong>{dashboardSummary.itemCount}</strong><span>no catálogo</span><Boxes size={20} /></article>
            <article class="metric"><p>ITENS ATIVOS</p><strong>{dashboardSummary.activeItemCount}</strong><span>disponíveis para consulta</span><Warehouse size={20} /></article>
            <article class="metric alert-metric"><p>SEM ESTOQUE</p><strong>{stockOutCount}</strong><span>reposição imediata</span><CircleAlert size={20} /></article>
            <article class="metric warn-metric"><p>ESTOQUE BAIXO</p><strong>{lowStockCount}</strong><span>no limite mínimo</span><ArrowDownLeft size={20} /></article>
            <article class="metric"><p>MOVIMENTAÇÕES HOJE</p><strong>{dashboardSummary.movementCount}</strong><span>registradas no servidor</span><ClipboardList size={20} /></article>
            <article class="metric"><p>ENTRADAS HOJE</p><strong>{dashboardSummary.todayEntries}</strong><span>materiais adicionados</span><PackagePlus size={20} /></article>
            <article class="metric"><p>RETIRADAS HOJE</p><strong>{dashboardSummary.todayWithdrawals}</strong><span>materiais retirados</span><ArrowDownLeft size={20} /></article>
          </div>
          <section class="content-section restock-section">
            <div class="section-heading"><div><p class="eyebrow">ATENÇÃO</p><h2>Reposição necessária</h2></div><button class="quiet-button" onclick={() => page = 'items'}>Ver todos <ArrowRight size={16} /></button></div>
            {#if adminItems.filter((item) => item.active && item.quantity <= item.minimumStock).length}
              <div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>DISPONÍVEL</th></tr></thead><tbody>
                {#each adminItems.filter((item) => item.active && item.quantity <= item.minimumStock).slice(0, 10) as item (item.id)}
                  <tr><td><button class="table-link" onclick={() => openEditItem(item)}>{item.name}</button></td><td>{item.code}</td><td>{locationLabel(item)}</td><td><span class:danger-text={item.quantity === 0}>{item.quantity} {item.unit}</span></td></tr>
                {/each}
              </tbody></table></div>
            {:else}<p class="empty-state">Nenhum item precisa de reposição.</p>{/if}
          </section>
          <section class="content-section today-section"><div class="section-heading"><div><p class="eyebrow">ATIVIDADE</p><h2>Movimentações recentes</h2></div><button class="quiet-button" onclick={() => page = 'movements'}>Abrir histórico <ArrowRight size={16} /></button></div>
            {#if movements.length}{@render MovementList(movements.slice(0, 5))}{:else}<button class="quiet-button" onclick={loadMovementPage}>Carregar movimentações <ArrowRight size={16} /></button>{/if}
          </section>
        </section>
      {:else if page === 'items'}
        <section class="content-section records-page">
          <div class="section-heading"><div><p class="eyebrow">CATÁLOGO</p><h2>Materiais cadastrados</h2></div><div class="catalog-actions"><button class="quiet-button" onclick={reindexSearch} disabled={aiReindexBusy}>{aiReindexBusy ? `Reindexando ${aiReindexProgress.completed}/${aiReindexProgress.total}` : 'Reindexar busca'}</button><button class="primary-action" onclick={openNewItem}><Plus size={18} /> Novo item</button></div></div>
          <div class="toolbar"><div class="search-box"><Search size={19} /><input bind:value={search} onkeydown={handleWarehouseAiEnter} placeholder="Buscar por nome, código ou informação" /></div><button class="live-chat-open admin-live-chat-open" type="button" onclick={() => { liveChatScope = 'stock'; liveChatOpen = true; }}><Mic size={18} /> Conversar</button><label class="location-filter"><Settings2 size={17} /><input bind:value={locationFilter} placeholder="Estante ou prateleira" /></label></div>
          {@render WarehouseSearchResults()}
          {#if !search.trim() || warehouseAiSearch?.mode === 'fallback'}
            <div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>QUANTIDADE</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>
              {#each adminSearchResults.slice(0, itemDisplayLimit).filter((item) => !locationFilter || `${item.rackNumber} ${item.shelfNumber}`.toLowerCase().includes(locationFilter.toLowerCase())) as item (item.id)}
                <tr><td><div class="item-cell">{#if itemImages(item).length}<img src={itemImages(item)[0]} alt="" loading="lazy" />{:else}<span class="mini-placeholder"><Boxes size={18} /></span>{/if}<div><strong>{item.name}</strong><small>{item.category || 'Sem categoria'}</small></div></div></td><td>{item.code}</td><td>{locationLabel(item)}</td><td>{item.quantity} {item.unit}</td><td><span class="status-pill" class:status-empty={stockStatus(item) === 'empty'} class:status-low={stockStatus(item) === 'low'}>{item.active ? (stockStatus(item) === 'empty' ? 'SEM ESTOQUE' : stockStatus(item) === 'low' ? 'ESTOQUE BAIXO' : 'NORMAL') : 'INATIVO'}</span></td><td><div class="row-actions"><button class="icon-action" aria-label="Adicionar ao estoque" title="Adicionar ao estoque" onclick={() => openAdminMovement(item, 'entry')}><PackagePlus size={17} /></button><button class="icon-action" aria-label="Retirar do estoque" title="Retirar do estoque" onclick={() => openAdminMovement(item, 'withdrawal')}><ArrowDownLeft size={17} /></button><button class="icon-action" aria-label="Editar item" title="Editar item" onclick={() => openEditItem(item)}><Settings2 size={18} /></button><button class="icon-action" aria-label="Excluir item" title="Excluir item" onclick={() => removeItem(item)} disabled={busy}><Trash2 size={17} /></button></div></td></tr>
              {:else}<tr><td colspan="6"><p class="empty-state">Nenhum item encontrado.</p></td></tr>{/each}
            </tbody></table></div>
            {#if adminSearchResults.length > itemDisplayLimit}<button class="load-more" onclick={loadMoreItems} disabled={loadingMore}>{loadingMore ? 'CARREGANDO...' : 'MOSTRAR MAIS'} <ChevronDown size={18} /></button>{/if}
          {/if}
        </section>
      {:else if page === 'employees'}
        <section class="content-section records-page">
          <div class="section-heading"><div><p class="eyebrow">ACESSO INTERNO</p><h2>Cadastro de funcionários</h2></div><button class="primary-action" onclick={openNewEmployee}><Plus size={18} /> Novo funcionário</button></div>
          <div class="table-scroll"><table><thead><tr><th>NOME</th><th>MATRÍCULA</th><th>ADICIONAR</th><th>RETIRAR</th><th>HORÁRIO</th><th>ACESSO</th><th></th></tr></thead><tbody>
            {#each employees as person (person.id)}
              <tr><td><strong>{person.name}</strong></td><td>{person.matricula}</td><td>{person.canAdd ? 'Permitido' : 'Não permitido'}</td><td>{person.canWithdraw ? 'Permitido' : 'Não permitido'}</td><td>{person.accessStart && person.accessEnd ? `${person.accessStart}–${person.accessEnd}` : 'Sem bloqueio'}</td><td><span class="status-pill" class:status-empty={!person.active}>{person.active ? 'ATIVO' : 'DESATIVADO'}</span></td><td><div class="row-actions"><button class="icon-action" aria-label="Editar funcionário" title="Editar funcionário" onclick={() => openEditEmployee(person)} disabled={busy}><Settings2 size={18} /></button><button class="icon-action" aria-label={`Excluir funcionário ${person.name}`} title="Excluir funcionário" onclick={() => removeEmployee(person)} disabled={busy}><Trash2 size={17} /></button></div></td></tr>
            {:else}<tr><td colspan="7"><p class="empty-state">Nenhum funcionário cadastrado.</p></td></tr>{/each}
          </tbody></table></div>
        </section>
      {:else}
        <section class="content-section records-page">
          <div class="section-heading"><div><p class="eyebrow">AUDITORIA</p><h2>Histórico imutável</h2></div></div>
          <div class="toolbar movement-filters"><div class="search-box"><Search size={19} /><input bind:value={historySearch} placeholder="Filtrar funcionário, matrícula, item ou código" /></div><select aria-label="Tipo de movimentação" bind:value={movementTypeFilter}><option value="all">Todos os tipos</option><option value="login">Entradas no sistema</option><option value="entry">Entradas</option><option value="withdrawal">Retiradas</option><option value="item_created">Cadastros</option><option value="item_deleted">Exclusões</option><option value="item_restored">Restaurações</option></select><label class="date-filter">DE<input type="date" bind:value={historyFromDate} /></label><label class="date-filter">ATÉ<input type="date" bind:value={historyToDate} /></label><button class="quiet-button" onclick={loadMovementPage}>Atualizar <ChevronDown size={16} /></button></div>
          {#if filteredMovements.length}{@render MovementList(filteredMovements)}{:else}<p class="empty-state">Nenhuma movimentação corresponde ao filtro.</p>{/if}
          {#if hasMoreMovements}<button class="load-more" onclick={loadMoreMovements} disabled={loadingMoreMovements}>{loadingMoreMovements ? 'CARREGANDO...' : 'CARREGAR MAIS MOVIMENTAÇÕES'} <ChevronDown size={18} /></button>{/if}
        </section>
      {/if}
    </section>
  </main>
{:else if userRole === 'employee'}
  <main class="stock-app">
    <header class="stock-header">
      <div class="stock-brand"><div class="brand-mark"><Warehouse size={21} /></div><div><p class="eyebrow">ARMAZÉM · ESTOQUE</p><strong>{selectedItem ? 'Detalhes do item' : 'Consulta de materiais'}</strong></div></div>
      <div class="stock-header-actions">
        <button type="button" class="primary-action" onclick={openNewItem}><Plus size={18} /> Cadastrar peça</button>
        <button type="button" class="maintenance-history-button" onclick={openMaintenanceHistory}><ClipboardList size={18} /> Histórico</button>
        <div class="employee-chip"><span>{employee?.name ?? 'Funcionário'} · {employee?.matricula}</span><button title="Sair ou trocar funcionário" aria-label="Sair ou trocar funcionário" onclick={logout}><LogOut size={18} /></button></div>
      </div>
    </header>
    {#if errorMessage}<div class="inline-message error-message" role="alert"><CircleAlert size={18} /><span>{errorMessage}</span><button aria-label="Fechar aviso" onclick={clearMessages}><X size={17} /></button></div>{@render ErrorActions()}{/if}
    {#if successMessage}<div class="inline-message success-message" role="status"><Check size={18} />{successMessage}<button aria-label="Fechar aviso" onclick={() => successMessage = ''}><X size={17} /></button></div>{/if}
    {#if selectedItem}
      <section class="detail-page">
        <button class="back-button" onclick={() => { window.history.back(); clearMessages(); }}><ArrowLeft size={18} /> VOLTAR À LISTA</button>
        <div class="detail-grid">
          <div><div class="detail-image">{#if itemImages(selectedItem).length}<button type="button" class="zoom-image-trigger" aria-label="Ampliar imagem do item" title="Ampliar imagem" onclick={openImageZoom}><img src={itemImages(selectedItem)[selectedImageIndex] ?? itemImages(selectedItem)[0]} alt={selectedItem.name} /><span><Search size={16} /> Ampliar</span></button>{:else}<div class="large-placeholder"><Boxes size={44} /></div>{/if}</div>{#if itemImages(selectedItem).length > 1}<div class="image-gallery" aria-label="Imagens do item">{#each itemImages(selectedItem) as image, index}<button type="button" class:active={selectedImageIndex === index} aria-label={`Exibir imagem ${index + 1}`} onclick={() => { selectedImageIndex = index; imageZoomScale = 1; }}><img src={image} alt="" /></button>{/each}</div>{/if}</div>
          <div class="detail-main">
            <div class="detail-title-row"><div><p class="eyebrow">{selectedItem.code} · {selectedItem.category || 'MATERIAL'}</p><h1>{selectedItem.name}</h1></div><div class="detail-actions"><span class="status-pill" class:status-empty={stockStatus(selectedItem) === 'empty'} class:status-low={stockStatus(selectedItem) === 'low'}>{stockStatus(selectedItem) === 'empty' ? 'SEM ESTOQUE' : stockStatus(selectedItem) === 'low' ? 'ESTOQUE BAIXO' : 'NORMAL'}</span><button class="icon-action" aria-label="Editar item" title="Editar item" onclick={() => openEditItem(selectedItem!)}><Settings2 size={18} /></button><button class="icon-action" aria-label="Excluir item" title="Excluir item" onclick={() => removeItem(selectedItem!)} disabled={busy}><Trash2 size={17} /></button></div></div>
            <div class="detail-facts"><div class="quantity-fact"><span>DISPONÍVEL</span><strong>{selectedItem.quantity}<small> {selectedItem.unit}</small></strong></div><div><span>ESTANTE</span><strong>{selectedItem.rackNumber || 'Não cadastrada'}</strong></div><div><span>PRATELEIRA</span><strong>{selectedItem.shelfNumber || 'Não cadastrada'}</strong></div><div><span>TIPO</span><strong>{itemTypeLabel(selectedItem.itemType)}</strong></div>
              {#if selectedItem.description}<div class="fact-wide"><span>DESCRIÇÃO</span><strong>{selectedItem.description}</strong></div>{/if}
              {#if selectedItem.locationNote}<div class="fact-wide"><span>LOCALIZAÇÃO COMPLEMENTAR</span><strong>{selectedItem.locationNote}</strong></div>{/if}
            </div>
            {#if selectedItem.customFields.length}<section class="custom-fields"><p class="eyebrow">INFORMAÇÕES ADICIONAIS</p><dl>{#each selectedItem.customFields as field (field.id)}<div><dt>{field.label}</dt><dd>{field.value}</dd></div>{/each}</dl></section>{/if}
            <form class="movement-panel" onsubmit={submitMovement}>
              <div class="section-heading"><div><p class="eyebrow">MOVIMENTAÇÃO</p><h2>Registrar operação</h2></div></div>
              <div class="segmented">
                {#if userRole !== 'employee' || employee?.canWithdraw}<button type="button" class:chosen={movementType === 'withdrawal'} onclick={() => movementType = 'withdrawal'}><Minus size={17} /> Retirar</button>{/if}
                {#if userRole !== 'employee' || employee?.canAdd}<button type="button" class:chosen={movementType === 'entry'} onclick={() => movementType = 'entry'}><Plus size={17} /> Adicionar</button>{/if}
              </div>
              {#if userRole === 'employee' && !employee?.canAdd && !employee?.canWithdraw}<p class="form-hint">Seu acesso não permite movimentações. Solicite a liberação ao administrador.</p>{/if}
              <div class="movement-inputs"><label>QUANTIDADE<input type="number" min="0.001" step="0.001" bind:value={movementQuantity} required /></label><label>MOTIVO <span>(opcional)</span><input bind:value={movementReason} maxlength="250" placeholder="Ex.: manutenção preventiva" /></label></div>
              <p class="balance-preview">Saldo atual <strong>{selectedItem.quantity} {selectedItem.unit}</strong>{#if movementQuantity > 0}<span>→</span> após operação <strong>{Math.max(0, selectedItem.quantity + (movementType === 'entry' ? Number(movementQuantity) : -Number(movementQuantity)))} {selectedItem.unit}</strong>{/if}</p>
              <button class="primary-action confirm-movement" type="submit" disabled={busy || movementQuantity < 1 || (userRole === 'employee' && !employee?.canAdd && !employee?.canWithdraw) || (movementType === 'withdrawal' && movementQuantity > selectedItem.quantity)}>{busy ? 'REGISTRANDO...' : movementType === 'entry' ? 'CONFIRMAR ENTRADA' : 'CONFIRMAR RETIRADA'} <ArrowRight size={18} /></button>
            </form>
          </div>
        </div>
      </section>
    {:else if maintenanceHistoryOpen}
      <section class="maintenance-history-page">
        <div class="maintenance-history-heading">
          <button class="back-button" type="button" onclick={() => { maintenanceHistoryOpen = false; if (maintenanceHistoryDebounceTimer) clearTimeout(maintenanceHistoryDebounceTimer); maintenanceHistoryDebounceTimer = null; maintenanceHistoryAbortController?.abort(); maintenanceHistorySummaryAbortController?.abort(); maintenanceHistoryLoading = false; maintenanceHistorySummaryLoading = false; }}><ArrowLeft size={18} /> Voltar ao estoque</button>
          <div><p class="eyebrow">PEÇAS USADAS EM MÁQUINAS</p><h1>Histórico de manutenção</h1></div>
        </div>
        <div class="maintenance-history-search">
          <div class="search-box main-search">
            <Search size={21} />
            <input bind:value={maintenanceHistorySearch} oninput={scheduleMaintenanceHistorySearch} onkeydown={handleMaintenanceHistoryEnter} maxlength="200" placeholder="Ex.: última caneca usada no elevador de canecas 54" aria-label="Pesquisar histórico de manutenção" />
          </div>
          <button type="button" class="primary-action maintenance-history-submit" onclick={() => void requestMaintenanceHistory()} disabled={maintenanceHistoryLoading || !maintenanceHistorySearch.trim()}>
            Pesquisar
          </button>
          <button type="button" class="live-chat-open maintenance-history-live" onclick={() => { liveChatScope = 'history'; liveChatOpen = true; }}><Mic size={18} /> Conversar</button>
        </div>

        {#if maintenanceHistoryLoading}
          <div class="query-loading-video" role="status" aria-label="Consultando o histórico">
            <video autoplay loop muted playsinline aria-hidden="true">
              <source src="https://pub-220aa6c9d5414e8bb028d3e250f4e60b.r2.dev/items/gemini_generated_video_7dd5ffd4.mp4" type="video/mp4" />
            </video>
          </div>
        {/if}
        {#if maintenanceHistoryError}<p class="warehouse-warning" role="alert">{maintenanceHistoryError}</p>{/if}
        {#if maintenanceHistoryResult}
          <div class="maintenance-history-result-heading">
            <strong>{maintenanceHistoryResult.totalEncontrados} {maintenanceHistoryResult.totalEncontrados === 1 ? 'registro encontrado' : 'registros encontrados'}</strong>
            <button type="button" class="quiet-button" onclick={() => void summarizeMaintenanceHistory()} disabled={!maintenanceHistoryAiEnabled || !maintenanceHistoryResult.registros.length || maintenanceHistorySummaryLoading}>
              {maintenanceHistorySummaryLoading ? 'Resumindo...' : 'Resumir com IA'}
            </button>
          </div>
          {#if maintenanceHistoryResult.termosUsados.length}
            <div class="maintenance-history-terms" aria-label="Termos usados na busca">
              <span>Termos usados:</span>
              {#each maintenanceHistoryResult.termosUsados as term}<span class="maintenance-history-term">{term}</span>{/each}
            </div>
          {/if}
          {#if maintenanceHistoryResult.termosNaoEncontrados.length}
            <p class="warehouse-warning" role="status">Termos não encontrados: {maintenanceHistoryResult.termosNaoEncontrados.join(', ')}</p>
          {/if}
          {#each maintenanceHistoryResult.avisos as warning}<p class="warehouse-warning" role="status">{warning}</p>{/each}
          {#if maintenanceHistorySummary}<div class="warehouse-ai-answer"><p>{maintenanceHistorySummary}</p></div>{/if}
          {#if maintenanceHistorySummaryError}<p class="warehouse-warning" role="alert">{maintenanceHistorySummaryError}</p>{/if}
          {#if maintenanceHistoryResult.registros.length}
            <div class="maintenance-history-results">
              {#each maintenanceHistoryResult.registros.slice(0, maintenanceHistoryVisibleLimit) as record (record.id)}
                <article class="maintenance-history-card">
                  <div>
                    <span class="eyebrow">Linha {record.line}</span>
                    <h2>{record.pieceName || 'Peça não informada'}</h2>
                    <p>{record.pieceCode || 'Código não informado'}</p>
                  </div>
                  <dl>
                    <div><dt>Máquina atual</dt><dd>{record.machineNew || 'Não informada'}</dd></div>
                    <div><dt>Máquina antiga</dt><dd>{record.machineOld || 'Não informada'}</dd></div>
                    <div><dt>Data de utilização</dt><dd>{record.usedAt || 'Não informada'}</dd></div>
                    <div class="wide"><dt>Descrição da O.S.</dt><dd>{record.workOrder || 'Não informada'}</dd></div>
                  </dl>
                </article>
              {/each}
            </div>
            {#if maintenanceHistoryVisibleLimit < maintenanceHistoryResult.registros.length}
              <button type="button" class="load-more maintenance-history-more" onclick={() => maintenanceHistoryVisibleLimit += 20}>Mostrar mais</button>
            {/if}
          {:else}
            <div class="empty-stock"><ClipboardList size={27} /><p>Nenhum registro encontrado no histórico.</p><span>Tente outro nome de máquina, código ou nome de peça.</span></div>
          {/if}
          {#if maintenanceHistoryResult.parciais.length}
            <section class="maintenance-history-partials">
              <h2>Linhas com quase todos os termos</h2>
              {#each maintenanceHistoryResult.parciais as partial (`${partial.record.id}:${partial.missingTerm}`)}
                <article>
                  <strong>Linha {partial.record.line}</strong>
                  <span>Faltou: {partial.missingTerm}</span>
                  <p>{partial.record.pieceName || 'Peça não informada'} · {partial.record.machineNew || partial.record.machineOld || 'Máquina não informada'}</p>
                </article>
              {/each}
            </section>
          {/if}
        {/if}
      </section>
    {:else}
      <section class="inventory-page">
        <div class="inventory-intro"><div><p class="eyebrow">CONSULTA RÁPIDA</p><h1>Encontre seu material.</h1></div><p>{search.trim() && !warehouseAiSearch ? 'Buscando...' : `${warehouseAiVisibleResultCount()} ${warehouseAiVisibleResultCount() === 1 ? 'resultado' : 'resultados'}`}</p></div>
        <div class="inventory-search-row">
          <div class="search-box main-search"><Search size={21} /><input bind:value={search} onkeydown={handleWarehouseAiEnter} placeholder="Nome, código ou informação adicional" aria-label="Buscar materiais" /><kbd>↵</kbd></div>
          <button class="live-chat-open" type="button" onclick={() => { liveChatScope = 'stock'; liveChatOpen = true; }}><Mic size={18} /> Conversar</button>
        </div>
        <div class="quick-filter-row"><label class="location-filter"><Settings2 size={17} /><input bind:value={locationFilter} placeholder="Filtrar por estante ou prateleira" /></label><span><span class="dot normal-dot"></span>Disponível <span class="dot low-dot"></span>Baixo <span class="dot empty-dot"></span>Zerado</span></div>
        {@render WarehouseSearchResults()}
        {#if search.trim()}<div class="inventory-section-heading"><h2>A5</h2></div>{/if}
        {#if items.length}
          <div class="inventory-grid">{#each items.slice(0, itemDisplayLimit).filter((item) => !locationFilter || `${item.rackNumber} ${item.shelfNumber}`.toLowerCase().includes(locationFilter.toLowerCase())) as item (item.id)}
            <div class="inventory-card-row" class:has-item-actions={userRole === 'employee'}>
              <button type="button" class="inventory-card" onclick={() => openItemDetails(item)}>
                <div class="card-image">{#if itemImages(item).length}<img src={itemImages(item)[0]} alt="" loading="lazy" />{:else}<div class="card-placeholder"><Boxes size={25} /></div>{/if}</div>
                <div class="card-body"><div class="card-heading"><span class="eyebrow">{item.code}</span><span class="status-mark" class:mark-empty={stockStatus(item) === 'empty'} class:mark-low={stockStatus(item) === 'low'}></span></div><h2>{item.name}</h2><p class="card-location">{locationLabel(item)}</p><div class="card-footer"><strong class:danger-text={item.quantity === 0}>{#if item.quantity === 0}SEM ESTOQUE{:else}{item.quantity} <span>{item.unit}</span>{/if}</strong></div></div>
              </button>
              {#if userRole === 'employee'}
                <div class="inventory-card-actions">
                  {#if employee?.canAdd}<button type="button" class="icon-action inventory-add-action" aria-label={`Adicionar ${item.name} ao estoque`} title="Adicionar ao estoque" onclick={() => { openItemDetails(item); movementType = 'entry'; }}><PackagePlus size={19} /></button>{/if}
                  <button type="button" class="icon-action inventory-card-text-action" aria-label={`Editar ${item.name}`} title="Editar item" onclick={() => openEditItem(item)}><Settings2 size={16} /><span>Editar</span></button>
                  <button type="button" class="icon-action inventory-card-text-action inventory-delete-action" aria-label={`Excluir ${item.name}`} title="Excluir item" onclick={() => removeItem(item)} disabled={busy}><Trash2 size={16} /><span>Excluir</span></button>
                </div>
              {/if}
            </div>
          {/each}</div>
        {:else if search.trim() && !warehouseAiLoading}
          <div class="empty-stock"><Boxes size={27} /><p>Nenhum material encontrado no A5.</p><span>Confira o código ou tente outro termo.</span></div>
        {:else if !search.trim()}
          <div class="empty-stock"><Boxes size={27} /><p>Nenhum material encontrado.</p><span>Confira o código ou tente outro termo.</span></div>
        {/if}
        {#if hasMoreItems && (!search.trim() || warehouseAiSearch?.mode === 'fallback')}<button class="load-more" onclick={loadMoreItems} disabled={loadingMore}>{loadingMore ? 'CARREGANDO...' : 'MOSTRAR MAIS'} <ChevronDown size={18} /></button>{/if}
      </section>
    {/if}

  </main>
{:else}
  <main class="entry-screen">
    <section class="entry-content" role={authLoading ? 'status' : undefined}>
      <div class="brand-mark"><Warehouse size={25} strokeWidth={1.8} /></div>
      <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p>
      <h1>{authLoading ? 'VALIDANDO\nACESSO' : 'NÃO FOI POSSÍVEL\nABRIR O PAINEL'}</h1>
      {#if authLoading}
        <p class="entry-hint">Aguarde enquanto confirmamos seu acesso.</p>
      {:else}
        <p class="form-message error-message" role="alert">{errorMessage || 'Não foi possível validar seu perfil. Tente novamente.'}</p>
        {@render ErrorActions()}
        <button class="primary-button" onclick={logout}>VOLTAR AO LOGIN <span aria-hidden="true">↗</span></button>
      {/if}
    </section>
  </main>
{/if}

{#if user && userRole && liveChatOpen}
  <GeminiLiveChat scope={liveChatScope} onclose={() => liveChatOpen = false} />
{/if}

{#if imageZoom && selectedItem}
  <div class="image-zoom-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) closeImageZoom(); }}>
    <dialog open class="image-zoom-dialog" aria-modal="true" aria-label="Visualizar imagem do item">
      <header class="image-zoom-toolbar">
        <strong>{selectedItem.name} · Imagem {selectedImageIndex + 1} de {itemImages(selectedItem).length}</strong>
        <div><button type="button" aria-label="Diminuir zoom" onclick={() => changeZoom(-0.5)} disabled={imageZoomScale <= 1}>−</button><span>{Math.round(imageZoomScale * 100)}%</span><button type="button" aria-label="Aumentar zoom" onclick={() => changeZoom(0.5)} disabled={imageZoomScale >= 4}>+</button><button type="button" aria-label="Fechar imagem ampliada" onclick={closeImageZoom}><X size={20} /></button></div>
      </header>
      <div class="image-zoom-viewport"><img src={itemImages(selectedItem)[selectedImageIndex] ?? itemImages(selectedItem)[0]} alt={selectedItem.name} style:transform={`scale(${imageZoomScale})`} /></div>
    </dialog>
  </div>
{/if}

{#if itemDialog}
  <div class="dialog-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) itemDialog = false; }}>
    <dialog open class="edit-dialog" aria-labelledby="item-dialog-title">
      <header class="dialog-header"><div><p class="eyebrow">CATÁLOGO DE ESTOQUE</p><h2 id="item-dialog-title">{itemIsEditing ? 'Editar item' : userRole === 'employee' ? 'Cadastrar peça' : 'Novo item'}</h2></div><button class="icon-action" aria-label="Fechar" onclick={() => itemDialog = false}><X size={20} /></button></header>
      <form class="dialog-form" onsubmit={submitItem}>
        <div class="form-grid"><label>Nome do item<input bind:value={itemDraft.name} maxlength="120" required /></label><label>Código único<input bind:value={itemDraft.code} maxlength="64" disabled placeholder={itemIsEditing ? '' : 'Gerado automaticamente ao salvar'} /></label>{#if itemIsEditing}<label>Categoria<input bind:value={itemDraft.category} maxlength="80" /></label>{/if}<label>Tipo<select bind:value={itemDraft.itemType}><option value="piece">Peça</option><option value="component">Componente</option><option value="tool">Ferramenta</option><option value="machine">Máquina</option></select></label><label>Unidade<select bind:value={itemDraft.unit} required><option value="UN">Unidade</option><option value="M">Metros</option>{#if itemDraft.unit !== 'UN' && itemDraft.unit !== 'M'}<option value={itemDraft.unit}>{itemDraft.unit}</option>{/if}</select></label><label>{itemIsEditing ? 'Quantidade atual (movimentações)' : 'Quantidade inicial'}<input type="number" min="0" step="0.001" bind:value={itemDraft.quantity} required disabled={itemIsEditing} /></label><label>Estante<input bind:value={itemDraft.rackNumber} maxlength="20" /></label><label>Prateleira<input bind:value={itemDraft.shelfNumber} maxlength="20" /></label><label>Localização complementar<input bind:value={itemDraft.locationNote} maxlength="100" /></label><label class="wide-field">Descrição<textarea bind:value={itemDraft.description} maxlength="2000" rows="3"></textarea></label><label class="wide-field upload-control"><span>Imagens do item ({itemDraft.imageUrls.length + chosenImages.length}/6)</span><span class="upload-box"><Upload size={19} />{chosenImages.length ? `${chosenImages.length} imagem(ns) selecionada(s)` : 'Adicionar imagens'}<input type="file" accept="image/*" multiple disabled={itemDraft.imageUrls.length + chosenImages.length >= 6} onchange={(event) => { const files = Array.from(event.currentTarget.files ?? []); chosenImages = [...chosenImages, ...files].slice(0, 6 - itemDraft.imageUrls.length); event.currentTarget.value = ''; }} /></span>{#if itemDraft.imageUrls.length || chosenImages.length}<div class="image-actions">{#each itemDraft.imageUrls as image, index}<div class="image-preview-card"><img class="upload-preview" src={image} alt={`Imagem ${index + 1} do item`} /><button type="button" class="remove-image" onclick={() => removeItemImage(index)} disabled={busy}><Trash2 size={16} /> Remover</button></div>{/each}{#each chosenImages as image, index}<div class="image-preview-card"><span class="selected-image-name">{image.name}</span><button type="button" class="remove-image" onclick={() => removeChosenImage(index)} disabled={busy}><Trash2 size={16} /> Remover</button></div>{/each}</div>{/if}</label>{#if userRole === 'admin' || itemIsEditing}<label class="check-label"><input type="checkbox" bind:checked={itemDraft.active} /> Item ativo</label>{/if}
          <div class="wide-field ai-cadastro-action">
            <button type="button" class="quiet-button" onclick={openAiCadastroPicker} disabled={aiCadastroStatus !== 'enabled' || aiCadastroBusy || !(itemDraft.imageUrls.length || chosenImages.length)}>
              {aiCadastroStatus === 'disabled' ? 'Recurso desligado' : aiCadastroStatus === 'checking' ? 'Verificando disponibilidade...' : aiCadastroStatus === 'error' ? 'IA indisponível' : aiCadastroBusy ? 'Lendo imagem...' : itemDraft.imageUrls.length || chosenImages.length ? 'Completar com IA' : 'Adicione uma imagem'}
            </button>
            {#if aiCadastroError && aiCadastroStatus === 'error'}<small role="alert">{aiCadastroError}</small>{/if}
          </div>
        </div>
        <section class="custom-editor"><div class="section-heading"><div><p class="eyebrow">FLEXÍVEL POR ITEM</p><h3>Informações adicionais</h3></div><button type="button" class="add-field-button" onclick={addCustomField}><Plus size={16} /> Adicionar campo</button></div>
          {#each itemDraft.customFields as field, index (field.id)}<div class="custom-row"><label>Nome do campo<input bind:value={field.label} maxlength="60" placeholder="Ex.: Fabricante" /></label><label>Informação<input bind:value={field.value} maxlength="250" placeholder="Valor" /></label><button type="button" class="remove-field" aria-label="Remover campo" title="Remover campo" onclick={() => itemDraft.customFields = itemDraft.customFields.filter((_, position) => position !== index)}><Trash2 size={17} /></button></div>{/each}
          {#if !itemDraft.customFields.length}<p class="form-hint">Nenhuma informação adicional.</p>{/if}
        </section>
        {#if errorMessage}<p class="form-message error-message" role="alert">{errorMessage}</p>{@render ErrorActions()}{/if}
        <div class="dialog-actions"><button class="quiet-button" type="button" onclick={() => itemDialog = false}>Cancelar</button><button class="primary-action" type="submit" disabled={busy}>{busy ? 'SALVANDO...' : itemIsEditing ? 'SALVAR ALTERAÇÕES' : userRole === 'employee' ? 'CADASTRAR PEÇA' : 'SALVAR ITEM'} <Check size={17} /></button></div>
      </form>
    </dialog>
  </div>
{/if}

{#if aiCadastroPickerOpen}
  <div class="dialog-backdrop ai-cadastro-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) closeAiCadastroPicker(); }}>
    <dialog open class="edit-dialog ai-completion-dialog" aria-labelledby="ai-cadastro-title">
      <header class="dialog-header">
        <div><p class="eyebrow">LEITURA DE IMAGEM</p><h2 id="ai-cadastro-title">{aiCadastroStage === 'picker' ? 'Escolha uma imagem' : 'Sugestões da IA'}</h2></div>
        <button type="button" class="icon-action" aria-label="Fechar" onclick={closeAiCadastroPicker}><X size={20} /></button>
      </header>
      <div class="ai-cadastro-content">
        {#if aiCadastroStage === 'picker'}
          <p>Selecione uma foto do item para sugerir informações.</p>
          <div class="ai-image-choices">
            {#each aiImageChoices as choice, index}
              <button type="button" class:chosen={aiSelectedImageIndex === index} aria-pressed={aiSelectedImageIndex === index} onclick={() => aiSelectedImageIndex = index}>
                <img src={choice.preview} alt={choice.label} />
                <span>{choice.label}</span>
              </button>
            {/each}
          </div>
          {#if aiCadastroError}<p class="form-message error-message" role="alert">{aiCadastroError}</p>{/if}
          <div class="dialog-actions">
            <button type="button" class="quiet-button" onclick={closeAiCadastroPicker}>Cancelar</button>
            <button type="button" class="primary-action" onclick={startAiCadastro} disabled={aiCadastroBusy || !aiImageChoices.length}>
              {aiCadastroBusy ? 'LENDO IMAGEM...' : 'Ler imagem'} <ArrowRight size={17} />
            </button>
          </div>
        {:else}
          <p class="ai-suggestion-notice">Sugestões da IA. Confira com a foto antes de salvar.</p>
          <section class="ai-cadastro-chat" aria-label="Refinar sugestões com Gemini">
            <div class="ai-cadastro-chat-heading">
              <strong>Ajustar sugestões com Gemini</strong>
              <span>Peça alterações nos campos usando a mesma foto. Ex.: use X como rótulo desta medida.</span>
            </div>
            {#if aiChatMessages.length}
              <div class="ai-chat-history" aria-live="polite">
                {#each aiChatMessages as message, index (`${index}-${message.role}`)}
                  <p class:ai-chat-user={message.role === 'user'}>{message.content}</p>
                {/each}
              </div>
            {/if}
            <form class="ai-chat-compose" onsubmit={refineAiCadastro}>
              <label for="ai-chat-input">Sua solicitação</label>
              <textarea id="ai-chat-input" bind:value={aiChatInput} maxlength="500" rows="2" disabled={aiCadastroBusy} placeholder="Ex.: use X, Y e Z como rótulos das medidas."></textarea>
              <button type="submit" class="quiet-button" disabled={aiCadastroBusy || !aiChatInput.trim()}>
                {aiCadastroBusy ? 'Ajustando...' : 'Pedir ajuste'} <ArrowRight size={16} />
              </button>
            </form>
          </section>
          {#each aiCadastroWarnings as warning}
            <p class="warehouse-warning">{warning}</p>
          {/each}
          {#each aiSuggestions as suggestion, index (index)}
            <div class="ai-suggestion-row">
              <label class="ai-suggestion-select"><input type="checkbox" bind:checked={suggestion.selected} /><span>Aplicar</span></label>
              <label>Rótulo<input bind:value={suggestion.rotulo} maxlength="60" /></label>
              <label>Valor<input bind:value={suggestion.valor} maxlength="250" /></label>
              {#if suggestion.evidencia}<small class="ai-evidence">Evidência: {suggestion.evidencia}</small>{/if}
            </div>
          {/each}
          {#if aiSuggestedDescription}
            <section class="ai-description-suggestion"><strong>Descrição sugerida</strong><p>{aiSuggestedDescription}</p></section>
          {/if}
          {#if aiCadastroError}<p class="form-message error-message" role="alert">{aiCadastroError}</p>{/if}
          <div class="dialog-actions">
            <button type="button" class="quiet-button" onclick={closeAiCadastroPicker}>Cancelar</button>
            <button type="button" class="primary-action" onclick={applyAiCadastroSuggestions}>Aplicar selecionados <Check size={17} /></button>
          </div>
        {/if}
      </div>
    </dialog>
  </div>
{/if}

{#if employeeDialog}
  <div class="dialog-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) employeeDialog = false; }}>
    <dialog open class="edit-dialog employee-dialog" aria-labelledby="employee-dialog-title">
      <header class="dialog-header"><div><p class="eyebrow">ACESSO INTERNO</p><h2 id="employee-dialog-title">{employeeDraftId ? 'Editar funcionário' : 'Novo funcionário'}</h2></div><button class="icon-action" aria-label="Fechar" onclick={() => employeeDialog = false}><X size={20} /></button></header>
      <form class="dialog-form" onsubmit={submitEmployee}>
        <div class="form-grid"><label class="wide-field">Nome completo<input bind:value={employeeDraft.name} maxlength="120" required /></label><label class="wide-field">Matrícula<input bind:value={employeeDraft.matricula} maxlength="32" disabled={!employeeNeedsAccount} required /></label>
          {#if employeeNeedsAccount}<label class="wide-field">Senha inicial do mantenedor<input type="password" bind:value={employeeDraft.password} minlength="6" autocomplete="new-password" required /><span class="form-hint">Necessária para criar o acesso deste mantenedor. Ele entrará com matrícula e senha.</span></label>{/if}
          <label>Início do horário permitido<input type="time" bind:value={employeeDraft.accessStart} /></label>
          <label>Fim do horário permitido<input type="time" bind:value={employeeDraft.accessEnd} /></label>
          <span class="form-hint wide-field">Deixe os dois horários vazios para acesso sem bloqueio. A zona usada é Brasília (America/São_Paulo).</span>
          <label class="check-label"><input type="checkbox" bind:checked={employeeDraft.active} /> Acesso ativo</label><label class="check-label"><input type="checkbox" bind:checked={employeeDraft.canAdd} /> Pode adicionar materiais</label><label class="check-label"><input type="checkbox" bind:checked={employeeDraft.canWithdraw} /> Pode retirar materiais</label></div>
        {#if errorMessage}<p class="form-message error-message" role="alert">{errorMessage}</p>{@render ErrorActions()}{/if}
        <div class="dialog-actions"><button class="quiet-button" type="button" onclick={() => employeeDialog = false}>Cancelar</button><button class="primary-action" type="submit" disabled={busy}>{busy ? 'SALVANDO...' : 'SALVAR FUNCIONÁRIO'} <Check size={17} /></button></div>
      </form>
    </dialog>
  </div>
{/if}

{#if adminMovementDialog && adminMovementItem}
  <div class="dialog-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) adminMovementDialog = false; }}>
    <dialog open class="edit-dialog employee-dialog" aria-labelledby="admin-movement-title">
      <header class="dialog-header"><div><p class="eyebrow">AJUSTE AUDITÁVEL</p><h2 id="admin-movement-title">Movimentar estoque</h2></div><button class="icon-action" aria-label="Fechar" onclick={() => adminMovementDialog = false}><X size={20} /></button></header>
      <form class="dialog-form" onsubmit={submitAdminMovement}>
        <p class="admin-movement-item"><strong>{adminMovementItem.name}</strong><span>{adminMovementItem.code} · saldo {adminMovementItem.quantity} {adminMovementItem.unit}</span></p>
        <div class="segmented"><button type="button" class:chosen={adminMovementType === 'withdrawal'} onclick={() => adminMovementType = 'withdrawal'}><Minus size={17} /> Retirar</button><button type="button" class:chosen={adminMovementType === 'entry'} onclick={() => adminMovementType = 'entry'}><Plus size={17} /> Adicionar</button></div>
        <div class="form-grid admin-movement-fields"><label>Quantidade<input type="number" min="0.001" step="0.001" bind:value={adminMovementQuantity} required /></label><label>Motivo<input bind:value={adminMovementReason} maxlength="250" placeholder="Motivo do ajuste" /></label></div>
        {#if errorMessage}<p class="form-message error-message" role="alert">{errorMessage}</p>{@render ErrorActions()}{/if}
        <div class="dialog-actions"><button class="quiet-button" type="button" onclick={() => adminMovementDialog = false}>Cancelar</button><button class="primary-action" type="submit" disabled={busy || (adminMovementType === 'withdrawal' && adminMovementQuantity > adminMovementItem.quantity)}>{busy ? 'REGISTRANDO...' : 'CONFIRMAR'} <Check size={17} /></button></div>
      </form>
    </dialog>
  </div>
{/if}

{#if almoxMovementCard}
  <div class="dialog-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) closeAlmoxMovement(); }}>
    <dialog open class="edit-dialog employee-dialog almox-movement-dialog" aria-labelledby="almox-movement-title">
      <header class="dialog-header">
        <div><p class="eyebrow">ALMOXARIFADO</p><h2 id="almox-movement-title">{almoxMovementCard.tipo === 'retirada' ? 'Confirmar retirada' : 'Confirmar entrada'}</h2></div>
        <button class="icon-action" aria-label="Fechar" onclick={closeAlmoxMovement} disabled={almoxMovementBusy}><X size={20} /></button>
      </header>
      <form class="dialog-form" onsubmit={submitAlmoxMovement}>
        <p class="admin-movement-item"><strong>{almoxMovementCard.nome}</strong><span>{almoxMovementCard.item.codigo} · quantidade atual {formatWarehouseQuantity(almoxMovementCard.item.quantidadeAtual)}</span></p>
        <div class="form-grid admin-movement-fields">
          <label>Quantidade<input type="number" min="0.001" max="1000000" step="0.001" bind:value={almoxMovementQuantity} required /></label>
          <label>Data e hora<input type="datetime-local" bind:value={almoxMovementDate} required /></label>
          <label class="wide-field">Motivo <span>(opcional)</span><input bind:value={almoxMovementReason} maxlength="250" /></label>
        </div>
        <p class="balance-preview">Quantidade após: <strong class:danger-text={predictedAlmoxQuantity() < 0}>{formatWarehouseQuantity(predictedAlmoxQuantity())}</strong></p>
        {#if isAlmoxFactDateBeforeExport() && warehouseSearch?.dataExportacao}
          <p class="warehouse-warning">Esta data é anterior à exportação de {formatWarehouseDate(warehouseSearch.dataExportacao)}. Essa movimentação já está na quantidade atual e não será descontada de novo.</p>
        {/if}
        {#if almoxMovementError}<p class="form-message error-message" role="alert">{almoxMovementError}</p>{/if}
        <div class="dialog-actions">
          <button class="quiet-button" type="button" onclick={closeAlmoxMovement} disabled={almoxMovementBusy}>Cancelar</button>
          <button class="primary-action" type="submit" disabled={almoxMovementBusy || !Number.isFinite(almoxMovementQuantity) || almoxMovementQuantity <= 0}>
            {almoxMovementBusy ? 'CONFIRMANDO...' : almoxMovementConfirmation ? 'CONFIRMAR MESMO ASSIM' : 'CONFIRMAR'} <Check size={17} />
          </button>
        </div>
      </form>
    </dialog>
  </div>
{/if}

{#snippet WarehouseDiagnosisPanel()}
  <button type="button" class="quiet-button" onclick={showWarehouseDiagnosis} disabled={warehouseDiagnosisLoading}>
    {warehouseDiagnosisLoading ? 'Verificando planilha...' : 'Ver diagnóstico'}
  </button>
  {#if warehouseDiagnosisError}<p class="warehouse-error" role="alert">{warehouseDiagnosisError}</p>{/if}
  {#if warehouseDiagnosis}
    {#if warehouseDiagnosis.conclusoes.length}
      <ul class="warehouse-diagnosis">
        {#each warehouseDiagnosis.conclusoes as conclusion}<li>{conclusion}</li>{/each}
      </ul>
    {:else}
      <p class="warehouse-calculation">Nenhum problema identificado no diagnóstico da planilha.</p>
    {/if}
  {/if}
{/snippet}

{#snippet WarehouseSimpleItems(results: WarehouseSearchItem[])}
  <div class="warehouse-results">
    {#each results as item}
      {@const itemName = warehouseItemName(item)}
      <article class="warehouse-card">
        <div class="warehouse-item-heading">
          <div><h3>{itemName}</h3><span>{item.codigo}</span></div>
          {#if item.duplicado}<span class="warehouse-duplicate">Código duplicado</span>{/if}
        </div>
        {#if item.encontradoEm?.length}
          <p class="warehouse-found-in">Encontrado em: {item.encontradoEm.join(', ')}</p>
        {/if}
        {#if item.quantidadeInvalidaLinha !== null}
          <p class="warehouse-error">Quantidade inválida (linha {item.quantidadeInvalidaLinha})</p>
        {:else if item.quantidadeAtual === null}
          {#if item.linhasAjustesInvalidas.length}
            <p class="warehouse-warning">Atual incerta: confira a linha {item.linhasAjustesInvalidas[0]} de Ajustes</p>
          {:else}
            <p class="warehouse-warning">Atual incerta: confira a data da exportação e os Ajustes.</p>
          {/if}
        {:else}
          <strong class="warehouse-quantity" class:warehouse-negative={item.quantidadeAtual < 0}>
            {#if item.quantidadeAtual === 0}Zerado{:else}{formatWarehouseQuantity(item.quantidadeAtual)}{/if}
          </strong>
          {#if item.quantidadeAtual < 0}<p class="warehouse-negative-notice">Negativo: confira a planilha</p>{/if}
        {/if}
        {#if item.linhasAjustesInvalidas.length && item.quantidadeInvalidaLinha !== null}
          <p class="warehouse-warning">Atual incerta: confira a linha {item.linhasAjustesInvalidas[0]} de Ajustes</p>
        {/if}
        {#if item.quantidadeExportada !== null && item.variacao !== null && item.quantidadeAtual !== null}
          <p class="warehouse-calculation">
            Exportação de {warehouseSearch?.dataExportacao ? formatWarehouseDate(warehouseSearch.dataExportacao) : 'data inválida'}: {formatWarehouseQuantity(item.quantidadeExportada)}
            · Lançamentos desde então: {formatWarehouseVariation(item.variacao)}
            · Atual: {formatWarehouseQuantity(item.quantidadeAtual)}
          </p>
        {/if}
        {#if canMoveWarehouseItem(item)}
          <div class="warehouse-movement-actions">
            {#if userRole === 'admin' || employee?.canWithdraw}
              <button class="quiet-button" onclick={() => openAlmoxMovement(item, itemName, 'retirada')}>Retirar</button>
            {/if}
            {#if userRole === 'admin' || employee?.canAdd}
              <button class="primary-action" onclick={() => openAlmoxMovement(item, itemName, 'entrada')}>Entrada</button>
            {/if}
          </div>
        {/if}
      </article>
    {/each}
  </div>
{/snippet}

{#snippet WarehouseSearchResults()}
  {#if search.trim()}
    <section class="warehouse-search-section" aria-live="polite">
      {#if warehouseSearch}
        <div class="inventory-section-heading">
          <h2>Almoxarifado{#if warehouseSearch.dataExportacao} · exportação de {formatWarehouseDate(warehouseSearch.dataExportacao)}{/if}</h2>
          <span>{warehouseSearch.totalEncontrados} {warehouseSearch.totalEncontrados === 1 ? 'item encontrado' : 'itens encontrados'}</span>
        </div>
        {#if warehouseSearch.termosUsados.length}
          <div class="warehouse-search-terms" aria-label="Termos reconhecidos">
            {#each warehouseSearch.termosUsados as term}<span>{term}</span>{/each}
          </div>
        {/if}
        {#if warehouseSearch.termosNaoEncontrados.length}
          <p class="warehouse-warning">Não encontrei: {warehouseSearch.termosNaoEncontrados.join(', ')}.</p>
        {/if}
        {#if warehouseSearch.sugestoes.length}
          <p class="warehouse-search-suggestions">Você quis dizer: {warehouseSearch.sugestoes.join(', ')}?</p>
        {/if}
      {/if}
      {#if warehouseAiSearch?.mode === 'ai' && (warehouseAiSearch.intencao === 'retirar' || warehouseAiSearch.intencao === 'entrada')}
        {@const aiResults = warehouseAiSearch.resultados ?? []}
        {@const warehouseResults = aiResults.filter((item) => item.fonte === 'almox')}
        {@const siteResults = aiResults.filter((item) => item.fonte === 'site')}
        <div class="warehouse-ai-answer">
          <p>{warehouseAiSearch.resposta}</p>
          {#if warehouseAiNotice}<p class="warehouse-warning" role="status">{warehouseAiNotice}</p>{/if}
          {#if (warehouseAiSearch.intencao === 'retirar' || warehouseAiSearch.intencao === 'entrada') && warehouseAiSearch.permitido === false}
            <p class="warehouse-warning" role="alert">Você não tem permissão para esta operação</p>
          {/if}
        </div>
        {#each warehouseAiSearch.avisos ?? [] as warning}
          <p class="warehouse-warning">{warning}</p>
        {/each}
        {@const isAiMovement = warehouseAiSearch.intencao === 'retirar' || warehouseAiSearch.intencao === 'entrada'}
        {#if isAiMovement}
          <div class="inventory-section-heading"><h2>Almoxarifado</h2></div>
          {@const filteredWarehouseResults = warehouseResults.filter(warehouseAiResultMatchesLocation)}
          {#if filteredWarehouseResults.length}
            <div class="warehouse-results">
              {#each filteredWarehouseResults as item}
                <article class="warehouse-card">
                  <div class="warehouse-item-heading">
                    <div><h3>{item.nome}</h3><span>{item.codigo}</span></div>
                    <span class="warehouse-situation" class:warehouse-negative={item.quantidade < 0}>{item.situacao}</span>
                  </div>
                  {#if item.item.duplicado}<span class="warehouse-duplicate">Código duplicado</span>{/if}
                  <strong class="warehouse-quantity" class:warehouse-negative={item.quantidade < 0}>
                    {#if item.quantidade === 0}Zerado{:else}{formatWarehouseQuantity(item.quantidade)}{/if}
                  </strong>
                  {#if item.quantidade < 0}<p class="warehouse-negative-notice">Negativo: confira a planilha</p>{/if}
                  {#if item.motivo}<p class="warehouse-calculation">{item.motivo}</p>{/if}
                  {#if (warehouseAiSearch.intencao === 'retirar' || warehouseAiSearch.intencao === 'entrada') && warehouseAiSearch.permitido === true && !item.item.duplicado}
                    <div class="warehouse-movement-actions">
                      {#if warehouseAiSearch.intencao === 'retirar'}
                        <button type="button" class="quiet-button" onclick={() => openAlmoxMovement(item.item, item.nome, 'retirada')}>Retirar</button>
                      {:else}
                        <button type="button" class="primary-action" onclick={() => openAlmoxMovement(item.item, item.nome, 'entrada')}>Entrada</button>
                      {/if}
                    </div>
                  {/if}
                </article>
              {/each}
            </div>
          {:else}
            <p class="warehouse-empty">{locationFilter ? 'Nenhum resultado do almoxarifado corresponde à localização.' : 'Nenhum item selecionado no almoxarifado.'}</p>
          {/if}
          <div class="inventory-section-heading"><h2>Site</h2></div>
          {@const filteredSiteResults = siteResults.filter(warehouseAiResultMatchesLocation)}
          {#if filteredSiteResults.length}
            <div class="warehouse-results">
              {#each filteredSiteResults as item}
                {@const inventoryItem = findSiteInventoryItem(item.id)}
                <article class="warehouse-card">
                  <div class="warehouse-item-heading">
                    <div><h3>{item.nome}</h3><span>{item.codigo}</span></div>
                    <span class="warehouse-situation" class:warehouse-negative={item.quantidade < 0}>{item.situacao}</span>
                  </div>
                  <p class="warehouse-calculation">{item.localizacao || 'Localização não cadastrada'}</p>
                  {#each item.fotos as photo}
                    {@const image = inventoryItem ? itemImages(inventoryItem)[photo.indice] : ''}
                    {#if image}
                      <div class="ai-photo-result">
                        <img src={image} alt={`Foto ${photo.indice + 1} de ${item.nome}`} loading="lazy" />
                        <div><strong>{photo.origem === 'cache' ? `Lido na foto em ${formatPhotoReadDate(photo.lidoEm ?? '')}` : 'Lido na foto'}</strong>
                          {#if photo.evidencia}<small>{photo.evidencia}</small>{/if}
                          <small>Confira na foto antes de usar.</small>
                        </div>
                      </div>
                    {/if}
                  {/each}
                  <strong class="warehouse-quantity" class:warehouse-negative={item.quantidade < 0}>
                    {#if item.quantidade === 0}Zerado {item.unidade}{:else}{formatWarehouseQuantity(item.quantidade)} {item.unidade}{/if}
                  </strong>
                  {#if item.quantidade < 0}<p class="warehouse-negative-notice">Negativo: confira o cadastro</p>{/if}
                  {#if item.motivo}<p class="warehouse-calculation">{item.motivo}</p>{/if}
                  {#if (warehouseAiSearch.intencao === 'retirar' || warehouseAiSearch.intencao === 'entrada') && warehouseAiSearch.permitido === true && inventoryItem}
                    <div class="warehouse-movement-actions">
                      {#if warehouseAiSearch.intencao === 'retirar'}
                        <button type="button" class="quiet-button" onclick={() => openAiSiteMovement(inventoryItem, 'retirar')}>Retirar</button>
                      {:else}
                        <button type="button" class="primary-action" onclick={() => openAiSiteMovement(inventoryItem, 'entrada')}>Entrada</button>
                      {/if}
                    </div>
                  {/if}
                  <div class="warehouse-movement-actions">
                    <button type="button" class="quiet-button" onclick={() => void openAiSiteDetails(item.id)}>Ver ficha</button>
                  </div>
                </article>
              {/each}
            </div>
          {:else}
            <p class="warehouse-empty">{locationFilter ? 'Nenhum resultado do site corresponde à localização.' : 'Nenhum resultado no site.'}</p>
          {/if}
        {/if}
      {/if}
      {#if warehouseSearch}
        {#each [...new Set(warehouseSearch.avisos)] as warning}
          <p class="warehouse-warning">{warning}</p>
        {/each}
        {#if warehouseSearch.itens.length}
          {@render WarehouseSimpleItems(warehouseSearch.itens)}
          {#if warehouseSearch.itens.length < warehouseSearch.totalEncontrados}
            <button type="button" class="load-more" onclick={() => void loadMoreWarehouseResults()} disabled={warehouseLoadingMore}>
              {warehouseLoadingMore ? 'Carregando...' : 'Mostrar mais'}
            </button>
          {/if}
        {:else if !warehouseLoading && !warehouseError}
          {#if userRole === 'admin'}
            <p class="warehouse-empty">{warehouseSearch.mensagemSemResultado ?? 'Nenhum resultado no almoxarifado.'}</p>
            {@render WarehouseDiagnosisPanel()}
          {:else}
            <p class="warehouse-empty">{warehouseSearch.mensagemSemResultado ?? 'Nenhum item encontrado no almoxarifado. Se a planilha foi atualizada hoje, avise o administrador.'}</p>
          {/if}
        {/if}
      {/if}
      {#if warehouseLoading}<p class="warehouse-loading">Buscando no almoxarifado...</p>{/if}
      {#if warehouseError}
        {#if userRole === 'admin'}
          <p class="warehouse-error" role="alert">Não foi possível consultar o almoxarifado: {warehouseError}</p>
          {@render WarehouseDiagnosisPanel()}
        {:else}
          <p class="warehouse-empty">Nenhum item encontrado no almoxarifado. Se a planilha foi atualizada hoje, avise o administrador.</p>
        {/if}
      {/if}
    </section>
  {/if}
{/snippet}

{#snippet MovementList(entries: StockMovement[])}
  <div class="movement-list">
    {#each entries as movement (movement.id)}
      <article class="movement-row">
        <span class="movement-icon" class:movement-in={movement.movementType === 'entry' || movement.movementType === 'item_created' || movement.movementType === 'item_restored'}>
          {#if movement.movementType === 'login'}<LogIn size={18} />
          {:else if movement.movementType === 'entry' || movement.movementType === 'item_created' || movement.movementType === 'item_restored'}<PackagePlus size={18} />
          {:else if movement.movementType === 'withdrawal'}<ArrowDownLeft size={18} />
          {:else}<Trash2 size={18} />{/if}
        </span>
        <div class="movement-copy">
          <strong>{movement.itemNameSnapshot}</strong>
          <span>{movement.employeeNameSnapshot} · {movement.matriculaSnapshot} · {movement.itemCode}</span>
          <small>{movement.reason || movementLabel(movement.movementType)} · {formatDate(movement.createdAt?.seconds)}</small>
        </div>
        <div class="movement-quantity" class:entry-quantity={movement.movementType === 'entry' || movement.movementType === 'item_created' || movement.movementType === 'item_restored'}>
          {#if movement.movementType === 'login'}
            <strong>ENTROU</strong>
            <small>Acesso ao sistema</small>
          {:else if movement.movementType === 'entry' || movement.movementType === 'withdrawal'}
            <strong>{movement.movementType === 'entry' ? '+' : '−'}{movement.quantity}</strong>
            <small>{movement.quantityBefore} → {movement.quantityAfter}</small>
          {:else}
            <strong>{movement.movementType === 'item_created' ? 'CADASTRADO' : movement.movementType === 'item_restored' ? 'RESTAURADO' : 'EXCLUÍDO'}</strong>
            <small>Saldo: {movement.quantity} {movement.unitSnapshot ?? ''}</small>
          {/if}
        </div>
        {#if reversedMovementIds.includes(movement.id)}
          <span class="movement-reversed">REVERTIDO</span>
        {:else if page === 'movements' && canUndoHistoryMovement(movement)}
          <button type="button" class="movement-undo" onclick={() => undoHistoryMovement(movement)} disabled={Boolean(undoingMovementId)}>
            {undoingMovementId === movement.id ? 'REVERTENDO...' : 'Desfazer'}
          </button>
        {/if}
      </article>
    {/each}
  </div>
{/snippet}

{#if user && userRole}
  <div class="gemini-status-dock">
    {#if geminiStatusOpen}
      <section class="gemini-status-panel" aria-label="Status do Gemini">
        <header><strong>{geminiStatusUnavailable ? 'Status indisponível' : geminiStatus?.titulo ?? 'Verificando Gemini...'}</strong><button type="button" aria-label="Fechar status" onclick={() => { geminiStatusOpen = false; }}><X size={16} /></button></header>
        {#if geminiStatusUnavailable}
          <p>Não foi possível consultar o status do Gemini.</p>
        {:else if geminiStatus}
          {#if geminiStatus.motivo}<p>{geminiStatus.motivo}</p>{/if}
          {#if userRole === 'admin'}
            <dl>
              <div><dt>Modelo</dt><dd>{geminiStatus.modelo ?? 'Não configurado'}</dd></div>
              <div><dt>Uso hoje</dt><dd>{geminiStatus.usoHoje ?? '—'} / {geminiStatus.limiteDia ?? '—'}</dd></div>
              <div><dt>Último resultado</dt><dd>{geminiStatus.ultimoResultado ? geminiStatus.ultimoResultado.ok ? 'Sucesso' : geminiStatus.ultimoResultado.motivo ?? 'Falhou' : 'Sem chamadas registradas'}</dd></div>
              <div><dt>Última chamada</dt><dd>{formatGeminiStatusDate(geminiStatus.ultimoResultado?.quando)}</dd></div>
              <div><dt>Verificado</dt><dd>{formatGeminiStatusDate(geminiStatus.verificadoEm)}</dd></div>
            </dl>
            {#if geminiTestMessage}<p class="gemini-test-message" role="status">{geminiTestMessage}</p>{/if}
            <button type="button" class="primary-action" onclick={runGeminiStatusTest} disabled={geminiTestBusy || geminiStatus.estado === 'desligado'}>
              {geminiTestBusy ? 'Testando...' : 'Testar agora'}
            </button>
          {/if}
        {:else}
          <p>{geminiStatusLoading ? 'Verificando status...' : 'Status indisponível'}</p>
        {/if}
      </section>
    {/if}
    <button
      type="button"
      class="gemini-status-trigger"
      class:gemini-status--ativo={geminiStatus?.estado === 'ativo'}
      class:gemini-status--atencao={geminiStatus?.estado === 'atencao'}
      class:gemini-status--erro={geminiStatus?.estado === 'erro'}
      class:gemini-status--desligado={!geminiStatus || geminiStatus.estado === 'desligado' || geminiStatusUnavailable}
      aria-expanded={geminiStatusOpen}
      aria-label={geminiStatusUnavailable ? 'Gemini, status indisponível' : `Gemini, ${geminiStatus?.titulo ?? 'verificando status'}`}
      onclick={() => { geminiStatusOpen = !geminiStatusOpen; }}
    >
      <span class="gemini-status-dot"></span>
      <span>Gemini</span>
    </button>
  </div>
{/if}