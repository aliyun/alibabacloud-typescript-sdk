// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailCondition extends $dara.Model {
  /**
   * @remarks
   * The match content.
   * 
   * @example
   * 192.0.XX.XX
   */
  content?: string;
  /**
   * @remarks
   * The match content when the match method is equal to one of multiple values.
   * 
   * @example
   * ["2","3","ad"]
   */
  contentList?: string[];
  /**
   * @remarks
   * The match field.
   * 
   * @example
   * ip
   */
  field?: string;
  /**
   * @remarks
   * The name of the custom HTTP header field.
   * 
   * > This parameter is valid only when **Field** is set to **header**.
   * 
   * @example
   * null
   */
  headerName?: string;
  /**
   * @remarks
   * The match method.
   * 
   * @example
   * belong
   */
  matchMethod?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentList: 'ContentList',
      field: 'Field',
      headerName: 'HeaderName',
      matchMethod: 'MatchMethod',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentList: { 'type': 'array', 'itemType': 'string' },
      field: 'string',
      headerName: 'string',
      matchMethod: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.contentList)) {
      $dara.Model.validateArray(this.contentList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailRateLimit extends $dara.Model {
  /**
   * @remarks
   * The statistical period. Unit: seconds.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The name of the field. This parameter is required only when the statistical source is header.
   * 
   * @example
   * action
   */
  subKey?: string;
  /**
   * @remarks
   * The statistical source. Valid values:
   * - **ip**: Count by IP address.
   * - **header**: Count by header.
   * 
   * @example
   * ip
   */
  target?: string;
  /**
   * @remarks
   * The trigger threshold.
   * 
   * @example
   * 20
   */
  threshold?: number;
  /**
   * @remarks
   * The block duration. Unit: seconds.
   * 
   * @example
   * 15
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      interval: 'Interval',
      subKey: 'SubKey',
      target: 'Target',
      threshold: 'Threshold',
      ttl: 'Ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      interval: 'number',
      subKey: 'string',
      target: 'string',
      threshold: 'number',
      ttl: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailStatistics extends $dara.Model {
  /**
   * @remarks
   * The statistical source. Valid values:
   * - **ip**: Count by IP address.
   * - **header**: Count by header. 
   * - **uri**: Count by URI.
   * 
   * @example
   * uri
   */
  field?: string;
  /**
   * @remarks
   * This parameter is required only when the statistical source is header.
   * 
   * @example
   * hello
   */
  headerName?: string;
  /**
   * @remarks
   * The deduplication mode. Valid values:
   * - **count**: Do not perform deduplication.
   * - **distinct**: Perform deduplication.
   * 
   * @example
   * count
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      headerName: 'HeaderName',
      mode: 'Mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      headerName: 'string',
      mode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailStatusCode extends $dara.Model {
  /**
   * @remarks
   * The status code. Value range: **100** to **599**.
   * 
   * - **200**: Success.
   * - Other values: Error codes.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The count threshold. If you do not use a ratio, the action is triggered only when the number of responses with the specified status code reaches the value of **CountThreshold**. Valid values: **2** to **50000**.
   * 
   * @example
   * 10
   */
  countThreshold?: number;
  /**
   * @remarks
   * Specifies whether the status code is enabled. Valid values:
   * 
   * - **true**: Enabled.
   * - **false**: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The ratio threshold. If you use a ratio, the action is triggered only when the proportion of responses with the specified status code reaches the value of **RatioThreshold**. Valid values: **1** to **100**.
   * 
   * @example
   * 10
   */
  ratioThreshold?: number;
  /**
   * @remarks
   * Specifies whether to use a ratio. Valid values:
   * 
   * - **true**: Use a ratio.
   * - **false**: Do not use a ratio.
   * 
   * @example
   * true
   */
  useRatio?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      countThreshold: 'CountThreshold',
      enabled: 'Enabled',
      ratioThreshold: 'RatioThreshold',
      useRatio: 'UseRatio',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      countThreshold: 'number',
      enabled: 'boolean',
      ratioThreshold: 'number',
      useRatio: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetail extends $dara.Model {
  /**
   * @remarks
   * The match action. Valid values:
   * - **accept**: Allow.
   * - **block**: Block.
   * - **challenge**: JavaScript Challenge.
   * - **watch**: Monitor.
   * 
   * @example
   * block
   */
  action?: string;
  /**
   * @remarks
   * The list of match conditions.
   */
  condition?: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailCondition[];
  /**
   * @remarks
   * **[Deprecated]** The legacy rule format.
   * 
   * @example
   * Deprecated
   */
  count?: number;
  /**
   * @remarks
   * **[Deprecated]** The legacy rule format.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * **[Deprecated]** The legacy rule format.
   * 
   * @example
   * Deprecated
   */
  mode?: string;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * ccauto14
   */
  name?: string;
  /**
   * @remarks
   * The rate limit statistics.
   */
  rateLimit?: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailRateLimit;
  /**
   * @remarks
   * The deduplication statistics. This parameter is optional. If not specified, deduplication is not performed.
   */
  statistics?: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailStatistics;
  /**
   * @remarks
   * The status code.
   */
  statusCode?: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailStatusCode;
  /**
   * @remarks
   * **[Deprecated]** The legacy rule format.
   * 
   * @example
   * 300
   */
  ttl?: number;
  /**
   * @remarks
   * **[Deprecated]** The legacy rule format.
   * 
   * @example
   * /p3shijihao
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      condition: 'Condition',
      count: 'Count',
      interval: 'Interval',
      mode: 'Mode',
      name: 'Name',
      rateLimit: 'RateLimit',
      statistics: 'Statistics',
      statusCode: 'StatusCode',
      ttl: 'Ttl',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      condition: { 'type': 'array', 'itemType': DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailCondition },
      count: 'number',
      interval: 'number',
      mode: 'string',
      name: 'string',
      rateLimit: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailRateLimit,
      statistics: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailStatistics,
      statusCode: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetailStatusCode,
      ttl: 'number',
      uri: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.condition)) {
      $dara.Model.validateArray(this.condition);
    }
    if(this.rateLimit && typeof (this.rateLimit as any).validate === 'function') {
      (this.rateLimit as any).validate();
    }
    if(this.statistics && typeof (this.statistics as any).validate === 'function') {
      (this.statistics as any).validate();
    }
    if(this.statusCode && typeof (this.statusCode as any).validate === 'function') {
      (this.statusCode as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesV2ResponseBodyWebCCRules extends $dara.Model {
  /**
   * @remarks
   * The validity period of the rule. Unit: seconds. This parameter takes effect only when the match action is block. Access requests are blocked within the validity period. A value of 0 indicates that the rule permanently takes effect.
   * 
   * @example
   * 0
   */
  expires?: number;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * wq
   */
  name?: string;
  /**
   * @remarks
   * The source of the rule. Valid values:
   * - **manual**: Manually added. This is the default value.
   * - **clover**: Automatically generated.
   * 
   * @example
   * manual
   */
  owner?: string;
  /**
   * @remarks
   * The details of the rule.
   */
  ruleDetail?: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetail;
  static names(): { [key: string]: string } {
    return {
      expires: 'Expires',
      name: 'Name',
      owner: 'Owner',
      ruleDetail: 'RuleDetail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expires: 'number',
      name: 'string',
      owner: 'string',
      ruleDetail: DescribeWebCCRulesV2ResponseBodyWebCCRulesRuleDetail,
    };
  }

  validate() {
    if(this.ruleDetail && typeof (this.ruleDetail as any).validate === 'function') {
      (this.ruleDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCCRulesV2ResponseBody extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The ID of the request. This unique identifier is generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * CF33B4C3-196E-4015-AADD-5CAD00057B80
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of frequency control rules.
   * 
   * @example
   * 12
   */
  totalCount?: string;
  /**
   * @remarks
   * The custom frequency control rules.
   */
  webCCRules?: DescribeWebCCRulesV2ResponseBodyWebCCRules[];
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      webCCRules: 'WebCCRules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      requestId: 'string',
      totalCount: 'string',
      webCCRules: { 'type': 'array', 'itemType': DescribeWebCCRulesV2ResponseBodyWebCCRules },
    };
  }

  validate() {
    if(Array.isArray(this.webCCRules)) {
      $dara.Model.validateArray(this.webCCRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

