// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRulesResponseBodyRules extends $dara.Model {
  /**
   * @remarks
   * The application type. Valid values:
   * -  **0**: general
   * -  **1**: WordPress
   * -  **2**: DedeCMS
   * -  **3**: Discuz
   * -  **4**: phpCMS
   * -  **5**: ECShop
   * -  **6**: ShopEx
   * -  **7**: Drupal
   * -  **8**: Joomla
   * -  **9**: MetInfo
   * -  **10**: Struts2
   * -  **11**: SpringBoot
   * -  **12**: JBoss
   * -  **13**: WebLogic
   * -  **14**: WebSphere
   * -  **15**: Tomcat
   * -  **16**: ES
   * -  **17**: ThinkPHP
   * -  **18**: Fastjson
   * -  **19**: ImageMagick
   * -  **20**: PHPWind
   * -  **21**: PHPAdmin
   * -  **99**: other
   * 
   * @example
   * 15
   */
  applicationType?: number;
  /**
   * @remarks
   * The CVE ID.
   * 
   * @example
   * CVE-2021-*
   */
  cveId?: string;
  /**
   * @remarks
   * The CVE link.
   * 
   * @example
   * https://avd.aliyun.com/
   */
  cveUrl?: string;
  /**
   * @remarks
   * The description of the rule.
   * 
   * @example
   * Default
   */
  description?: string;
  /**
   * @remarks
   * The protection type. Valid values:
   * -  **11**: SQL injection      
   * -  **12**: cross-site scripting (XSS)              
   * -  **13**: code execute    
   * -  **14**: CRLF      
   * -  **15**: local file inclusion (LFI) 
   * -  **16**: remote file inclusion (RFI)
   * -  **17**: webshell             
   * -  **19**: cross-site request forgery            
   * -  **20**: other               
   * -  **21**: SEMA
   * 
   * @example
   * 11
   */
  protectionType?: number;
  /**
   * @remarks
   * The risk level of the rule. Valid values:
   * 
   * - **0**: high risk
   * - **1**: medium risk
   * - **2**: low risk
   * 
   * @example
   * 0
   */
  riskLevel?: number;
  /**
   * @remarks
   * The ID of the rule.
   * 
   * @example
   * 42755
   */
  ruleId?: number;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * rules_41
   */
  ruleName?: string;
  /**
   * @remarks
   * The time when the rule was updated.
   * 
   * @example
   * 1684120148.0
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      applicationType: 'ApplicationType',
      cveId: 'CveId',
      cveUrl: 'CveUrl',
      description: 'Description',
      protectionType: 'ProtectionType',
      riskLevel: 'RiskLevel',
      ruleId: 'RuleId',
      ruleName: 'RuleName',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationType: 'number',
      cveId: 'string',
      cveUrl: 'string',
      description: 'string',
      protectionType: 'number',
      riskLevel: 'number',
      ruleId: 'number',
      ruleName: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The automatic update status of the rule group. Valid values:
   * 
   * - 1: automatic update
   * 
   * - 2: no automatic update
   * 
   * @example
   * 1
   */
  isSubscribe?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-*
   */
  requestId?: string;
  /**
   * @remarks
   * The name of the regular expression rule group.
   * 
   * @example
   * test111
   */
  ruleGroupName?: string;
  /**
   * @remarks
   * The ID of the regular expression rule group.
   * 
   * @example
   * 1012
   */
  ruleGroupTemplateId?: string;
  /**
   * @remarks
   * The name of the rule group.
   * 
   * @example
   * rule_group_test
   */
  ruleGroupTemplateName?: string;
  /**
   * @remarks
   * The list of rules.
   */
  rules?: DescribeRulesResponseBodyRules[];
  /**
   * @remarks
   * The total number of rules returned.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      isSubscribe: 'IsSubscribe',
      requestId: 'RequestId',
      ruleGroupName: 'RuleGroupName',
      ruleGroupTemplateId: 'RuleGroupTemplateId',
      ruleGroupTemplateName: 'RuleGroupTemplateName',
      rules: 'Rules',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isSubscribe: 'number',
      requestId: 'string',
      ruleGroupName: 'string',
      ruleGroupTemplateId: 'string',
      ruleGroupTemplateName: 'string',
      rules: { 'type': 'array', 'itemType': DescribeRulesResponseBodyRules },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

