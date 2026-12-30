// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAIAgentEventRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the agent application.
   * 
   * @example
   * 99f30e6b-8374-4a45-8830-439f178c5463
   */
  appId?: string;
  /**
   * @remarks
   * Filters the agent list by application name.
   * 
   * @example
   * erH
   */
  appName?: string;
  /**
   * @remarks
   * The asset name.
   * 
   * @example
   * 13.115.192.70
   */
  assetName?: string;
  /**
   * @remarks
   * The type of the agent asset. Valid values:
   * - rag
   * - internet
   * - datasets
   * - tool
   * - model
   * - skill
   * - app
   * - identity
   * 
   * @example
   * identity
   */
  assetType?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The instance ID of the basic Settings.
   * 
   * @example
   * i-test
   */
  infraInstanceId?: string;
  /**
   * @remarks
   * The name of the infrastructure.
   * 
   * @example
   * test
   */
  infraName?: string;
  /**
   * @remarks
   * The region of the infrastructure.
   * 
   * @example
   * cn-shanghai
   */
  infraRegionId?: string;
  /**
   * @remarks
   * The language of the notification message. Valid values:
   * 
   * - **zh**: Chinese. This is the default value.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - asc: ascending order
   * - desc: descending order
   * 
   * @example
   * asc
   */
  order?: string;
  /**
   * @remarks
   * The field by which to sort the results. Currently, only sorting by check time is supported.
   * 
   * @example
   * CheckTime
   */
  orderBy?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * >You can call the [DescribeMonitorAccounts](https://api.aliyun.com/document/Sas/2018-12-03/DescribeMonitorAccounts) operation to obtain this parameter.
   * 
   * @example
   * 1460245082233792
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The risk level of the check item to query. Valid values:
   * 
   * - **high**: High risk.
   * - **medium**: Medium risk.
   * - **low**: Low risk.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The risk name. Fuzzy match is supported.
   * 
   * @example
   * Defense
   */
  riskName?: string;
  /**
   * @remarks
   * The event source. Valid values:
   * - cspm
   * - aiguard
   * - SASE
   * - SAS 
   * - Agent-Runtime-Guard
   * 
   * @example
   * CSPM
   */
  source?: string;
  /**
   * @remarks
   * The event status. Valid values:
   * - unhandled: pending
   * - handling: processing
   * - fixed: fixed
   * - ignored: ignored
   * - rescanned: rescanned
   * 
   * @example
   * fixed
   */
  status?: string;
  /**
   * @remarks
   * The list of statuses.
   */
  statusList?: string[];
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * - ** DIFY**: DIFY
   * - ** BAILIAN**: BAILIAN
   * - ** VOLCAI**: VOLCAI
   * - ** AGENTRUN**: AGENTRUN
   * - ** PAI**: PAI
   * - ** OpenClaw**: OpenClaw
   * 
   * @example
   * DIFY
   */
  vendor?: string;
  /**
   * @remarks
   * The ID of the workspace to which the associated agent belongs. If you specify this parameter, only events in the specified workspace are returned. If you do not specify this parameter, events are not filtered by workspace.
   * 
   * @example
   * ws-0123456789abcdef
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      appName: 'AppName',
      assetName: 'AssetName',
      assetType: 'AssetType',
      currentPage: 'CurrentPage',
      infraInstanceId: 'InfraInstanceId',
      infraName: 'InfraName',
      infraRegionId: 'InfraRegionId',
      lang: 'Lang',
      order: 'Order',
      orderBy: 'OrderBy',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevel: 'RiskLevel',
      riskName: 'RiskName',
      source: 'Source',
      status: 'Status',
      statusList: 'StatusList',
      vendor: 'Vendor',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      appName: 'string',
      assetName: 'string',
      assetType: 'string',
      currentPage: 'number',
      infraInstanceId: 'string',
      infraName: 'string',
      infraRegionId: 'string',
      lang: 'string',
      order: 'string',
      orderBy: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskLevel: 'string',
      riskName: 'string',
      source: 'string',
      status: 'string',
      statusList: { 'type': 'array', 'itemType': 'string' },
      vendor: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.statusList)) {
      $dara.Model.validateArray(this.statusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

