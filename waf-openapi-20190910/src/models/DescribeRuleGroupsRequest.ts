// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRuleGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The ID of the Web Application Firewall (WAF) instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_cdnsdf3****
   */
  instanceId?: string;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * 
   * - **zh** (default): Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: **10**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the rule group. Only a single ID is supported.
   * 
   * @example
   * 1011
   */
  policyId?: number;
  /**
   * @remarks
   * The region ID. Valid values: 
   * - **cn**: the Chinese mainland (default)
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
   * - **cn-hangzhou**: the Chinese mainland
   * 
   * - **ap-southeast-1**: outside the Chinese mainland
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the WAF instance belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-aek2**
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 60.208.*.*
   */
  sourceIp?: string;
  /**
   * @remarks
   * The type of the rule group. Valid values:
   * - Empty: default value
   * - **10**: system rule group
   * - **1**: custom rule group
   * 
   * @example
   * 10
   */
  type?: number;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * 
   * - **ZH** (default): Chinese
   * - **EN**: English
   * 
   * @example
   * ZH
   */
  wafLang?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      instanceId: 'InstanceId',
      lang: 'Lang',
      pageSize: 'PageSize',
      policyId: 'PolicyId',
      region: 'Region',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      sourceIp: 'SourceIp',
      type: 'Type',
      wafLang: 'WafLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      instanceId: 'string',
      lang: 'string',
      pageSize: 'number',
      policyId: 'number',
      region: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      sourceIp: 'string',
      type: 'number',
      wafLang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

