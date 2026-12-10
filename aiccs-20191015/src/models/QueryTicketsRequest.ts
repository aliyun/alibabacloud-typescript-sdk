// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTicketsRequest extends $dara.Model {
  /**
   * @remarks
   * The ticket ID.
   * 
   * @example
   * 223468****
   */
  caseId?: number;
  /**
   * @remarks
   * The ticket status number.
   * 
   * @example
   * 2
   */
  caseStatus?: number;
  /**
   * @remarks
   * The ticket type number, which is automatically assigned by the system.
   * 
   * @example
   * 1223
   */
  caseType?: number;
  /**
   * @remarks
   * The channel ID.
   * 
   * @example
   * 02acfefd3fa14049826ac1a89e1xxxxx
   */
  channelId?: string;
  /**
   * @remarks
   * The channel type. Valid values:
   * - **0**: unspecified
   * - **1**: hotline
   * - **2**: online
   * 
   * @example
   * 1
   */
  channelType?: number;
  /**
   * @remarks
   * The current page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The handler ID.
   * 
   * @example
   * 123456
   */
  dealId?: number;
  /**
   * @remarks
   * The additional information.
   * 
   * @example
   * {"test":"test","test2":1}
   */
  extra?: { [key: string]: any };
  /**
   * @remarks
   * The instance ID.
   * 
   * Log on to the [Artificial Intelligence Cloud Call Service console](https://aiccs.console.aliyun.com/overview) and view the instance ID in **Instance Management**.
   * 
   * This parameter is required.
   * 
   * @example
   * ccc_xp_pre-cn-***
   */
  instanceId?: string;
  /**
   * @remarks
   * The number of entries per page. Default value: **10**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ticket template ID.
   * 
   * @example
   * 29506
   */
  srType?: number;
  /**
   * @remarks
   * The task status.
   * 
   * @example
   * 3
   */
  taskStatus?: number;
  /**
   * @remarks
   * The touch ID.
   * 
   * @example
   * 15030609
   */
  touchId?: number;
  static names(): { [key: string]: string } {
    return {
      caseId: 'CaseId',
      caseStatus: 'CaseStatus',
      caseType: 'CaseType',
      channelId: 'ChannelId',
      channelType: 'ChannelType',
      currentPage: 'CurrentPage',
      dealId: 'DealId',
      extra: 'Extra',
      instanceId: 'InstanceId',
      pageSize: 'PageSize',
      srType: 'SrType',
      taskStatus: 'TaskStatus',
      touchId: 'TouchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseId: 'number',
      caseStatus: 'number',
      caseType: 'number',
      channelId: 'string',
      channelType: 'number',
      currentPage: 'number',
      dealId: 'number',
      extra: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      instanceId: 'string',
      pageSize: 'number',
      srType: 'number',
      taskStatus: 'number',
      touchId: 'number',
    };
  }

  validate() {
    if(this.extra) {
      $dara.Model.validateMap(this.extra);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

