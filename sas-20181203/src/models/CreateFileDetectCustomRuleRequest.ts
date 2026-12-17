// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileDetectCustomRuleRequestRuleContent extends $dara.Model {
  /**
   * @remarks
   * The type of the matching item. Valid values:
   * 
   * - **md5**: The MD5 hash of the file.
   * - **sha256**: The SHA-256 hash of the file.
   * - **path**: The file path.
   * 
   * @example
   * PATH
   */
  itemType?: string;
  /**
   * @remarks
   * The value of the matching item.
   * 
   * @example
   * /root/1.sh
   */
  itemValue?: string;
  /**
   * @remarks
   * The matching operator. Valid values:
   * 
   * - **str_equal**: Equal to.
   * - **str_not_equal**: Not equal to.
   * - **contains**: Contains.
   * - **not_contains**: Does not contain.
   * - **regex**: Regular expression match.
   * 
   * @example
   * contains
   */
  operator?: string;
  static names(): { [key: string]: string } {
    return {
      itemType: 'ItemType',
      itemValue: 'ItemValue',
      operator: 'Operator',
    };
  }

  static types(): { [key: string]: any } {
    return {
      itemType: 'string',
      itemValue: 'string',
      operator: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateFileDetectCustomRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The asset scope. Valid values:
   * 
   * - **all_bucket**: All assets.
   * 
   * @example
   * all_bucket
   */
  assetSelectionFlag?: string;
  /**
   * @remarks
   * The list of buckets to which the rule applies.
   */
  bucketList?: string[];
  /**
   * @remarks
   * The alert description.
   * 
   * @example
   * Suspicious script file detected in the core business directory
   */
  description?: string;
  /**
   * @remarks
   * The name of the threat tag.
   * 
   * @example
   * WEBSHELL
   */
  eventName?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * Detection rule for core business directories
   */
  remark?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * 
   * - **high**: High risk.
   * 
   * - **medium**: Medium risk.
   * 
   * - **low**: Low risk.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The rule content.
   */
  ruleContent?: CreateFileDetectCustomRuleRequestRuleContent[];
  /**
   * @remarks
   * The type of the service to which the rule applies. Valid values:
   * 
   * - **OSS**: Object Storage Service (OSS).
   * - **NAS**: File Storage NAS.
   * 
   * If you do not specify this parameter, the rule applies to file detection events of all service types.
   * 
   * @example
   * OSS
   */
  source?: string;
  /**
   * @remarks
   * The enabling status of the rule. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      assetSelectionFlag: 'AssetSelectionFlag',
      bucketList: 'BucketList',
      description: 'Description',
      eventName: 'EventName',
      remark: 'Remark',
      riskLevel: 'RiskLevel',
      ruleContent: 'RuleContent',
      source: 'Source',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSelectionFlag: 'string',
      bucketList: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      eventName: 'string',
      remark: 'string',
      riskLevel: 'string',
      ruleContent: { 'type': 'array', 'itemType': CreateFileDetectCustomRuleRequestRuleContent },
      source: 'string',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.bucketList)) {
      $dara.Model.validateArray(this.bucketList);
    }
    if(Array.isArray(this.ruleContent)) {
      $dara.Model.validateArray(this.ruleContent);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

