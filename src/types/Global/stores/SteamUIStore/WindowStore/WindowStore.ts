import type { History } from 'history';
import { EUIMode } from 'Global/managers/PopupManager';
import { ObservableMap } from 'mobx';
import { ObservableValue } from 'mobx/dist/internal';
import { Callbacks, ReducedValue } from 'shared/interfaces';
import { EUIComposition } from 'SteamClient/shared';
import { SteamUIStore } from '../';
import { DesktopOverlay } from './DesktopOverlay';
import { MenuStore } from './MenuStore';
import { SteamWindowNavigator } from './SteamWindowNavigator';

export interface WindowStore {
  AddTestWindowsOverlayBrowser(e: unknown): void;

  BHasAppWindow(e: unknown): boolean;

  BHasGamepadUIMainWindow(): boolean;

  BHasOverlayWindowForApp(e: unknown): boolean;

  BHasStandaloneConfiguratorWindow(): boolean;

  BHasStandaloneKeyboard(): boolean;

  BHasVRMainWindow(): boolean;

  BHasVRWindows(): boolean;

  CreateDesktopLoginWindow(e: unknown): unknown;

  CreateMainDesktopWindow(e: unknown): unknown;

  CreateMainGamepadUIWindow(e: unknown): unknown;

  CreateSimulatedVRWindow(): unknown;

  CreateStandaloneControllerConfiguratorWindow(e: unknown, t: unknown, r: unknown): unknown;

  CreateStandaloneKeyboardWindow(e: unknown, t: unknown, r: unknown): unknown;

  CreateSteamChinaReviewLauncherWindow(e: unknown): unknown;

  CreateVRWindow(e: unknown): unknown;

  DEBUG_GetDesiredSteamUIWindows(): Promise<unknown>;

  DEBUG_SuppressWindowType(e: unknown, t: unknown): Promise<void>;

  /**
   * @param e default: !0
   */
  EnsureMainWindowCreated(e?: boolean): void;

  GetAppFocusedWindowID(e: unknown): number;

  GetAppWindowIDs(e: unknown): unknown;

  GetControllerConfiguratorWindowFromAppID(e: unknown): unknown;

  GetInstanceForPID(e: unknown): unknown;

  GetOverlayInstance(e: unknown, t: unknown): unknown;

  GetOverlayInstances(e: unknown): unknown[];

  GetOverlayInstanceWithFallback(e: unknown, t: unknown): unknown;

  GetSteamUIWindowByType(e: unknown): unknown;

  GetWindowInstanceFromWindow(e: unknown): unknown;

  InitWithoutUser(): Promise<void>;

  OnAppNoLongerRunning(e: unknown): void;

  OnDesiredSteamUIWindowsChanged(): void;

  OnMoveGamepadUIMainWindowToPrimaryDisplay(): void;

  OnOverlayBrowserClosed(e: unknown): void;

  /**
   * @native
   */
  OnOverlayBrowserCreated(): unknown;

  /**
   * @native
   */
  OnOverlayBrowserUpdated(): unknown;

  /**
   * @native
   */
  OnOverlayNotificationPositionChanged(): unknown;

  RemoveRunningAppWindowIDs(e: unknown): void;

  SetFocusedAppWindowID(e: unknown, t: unknown): void;

  SetRunningAppWindowIDs(e: unknown, t: unknown): void;

  UpdateDesiredWindows(e: unknown): void;

  GamepadUIMainWindowInstance: undefined;

  m_mapAppOverlayPosition: Map<unknown, unknown>;

  m_mapAppWindows: ObservableMap<number, MapAppWindows>;

  m_mapDesiredWindowInstances: ObservableMap<number, WindowInstance>;

  m_mapDesiredWindows: Map<number, DesiredSteamWindow>;

  m_mapOverlayPopupByPID: ObservableMap<number, WindowInstance>;

  m_Parent: SteamUIStore;

  m_setSuppressedWindowTypes: Set<unknown>;

  m_simulatedVRGamepadUIOnDesktopInstance: undefined;

  MainRunningAppWindowIDs: unknown[] | undefined;

  MainWindowInstance: WindowInstance;

  OverlayWindows: WindowInstance[];

  SteamUIWindows: WindowInstance[];

  VRGamepadUIMainWindowInstance: undefined;

  VRGamepadUINonSimulatedMainWindowInstance: undefined;

  VRGamepadUISimulatedMainWindowInstance: undefined;
}

export interface WindowInstance {
  BCanNavigate(): boolean;

  BCanPopVRDashboardForCurrentPath(): unknown;

  BHasMenus(): unknown;

  BIsGamepadApplicationUIInitialized(): unknown;

  BIsOverlayPath(): unknown;

  BRouteMatch(e: unknown): boolean;

  BUseSeparateOverlayWindows(): boolean;

  BUseVRKeyboard(): unknown;

  BViewingPreLoginRoute(): unknown;

  CreateBrowserView(e: unknown, t?: unknown): unknown;

  Destroy(): void;

  EnsureVROverlayVisible(): void;

  FocusApplicationRoot(): void;

  GetFocusNavContext(): unknown;

  GetShowingGlobalModal(): unknown;

  GetStoreBrowser(): unknown;

  GetVROverlayKey(): unknown;

  Init(): () => void;

  InitDesktopHistory(e: unknown): () => void;

  InitFocusNavContext(e: unknown): () => void;

  InitGamepadApplicationUI(e: unknown): () => void;

  InitializeDefaultActions(): void;

  InitNavigation(e: unknown, t: unknown): () => void;

  InitVRStores(): () => void;

  IsAnyVRWindow(): boolean;

  IsControllerConfiguratorWindow(): boolean;

  IsDesktopLoginWindow(): boolean;

  IsDesktopOverlayWindow(): boolean;

  IsDesktopUIWindow(): boolean;

  IsGamepadUIOverlayWindow(): boolean;

  IsGamepadUIWindow(): boolean;

  IsMainDesktopWindow(): boolean;

  IsMainGamepadUIWindow(): boolean;

  IsMainVRGamepadUIWindow(): boolean;

  IsOverlayWindow(): unknown;

  IsStandaloneKeyboardWindow(): boolean;

  IsSteamChinaReviewLauncher(): boolean;

  IsVRGamepadUIOverlayWindow(): boolean;

  IsVRSimulatedOnDesktopWindow(): boolean;

  m_fnFocusApplicationRoot?(): void;

  /**
   * @param t default: !1
   * @param r default: !1
   * @param n default: void 0
   */
  Navigate(e: unknown, t?: boolean, r?: boolean, n?: undefined): void;

  NavigateBack(): void;

  NavigateBackToRoute(e: unknown): void;

  NavigateHistory(e: unknown): void;

  /**
   * @param e default: !1
   */
  NavigateToRunningApp(e?: boolean): void;

  /**
   * @param e default: !1
   */
  NavigateToStandaloneAppRunningControls(e?: boolean, t?: boolean): void;

  /**
   * Open a URL in the Steam main window browser.
   *
   * @param url The URL to open.
   */
  NavigateToSteamWeb(...args: Parameters<SteamWindowNavigator['SteamWeb']>): void;

  /**
   * @param t default: !1
   * @param r default: !1
   * @param n default: void 0
   */
  NavigateWithoutChangingFocus(e: unknown, t?: boolean, r?: boolean, n?: undefined): void;

  OnApplicationUIInitComplete(): void;

  OnHomeButtonPressed(): void;

  OnQuickAccessButtonPressed(): void;

  OnVirtualKeyboardShown(e: unknown): void;

  SetBrowserWindow(e: unknown): void;

  SetNavigator(e: unknown): void;

  /**
   * @native
   */
  SetNotificationPosition(): unknown;

  SetShowingGlobalModal(e: unknown): void;

  SetStoreBrowserGlass(e: unknown): void;

  SetVRDashboardBarWindow(e: unknown): void;

  ActionDescriptionStore: ActionDescriptionStore;

  BrowserWindow: Window;

  CompositionStateStore: CompositionStateStore;

  DesktopOverlay?: DesktopOverlay;

  FocusNavActiveSubscribableValue: unknown;

  FooterStore: FooterStore;

  forcedAppID?: undefined;

  HeaderStore: HeaderStore;

  History: History;

  LocationPathName?: string;

  m_ActionDescriptionStore: ActionDescriptionStore;

  m_arrBackstack: unknown[];

  m_bIsGamepadApplicationUIInitialized: boolean;

  m_BrowserWindow: Window;

  m_bShowingGlobalModal: boolean;

  m_CompositionStateStore: CompositionStateStore;

  m_currentBackstackLevel: number;

  m_DesktopOverlay?: DesktopOverlay;

  m_flLastHomePressMS: number;

  m_flLastQuickAccessPressMS: number;

  m_FocusNavContext?: undefined;

  m_FooterStore: FooterStore;

  m_HeaderStore: HeaderStore;

  m_history?: History;

  m_lastControllerConfigURL?: undefined;

  m_locationPathname?: string;

  m_MenuStore: MenuStore;

  m_ModalManager?: undefined;

  m_Navigator: SteamWindowNavigator;

  m_notificationPosition: NotificationPosition;

  /** @ignore unreliable */
  m_params: Params | Params2;

  m_setVRDashboardBarPopups: Set<unknown>;

  m_StoreBrowser?: undefined;

  m_VirtualKeyboardManager: VirtualKeyboardManager;

  m_VRDashboardBarWindow?: undefined;

  m_VRFrameStore?: undefined;

  m_VRPooledPopupStore?: undefined;

  MainRunningApp?: SteamUIStore['MainRunningApp'];

  MainRunningAppID?: SteamUIStore['MainRunningAppID'];

  MenuStore: MenuStore;

  ModalManager?: undefined;

  Navigator: SteamWindowNavigator;

  NotificationPosition: NotificationPosition;

  params: WindowInstance['m_params'];

  RunningApps: SteamUIStore['RunningApps'];

  VirtualKeyboardManager: VirtualKeyboardManager;

  VRDashboardBarPopups: Set<unknown>;

  VRDashboardBarWindow?: undefined;

  VRFrameStore?: undefined;

  VRPooledPopupStore?: undefined;

  WindowType: number;
}

/**
 * The following might have more correct information:
 * https://github.com/SteamDatabase/SteamTracking/blob/master/Protobufs/webuimessages_sharedjscontext.proto
 */
export interface DesiredSteamWindow {
  appid: number;

  bVRGamepadUIViaGamescope: boolean;

  hwndParent: number;

  nBrowserID: number;

  strAppName: string;

  unID: number;

  unPID: number;

  windowType: EWindowType;

  x: number;

  y: number;
}

export interface ActionDescriptionStore {
  BFromActiveNavTree(e: unknown, t: unknown): unknown;

  ClearActions(): void;

  GetActionDescription(e: unknown): unknown;

  GetActionDescriptions(): object | unknown;

  InitContext(e: unknown): unknown;

  IsDefaultAction(e: unknown): boolean;

  Notify(): void;

  OnActiveNavTreeChanged(j: unknown): void;

  OnFocusNavigationChanged(e: unknown, t: unknown, r: unknown): void;

  SetAction(e: unknown, t: unknown): boolean;

  SetActionDescriptionsFromMap(e: unknown): void;

  SetActionsFromMap(e: unknown): void;

  SetDefaultAction(e: unknown, t: unknown): boolean;

  SetDefaultActionsFromMap(j: unknown): void;

  SubscribeToActions(j: unknown): () => void;

  UpdateForFocusedNode(j: unknown): void;

  m_actionDescriptionChangedCallbackRegistrations: unknown[];

  m_boundActions: Map<unknown, unknown>;

  m_defaultActions: Map<unknown, unknown>;

  m_globalActionsSubscriptions: unknown[];

  m_nodeForCurrentDescriptions: undefined;
}

export interface CompositionStateStore {
  AddMinimumCompositionStateRequest(e: unknown, t: unknown): void;

  BHasAnyFocusableNonSteamWindows(): boolean;

  BHasAnyFocusableWindowsForAppID(e: unknown): boolean;

  BNumberArraysEqual(e: unknown, t: unknown): boolean;

  ChangeMinimumCompositionStateRequest(e: unknown, t: unknown, r: unknown): void;

  ComputeOverallMinimumRequestedComposition(): null;

  EnsureCorrectComposition(): void;

  EnsureCorrectGameOverlayState(): void;

  GetCompositionState(): unknown;

  GetCurrentlyFocusedAppidSubscribableValue(): unknown;

  GetCurrentlyFocusedWindowIDSubscribableValue(): unknown;

  GetName(): unknown;

  GetOverridingComposition(): unknown;

  Init(): never[];

  IsBehindSystemUI(): boolean;

  /**
   * @native
   */
  OnFocusChangeEvent(): unknown;

  RemoveMinimumCompositionStateRequest(e: unknown, t: unknown): void;

  m_bLatestAppOverlayStateActive: boolean;

  m_bPushedOverlayUISinceHidden: boolean;

  m_currentlyFocusedAppid: ObservableValue<number>;

  m_currentlyFocusedWindowID: ObservableValue<number | undefined>;

  m_eLastPushedToWebHelperCompositionState: ELastPushedToWebHelperCompositionState;

  m_eLatestCompositionState: EUIComposition;

  m_Instance: WindowInstance;

  m_mapCompositionStateRequests: Map<number, number>;

  m_mapCompostionRequestsDebugInfo: Map<unknown, unknown>;

  m_mapFocusableApps: ObservableMap<unknown, unknown>;

  m_nLatestAppID: null;
}

export interface FooterStore {
  BShowFooter(): boolean;

  HideFooter(): { unhide: () => void };

  Init(): never[];

  m_bEverHadNavSourceThatSupportsFocus: boolean;

  m_bKeyboardVisible: boolean;

  m_flCurrentFooterHeight: number;

  m_iHideFooterCount: number;

  m_Instance: WindowInstance;
}

export interface HeaderStore {
  ActivateSearchBox(): void;

  BShowHeader(): boolean;

  ClearHeaderAfterResume(): void;

  DecrementHideHeader(): void;

  Destroy(): void;

  GetCurrentBrowserAndBackstack(): { browser: unknown; bExternal: unknown; bCanEditURL: unknown };

  GetCurrentBrowserAndBackstackI(): unknown;

  GetFlexGrowPriority(): 'FlexGrowUniversalSearch' | 'FlexGrowWebBrowserURLBar';

  GetForceHeaderAfterResume(): unknown;

  IncrementHideHeader(): void;

  Init(): unknown[];

  OnAcceptSearchText(): void;

  OnPlayingElsewhere(): void;

  OnSideMenuOpen(): void;

  OnSystemResumeFromSuspend(): number;

  SetCurrentBrowserAndBackstack(e: unknown, t: unknown, r: unknown): void;

  SetUniversalSearchFocused(e: unknown): void;

  UpdateHeaderOpacityForCurrentPagedSettings(): void;

  m_AcceptSearchTextCallbackList: Callbacks<() => void>;

  m_ActivateSearchBoxCallbackList: Callbacks<() => void>;

  m_BackgroundForPagedSettingsInput?: undefined;

  m_BackgroundInput?: undefined;

  m_BackgroundOpacity: ReducedValue<number, number>;

  m_bFocusSearch: boolean;

  m_bForceHeaderAfterResume: boolean;

  m_bSuppressInteraction: ReducedValue<unknown, boolean>;

  m_currentBrowserAndBackstack: null;

  m_currentBrowserCanEditURL: boolean;

  m_currentBrowserIsExternal: boolean;

  m_flCurrentHeaderHeight: number;

  m_hResumeHeaderTimer?: undefined;

  m_iHideHeaderCount: number;

  m_Instance: WindowInstance;

  m_nNumTabbedPagesActingAsHeaderBackground: number;

  m_Opacity: ReducedValue<number, number>;

  m_OpacityInput?: undefined;

  m_rgHandles: unknown[];

  m_ShowUniversalSearch: ReducedValue<string, string>;

  m_TitleText: ReducedValue<unknown, null | string>;
}

export interface NotificationPosition {
  horizontalInset: number;

  position: number;

  verticalInset: number;
}

export interface Params {
  browserInfo: BrowserInfo;

  eWindowType: EWindowType;

  strUserAgentIdentifier: string;
}

export interface Params2 {
  appid: number;

  browserInfo: BrowserInfo;

  eWindowType: EWindowType;

  flDisplayScale: number;

  gameid: string;

  nScreenHeight: number;

  nScreenWidth: number;

  strUserAgentIdentifier: string;
}

export interface VirtualKeyboardManager {
  AddVirtualKeyboardOwner(e: unknown): void;

  BUseVRKeyboard(): unknown;

  ClearCurrentVirtualKeyboardRef(): void;

  CreateVirtualKeyboardRef(e: unknown): object | unknown;

  DeferKeypressUntil(e: unknown): void;

  DispatchKeypress(e: unknown): void;

  GetDeadKeyPending(): unknown;

  GetEnterKeyLabel(): unknown;

  HandleDeadKeyDown(e: unknown, t: unknown, r: unknown): void;

  HandleNavOut(e: unknown): boolean | undefined;

  HandleVirtualKeyDown(e: unknown, t: unknown): void;

  Init(): void;

  InitKeyboardLocation(e: unknown, t: unknown, r: unknown): void;

  QueueKeypressSend(e: unknown, t: unknown): void;

  RemoveVirtualKeyboardOwner(e: unknown): void;

  ResetDeadKeyState(): void;

  RestoreVirtualKeyboardForLastActiveElement(): void;

  /**
   * @param r default: -1
   */
  RotateKeyboardLocation(e: unknown, t: unknown, r?: number): void;

  SelectBestModalPosition(e: unknown): void;

  SendChatRadialMenuMsg(): void;

  SendClientPasteCommand(): void;

  SetActiveVirtualKeyboardTarget(e: unknown, t: unknown): void;

  SetChatRadialMenuParams(e: unknown): void;

  SetDismissOnEnterKey(e: unknown): void;

  SetTextFieldLocation(e: unknown, t: unknown, r: unknown, n: unknown): void;

  SetVirtualKeyboardActiveRef(e: unknown): void;

  SetVirtualKeyboardDone(): void;

  SetVirtualKeyboardHidden(): void;

  SetVirtualKeyboardShownInternal(e: unknown): void;

  SetVirtualKeyboardVisible(): void;

  SetVRKeyboardOnTextEnteredOverride(A: unknown): void;

  SetVRKeyboardOpenForThisInstance(A: unknown): void;

  ShowVirtualKeyboard(e: unknown, t: unknown, r: unknown): void;

  Shutdown(): void;

  UpdateIsShowingVirtualKeyboard(): void;

  IsShowingVirtualKeyboard: VirtualKeyboardManager['m_bIsInlineVirtualKeyboardOpen'];

  IsVirtualKeyboardModal: VirtualKeyboardManager['m_bIsVirtualKeyboardModal'];

  k_nKeyboardWindowOffset: number;

  k_rgKeyboardLocations: string[];

  KeyboardLocation: string;

  m_ActiveElementProps?: ActiveElementProps | undefined;

  m_bDismissOnEnter: boolean;

  m_bIsInlineVirtualKeyboardOpen: ObservableValue<boolean>;

  m_bIsVirtualKeyboardModal: ObservableValue<boolean>;

  m_bIsVirtualKeyboardShowing: ObservableValue<boolean>;

  m_bVRKeyboardOpenForThisInstance: ObservableValue<boolean>;

  m_ChatRadialMenuParams: null;

  m_cPendingKeypresses: number;

  m_currentVirtualKeyboardRef: CurrentVirtualKeyboardRef | null;

  m_fnDisposeVRKeyboardReaction: null;

  m_fnVROnTextEnteredOverride: null;

  m_hDelayHideTimeout: number;

  m_iKeyboardLocation: number;

  m_Instance: WindowInstance;

  m_KeyboardOwners: Set<unknown>;

  m_lastActiveVirtualKeyboardRef: null;

  m_OnActiveElementChanged: Callbacks<(ref: unknown) => void>;

  m_OnActiveElementClicked: Callbacks<(ref: unknown) => void>;

  m_OnTextEntered: Callbacks<(event: unknown) => void>;

  m_ownerWindow?: undefined;

  m_promiseKeypressQueue: Promise<unknown>;

  m_promiseKeypressReady: null;

  m_strDeadKeyCombined: null;

  m_strDeadKeyNext: null;

  m_strDeadKeyPending: null;

  m_textFieldLocation: null;

  OnActiveElementChanged: VirtualKeyboardManager['m_OnActiveElementChanged'];

  OnActiveElementClicked: VirtualKeyboardManager['m_OnActiveElementClicked'];

  OnTextEntered: VirtualKeyboardManager['m_OnTextEntered'];
}

export interface ELastPushedToWebHelperCompositionState {
  appidCompositionQueue: unknown[];

  eCompositionMode: null;

  windowID: number;
}

export interface BrowserInfo {
  m_eBrowserType?: EBrowserType;

  m_eUIMode: EUIMode;

  m_gameID?: string;

  m_nBrowserID: number;

  m_unAppID: number;

  m_unPID: number;
}

export interface ActiveElementProps {
  BIsElementValidForInput(): unknown;

  onEnterKeyPress: undefined;

  onKeyboardFullyVisible: undefined;

  onKeyboardNavOut: undefined;

  onKeyboardShow: undefined;

  strEnterKeyLabel: undefined;
}

export interface CurrentVirtualKeyboardRef {
  BIsActive(): unknown;

  BIsElementValidForInput(): unknown;

  /** @param e default: 100 */
  DelayHideVirtualKeyboard(e?: number): void;

  HideVirtualKeyboard(): unknown;

  SetAsCurrentVirtualKeyboardTarget(): unknown;

  ShowModalKeyboard(): unknown;

  ShowVirtualKeyboard(): unknown;

  bInVR: boolean;
}

export enum EWindowType {
  MainGamepadUI,
  OverlayGamepadUI,
  Keyboard,
  ControllerConfigurator,
  VR,
  MainDesktopUI,
  DesktopLogin,
  OverlayDesktopUI,
  SteamChinaReviewLauncher,
}

export interface MapAppWindows {
  appid: number;

  focusedWindowID: number;

  windowids: number[];
}

export enum EBrowserType {
  OffScreen,
  OpenVROverlay,
  OpenVROverlay_Dashboard,
  DirectHWND,
  DirectHWND_Borderless,
  DirectHWND_Hidden,
  ChildHWNDNative,
  Offscreen_SteamUI,
  OpenVROverlay_Subview,
}
