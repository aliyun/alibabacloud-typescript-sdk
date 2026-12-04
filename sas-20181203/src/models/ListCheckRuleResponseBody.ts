// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckRuleResponseBodyCheckRulesCheckPolicies extends $dara.Model {
  /**
   * @remarks
   * The section display name of the check item.
   * 
   * @example
   * Access Control
   */
  sectionShowName?: string;
  static names(): { [key: string]: string } {
    return {
      sectionShowName: 'sectionShowName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sectionShowName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckRuleResponseBodyCheckRules extends $dara.Model {
  /**
   * @remarks
   * The UID of the current user.
   * 
   * @example
   * 176316827610****
   */
  aliUid?: number;
  /**
   * @remarks
   * The subtype of the cloud service.
   * 
   * > For more information about the specific meaning, refer to the AssetSubType parameter in the [GetCloudAssetCriteria](~~GetCloudAssetCriteria~~) operation.
   * 
   * @example
   * 0
   */
  assetSubType?: number;
  /**
   * @remarks
   * The type of the cloud asset.
   * > For more information about the specific meaning, refer to the AssetType parameter in the [GetCloudAssetCriteria](~~GetCloudAssetCriteria~~) operation.
   * 
   * @example
   * 1
   */
  assetType?: number;
  /**
   * @remarks
   * The ID of the check item.
   * 
   * @example
   * 77
   */
  checkId?: number;
  /**
   * @remarks
   * The section display name of the check item.
   */
  checkPolicies?: ListCheckRuleResponseBodyCheckRulesCheckPolicies[];
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * Check for IPS Whitelist on CEN (Enterprise Edition) Tab
   */
  checkShowName?: string;
  /**
   * @remarks
   * The effective end time of the whitelist. The value is a UNIX timestamp in milliseconds. A value of -1 indicates that the whitelist takes effect permanently.
   * 
   * @example
   * 1774915200000
   */
  effectEndTime?: number;
  /**
   * @remarks
   * The effective start time of the whitelist. The value is a UNIX timestamp in milliseconds. A value of -1 indicates that the whitelist takes effect permanently.
   * 
   * @example
   * 1767225600000
   */
  effectStartTime?: number;
  /**
   * @remarks
   * The effective status of the whitelist.
   * 
   * @example
   * EFFECTIVE
   */
  effectStatus?: string;
  /**
   * @remarks
   * The effective mode of the whitelist.
   * 
   * @example
   * CUSTOM
   */
  effectType?: string;
  /**
   * @remarks
   * The asset subtype of the cloud service.
   * 
   * @example
   * INSTANCE
   */
  instanceSubType?: string;
  /**
   * @remarks
   * The asset type of the cloud service.
   * 
   * @example
   * ecs
   */
  instanceType?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * remark
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the rule.
   * 
   * @example
   * 8000**
   */
  ruleId?: number;
  /**
   * @remarks
   * The rule type. Default value: **WHITE**. Valid values:
   * - **WHITE**: Whitelist.
   * 
   * @example
   * WHITE
   */
  ruleType?: string;
  /**
   * @remarks
   * The effective scope of the rule. Valid values:
   * - **INSTNACE**: Instance.
   * - **ITEM**: Check item.
   * 
   * @example
   * INSTANCE
   */
  scopeType?: string;
  /**
   * @remarks
   * The server vendor. Valid values:
   * 
   * - **0**: Alibaba Cloud asset.
   * - **1**: Asset outside the cloud.
   * - **2**: IDC asset.
   * - **3**, **4**, **5**, and **7**: Assets of other cloud providers.
   * 
   * @example
   * 0
   */
  vendor?: number;
  /**
   * @remarks
   * The name of the server service provider.
   * 
   * @example
   * ALIYUN
   */
  vendorName?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      checkId: 'CheckId',
      checkPolicies: 'CheckPolicies',
      checkShowName: 'CheckShowName',
      effectEndTime: 'EffectEndTime',
      effectStartTime: 'EffectStartTime',
      effectStatus: 'EffectStatus',
      effectType: 'EffectType',
      instanceSubType: 'InstanceSubType',
      instanceType: 'InstanceType',
      remark: 'Remark',
      ruleId: 'RuleId',
      ruleType: 'RuleType',
      scopeType: 'ScopeType',
      vendor: 'Vendor',
      vendorName: 'VendorName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'number',
      assetSubType: 'number',
      assetType: 'number',
      checkId: 'number',
      checkPolicies: { 'type': 'array', 'itemType': ListCheckRuleResponseBodyCheckRulesCheckPolicies },
      checkShowName: 'string',
      effectEndTime: 'number',
      effectStartTime: 'number',
      effectStatus: 'string',
      effectType: 'string',
      instanceSubType: 'string',
      instanceType: 'string',
      remark: 'string',
      ruleId: 'number',
      ruleType: 'string',
      scopeType: 'string',
      vendor: 'number',
      vendorName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkPolicies)) {
      $dara.Model.validateArray(this.checkPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckRuleResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page returned for a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page for a paging query.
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
   * 10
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

export class ListCheckRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The check rules.
   */
  checkRules?: ListCheckRuleResponseBodyCheckRules[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListCheckRuleResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 52870893-48A7-5A9E-9E05-6253E5B6****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      checkRules: 'CheckRules',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkRules: { 'type': 'array', 'itemType': ListCheckRuleResponseBodyCheckRules },
      pageInfo: ListCheckRuleResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkRules)) {
      $dara.Model.validateArray(this.checkRules);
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

