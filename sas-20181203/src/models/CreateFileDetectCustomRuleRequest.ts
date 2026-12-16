// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileDetectCustomRuleRequestRuleContent extends $dara.Model {
  /**
   * @example
   * PATH
   */
  itemType?: string;
  /**
   * @example
   * /root/1.sh
   */
  itemValue?: string;
  /**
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
   * @example
   * all_bucket
   */
  assetSelectionFlag?: string;
  bucketList?: string[];
  /**
   * @example
   * 检测到核心业务目录下的可疑脚本文件
   */
  description?: string;
  /**
   * @example
   * WEBSHELL
   */
  eventName?: string;
  /**
   * @example
   * 核心业务目录检测规则
   */
  remark?: string;
  /**
   * @example
   * high
   */
  riskLevel?: string;
  ruleContent?: CreateFileDetectCustomRuleRequestRuleContent[];
  /**
   * @example
   * OSS
   */
  source?: string;
  /**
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

