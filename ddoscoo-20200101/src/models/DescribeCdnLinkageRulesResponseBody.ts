// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleParamParamData extends $dara.Model {
  /**
   * @remarks
   * The queries per second (QPS) threshold for interaction switchover.
   * 
   * @example
   * 100
   */
  accessQps?: number;
  /**
   * @remarks
   * A reserved field. Default value: 0.
   * 
   * @example
   * 0
   */
  upstreamQps?: number;
  static names(): { [key: string]: string } {
    return {
      accessQps: 'AccessQps',
      upstreamQps: 'UpstreamQps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessQps: 'number',
      upstreamQps: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleParam extends $dara.Model {
  /**
   * @remarks
   * The conditions for interaction.
   */
  paramData?: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleParamParamData;
  /**
   * @remarks
   * The type of the resource for interaction. Valid values:
   * - **cdn**: Content Delivery Network (CDN)
   * - **dcdn**: Alibaba Cloud DCDN
   * 
   * @example
   * cdn
   */
  paramType?: string;
  static names(): { [key: string]: string } {
    return {
      paramData: 'ParamData',
      paramType: 'ParamType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      paramData: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleParamParamData,
      paramType: 'string',
    };
  }

  validate() {
    if(this.paramData && typeof (this.paramData as any).validate === 'function') {
      (this.paramData as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleRules extends $dara.Model {
  /**
   * @remarks
   * The priority of the rule. Valid values: 0 to 100. A larger value indicates a higher priority.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The region ID. Default value: empty.
   * 
   * @example
   * ""
   */
  regionId?: string;
  /**
   * @remarks
   * The current effective status. Valid values:
   * - **0**: Inactive.
   * - **1**: Active.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The format of the resource address. Valid values:
   * - **A**: IPv4 address
   * - **AAAA**: IPv6 address
   * - **CNAME**: CNAME address
   * 
   * @example
   * A
   */
  type?: string;
  /**
   * @remarks
   * The resource address.
   * 
   * @example
   * 203.107.XX.XX
   */
  value?: string;
  /**
   * @remarks
   * The type of the resource address. Valid values:
   * - **1**: IP Address of Anti-DDoS Proxy instance for Anti-DDoS Pro and Anti-DDoS Premium
   * - **5**: accelerated domain name for CDN interaction
   * 
   * @example
   * 1
   */
  valueType?: number;
  static names(): { [key: string]: string } {
    return {
      priority: 'Priority',
      regionId: 'RegionId',
      status: 'Status',
      type: 'Type',
      value: 'Value',
      valueType: 'ValueType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      priority: 'number',
      regionId: 'string',
      status: 'number',
      type: 'string',
      value: 'string',
      valueType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRule extends $dara.Model {
  /**
   * @remarks
   * The CNAME address of Anti-DDoS Pro and Anti-DDoS Premium that corresponds to the domain name.
   * 
   * @example
   * example.aliyundoc.com
   */
  cname?: string;
  /**
   * @remarks
   * The resource for interaction.
   */
  param?: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleParam;
  /**
   * @remarks
   * The name of the traffic scheduling rule.
   * 
   * @example
   * testDDos
   */
  ruleName?: string;
  /**
   * @remarks
   * The rules.
   */
  rules?: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleRules[];
  static names(): { [key: string]: string } {
    return {
      cname: 'Cname',
      param: 'Param',
      ruleName: 'RuleName',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cname: 'string',
      param: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleParam,
      ruleName: 'string',
      rules: { 'type': 'array', 'itemType': DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRuleRules },
    };
  }

  validate() {
    if(this.param && typeof (this.param as any).validate === 'function') {
      (this.param as any).validate();
    }
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCdnLinkageRulesResponseBodySchedulerRules extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the CDN interaction feature is enabled. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  cdnLinkageEnable?: number;
  /**
   * @remarks
   * The CDN interaction rules.
   */
  cdnLinkageRule?: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRule;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  static names(): { [key: string]: string } {
    return {
      cdnLinkageEnable: 'CdnLinkageEnable',
      cdnLinkageRule: 'CdnLinkageRule',
      domain: 'Domain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cdnLinkageEnable: 'number',
      cdnLinkageRule: DescribeCdnLinkageRulesResponseBodySchedulerRulesCdnLinkageRule,
      domain: 'string',
    };
  }

  validate() {
    if(this.cdnLinkageRule && typeof (this.cdnLinkageRule as any).validate === 'function') {
      (this.cdnLinkageRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCdnLinkageRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request. You can use the ID to troubleshoot issues.
   * 
   * @example
   * 02FE96D9-C77B-5735-B36D-329E052C8047
   */
  requestId?: string;
  /**
   * @remarks
   * The traffic scheduling rules.
   */
  schedulerRules?: DescribeCdnLinkageRulesResponseBodySchedulerRules[];
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 12
   */
  totalCount?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      schedulerRules: 'SchedulerRules',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      schedulerRules: { 'type': 'array', 'itemType': DescribeCdnLinkageRulesResponseBodySchedulerRules },
      totalCount: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.schedulerRules)) {
      $dara.Model.validateArray(this.schedulerRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

