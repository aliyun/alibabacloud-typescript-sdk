// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRulesRequest extends $dara.Model {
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
   * 0
   */
  applicationType?: number;
  /**
   * @remarks
   * CVE ID
   * 
   * @example
   * CVE-*-*5
   */
  cveIdKey?: string;
  /**
   * @remarks
   * Instance ID of the Web Application Firewall (WAF) instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query instance ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-*
   */
  instanceId?: string;
  /**
   * @remarks
   * The language of the rule name. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page during paging for a paged query. Default value: **10**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
   * The region ID. Valid values: 
   * - **cn**: Chinese mainland (default)
   * - **cn-hongkong**: outside the Chinese mainland
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: Chinese mainland
   * 
   * - **ap-southeast-1**: outside the Chinese mainland
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the WAF instance belongs in Resource Management. Default value: empty, which indicates the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-*
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The risk level of the check item to query. Valid values:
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
   * The ID of the regular expression rule group.
   * 
   * This parameter is required.
   * 
   * @example
   * 1012
   */
  ruleGroupId?: number;
  /**
   * @remarks
   * The ID of the rule. Fuzzy search is supported.
   * 
   * @example
   * 1131*0
   */
  ruleIdKey?: string;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 42.84.*.*
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      applicationType: 'ApplicationType',
      cveIdKey: 'CveIdKey',
      instanceId: 'InstanceId',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      protectionType: 'ProtectionType',
      region: 'Region',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      riskLevel: 'RiskLevel',
      ruleGroupId: 'RuleGroupId',
      ruleIdKey: 'RuleIdKey',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationType: 'number',
      cveIdKey: 'string',
      instanceId: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      protectionType: 'number',
      region: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      riskLevel: 'number',
      ruleGroupId: 'number',
      ruleIdKey: 'string',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

