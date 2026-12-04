// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRiskCheckResultResponseBodyListRiskItemResources extends $dara.Model {
  /**
   * @remarks
   * The details of the check result.
   * 
   * @example
   * {   "type": "link",   "value": "Multi-factor authentication is not enabled. Risks exist.\n",   "url": "https://***.aliyun.com/#/secure\n" }
   */
  contentResource?: { [key: string]: any };
  /**
   * @remarks
   * The title of the detail. Valid values:
   * 
   * - **bestPractice**: Check description
   * - **influence**: Threat impact
   * - **suggestion**: Solution
   * - **helpResource**: Help resource
   * 
   * @example
   * bestPractice
   */
  resourceName?: string;
  static names(): { [key: string]: string } {
    return {
      contentResource: 'ContentResource',
      resourceName: 'ResourceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentResource: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      resourceName: 'string',
    };
  }

  validate() {
    if(this.contentResource) {
      $dara.Model.validateMap(this.contentResource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRiskCheckResultResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The number of affected assets.
   * 
   * @example
   * 0
   */
  affectedCount?: number;
  /**
   * @remarks
   * The timestamp of the latest check, in milliseconds.
   * 
   * @example
   * 1639429164000
   */
  checkTime?: number;
  /**
   * @remarks
   * The ID of the check item. For more information about the risk check items corresponding to the IDs, see the risk check item table after the response parameters in this topic.
   * 
   * @example
   * 1
   */
  itemId?: number;
  /**
   * @remarks
   * The estimated remaining execution time, in seconds. The value is 0 if the task is not in the running or waiting state.
   * 
   * @example
   * 0
   */
  remainingTime?: number;
  /**
   * @remarks
   * Specifies whether the check item supports the fix feature. Valid values:
   * 
   * - **enabled**: Supported
   * - **disabled**: Not supported
   * 
   * @example
   * disabled
   */
  repairStatus?: string;
  /**
   * @remarks
   * The affected asset type.
   * 
   * @example
   * ECS
   */
  riskAssertType?: string;
  /**
   * @remarks
   * The details of the check item.
   */
  riskItemResources?: DescribeRiskCheckResultResponseBodyListRiskItemResources[];
  /**
   * @remarks
   * The risk level of the check item. Valid values:
   * - **high**: High
   * - **medium**: Medium
   * - **low**: Low
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The sort order of the check result. This parameter only determines the display order of the check items.
   * 
   * @example
   * 1
   */
  sort?: number;
  /**
   * @remarks
   * The enabling status of the check item. Valid values:
   * 
   * - **enabled**: The edition of the service that you use supports the check item.
   * - **disable**: The edition of the service that you use does not support the check item.
   * 
   * @example
   * enabled
   */
  startStatus?: string;
  /**
   * @remarks
   * The check status of the check item. Valid values:
   * 
   * - **pass**: Passed  
   * - **failed**: Failed 
   * - **running**: Running  
   * - **waiting**: Waiting 
   * - **ignored**: Ignored  
   * - **falsePositive**: Marked as false positive
   * 
   * @example
   * pass
   */
  status?: string;
  /**
   * @remarks
   * The ID of the check task.
   * 
   * @example
   * 15384933
   */
  taskId?: number;
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * RDS - Whitelist Configuration
   */
  title?: string;
  /**
   * @remarks
   * The type of the check item. Valid values:
   * <props="china">
   * - Identity authentication and permissions
   * - Network access control
   * - Log audit
   * - Data security
   * - Monitoring and alerting
   * - Basic security protection
   * 
   * <props="intl">
   * - Identity and permissions
   * - Network access control
   * - Log audit
   * - Data security
   * - Monitoring and alerting
   * - Basic security protection
   * 
   * @example
   * Log audit
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      affectedCount: 'AffectedCount',
      checkTime: 'CheckTime',
      itemId: 'ItemId',
      remainingTime: 'RemainingTime',
      repairStatus: 'RepairStatus',
      riskAssertType: 'RiskAssertType',
      riskItemResources: 'RiskItemResources',
      riskLevel: 'RiskLevel',
      sort: 'Sort',
      startStatus: 'StartStatus',
      status: 'Status',
      taskId: 'TaskId',
      title: 'Title',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedCount: 'number',
      checkTime: 'number',
      itemId: 'number',
      remainingTime: 'number',
      repairStatus: 'string',
      riskAssertType: 'string',
      riskItemResources: { 'type': 'array', 'itemType': DescribeRiskCheckResultResponseBodyListRiskItemResources },
      riskLevel: 'string',
      sort: 'number',
      startStatus: 'string',
      status: 'string',
      taskId: 'number',
      title: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.riskItemResources)) {
      $dara.Model.validateArray(this.riskItemResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRiskCheckResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of data entries displayed on the current page during a paged query.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page during a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of check items.
   */
  list?: DescribeRiskCheckResultResponseBodyList[];
  /**
   * @remarks
   * The total number of returned pages.
   * 
   * @example
   * 20
   */
  pageCount?: number;
  /**
   * @remarks
   * The number of check results displayed per page during a paged query. Default value: **20**, which indicates that 20 check results are displayed per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * AD271C07-4ACE-413D-AA9B-F14FD3B7717F
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of returned check results.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      list: 'List',
      pageCount: 'PageCount',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      list: { 'type': 'array', 'itemType': DescribeRiskCheckResultResponseBodyList },
      pageCount: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

