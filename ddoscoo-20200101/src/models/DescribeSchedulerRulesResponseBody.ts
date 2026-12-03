// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSchedulerRulesResponseBodySchedulerRulesParamParamData extends $dara.Model {
  /**
   * @remarks
   * The ID of the Global Accelerator (GA) instance.
   * 
   * @example
   * ga-bp1htlajy5509rc99****
   */
  cloudInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      cloudInstanceId: 'CloudInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSchedulerRulesResponseBodySchedulerRulesParam extends $dara.Model {
  /**
   * @remarks
   * The resource for interaction.
   */
  paramData?: DescribeSchedulerRulesResponseBodySchedulerRulesParamParamData;
  /**
   * @remarks
   * The type of the resource for interaction. Valid value: **GA**, which indicates a Global Accelerator (GA) instance.
   * 
   * @example
   * GA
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
      paramData: DescribeSchedulerRulesResponseBodySchedulerRulesParamParamData,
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

export class DescribeSchedulerRulesResponseBodySchedulerRulesRules extends $dara.Model {
  /**
   * @remarks
   * The DNS resolution line. Default value: **default**.
   * 
   * For more information, see:
   * <props="china">[DNS resolution lines](https://help.aliyun.com/document_detail/29807.html).
   * 
   * <props="intl">[DNS resolution lines](https://www.alibabacloud.com/help/zh/doc-detail/29807.htm)
   * 
   * @example
   * default
   */
  line?: string;
  /**
   * @remarks
   * The priority of the rule.
   * 
   * @example
   * 100
   */
  priority?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * > This parameter is returned only when the value of RuleType is 2, which indicates a tiered protection rule.
   * 
   * @example
   * 1
   */
  regionId?: string;
  /**
   * @remarks
   * The waiting time of switchback, in minutes.
   * 
   * @example
   * 60
   */
  restoreDelay?: number;
  /**
   * @remarks
   * The status of the rule. Valid values:
   * - **0**: inactive
   * - **1**: active
   * 
   * @example
   * 0
   */
  status?: number;
  /**
   * @remarks
   * The format of the resource address. Valid values:
   * - **A**: IPv4 address
   * - **CNAME**: CNAME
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
   * 203.***.***.39
   */
  value?: string;
  /**
   * @remarks
   * The type of the resource address. Valid values:
   * - **1**: IP address of an Anti-DDoS Pro or Anti-DDoS Premium instance
   * - **2**: IP address of a cloud resource (tiered protection)
   * - **3**: IP address of an acceleration line (cross-border acceleration)
   * - **5**: accelerated domain name (CDN interaction)
   * - **6**: IP address of a cloud resource (cloud service interaction)
   * - **8**: secure acceleration IP
   * 
   * @example
   * 1
   */
  valueType?: number;
  static names(): { [key: string]: string } {
    return {
      line: 'Line',
      priority: 'Priority',
      regionId: 'RegionId',
      restoreDelay: 'RestoreDelay',
      status: 'Status',
      type: 'Type',
      value: 'Value',
      valueType: 'ValueType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      line: 'string',
      priority: 'number',
      regionId: 'string',
      restoreDelay: 'number',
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

export class DescribeSchedulerRulesResponseBodySchedulerRules extends $dara.Model {
  /**
   * @remarks
   * The CNAME value.
   * 
   * @example
   * 4eru5229a843****.aliyunddos0001.com
   */
  cname?: string;
  /**
   * @remarks
   * The rules for the interaction between a Global Accelerator (GA) instance and an Anti-DDoS Pro or Anti-DDoS Premium instance.
   */
  param?: DescribeSchedulerRulesResponseBodySchedulerRulesParam;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * doctest
   */
  ruleName?: string;
  /**
   * @remarks
   * The type of the rule. Valid values:
   * - **2**: tiered protection
   * - **3**: cross-border acceleration
   * - **5**: CDN interaction
   * - **6**: cloud service interaction
   * - **8**: secure acceleration
   * 
   * @example
   * 2
   */
  ruleType?: string;
  /**
   * @remarks
   * The list of rules.
   */
  rules?: DescribeSchedulerRulesResponseBodySchedulerRulesRules[];
  static names(): { [key: string]: string } {
    return {
      cname: 'Cname',
      param: 'Param',
      ruleName: 'RuleName',
      ruleType: 'RuleType',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cname: 'string',
      param: DescribeSchedulerRulesResponseBodySchedulerRulesParam,
      ruleName: 'string',
      ruleType: 'string',
      rules: { 'type': 'array', 'itemType': DescribeSchedulerRulesResponseBodySchedulerRulesRules },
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

export class DescribeSchedulerRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 11C55595-1757-4B17-9ACE-4ACB68C2D989
   */
  requestId?: string;
  /**
   * @remarks
   * The information about the traffic scheduling rules.
   */
  schedulerRules?: DescribeSchedulerRulesResponseBodySchedulerRules[];
  /**
   * @remarks
   * The total number of traffic scheduling rules.
   * 
   * @example
   * 1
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
      schedulerRules: { 'type': 'array', 'itemType': DescribeSchedulerRulesResponseBodySchedulerRules },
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

