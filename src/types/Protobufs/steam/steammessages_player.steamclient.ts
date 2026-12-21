import { CommunityItemClass, NewSteamAnnouncementState, ProfileCustomizationType } from './enums';
import { BanContentCheckResult, UserContentDescriptorPreferences } from './steammessages_base';

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Request {
  steamid?: number;
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Response {
  sessions?: CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession[];
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession {
  appid?: number;

  device_type?: number;

  disconnected?: boolean;

  time_end?: number;

  time_start?: number;
}

export interface CPlayer_GetPlayerLinkDetails_Request {
  steamids?: number[];
}

export interface CPlayer_GetPlayerLinkDetails_Response {
  accounts?: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails[];
}

export interface CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails {
  private_data?: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData;

  public_data?: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData;
}

export interface CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData {
  account_flags?: number;

  ban_expires_time?: number;

  content_country_restricted?: boolean;

  persona_name?: string;

  privacy_state?: number;

  profile_state?: number;

  profile_url?: string;

  sha_digest_avatar?: Uint8Array;

  steamid: string;

  visibility_state?: number;
}

export interface CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData {
  account_name?: string;

  broadcast_session_id?: string;

  game_device_name?: string;

  game_device_type?: number;

  game_extra_info?: string;

  game_id?: string;

  game_is_private?: boolean;

  game_os_type?: number;

  game_server_ip_address?: number;

  game_server_port?: number;

  game_server_steam_id?: string;

  last_logoff_time?: number;

  last_seen_online?: number;

  lobby_steam_id?: string;

  persona_state?: number;

  persona_state_flags?: number;

  rich_presence_kv?: string;

  time_created?: number;

  watching_broadcast_accountid?: number;

  watching_broadcast_appid?: number;

  watching_broadcast_title?: string;

  watching_broadcast_viewers?: number;
}

export interface CPlayer_GetMutualFriendsForIncomingInvites_Request {}

export interface CPlayer_IncomingInviteMutualFriendList {
  mutual_friend_account_ids?: number[];

  steamid?: string;
}

export interface CPlayer_GetMutualFriendsForIncomingInvites_Response {
  incoming_invite_mutual_friends_lists?: CPlayer_IncomingInviteMutualFriendList[];
}

export interface CPlayer_GetOwnedGames_Request {
  appids_filter?: number[];

  include_all_free_games?: boolean;

  include_appinfo?: boolean;

  include_extended_appinfo?: boolean;

  include_family_licenses?: boolean;

  include_free_sub?: boolean;

  include_played_free_games?: boolean;

  language?: string;

  skip_unvetted_apps?: boolean;

  steamid?: number;
}

export interface CPlayer_GetOwnedGames_Response {
  game_count?: number;

  games?: CPlayer_GetOwnedGames_Response_Game[];
}

export interface CPlayer_GetOwnedGames_Response_Game {
  appid?: number;

  capsule_filename?: string;

  content_descriptorids?: number[];

  family_shared?: boolean;

  has_community_visible_stats?: boolean;

  has_dlc?: boolean;

  has_leaderboards?: boolean;

  has_market?: boolean;

  has_workshop?: boolean;

  img_icon_url?: string;

  name?: string;

  playtime_2weeks?: number;

  playtime_deck_forever?: number;

  playtime_disconnected?: number;

  playtime_forever?: number;

  playtime_linux_forever?: number;

  playtime_mac_forever?: number;

  playtime_windows_forever?: number;

  rtime_last_played?: number;

  sort_as?: string;
}

export interface CPlayer_GetPlayNext_Request {
  ignore_appids?: number[];

  max_age_seconds?: number;
}

export interface CPlayer_GetPlayNext_Response {
  appids?: number[];

  last_update_time?: number;
}

export interface CPlayer_GetFriendsGameplayInfo_Request {
  appid?: number;

  include_family_licenses?: boolean;
}

export interface CPlayer_GetFriendsGameplayInfo_Response {
  in_game?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];

  in_wishlist?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];

  owns?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];

  played_ever?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];

  played_recently?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];

  your_info?: CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo;
}

export interface CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo {
  minutes_played?: number;

  minutes_played_forever?: number;

  steamid?: string;
}

export interface CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo {
  in_wishlist?: boolean;

  minutes_played?: number;

  minutes_played_forever?: number;

  owned?: boolean;

  steamid?: string;
}

export interface CPlayer_GetGameBadgeLevels_Request {
  appid?: number;
}

export interface CPlayer_GetGameBadgeLevels_Response {
  badges?: CPlayer_GetGameBadgeLevels_Response_Badge[];

  player_level?: number;
}

export interface CPlayer_GetGameBadgeLevels_Response_Badge {
  border_color?: number;

  level?: number;

  series?: number;
}

export interface CPlayer_GetProfileBackground_Request {
  language?: string;

  steamid?: string;
}

export interface ProfileItem {
  appid?: number;

  communityitemid?: number;

  equipped_flags?: number;

  image_large?: string;

  image_small?: string;

  item_class?: number;

  item_description?: string;

  item_title?: string;

  item_type?: number;

  movie_mp4?: string;

  movie_mp4_small?: string;

  movie_webm?: string;

  movie_webm_small?: string;

  name?: string;

  profile_colors?: ProfileItem_ProfileColor[];

  tiled?: boolean;
}

export interface ProfileItem_ProfileColor {
  color?: string;

  style_name?: string;
}

export interface CPlayer_GetProfileBackground_Response {
  profile_background?: ProfileItem;
}

export interface CPlayer_SetProfileBackground_Request {
  communityitemid?: number;
}

export interface CPlayer_SetProfileBackground_Response {}

export interface CPlayer_GetMiniProfileBackground_Request {
  language?: string;

  steamid?: string;
}

export interface CPlayer_GetMiniProfileBackground_Response {
  profile_background?: ProfileItem;
}

export interface CPlayer_SetMiniProfileBackground_Request {
  communityitemid?: number;
}

export interface CPlayer_SetMiniProfileBackground_Response {}

export interface CPlayer_GetAvatarFrame_Request {
  language?: string;

  steamid?: string;
}

export interface CPlayer_GetAvatarFrame_Response {
  avatar_frame?: ProfileItem;
}

export interface CPlayer_SetAvatarFrame_Request {
  communityitemid?: number;
}

export interface CPlayer_SetAvatarFrame_Response {}

export interface CPlayer_GetAnimatedAvatar_Request {
  language?: string;

  steamid?: string;
}

export interface CPlayer_GetAnimatedAvatar_Response {
  avatar?: ProfileItem;
}

export interface CPlayer_SetAnimatedAvatar_Request {
  communityitemid?: number;
}

export interface CPlayer_SetAnimatedAvatar_Response {}

export interface CPlayer_GetSteamDeckKeyboardSkin_Request {
  language?: string;

  steamid?: string;
}

export interface CPlayer_GetSteamDeckKeyboardSkin_Response {
  steam_deck_keyboard_skin?: ProfileItem;
}

export interface CPlayer_SetSteamDeckKeyboardSkin_Request {
  communityitemid?: number;
}

export interface CPlayer_SetSteamDeckKeyboardSkin_Response {}

export interface CPlayer_GetProfileItemsOwned_Request {
  filters?: CommunityItemClass[];

  language?: string;
}

export interface CPlayer_GetProfileItemsOwned_Response {
  animated_avatars?: ProfileItem[];

  avatar_frames?: ProfileItem[];

  mini_profile_backgrounds?: ProfileItem[];

  profile_backgrounds?: ProfileItem[];

  profile_modifiers?: ProfileItem[];

  steam_deck_keyboard_skins?: ProfileItem[];

  steam_deck_startup_movies?: ProfileItem[];
}

export interface CPlayer_GetProfileItemsEquipped_Request {
  language?: string;

  steamid?: string;
}

export interface CPlayer_GetProfileItemsEquipped_Response {
  animated_avatar?: ProfileItem;

  avatar_frame?: ProfileItem;

  mini_profile_background?: ProfileItem;

  profile_background?: ProfileItem;

  profile_modifier?: ProfileItem;

  steam_deck_keyboard_skin?: ProfileItem;
}

export interface CPlayer_SetEquippedProfileItemFlags_Request {
  communityitemid?: number;

  flags?: number;
}

export interface CPlayer_SetEquippedProfileItemFlags_Response {}

export interface CPlayer_GetEmoticonList_Request {}

export interface CPlayer_GetEmoticonList_Response {
  emoticons?: CPlayer_GetEmoticonList_Response_Emoticon[];
}

export interface CPlayer_GetEmoticonList_Response_Emoticon {
  appid?: number;

  count?: number;

  name?: string;

  time_last_used?: number;

  time_received?: number;

  use_count?: number;
}

export interface CPlayer_GetCommunityBadgeProgress_Request {
  badgeid?: number;

  steamid?: number;
}

export interface CPlayer_GetCommunityBadgeProgress_Response {
  quests?: CPlayer_GetCommunityBadgeProgress_Response_Quest[];
}

export interface CPlayer_GetCommunityBadgeProgress_Response_Quest {
  completed?: boolean;

  questid?: number;
}

export interface CPlayer_GetTopAchievementsForGames_Request {
  appids?: number[];

  language?: string;

  max_achievements?: number;

  steamid?: number;
}

export interface CPlayer_GetTopAchievementsForGames_Response {
  games?: CPlayer_GetTopAchievementsForGames_Response_Game[];
}

export interface CPlayer_GetTopAchievementsForGames_Response_Achievement {
  bit?: number;

  desc?: string;

  hidden?: boolean;

  icon?: string;

  icon_gray?: string;

  name?: string;

  player_percent_unlocked?: string;

  statid?: number;
}

export interface CPlayer_GetTopAchievementsForGames_Response_Game {
  achievements?: CPlayer_GetTopAchievementsForGames_Response_Achievement[];

  appid?: number;

  total_achievements?: number;
}

export interface CPlayer_GetAchievementsProgress_Request {
  appids?: number[];

  include_unvetted_apps?: boolean;

  language?: string;

  steamid?: number;
}

export interface CPlayer_GetAchievementsProgress_Response {
  achievement_progress?: CPlayer_GetAchievementsProgress_Response_AchievementProgress[];
}

export interface CPlayer_GetAchievementsProgress_Response_AchievementProgress {
  all_unlocked?: boolean;

  appid?: number;

  base_game_total?: number;

  cache_time?: number;

  groups_completed_base?: number;

  groups_completed_dlc?: number;

  groups_total_base?: number;

  groups_total_dlc?: number;

  percentage?: number;

  total?: number;

  unlocked?: number;

  vetted?: boolean;
}

export interface CPlayer_GetGameAchievements_Request {
  appid?: number;

  hash_only?: boolean;

  language?: string;
}

export interface CPlayer_GetGameAchievements_Response {
  achievements?: CPlayer_GetGameAchievements_Response_Achievement[];

  groups?: CPlayer_GetGameAchievements_Response_Group[];

  schema_hash?: number;

  schema_version?: number;
}

export interface CPlayer_GetGameAchievements_Response_Achievement {
  archived?: boolean;

  groupid?: number;

  hidden?: boolean;

  icon?: string;

  icon_gray?: string;

  internal_key?: number;

  internal_name?: string;

  localized_desc?: string;

  localized_name?: string;

  max_progress_float?: number;

  max_progress_int?: number;

  min_progress_float?: number;

  min_progress_int?: number;

  player_percent_unlocked?: string;

  progress_type?: AchievementProgressType;
}

export interface CPlayer_GetGameAchievements_Response_Group {
  archived?: boolean;

  completion_achievements?: number;

  developeronly?: boolean;

  dlcappid?: number;

  groupid?: number;

  ispublic?: boolean;

  localized_name?: string;

  order?: number;

  total_achievements?: number;
}

export interface CPlayer_GetUserAchievements_Request {
  appid?: number;

  steamid?: number;
}

export interface CPlayer_GetUserAchievements_Response {
  achievements?: CPlayer_GetUserAchievements_Response_Achievement[];

  groups?: CPlayer_GetUserAchievements_Response_Group[];

  schema_hash?: number;

  schema_version?: number;
}

export interface CPlayer_GetUserAchievements_Response_Achievement {
  internal_key?: number;

  progress_float?: number;

  progress_int?: number;

  unlock_time?: number;

  unlocked?: boolean;
}

export interface CPlayer_GetUserAchievements_Response_Group {
  completed_achievements?: number;

  groupid?: number;

  is_achievable?: boolean;

  is_completed?: boolean;

  time_completed?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Request {
  appid?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Response {
  achievements?: CPlayer_GetGlobalAchievementPercentages_Response_Achievement[];

  groups?: CPlayer_GetGlobalAchievementPercentages_Response_Group[];
}

export interface CPlayer_GetGlobalAchievementPercentages_Response_Achievement {
  internal_key?: number;

  player_percent_unlocked?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Response_Group {
  groupid?: number;

  player_percent_completed?: number;
}

export interface CPlayer_GetUserStats_Request {
  app_running?: boolean;

  appid?: number;

  crc_schema?: number;

  crc_stats?: number;

  sha_schema?: Uint8Array;

  steamid?: number;
}

export interface CPlayer_GetUserStats_Response {
  crc_schema?: number;

  crc_stats?: number;

  schema?: Uint8Array;

  sha_schema?: Uint8Array;

  stats?: CPlayer_GetUserStats_Response_Stats[];
}

export interface CPlayer_GetUserStats_Response_Unlock_Time {
  achievement_bit?: number;

  unlock_time?: number;
}

export interface CPlayer_GetUserStats_Response_Stats {
  stat_id?: number;

  stat_value?: number;

  unlock_times?: CPlayer_GetUserStats_Response_Unlock_Time[];
}

export interface CPlayer_GetFavoriteBadge_Request {
  steamid?: number;
}

export interface CPlayer_GetFavoriteBadge_Response {
  appid?: number;

  badgeid?: number;

  border_color?: number;

  communityitemid?: number;

  has_favorite_badge?: boolean;

  item_type?: number;

  level?: number;
}

export interface CPlayer_SetFavoriteBadge_Request {
  badgeid?: number;

  communityitemid?: number;
}

export interface CPlayer_SetFavoriteBadge_Response {}

export interface CPlayer_GetProfileCustomization_Request {
  include_inactive_customizations?: boolean;

  include_purchased_customizations?: boolean;

  steamid?: string;
}

export interface ProfileCustomizationSlot {
  accountid?: number;

  appid?: number;

  badgeid?: number;

  ban_check_result?: BanContentCheckResult;

  border_color?: number;

  item_assetid?: number;

  item_classid?: number;

  item_contextid?: number;

  item_instanceid?: number;

  notes?: string;

  publishedfileid?: number;

  replay_year?: number;

  slot?: number;

  title?: string;
}

export interface ProfileCustomization {
  active?: boolean;

  customization_style?: ProfileCustomizationStyle;

  customization_type?: ProfileCustomizationType;

  large?: boolean;

  level?: number;

  purchaseid?: number;

  slots?: ProfileCustomizationSlot[];
}

export interface ProfileTheme {
  theme_id?: string;

  title?: string;
}

export interface ProfilePreferences {
  hide_profile_awards?: boolean;
}

export interface CPlayer_GetProfileCustomization_Response {
  customizations?: ProfileCustomization[];

  profile_preferences?: ProfilePreferences;

  profile_theme?: ProfileTheme;

  purchased_customizations?: CPlayer_GetProfileCustomization_Response_PurchasedCustomization[];

  slots_available?: number;
}

export interface CPlayer_GetProfileCustomization_Response_PurchasedCustomization {
  customization_type?: ProfileCustomizationType;

  level?: number;

  purchaseid?: number;
}

export interface CPlayer_GetPurchasedProfileCustomizations_Request {
  steamid?: string;
}

export interface CPlayer_GetPurchasedProfileCustomizations_Response {
  purchased_customizations?: CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization[];
}

export interface CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization {
  customization_type?: ProfileCustomizationType;

  purchaseid?: number;
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request {
  steamid?: string;
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response {
  purchased_customizations?: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization[];

  upgraded_customizations?: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization[];
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization {
  count?: number;

  customization_type?: ProfileCustomizationType;
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization {
  customization_type?: ProfileCustomizationType;

  level?: number;
}

export interface CPlayer_GetProfileThemesAvailable_Request {}

export interface CPlayer_GetProfileThemesAvailable_Response {
  profile_themes?: ProfileTheme[];
}

export interface CPlayer_SetProfileTheme_Request {
  theme_id?: string;
}

export interface CPlayer_SetProfileTheme_Response {}

export interface CPlayer_SetProfilePreferences_Request {
  profile_preferences?: ProfilePreferences;
}

export interface CPlayer_SetProfilePreferences_Response {}

export interface CPlayer_PostStatusToFriends_Request {
  appid?: number;

  status_text?: string;
}

export interface CPlayer_PostStatusToFriends_Response {}

export interface CPlayer_GetPostedStatus_Request {
  postid?: number;

  steamid?: number;
}

export interface CPlayer_GetPostedStatus_Response {
  accountid?: number;

  appid?: number;

  deleted?: boolean;

  postid?: number;

  status_text?: string;
}

export interface CPlayer_DeletePostedStatus_Request {
  postid?: number;
}

export interface CPlayer_DeletePostedStatus_Response {}

export interface CPlayer_GetLastPlayedTimes_Request {
  min_last_played?: number;
}

export interface CPlayer_GetLastPlayedTimes_Response {
  games?: CPlayer_GetLastPlayedTimes_Response_Game[];
}

export interface CPlayer_GetLastPlayedTimes_Response_Game {
  appid?: number;

  first_deck_playtime?: number;

  first_linux_playtime?: number;

  first_mac_playtime?: number;

  first_playtime?: number;

  first_windows_playtime?: number;

  last_deck_playtime?: number;

  last_linux_playtime?: number;

  last_mac_playtime?: number;

  last_playtime?: number;

  last_windows_playtime?: number;

  playtime_2weeks?: number;

  playtime_deck_forever?: number;

  playtime_disconnected?: number;

  playtime_forever?: number;

  playtime_linux_forever?: number;

  playtime_mac_forever?: number;

  playtime_windows_forever?: number;
}

export interface CPlayer_GetTimeSSAAccepted_Request {}

export interface CPlayer_GetTimeSSAAccepted_Response {
  time_chinassa_accepted?: number;

  time_ssa_accepted?: number;

  time_ssa_updated?: number;
}

export interface CPlayer_AcceptSSA_Request {
  agreement_type?: AgreementType;

  time_signed_utc?: number;
}

export interface CPlayer_AcceptSSA_Response {}

export interface CPlayer_GetNicknameList_Request {}

export interface CPlayer_GetNicknameList_Response {
  nicknames?: CPlayer_GetNicknameList_Response_PlayerNickname[];
}

export interface CPlayer_GetNicknameList_Response_PlayerNickname {
  accountid?: number;

  nickname?: string;
}

export interface CPlayer_GetPerFriendPreferences_Request {}

export interface PerFriendPreferences {
  accountid?: number;

  nickname?: string;

  notifications_sendmobile?: NotificationSetting;

  notifications_showingame?: NotificationSetting;

  notifications_showmessages?: NotificationSetting;

  notifications_showonline?: NotificationSetting;

  sounds_showingame?: NotificationSetting;

  sounds_showmessages?: NotificationSetting;

  sounds_showonline?: NotificationSetting;
}

export interface CPlayer_GetPerFriendPreferences_Response {
  preferences?: PerFriendPreferences[];
}

export interface CPlayer_SetPerFriendPreferences_Request {
  preferences?: PerFriendPreferences;
}

export interface CPlayer_SetPerFriendPreferences_Response {}

export interface CPlayer_AddFriend_Request {
  steamid?: string;
}

export interface CPlayer_AddFriend_Response {
  friend_relationship?: number;

  invite_sent?: boolean;

  result?: number;
}

export interface CPlayer_RemoveFriend_Request {
  steamid?: string;
}

export interface CPlayer_RemoveFriend_Response {
  friend_relationship?: number;
}

export interface CPlayer_IgnoreFriend_Request {
  steamid?: string;

  unignore?: boolean;
}

export interface CPlayer_IgnoreFriend_Response {
  friend_relationship?: number;
}

export interface CPlayer_GetCommunityPreferences_Request {}

export interface CPlayer_CommunityPreferences {
  parenthesize_nicknames?: boolean;

  text_filter_ignore_friends?: boolean;

  text_filter_setting?: TextFilterSetting;

  text_filter_words_revision?: number;

  timestamp_updated?: number;
}

export interface CPlayer_GetCommunityPreferences_Response {
  content_descriptor_preferences?: UserContentDescriptorPreferences;

  preferences?: CPlayer_CommunityPreferences;
}

export interface CPlayer_SetCommunityPreferences_Request {
  preferences?: CPlayer_CommunityPreferences;
}

export interface CPlayer_SetCommunityPreferences_Response {}

export interface CPlayer_GetTextFilterWords_Request {}

export interface CPlayer_TextFilterWords {
  text_filter_custom_banned_words?: string[];

  text_filter_custom_clean_words?: string[];

  text_filter_words_revision?: number;
}

export interface CPlayer_GetTextFilterWords_Response {
  words?: CPlayer_TextFilterWords;
}

export interface CPlayer_GetNewSteamAnnouncementState_Request {
  language?: number;
}

export interface CPlayer_GetNewSteamAnnouncementState_Response {
  announcement_gid?: number;

  announcement_headline?: string;

  announcement_url?: string;

  state?: NewSteamAnnouncementState;

  time_posted?: number;
}

export interface CPlayer_UpdateSteamAnnouncementLastRead_Request {
  announcement_gid?: number;

  time_posted?: number;
}

export interface CPlayer_UpdateSteamAnnouncementLastRead_Response {}

export interface CPlayer_GetPrivacySettings_Request {}

export interface CPrivacySettings {
  privacy_state?: number;

  privacy_state_friendslist?: number;

  privacy_state_gifts?: number;

  privacy_state_inventory?: number;

  privacy_state_ownedgames?: number;

  privacy_state_playtime?: number;
}

export interface CPlayer_GetPrivacySettings_Response {
  privacy_settings?: CPrivacySettings;
}

export interface CPlayer_GetDurationControl_Request {
  appid?: number;
}

export interface CPlayer_GetDurationControl_Response {
  age_verification_pending?: boolean;

  block_minors?: boolean;

  is_age_verified?: boolean;

  is_enabled?: boolean;

  is_steamchina_account?: boolean;

  seconds?: number;

  seconds_allowed_today?: number;

  seconds_today?: number;
}

export interface CPlayer_RecordDisconnectedPlaytime_Request {
  play_sessions?: CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory[];
}

export interface CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory {
  appid?: number;

  offline?: boolean;

  owner?: number;

  seconds?: number;

  session_time_start?: number;
}

export interface CPlayer_RecordDisconnectedPlaytime_Response {}

export interface CPlayer_GetMiniprofileData_Request {
  appid?: number;

  language?: string;

  steamid?: string;
}

export interface CPlayer_GetMiniprofileData_Response {
  animated_avatar?: ProfileItem;

  avatar_frame?: ProfileItem;

  avatar_hash?: string;

  favorite_badge?: CPlayer_GetMiniprofileData_Response_FavoriteBadge;

  golden_profile_appid?: number;

  in_game?: CPlayer_GetMiniprofileData_Response_InGame;

  level?: number;

  mini_profile_background?: ProfileItem;

  nickname?: string;

  persona_name?: string;

  playtime?: CPlayer_GetMiniprofileData_Response_Playtime;
}

export interface CPlayer_GetMiniprofileData_Response_FavoriteBadge {
  appid?: number;

  badgeid?: number;

  border_color?: number;

  completion_time?: number;

  game_name?: string;

  icon?: string;

  level?: number;

  name?: string;

  xp?: number;
}

export interface CPlayer_GetMiniprofileData_Response_Playtime {
  playtime_2weeks?: number;

  playtime_forever?: number;
}

export interface CPlayer_GetMiniprofileData_Response_RichPresenceKey {
  key?: string;

  value?: string;
}

export interface CPlayer_GetMiniprofileData_Response_InGame {
  appid?: number;

  device_name?: string;

  gaming_device_type?: number;

  is_non_steam?: boolean;

  name?: string;

  os_type?: number;

  rich_presence?: CPlayer_GetMiniprofileData_Response_RichPresenceKey[];
}

export interface CPlayer_LastPlayedTimes_Notification {
  games?: CPlayer_GetLastPlayedTimes_Response_Game[];
}

export interface CPlayer_FriendNicknameChanged_Notification {
  accountid?: number;

  is_echo_to_self?: boolean;

  nickname?: string;
}

export interface CPlayer_FriendEquippedProfileItemsChanged_Notification {
  accountid?: number;
}

export interface CPlayer_NewSteamAnnouncementState_Notification {
  announcement_gid?: number;

  announcement_headline?: string;

  announcement_url?: string;

  state?: NewSteamAnnouncementState;

  time_posted?: number;
}

export interface CPlayer_CommunityPreferencesChanged_Notification {
  content_descriptor_preferences?: UserContentDescriptorPreferences;

  preferences?: CPlayer_CommunityPreferences;
}

export interface CPlayer_TextFilterWordsChanged_Notification {
  words?: CPlayer_TextFilterWords;
}

export interface CPlayer_PerFriendPreferencesChanged_Notification {
  accountid?: number;

  preferences?: PerFriendPreferences;
}

export interface CPlayer_PrivacySettingsChanged_Notification {
  privacy_settings?: CPrivacySettings;
}

export enum AchievementProgressType {
  Invalid = 0,
  Int = 1,
  Float = 2,
}

export enum ProfileCustomizationStyle {
  Default = 0,
  Selected = 1,
  Rarest = 2,
  MostRecent = 3,
  Random = 4,
  HighestRated = 5,
}

export enum AgreementType {
  Invalid = -1,
  GlobalSSA = 0,
  ChinaSSA = 1,
}

export enum NotificationSetting {
  NotifyUseDefault = 0,
  Always = 1,
  Never = 2,
}

export enum TextFilterSetting {
  SteamLabOptedOut = 0,
  Enabled = 1,
  EnabledAllowProfanity = 2,
  Disabled = 3,
}
