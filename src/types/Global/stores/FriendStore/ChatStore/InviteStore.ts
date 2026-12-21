import { ObservableMap } from 'mobx';

export interface InviteStore {
  AcceptInvite(e: unknown, t: unknown): unknown;

  AcceptVoiceChannelInvite(e: unknown, t: unknown): unknown;

  DismissVoiceChannelInvite(e: unknown): void;

  GetDirectInviteInfo(e: unknown, t: unknown, r: unknown): unknown;

  GetInviteFromCode(e: unknown): unknown;

  GetPendingVoiceChannelInvites(e: unknown): never[];

  Init(): void;

  JoinChatGroup(e: unknown, t: unknown, r: unknown): unknown;

  RegisterVoiceChannelInvitesInMessage(e: unknown, t: unknown, n: unknown): void;

  WriteVoiceChannelInviteDismissTimes(): void;

  m_bVoiceChannelInviteDismissTimesLoaded: boolean;

  /**
   * Property ignored by configuration
   */
  m_ChatStore: unknown;

  m_mapInviteByCode: Map<unknown, unknown>;

  m_mapLatestVoiceChannelInvite: ObservableMap<unknown, unknown>;

  m_mapVoiceChannelInviteDismissTimes: ObservableMap<unknown, unknown>;
}
