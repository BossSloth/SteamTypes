import { CAppOverview_Change } from 'Protobufs/steam/steammessages_appoverview';
import {
  CMsgAchievementChange,
  CMsgCloudPendingRemoteOperations,
  CMsgMonitorInfo,
  CMsgNetworkDevicesData,
  CMsgSystemManagerSettings,
  CMsgSystemUpdateState,
} from 'Protobufs/steam/steammessages_client_objects';
import { CMsgClientSettings } from 'Protobufs/steam/steammessages_clientsettings';
import { CGameNetworkingUI_AppSummary, CGameNetworkingUI_ConnectionState } from 'Protobufs/steam/steammessages_gamenetworkingui';
import { CGameRecording_AudioSessionsChanged_Notification } from 'Protobufs/steam/steammessages_gamerecording_objects';
import { ProtobufClass } from 'shared/protobuf';
import { steambrew } from './steambrew';

function findProtobuf<T>(name: string): ProtobufClass<T> {
  return steambrew.findModuleExport((value: unknown) => {
    if (typeof value !== 'function') return false;

    const protobuf = value as { deserializeBinary?: unknown; prototype?: { getClassName?(): string } };

    return typeof protobuf.deserializeBinary === 'function' && protobuf.prototype?.getClassName?.() === name;
  }) as ProtobufClass<T>;
}

export const CAppOverview_Change_Protobuf = findProtobuf<CAppOverview_Change>('CAppOverview_Change');

export const CMsgCloudPendingRemoteOperations_Protobuf = findProtobuf<CMsgCloudPendingRemoteOperations>(
  'CMsgCloudPendingRemoteOperations',
);

export const CMsgAchievementChange_Protobuf = findProtobuf<CMsgAchievementChange>('CMsgAchievementChange');

export const CGameRecording_AudioSessionsChanged_Notification_Protobuf =
  findProtobuf<CGameRecording_AudioSessionsChanged_Notification>('CGameRecording_AudioSessionsChanged_Notification');

export const CMsgClientSettings_Protobuf = findProtobuf<CMsgClientSettings>('CMsgClientSettings');

export const CGameNetworkingUI_ConnectionState_Protobuf = findProtobuf<CGameNetworkingUI_ConnectionState>(
  'CGameNetworkingUI_ConnectionState',
);

export const CMsgNetworkDevicesData_Protobuf = findProtobuf<CMsgNetworkDevicesData>('CMsgNetworkDevicesData');

export const CGameNetworkingUI_AppSummary_Protobuf = findProtobuf<CGameNetworkingUI_AppSummary>('CGameNetworkingUI_AppSummary');

export const CMsgSystemUpdateState_Protobuf = findProtobuf<CMsgSystemUpdateState>('CMsgSystemUpdateState');

export const CMsgSystemManagerSettings_Protobuf = findProtobuf<CMsgSystemManagerSettings>('CMsgSystemManagerSettings');

export const CMsgMonitorInfo_Protobuf = findProtobuf<CMsgMonitorInfo>('CMsgMonitorInfo');
