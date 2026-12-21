// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAuditRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The aggregation configuration of the custom audit rule, which is a JSON character string.
   * 
   * @example
   * {"field":"count","function":"SUM","period":"HOUR","operator":">","value":100}
   */
  aggConfig?: string;
  /**
   * @remarks
   * The type of the content in the sensitive data detection rule. Valid values:
   * - **0**: keyword
   * - **2**: regular expression
   * 
   * @example
   * 2
   */
  category?: number;
  /**
   * @remarks
   * The content of the sensitive data detection rule. Regular expressions or keywords are supported and used to match fields or text of sensitive data.
   * 
   * This parameter is required.
   * 
   * @example
   * (?:\\D
   */
  content?: string;
  /**
   * @remarks
   * The content type. Valid values:
   * - **1**: SQL injection exploitation attempt
   * - **2**: SQL injection bypass attempt
   * - **3**: stored procedure abuse
   * - **4**: buffer overflow
   * - **5**: error-based SQL injection
   * 
   * @example
   * 1
   */
  contentCategory?: number;
  /**
   * @remarks
   * The description of the rule.
   * 
   * @example
   * Multiple access attempts to unauthorized resources: the current threshold is set to 10
   */
  description?: string;
  /**
   * @remarks
   * The language of the data asset. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The match type. Valid values:
   * - **1**: rule match
   * - **2**: dictionary match
   * 
   * @example
   * 1
   */
  matchType?: number;
  /**
   * @remarks
   * The IDs of the models for sensitive data auditing.
   * 
   * @example
   * 1452
   */
  modelRuleIds?: string;
  /**
   * @remarks
   * The name of the sensitive data detection rule. Fuzzy match is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The name of the product to which the column data in the data asset table belongs. Valid values: **MaxCompute**, **OSS**, **ADS**, **OTS**, and **RDS**
   * 
   * @example
   * MaxCompute
   */
  productCode?: string;
  /**
   * @remarks
   * The ID of the product to which the data asset belongs. Valid values:
   * - **1**: MaxCompute
   * - **2**: OSS
   * - **3**: ADS
   * - **4**: OTS
   * - **5**: RDS
   * - **6**: SELF_DB
   * 
   * @example
   * 5
   */
  productId?: number;
  /**
   * @remarks
   * The sensitivity level ID of the sensitive data detection rule. Valid values:
   * - **1**: N/A: no sensitive data detected
   * - **2**: S1: level 1 sensitive data
   * - **3**: S2: level 2 sensitive data
   * - **4**: S3: level 3 sensitive data
   * - **5**: S4: level 4 sensitive data
   * 
   * @example
   * 2
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The feature type of the rule. Valid values:
   * - **1**: data detection rule.
   * - **2**: audit rule.
   * - **3**: outlier detection rule.
   * - **99**: custom rule.
   * 
   * @example
   * 1
   */
  ruleType?: number;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * 106.11.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The statistical expression.
   * 
   * @example
   * {"time":"24","groupby":"1003","having":[{"key":"2001","value":"50"}]}
   */
  statExpress?: string;
  /**
   * @remarks
   * Specifies whether to enable or disable the detection feature of the sensitive data detection rule. Valid values:
   * - **0**: disabled  
   * - **1**: enabled
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The type of assets supported by the rule. Valid values:
   * - **0**: all assets
   * - **1**: structured assets
   * - **2**: unstructured assets
   * 
   * @example
   * 1
   */
  supportForm?: number;
  /**
   * @remarks
   * The code of the target product. Valid values: **MaxCompute**, **OSS**, **ADS**, **OTS**, and **RDS**
   * 
   * @example
   * MaxCompute
   */
  target?: string;
  /**
   * @remarks
   * The IDs of the templates for sensitive data auditing.
   * 
   * @example
   * 1
   */
  templateRuleIds?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **1**: low risk
   * - **2**: medium risk
   * - **3**: high risk
   * 
   * @example
   * 2
   */
  warnLevel?: number;
  static names(): { [key: string]: string } {
    return {
      aggConfig: 'AggConfig',
      category: 'Category',
      content: 'Content',
      contentCategory: 'ContentCategory',
      description: 'Description',
      lang: 'Lang',
      matchType: 'MatchType',
      modelRuleIds: 'ModelRuleIds',
      name: 'Name',
      productCode: 'ProductCode',
      productId: 'ProductId',
      riskLevelId: 'RiskLevelId',
      ruleType: 'RuleType',
      sourceIp: 'SourceIp',
      statExpress: 'StatExpress',
      status: 'Status',
      supportForm: 'SupportForm',
      target: 'Target',
      templateRuleIds: 'TemplateRuleIds',
      warnLevel: 'WarnLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggConfig: 'string',
      category: 'number',
      content: 'string',
      contentCategory: 'number',
      description: 'string',
      lang: 'string',
      matchType: 'number',
      modelRuleIds: 'string',
      name: 'string',
      productCode: 'string',
      productId: 'number',
      riskLevelId: 'number',
      ruleType: 'number',
      sourceIp: 'string',
      statExpress: 'string',
      status: 'number',
      supportForm: 'number',
      target: 'string',
      templateRuleIds: 'string',
      warnLevel: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

