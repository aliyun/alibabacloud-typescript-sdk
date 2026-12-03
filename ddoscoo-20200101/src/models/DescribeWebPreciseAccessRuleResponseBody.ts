// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigListRuleListConditionList extends $dara.Model {
  /**
   * @remarks
   * The match content.
   * 
   * @example
   * 1.1.1.1
   */
  content?: string;
  /**
   * @remarks
   * The match conditions of the rule. The structure is as follows:
   *  > If multiple match conditions are configured, the conditions are connected by the AND logical operator.
   * 
   *    - **field**: String. The match field.
   *    - **match_method**: String. The match method.
   *  
   *         > For more information about the valid values of **field** and **match_method**, see the supplementary description below the request parameter table.
   * 
   *    - **content**: String. The match content.
   * - **header_name**: String. The name of the header field. This parameter takes effect only when **field** is set to **header**.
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
   * > This parameter takes effect only when **Field** is set to **header**.
   * 
   * @example
   * null
   */
  headerName?: string;
  /**
   * @remarks
   * The logical operator.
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

export class DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigListRuleList extends $dara.Model {
  /**
   * @remarks
   * The action performed on matched requests. Valid values:
   * - **accept**: allow
   * - **block**: block
   * - **challenge**: challenge
   * 
   * @example
   * accept
   */
  action?: string;
  caseInsensitive?: boolean;
  /**
   * @remarks
   * The list of match conditions.
   */
  conditionList?: DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigListRuleListConditionList[];
  /**
   * @remarks
   * The expiration timestamp of the rule. Unit: seconds.
   * 
   * @example
   * 1598889600
   */
  expirePeriod?: number;
  /**
   * @remarks
   * The validity period of the rule. Unit: seconds. This parameter takes effect only when the match action of the rule is block (**action** is **block**). Access requests are blocked within the validity period. A value of **0** indicates that the rule permanently takes effect.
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
   * testrule
   */
  name?: string;
  /**
   * @remarks
   * The source of the rule. Valid values:
   * - **manual**: manually added (default)
   * - **clover**: automatically generated
   * 
   * @example
   * manual
   */
  owner?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      caseInsensitive: 'CaseInsensitive',
      conditionList: 'ConditionList',
      expirePeriod: 'ExpirePeriod',
      expires: 'Expires',
      name: 'Name',
      owner: 'Owner',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      caseInsensitive: 'boolean',
      conditionList: { 'type': 'array', 'itemType': DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigListRuleListConditionList },
      expirePeriod: 'number',
      expires: 'number',
      name: 'string',
      owner: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditionList)) {
      $dara.Model.validateArray(this.conditionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigList extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The list of rules.
   */
  ruleList?: DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigListRuleList[];
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      ruleList: 'RuleList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      ruleList: { 'type': 'array', 'itemType': DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigListRuleList },
    };
  }

  validate() {
    if(Array.isArray(this.ruleList)) {
      $dara.Model.validateArray(this.ruleList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebPreciseAccessRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The accurate access control rules for website services.
   */
  preciseAccessConfigList?: DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 209EEFBF-B0C7-441E-8C28-D0945A57A638
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      preciseAccessConfigList: 'PreciseAccessConfigList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      preciseAccessConfigList: { 'type': 'array', 'itemType': DescribeWebPreciseAccessRuleResponseBodyPreciseAccessConfigList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.preciseAccessConfigList)) {
      $dara.Model.validateArray(this.preciseAccessConfigList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

