// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertEventsResponseBodyAlertEvents extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * ”“
   */
  accountId?: number;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * ”“
   */
  display?: boolean;
  /**
   * @remarks
   * The time when the alert was first triggered.
   * 
   * @example
   * 1761559501337
   */
  firstTriggerTimestamp?: number;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * gw-000dx594q3j5o663s8nx
   */
  gatewayId?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * ”“
   */
  gatewayStatus?: string;
  /**
   * @remarks
   * The time when the alert was last triggered.
   * 
   * @example
   * 1761570323090
   */
  lastTriggerTimestamp?: number;
  /**
   * @remarks
   * The alert level. Valid value: warn.
   * 
   * @example
   * warn
   */
  level?: string;
  /**
   * @remarks
   * The region ID of the gateway.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The share index ID.
   * 
   * @example
   * NFSnfs_share
   */
  shareIndexId?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * ”“
   */
  shareStatus?: string;
  /**
   * @remarks
   * The status of the alert event. Valid values:
   * - alerting: The alert is active.
   * - restored: Restored to normal.
   * - gatewayDeleted: The gateway is deleted.
   * - shareDeleted: The share is deleted.
   * 
   * @example
   * alerting
   */
  status?: string;
  /**
   * @remarks
   * The gateway cluster ID.
   * 
   * @example
   * sb-000iymnht76bdwsho0lm
   */
  storageBundleId?: string;
  /**
   * @remarks
   * The alerting type. Valid values:
   * - throttling: Throttling.
   * - uploadQueueFull: The upload queue is full.
   * - lowMetaSpace: Insufficient metadata space.
   * 
   * @example
   * uploadQueueFull
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      display: 'Display',
      firstTriggerTimestamp: 'FirstTriggerTimestamp',
      gatewayId: 'GatewayId',
      gatewayStatus: 'GatewayStatus',
      lastTriggerTimestamp: 'LastTriggerTimestamp',
      level: 'Level',
      regionId: 'RegionId',
      shareIndexId: 'ShareIndexId',
      shareStatus: 'ShareStatus',
      status: 'Status',
      storageBundleId: 'StorageBundleId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'number',
      display: 'boolean',
      firstTriggerTimestamp: 'number',
      gatewayId: 'string',
      gatewayStatus: 'string',
      lastTriggerTimestamp: 'number',
      level: 'string',
      regionId: 'string',
      shareIndexId: 'string',
      shareStatus: 'string',
      status: 'string',
      storageBundleId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAlertEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the alert events.
   */
  alertEvents?: ListAlertEventsResponseBodyAlertEvents[];
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the gateway list.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in the gateway list.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 395B1136-982E-4F95-BDCE-7323FFEF499E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * - true: The call was successful.
   * - false: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of alert events.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      alertEvents: 'AlertEvents',
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertEvents: { 'type': 'array', 'itemType': ListAlertEventsResponseBodyAlertEvents },
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.alertEvents)) {
      $dara.Model.validateArray(this.alertEvents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

