/* eslint-disable perfectionist/sort-interfaces */
import * as NotificationTypes from 'Protobufs/steam/steammessages_clientnotificationtypes';
import { ProtobufClass } from 'shared/protobuf';

type ClientNotificationTypeMap = {
  [K in keyof typeof ClientNotificationType]: object;
};

/**
 * @dontSort
 */
export interface NotificationTargets extends ClientNotificationTypeMap {
  [ClientNotificationType.DownloadCompleted]: CClientNotificationDownloadCompletedNotificationTarget;

  [ClientNotificationType.FriendInvite]: NotificationTarget;

  [ClientNotificationType.FriendInGame]: CClientNotificationFriendInGameNotificationTarget;

  [ClientNotificationType.FriendOnline]: CClientNotificationFriendOnlineNotificationTarget;

  [ClientNotificationType.Achievement]: CClientNotificationAchievementNotificationTarget;

  [ClientNotificationType.LowBattery]: CClientNotificationLowBatteryNotificationTarget;

  [ClientNotificationType.SystemUpdate]: CClientNotificationSystemUpdateNotificationTarget;

  [ClientNotificationType.FriendMessage]: CClientNotificationFriendMessageNotificationTarget;

  [ClientNotificationType.GroupChatMessage]: CClientNotificationGroupChatMessageNotificationTarget;

  [ClientNotificationType.FriendInviteRollup]: CClientNotificationFriendInviteRollupNotificationTarget;

  [ClientNotificationType.FamilySharingStopPlaying]: CClientNotificationFamilySharingStopPlayingNotificationTarget;

  [ClientNotificationType.Screenshot]: CClientNotificationScreenshotNotificationTarget;

  [ClientNotificationType.CloudSyncFailure]: CClientNotificationCloudSyncFailureNotificationTarget;

  [ClientNotificationType.CloudSyncConflict]: CClientNotificationCloudSyncConflictNotificationTarget;

  [ClientNotificationType.IncomingVoiceChat]: CClientNotificationIncomingVoiceChatNotificationTarget;

  [ClientNotificationType.ClaimSteamDeckRewards]: CClientNotificationClaimSteamDeckRewardsNotificationTarget;

  [ClientNotificationType.GiftReceived]: NotificationTarget;

  [ClientNotificationType.ItemAnnouncement]: NotificationTarget;

  [ClientNotificationType.HardwareSurvey]: CClientNotificationHardwareSurveyPendingNotificationTarget;

  [ClientNotificationType.LowDiskSpace]: CClientNotificationLowDiskSpaceNotificationTarget;

  [ClientNotificationType.BatteryTemperature]: CClientNotificationBatteryTemperatureNotificationTarget;

  [ClientNotificationType.DockUnsupportedFirmware]: CClientNotificationDockUnsupportedFirmwareNotificationTarget;

  [ClientNotificationType.CannotReadControllerGuideButton]: CClientNotificationCannotReadControllerGuideButtonNotificationTarget;

  [ClientNotificationType.Comment]: NotificationTarget;

  [ClientNotificationType.Wishlist]: NotificationTarget;

  [ClientNotificationType.TradeOffer]: NotificationTarget;

  [ClientNotificationType.AsyncGame]: NotificationTarget;

  [ClientNotificationType.General]: NotificationTarget;

  [ClientNotificationType.HelpRequest]: NotificationTarget;

  [ClientNotificationType.OverlaySplashScreen]: CClientNotificationOverlaySplashScreenNotificationTarget;

  [ClientNotificationType.BroadcastAvailableToWatch]: CClientNotificationBroadcastAvailableToWatchNotificationTarget;

  [ClientNotificationType.TimedTrialRemaining]: CClientNotificationTimedTrialRemainingNotificationTarget;

  [ClientNotificationType.LoginRefresh]: CClientNotificationLoginRefreshNotificationTarget;

  [ClientNotificationType.MajorSale]: NotificationTarget;

  [ClientNotificationType.TimerExpired]: CClientNotificationTimerExpiredNotificationTarget;

  [ClientNotificationType.ModeratorMsg]: NotificationTarget;

  [ClientNotificationType.SteamInputActionSetChanged]: CClientNotificationSteamInputActionSetChangedNotificationTarget;

  [ClientNotificationType.RemoteClientConnection]: CClientNotificationRemoteClientConnectionNotificationTarget;

  [ClientNotificationType.RemoteClientStartStream]: CClientNotificationRemoteClientStartStreamNotificationTarget;

  [ClientNotificationType.StreamingClientConnection]: CClientNotificationStreamingClientConnectionNotificationTarget;

  [ClientNotificationType.FamilyInvite]: NotificationTarget;

  [ClientNotificationType.PlaytimeWarning]: CClientNotificationPlaytimeWarningNotificationTarget;

  [ClientNotificationType.FamilyPurchaseRequest]: NotificationTarget;

  [ClientNotificationType.FamilyPurchaseRequestResponse]: NotificationTarget;

  [ClientNotificationType.ParentalFeatureRequest]: NotificationTarget;

  [ClientNotificationType.ParentalPlaytimeRequest]: NotificationTarget;

  [ClientNotificationType.GameRecordingError]: CClientNotificationGameRecordingErrorNotificationTarget;

  [ClientNotificationType.ParentalFeatureResponse]: NotificationTarget;

  [ClientNotificationType.ParentalPlaytimeResponse]: NotificationTarget;

  [ClientNotificationType.RequestedGameAdded]: NotificationTarget;

  [ClientNotificationType.ClipDownloaded]: NotificationTarget;

  [ClientNotificationType.GameRecordingStart]: CClientNotificationGameRecordingStartNotificationTarget;

  [ClientNotificationType.GameRecordingStop]: CClientNotificationGameRecordingStopNotificationTarget;

  [ClientNotificationType.GameRecordingUserMarkerAdded]: CClientNotificationGameRecordingUserMarkerAddedNotificationTarget;

  [ClientNotificationType.GameRecordingInstantClip]: CClientNotificationGameRecordingInstantClipNotificationTarget;

  [ClientNotificationType.PlaytestInvite]: NotificationTarget;

  [ClientNotificationType.TradeReversal]: NotificationTarget;

  [ClientNotificationType.HardwareUpdateAvailable]: CClientNotificationHardwareUpdateAvailableNotificationTarget;

  [ClientNotificationType.ControllerLowBattery]: CClientNotificationControllerLowBatteryNotificationTarget;

  [ClientNotificationType.ControllerConnected]: CClientNotificationControllerConnectedNotificationTarget;

  [ClientNotificationType.ControllerDisconnected]: CClientNotificationControllerDisconnectedNotificationTarget;

  [ClientNotificationType.LoggedInAsUser]: CClientNotificationLoggedInAsUserNotificationTarget;

  [ClientNotificationType.RestartNeeded]: CClientNotificationRestartNeededNotificationTarget;

  [ClientNotificationType.RedeemFramePromo]: CClientNotificationRedeemFramePromoNotificationTarget;
}

export interface CClientNotificationDownloadCompletedNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  bEnableInReducedUI: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationDownloadCompleted>;

  showToast: boolean;

  sound: number;

  strTest: string;
}

export interface CClientNotificationFriendInviteRollupNotificationTarget {
  fnTest(): unknown;

  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<NotificationTypes.CClientNotificationFriendInviteRollup>;

  showToast: boolean;

  strTest: string;
}

export interface CClientNotificationFamilySharingStopPlayingNotificationTarget {
  bCritical: boolean;

  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<NotificationTypes.CClientNotificationFamilySharingStopPlaying>;

  showToast: boolean;

  sound: number;
}

export interface CClientNotificationScreenshotNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  showToast(): unknown;

  bEnableInReducedUI: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationScreenshot>;

  strTest: string;
}

interface SoundNotificationTarget<T> {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  eFeature: Feature;

  proto: ProtobufClass<T>;

  showToast: boolean;

  sound: number;

  strTest: string;
}

export interface CClientNotificationCloudSyncFailureNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationCloudSyncFailure> {}

export interface CClientNotificationCloudSyncConflictNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationCloudSyncConflict> {}

export interface CClientNotificationIncomingVoiceChatNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  eFeature: Feature;

  playSound: boolean;

  proto: ProtobufClass<NotificationTypes.CClientNotificationIncomingVoiceChat>;

  showToast: boolean;

  strTest: string;

  toastDurationMS: number;
}

export interface CClientNotificationClaimSteamDeckRewardsNotificationTarget {
  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<NotificationTypes.CClientNotificationClaimSteamDeckRewards>;

  showToast: boolean;

  sound: number;

  toastDurationMS: number;
}

/** @compareOriginalName InvalidName */
export interface NotificationTarget {
  fnTest(): unknown;

  fnTray?(e: unknown, t: unknown): void;

  bEnableInReducedUI?: boolean;

  eFeature: Feature;

  showToast?: boolean;

  sound?: number;

  strTest: string;
}

export interface CClientNotificationHardwareSurveyPendingNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationHardwareSurveyPending> {}

interface CriticalToastNotificationTarget<T> {
  bCritical: boolean;

  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<T>;

  showToast: boolean;

  sound: number;

  toastDurationMS: number;
}

export interface CClientNotificationLowDiskSpaceNotificationTarget extends CriticalToastNotificationTarget<NotificationTypes.CClientNotificationLowDiskSpace> {}

export interface CClientNotificationBatteryTemperatureNotificationTarget extends CriticalToastNotificationTarget<NotificationTypes.CClientNotificationBatteryTemperature> {}

export interface CClientNotificationDockUnsupportedFirmwareNotificationTarget {
  fnShowModal(): void;

  fnTray(e: unknown, t: unknown): void;

  bCritical: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationDockUnsupportedFirmware>;

  showToast: boolean;

  sound: number;
}

export interface CClientNotificationCannotReadControllerGuideButtonNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  bCritical: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationCannotReadControllerGuideButton>;

  showToast: boolean;

  sound: number;

  strTest: string;

  toastDurationMS: number;
}

interface FriendStatusNotificationTarget<T> {
  fnShowInTray(_e: unknown): unknown;

  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  playSound(lt: unknown, Mt: unknown): unknown;

  showToast(e: unknown): boolean;

  eFeature: Feature;

  nRemoveFromTraySec: number;

  proto: ProtobufClass<T>;

  sound: number;

  strTest: string;
}

export interface CClientNotificationFriendInGameNotificationTarget extends FriendStatusNotificationTarget<NotificationTypes.CClientNotificationFriendInGame> {}

interface StandaloneToastNotificationTarget<T> {
  displayToastAlone: boolean;

  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<T>;

  showToast: boolean;
}

export interface CClientNotificationOverlaySplashScreenNotificationTarget extends StandaloneToastNotificationTarget<NotificationTypes.CClientNotificationOverlaySplashScreen> {}

export interface CClientNotificationBroadcastAvailableToWatchNotificationTarget extends StandaloneToastNotificationTarget<NotificationTypes.CClientNotificationBroadcastAvailableToWatch> {}

export interface CClientNotificationTimedTrialRemainingNotificationTarget extends StandaloneToastNotificationTarget<NotificationTypes.CClientNotificationTimedTrialRemaining> {
  sound: number;
}

export interface CClientNotificationLoginRefreshNotificationTarget {
  bEnableInReducedUI: boolean;

  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<NotificationTypes.CClientNotificationLoginRefresh>;

  showToast: boolean;

  sound: number;
}

export interface CClientNotificationTimerExpiredNotificationTarget {
  bEnableInReducedUI: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationTimerExpired>;

  showToast: boolean;

  sound: number;

  strTest: string;
}

export interface CClientNotificationFriendOnlineNotificationTarget extends FriendStatusNotificationTarget<NotificationTypes.CClientNotificationFriendOnline> {}

export interface CClientNotificationSteamInputActionSetChangedNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  eFeature: Feature;

  playSound: boolean;

  proto: ProtobufClass<NotificationTypes.CClientNotificationSteamInputActionSetChanged>;

  showToast: boolean;

  strTest: string;
}

export interface CClientNotificationRemoteClientConnectionNotificationTarget {
  fnTest(): unknown;

  eFeature: Feature;

  playSound: boolean;

  proto: ProtobufClass<NotificationTypes.CClientNotificationRemoteClientConnection>;

  showToast: boolean;

  strTest: string;
}

export interface CClientNotificationRemoteClientStartStreamNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationRemoteClientStartStream> {}

export interface CClientNotificationStreamingClientConnectionNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  eFeature: Feature;

  playSound: boolean;

  proto: ProtobufClass<NotificationTypes.CClientNotificationStreamingClientConnection>;

  showToast: boolean;

  strTest: string;
}

export interface CClientNotificationPlaytimeWarningNotificationTarget extends CriticalToastNotificationTarget<NotificationTypes.CClientNotificationPlaytimeWarning> {
  fnTest(): unknown;
}

export interface CClientNotificationAchievementNotificationTarget {
  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  playSound(e: unknown, t: unknown): unknown;

  showToast(): unknown;

  bEnableInReducedUI: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationAchievement>;

  sound: number;

  strTest: string;
}

export interface CClientNotificationGameRecordingErrorNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationGameRecordingError> {
  bEnableInReducedUI: boolean;
}

interface GameRecordingNotificationTarget<T> {
  fnTest(): unknown;

  bEnableInReducedUI: boolean;

  eFeature: Feature;

  proto: ProtobufClass<T>;

  showToast: boolean;

  strTest: string;
}

export interface CClientNotificationGameRecordingStartNotificationTarget extends GameRecordingNotificationTarget<NotificationTypes.CClientNotificationGameRecordingStart> {}

export interface CClientNotificationGameRecordingStopNotificationTarget extends GameRecordingNotificationTarget<NotificationTypes.CClientNotificationGameRecordingStop> {}

export interface CClientNotificationGameRecordingUserMarkerAddedNotificationTarget extends GameRecordingNotificationTarget<NotificationTypes.CClientNotificationGameRecordingUserMarkerAdded> {
  fnTray(e: unknown, t: unknown): void;

  playSound: boolean;
}

export interface CClientNotificationGameRecordingInstantClipNotificationTarget extends GameRecordingNotificationTarget<NotificationTypes.CClientNotificationGameRecordingInstantClip> {}

export interface CClientNotificationLowBatteryNotificationTarget extends CriticalToastNotificationTarget<NotificationTypes.CClientNotificationLowBattery> {}

export interface CClientNotificationHardwareUpdateAvailableNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationHardwareUpdateAvailable> {}

export interface CClientNotificationSystemUpdateNotificationTarget extends SoundNotificationTarget<NotificationTypes.CClientNotificationSystemUpdate> {}

export interface CClientNotificationFriendMessageNotificationTarget {
  fnShowInTray(_e: unknown): unknown;

  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  playSound(Ie: unknown, _e: unknown): unknown;

  showToast(_e: unknown): unknown;

  bEnableInReducedUI: boolean;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationFriendMessage>;

  sound: number;

  strTest: string;
}

export interface CClientNotificationGroupChatMessageNotificationTarget {
  fnShowInTray(): unknown;

  fnTest(): unknown;

  fnTray(e: unknown, t: unknown): void;

  playSound(Ie: unknown, _e: unknown): unknown;

  showToast(): unknown;

  sound(e: unknown, t: unknown): unknown;

  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationGroupChatMessage>;

  strTest: string;
}

interface ControllerNotificationTarget<T> {
  playSound(): unknown;

  showToast(): unknown;

  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<T>;

  sound: number;

  toastDurationMS: number;
}

export interface CClientNotificationControllerLowBatteryNotificationTarget extends ControllerNotificationTarget<NotificationTypes.CClientNotificationControllerLowBattery> {
  bCritical: boolean;
}

export interface CClientNotificationControllerConnectedNotificationTarget extends ControllerNotificationTarget<NotificationTypes.CClientNotificationControllerConnected> {}

export interface CClientNotificationControllerDisconnectedNotificationTarget extends ControllerNotificationTarget<NotificationTypes.CClientNotificationControllerDisconnected> {}

export interface CClientNotificationLoggedInAsUserNotificationTarget {
  fnTest(): unknown;

  playSound(): unknown;

  showToast(): unknown;

  bEnableInReducedUI: boolean;

  /**
   * This value is an enum
   * @currentValue 0
   */
  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationLoggedInAsUser>;

  sound: number;

  strTest: string;
}

export interface CClientNotificationRestartNeededNotificationTarget {
  bEnableInReducedUI: boolean;

  /**
   * This value is an enum
   * @currentValue 0
   */
  eFeature: Feature;

  proto: ProtobufClass<NotificationTypes.CClientNotificationRestartNeeded>;

  showToast: boolean;

  sound: number;
}

export interface CClientNotificationRedeemFramePromoNotificationTarget {
  fnTest(): unknown;

  /**
   * This value is an enum
   * @currentValue 1
   */
  eFeature: Feature;

  fnTray: null;

  proto: ProtobufClass<NotificationTypes.CClientNotificationRedeemFramePromo>;

  showToast: boolean;

  sound: number;

  strTest: string;

  toastDurationMS: number;
}

export enum Feature {
  NotPresent,
  Failed,
  Disconnected,
  Disconnecting,
  Connecting,
  Connected,
  Retrying,
  Unknown,
}

/**
 * @note copied from steammessages_clientnotificationtypes.ts for easy use in tsmorph
 */
export enum ClientNotificationType {
  Invalid = 0,
  DownloadCompleted = 1,
  FriendInvite = 2,
  FriendInGame = 3,
  FriendOnline = 4,
  Achievement = 5,
  LowBattery = 6,
  SystemUpdate = 7,
  FriendMessage = 8,
  GroupChatMessage = 9,
  FriendInviteRollup = 10,
  FamilySharingStopPlaying = 12,
  Screenshot = 14,
  CloudSyncFailure = 15,
  CloudSyncConflict = 16,
  IncomingVoiceChat = 17,
  ClaimSteamDeckRewards = 18,
  GiftReceived = 19,
  ItemAnnouncement = 20,
  HardwareSurvey = 21,
  LowDiskSpace = 22,
  BatteryTemperature = 23,
  DockUnsupportedFirmware = 24,
  PeerContentUpload = 25,
  CannotReadControllerGuideButton = 26,
  Comment = 27,
  Wishlist = 28,
  TradeOffer = 29,
  AsyncGame = 30,
  General = 31,
  HelpRequest = 32,
  OverlaySplashScreen = 33,
  BroadcastAvailableToWatch = 34,
  TimedTrialRemaining = 35,
  LoginRefresh = 36,
  MajorSale = 37,
  TimerExpired = 38,
  ModeratorMsg = 39,
  SteamInputActionSetChanged = 40,
  RemoteClientConnection = 41,
  RemoteClientStartStream = 42,
  StreamingClientConnection = 43,
  FamilyInvite = 44,
  PlaytimeWarning = 45,
  FamilyPurchaseRequest = 46,
  FamilyPurchaseRequestResponse = 47,
  ParentalFeatureRequest = 48,
  ParentalPlaytimeRequest = 49,
  GameRecordingError = 50,
  ParentalFeatureResponse = 51,
  ParentalPlaytimeResponse = 52,
  RequestedGameAdded = 53,
  ClipDownloaded = 54,
  GameRecordingStart = 55,
  GameRecordingStop = 56,
  GameRecordingUserMarkerAdded = 57,
  GameRecordingInstantClip = 58,
  PlaytestInvite = 59,
  TradeReversal = 60,
  HardwareUpdateAvailable = 61,
  ControllerLowBattery = 62,
  ControllerConnected = 63,
  ControllerDisconnected = 64,
  LoggedInAsUser = 65,
  RestartNeeded = 66,
  RedeemFramePromo = 67,
}
