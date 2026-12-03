// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotNodeResponseBodyHoneypotNodeList extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the honeypot is allowed to access the Internet. Valid values:
   * 
   * - **true**: Allowed.
   * - **false**: Not allowed.
   * 
   * @example
   * true
   */
  allowHoneypotAccessInternet?: boolean;
  /**
   * @remarks
   * The time when the node was created. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2022-08-04 15:52:56
   */
  createTime?: string;
  /**
   * @remarks
   * The type of the node. Default value: **false**. Valid values:
   * - **false**: Non-default.
   * - **true**: Default.
   * 
   * @example
   * false
   */
  defaultNode?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * i-bp1fs3qsc1msa3512k****
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The maximum number of honeypots.
   * 
   * @example
   * 10
   */
  honeypotTotalCount?: number;
  /**
   * @remarks
   * The number of honeypots in use.
   * 
   * @example
   * 2
   */
  honeypotUsedCount?: number;
  /**
   * @remarks
   * The ID of the node.
   * 
   * @example
   * 7d110ca6-05ee-4149-8042-13ad1a41fd****
   */
  nodeId?: string;
  /**
   * @remarks
   * The IP address of the node.
   * 
   * @example
   * 119.180.XX.XX
   */
  nodeIp?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * cyct_cnymu
   */
  nodeName?: string;
  /**
   * @remarks
   * The maximum number of probes.
   * 
   * @example
   * 5
   */
  probeTotalCount?: number;
  /**
   * @remarks
   * The number of probes in use.
   * 
   * @example
   * 2
   */
  probeUsedCount?: number;
  /**
   * @remarks
   * The list of allowed CIDR blocks.
   */
  securityGroupProbeIpList?: string[];
  /**
   * @remarks
   * The status of the management node. Valid values:
   * 
   * - **1**: Normal.
   * - **2**: Abnormal.
   * 
   * @example
   * 1
   */
  totalStatus?: number;
  /**
   * @remarks
   * Specifies whether the node can be upgraded. Valid values:
   * - **false**: The node cannot be upgraded.
   * - **true**: The node can be upgraded.
   * 
   * @example
   * true
   */
  upgradeAvailable?: boolean;
  static names(): { [key: string]: string } {
    return {
      allowHoneypotAccessInternet: 'AllowHoneypotAccessInternet',
      createTime: 'CreateTime',
      defaultNode: 'DefaultNode',
      ecsInstanceId: 'EcsInstanceId',
      honeypotTotalCount: 'HoneypotTotalCount',
      honeypotUsedCount: 'HoneypotUsedCount',
      nodeId: 'NodeId',
      nodeIp: 'NodeIp',
      nodeName: 'NodeName',
      probeTotalCount: 'ProbeTotalCount',
      probeUsedCount: 'ProbeUsedCount',
      securityGroupProbeIpList: 'SecurityGroupProbeIpList',
      totalStatus: 'TotalStatus',
      upgradeAvailable: 'UpgradeAvailable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowHoneypotAccessInternet: 'boolean',
      createTime: 'string',
      defaultNode: 'boolean',
      ecsInstanceId: 'string',
      honeypotTotalCount: 'number',
      honeypotUsedCount: 'number',
      nodeId: 'string',
      nodeIp: 'string',
      nodeName: 'string',
      probeTotalCount: 'number',
      probeUsedCount: 'number',
      securityGroupProbeIpList: { 'type': 'array', 'itemType': 'string' },
      totalStatus: 'number',
      upgradeAvailable: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.securityGroupProbeIpList)) {
      $dara.Model.validateArray(this.securityGroupProbeIpList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotNodeResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page in a paging query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The current page number returned for a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 149
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotNodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of **200** indicates that the call was successful. Any other value indicates that the call failed. You can use this field to troubleshoot the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of honeypot nodes.
   */
  honeypotNodeList?: ListHoneypotNodeResponseBodyHoneypotNodeList[];
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The detailed information about the error code.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListHoneypotNodeResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. This ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 337BEA70-B03D-5370-8420-436F3FCD9924
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the API call was successful. Valid values:
   * - **true**: Successful.
   * - **false**: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      honeypotNodeList: 'HoneypotNodeList',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      honeypotNodeList: { 'type': 'array', 'itemType': ListHoneypotNodeResponseBodyHoneypotNodeList },
      httpStatusCode: 'number',
      message: 'string',
      pageInfo: ListHoneypotNodeResponseBodyPageInfo,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.honeypotNodeList)) {
      $dara.Model.validateArray(this.honeypotNodeList);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

