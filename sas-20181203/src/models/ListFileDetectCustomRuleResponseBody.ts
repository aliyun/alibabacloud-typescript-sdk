// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFileDetectCustomRuleResponseBodyDataRuleContent extends $dara.Model {
  /**
   * @remarks
   * The type of the matching item. Valid values:
   * 
   * - **MD5**: The MD5 hash of the file.
   * 
   * - **SHA256**: The SHA-256 hash of the file.
   * 
   * - **PATH**: The file path.
   * 
   * @example
   * PATH
   */
  itemType?: string;
  /**
   * @remarks
   * The value of the matching item.
   * 
   * @example
   * wei
   */
  itemValue?: string;
  /**
   * @remarks
   * The matching operator. Valid values:
   * 
   * - **str_equal**: Equal to.
   * 
   * - **str_not_equal**: Not equal to.
   * 
   * - **contains**: Contains.
   * 
   * - **not_contains**: Does not contain.
   * 
   * - **regex**: Regular expression match.
   * 
   * @example
   * str_equal
   */
  operator?: string;
  static names(): { [key: string]: string } {
    return {
      itemType: 'ItemType',
      itemValue: 'ItemValue',
      operator: 'Operator',
    };
  }

  static types(): { [key: string]: any } {
    return {
      itemType: 'string',
      itemValue: 'string',
      operator: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFileDetectCustomRuleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The selected asset scope. Valid values:
   * 
   * - **all_bucket**: All buckets.
   * 
   * @example
   * all_bucket
   */
  assetSelectionFlag?: string;
  /**
   * @remarks
   * The list of buckets where the rule takes effect.
   */
  bucketList?: string[];
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Custom defense configuration
   */
  description?: string;
  /**
   * @remarks
   * The name of the threat tag.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  /**
   * @remarks
   * The time when the rule was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1731290400000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The rule IDs.
   * 
   * @example
   * 8199
   */
  id?: number;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * Core business directory detection rule
   */
  remark?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * 
   * - **high**: High-risk.
   * - **medium**: Medium-risk.
   * - **low**: Low-risk.
   * 
   * @example
   * medium
   */
  riskLevel?: string;
  /**
   * @remarks
   * The rule content.
   */
  ruleContent?: ListFileDetectCustomRuleResponseBodyDataRuleContent[];
  /**
   * @remarks
   * The product type for which the rule takes effect. Valid values:
   * - **OSS**: Object Storage Service (OSS).
   * - **NAS**: File Storage NAS.
   * This parameter may be empty for historical rules.
   * 
   * @example
   * OSS
   */
  source?: string;
  /**
   * @remarks
   * The status of the rule. Valid values:
   * 
   * - **0**: Disabled.
   * 
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      assetSelectionFlag: 'AssetSelectionFlag',
      bucketList: 'BucketList',
      description: 'Description',
      eventName: 'EventName',
      gmtModified: 'GmtModified',
      id: 'Id',
      remark: 'Remark',
      riskLevel: 'RiskLevel',
      ruleContent: 'RuleContent',
      source: 'Source',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSelectionFlag: 'string',
      bucketList: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      eventName: 'string',
      gmtModified: 'number',
      id: 'number',
      remark: 'string',
      riskLevel: 'string',
      ruleContent: { 'type': 'array', 'itemType': ListFileDetectCustomRuleResponseBodyDataRuleContent },
      source: 'string',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.bucketList)) {
      $dara.Model.validateArray(this.bucketList);
    }
    if(Array.isArray(this.ruleContent)) {
      $dara.Model.validateArray(this.ruleContent);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFileDetectCustomRuleResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The current page number of the returned result.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page in a paging query.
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
   * 1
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

export class ListFileDetectCustomRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data details.
   */
  data?: ListFileDetectCustomRuleResponseBodyData[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListFileDetectCustomRuleResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 52870893-48A7-5A9E-9E05-6253E5B6****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListFileDetectCustomRuleResponseBodyData },
      pageInfo: ListFileDetectCustomRuleResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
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

