// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The end timestamp.
   * 
   * @example
   * 1761570323090
   */
  firstTriggerTimestampEndTime?: number;
  /**
   * @remarks
   * The start timestamp.
   * 
   * @example
   * 1761559501337
   */
  firstTriggerTimestampStartTime?: number;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The region ID of the gateway.
   * 
   * @example
   * cn-shanghai
   */
  gatewayRegionId?: string;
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
  securityToken?: string;
  /**
   * @remarks
   * The share name.
   * 
   * @example
   * nfs_share
   */
  shareIndexId?: string;
  /**
   * @remarks
   * The status of the alert events to list. Valid values:
   * - **alerting**: Lists only active alert events.
   * - Empty: Lists all alert events.
   * 
   * @example
   * alerting
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      firstTriggerTimestampEndTime: 'FirstTriggerTimestampEndTime',
      firstTriggerTimestampStartTime: 'FirstTriggerTimestampStartTime',
      gatewayId: 'GatewayId',
      gatewayRegionId: 'GatewayRegionId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      securityToken: 'SecurityToken',
      shareIndexId: 'ShareIndexId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firstTriggerTimestampEndTime: 'number',
      firstTriggerTimestampStartTime: 'number',
      gatewayId: 'string',
      gatewayRegionId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      securityToken: 'string',
      shareIndexId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

