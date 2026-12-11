// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDeviceOnlineHeatmapResponseBodyDeviceOnlineDetails extends $dara.Model {
  /**
   * @remarks
   * The status of the endpoint client. Valid values:
   * - **Online**: The client is online.
   * - **Offline**: The client is offline.
   * The online tick for the device in the heatmap may still be present when a device heartbeat is received.
   * 
   * @example
   * Online
   */
  appStatus?: string;
  /**
   * @remarks
   * The version number of the SASE endpoint client.
   * 
   * @example
   * 4.8.0
   */
  appVersion?: string;
  /**
   * @remarks
   * The status of the client auto-login feature. Valid values:
   * - **Enabled**: In effect.
   * - **Disabled**: Not in effect.
   * - **Unprovisioned**: Not provisioned.
   * 
   * @example
   * Disabled
   */
  autoLoginStatus?: string;
  /**
   * @remarks
   * The ID of the user endpoint device associated with the heartbeat for the minute.
   * 
   * @example
   * 2987b3e0-8108-2f99-4d18-3b4f1c1****
   */
  devTag?: string;
  /**
   * @remarks
   * The operating system type of the user endpoint device.
   * 
   * @example
   * windows
   */
  devType?: string;
  /**
   * @remarks
   * The status of the data loss prevention (DLP) feature. Valid values:
   * - **Enabled**: In effect.
   * - **Disabled**: Not in effect.
   * - **Unprovisioned**: Not provisioned.
   * - **Unauthorized**: Not authorized.
   * 
   * @example
   * Enabled
   */
  dlpStatus?: string;
  /**
   * @remarks
   * The status of the anti-intrusion feature. Valid values:
   * - **Enabled**: In effect.
   * - **Disabled**: Not in effect. This value is also returned when the online status of endpoint protection cannot be obtained.
   * 
   * @example
   * Disabled
   */
  edrStatus?: string;
  /**
   * @remarks
   * The hostname of the user endpoint device.
   * 
   * @example
   * DESKTOP-01
   */
  hostname?: string;
  /**
   * @remarks
   * The status of the Internet access feature. Valid values:
   * - **Enabled**: In effect.
   * - **Disabled**: Not in effect.
   * - **Unprovisioned**: Not provisioned.
   * 
   * @example
   * Disabled
   */
  iaStatus?: string;
  /**
   * @remarks
   * The UNIX millisecond timestamp of the start of the minute. Online records are grouped into the query date based on UTC+8.
   * 
   * @example
   * 1786239000000
   */
  minuteTs?: number;
  /**
   * @remarks
   * The status of the network access control (NAC) feature. Valid values:
   * - **Enabled**: In effect.
   * - **Disabled**: Not in effect.
   * - **Unprovisioned**: Not provisioned.
   * 
   * @example
   * Enabled
   */
  nacStatus?: string;
  /**
   * @remarks
   * The status of the private network access feature. Valid values:
   * - **Enabled**: In effect.
   * - **Disabled**: Not in effect.
   * - **Unprovisioned**: Not provisioned.
   * 
   * @example
   * Enabled
   */
  paStatus?: string;
  /**
   * @remarks
   * The ID of the SASE user associated with the heartbeat for the minute.
   * 
   * @example
   * su_e8f218fb171edd167c2ad917d21f53148bdefc510ca1f3c3cc0249d3643d****
   */
  saseUserId?: string;
  /**
   * @remarks
   * The CPU utilization, represented as a decimal from 0 to 1, with up to four decimal places. For example, 0.1429 indicates 14.29%. No value is available if no valid proportion is collected.
   * 
   * @example
   * 0.1429
   */
  usedCpu?: number;
  /**
   * @remarks
   * The memory utilization, represented as a decimal from 0 to 1, with up to four decimal places. For example, 0.5313 indicates 53.13%. No value is available if no valid proportion is collected.
   * 
   * @example
   * 0.5313
   */
  usedMemory?: number;
  /**
   * @remarks
   * The username associated with the heartbeat for the minute.
   * 
   * @example
   * Mr. Wang
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      appStatus: 'AppStatus',
      appVersion: 'AppVersion',
      autoLoginStatus: 'AutoLoginStatus',
      devTag: 'DevTag',
      devType: 'DevType',
      dlpStatus: 'DlpStatus',
      edrStatus: 'EdrStatus',
      hostname: 'Hostname',
      iaStatus: 'IaStatus',
      minuteTs: 'MinuteTs',
      nacStatus: 'NacStatus',
      paStatus: 'PaStatus',
      saseUserId: 'SaseUserId',
      usedCpu: 'UsedCpu',
      usedMemory: 'UsedMemory',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appStatus: 'string',
      appVersion: 'string',
      autoLoginStatus: 'string',
      devTag: 'string',
      devType: 'string',
      dlpStatus: 'string',
      edrStatus: 'string',
      hostname: 'string',
      iaStatus: 'string',
      minuteTs: 'number',
      nacStatus: 'string',
      paStatus: 'string',
      saseUserId: 'string',
      usedCpu: 'number',
      usedMemory: 'number',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDeviceOnlineHeatmapResponseBody extends $dara.Model {
  /**
   * @remarks
   * The minute-level heartbeat details of the user endpoint device, sorted in ascending order by minute timestamp. A maximum of one record is retained per minute for the same device. Some online minutes may only have heatmap ticks without heartbeat details. An empty array is returned if no heartbeat details exist within the query range.
   */
  deviceOnlineDetails?: GetDeviceOnlineHeatmapResponseBodyDeviceOnlineDetails[];
  /**
   * @remarks
   * The distribution of online periods.
   */
  deviceOnlineHeatmap?: number[][];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D6707286-A50E-57B1-B2CF-EFAC59E850D8
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deviceOnlineDetails: 'DeviceOnlineDetails',
      deviceOnlineHeatmap: 'DeviceOnlineHeatmap',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deviceOnlineDetails: { 'type': 'array', 'itemType': GetDeviceOnlineHeatmapResponseBodyDeviceOnlineDetails },
      deviceOnlineHeatmap: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': 'number' } },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deviceOnlineDetails)) {
      $dara.Model.validateArray(this.deviceOnlineDetails);
    }
    if(Array.isArray(this.deviceOnlineHeatmap)) {
      $dara.Model.validateArray(this.deviceOnlineHeatmap);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

