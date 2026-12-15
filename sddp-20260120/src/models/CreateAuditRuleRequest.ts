// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAuditRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the content in the sensitive data detection rule. Valid values:
   * - **0**: Keyword.
   * - **2**: Regular expression.
   * 
   * @example
   * 2
   */
  category?: number;
  /**
   * @remarks
   * The content of the sensitive data detection rule. Regular expressions or keywords are supported to match fields or text of sensitive data.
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
   * 
   * - **1**: SQL injection exploitation attempt.
   * - **2**: SQL injection bypass attempt.
   * - **3**: Stored procedure abuse.
   * - **4**: Buffer overflow.
   * - **5**: Error-based SQL injection.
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
   * Multiple access attempts to unauthorized resources: The current threshold is set to 10 times
   */
  description?: string;
  /**
   * @remarks
   * The language of the data asset. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The match type. Valid values:
   * - **1**: Rule match.
   * - **2**: Dictionary match.
   * 
   * @example
   * 1
   */
  matchType?: number;
  /**
   * @remarks
   * The IDs of the models corresponding to the sensitive data audit.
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
   * The name of the product to which the column data in the data asset table belongs. Valid values: **MaxCompute**, **OSS**, **ADS**, **OTS**, and **RDS**.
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
   * The ID of the sensitivity level for the sensitive data detection rule. Valid values:
   * - **1**: N/A: No sensitive data is detected.
   * - **2**: S1: Level 1 sensitive data.
   * - **3**: S2: Level 2 sensitive data.
   * - **4**: S3: Level 3 sensitive data.
   * - **5**: S4: Level 4 sensitive data.
   * 
   * @example
   * 2
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The feature type of the rule. Valid values:
   * - **1**: Data detection rule.
   * - **2**: Audit policy.
   * - **3**: Outlier detection rule.
   * - **99**: Custom rule.
   * 
   * @example
   * 1
   */
  ruleType?: number;
  /**
   * @remarks
   * **[Deprecated]**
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
   * - **0**: Disabled.  
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The type of assets supported by the rule. Valid values:
   * - **0**: All assets.
   * - **1**: Structured assets.
   * - **2**: Unstructured assets.
   * 
   * @example
   * 1
   */
  supportForm?: number;
  /**
   * @remarks
   * The code of the target product. Valid values: **MaxCompute**, **OSS**, **ADS**, **OTS**, and **RDS**.
   * 
   * @example
   * MaxCompute
   */
  target?: string;
  /**
   * @remarks
   * The IDs of the templates corresponding to the sensitive data audit.
   * 
   * @example
   * 1
   */
  templateRuleIds?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **1**: Low-risk.
   * - **2**: Medium-risk.
   * - **3**: High-risk.
   * 
   * @example
   * 2
   */
  warnLevel?: number;
  static names(): { [key: string]: string } {
    return {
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

