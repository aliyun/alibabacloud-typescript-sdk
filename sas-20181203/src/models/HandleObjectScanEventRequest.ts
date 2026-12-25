// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HandleObjectScanEventRequestRuleConditionList extends $dara.Model {
  /**
   * @remarks
   * The whitelist field. Valid values:
   * 
   * - **ossKey**: File path.
   * - **bucketName**: Bucket name.
   * - **md5**: File MD5.
   * - **sha256**: File SHA-256.
   * 
   * @example
   * ossKey
   */
  key?: string;
  /**
   * @remarks
   * The operator. Valid values:
   * 
   * - **contains**: Contains.
   * - **not_contains**: Does not contain.
   * - **str_equal**: Equals.
   * - **str_not_equal**: Does not equal.
   * - **regex**: Regular expression.
   * 
   * @example
   * contains
   */
  operate?: string;
  /**
   * @remarks
   * The value to match.
   * 
   * @example
   * sshe
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      operate: 'Operate',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      operate: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HandleObjectScanEventRequest extends $dara.Model {
  /**
   * @remarks
   * The batch processing type for similar alerts. Valid values:
   * 
   * - **sha256**: By file content.
   * - **eventName**: By alert name.
   * 
   * @example
   * sha256
   */
  batchType?: string;
  /**
   * @remarks
   * The event ID. You must specify at least one of the EventId and EventIdList parameters to identify the target scan event to process.
   * 
   * @example
   * 81****
   */
  eventId?: string;
  /**
   * @remarks
   * The list of event IDs. You must specify at least one of the EventId and EventIdList parameters to identify the target scan event to process.
   */
  eventIdList?: number[];
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * test
   */
  remark?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of whitelist rules. This parameter is valid only when the alert is whitelisted.
   */
  ruleConditionList?: HandleObjectScanEventRequestRuleConditionList[];
  /**
   * @remarks
   * The target status. Valid values:
   * 
   * - **0**: Unprocessed.
   * - **1**: Manually processed.
   * - **2**: Whitelisted.
   * - **3**: Ignored.
   * - **4**: Access denied.
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      batchType: 'BatchType',
      eventId: 'EventId',
      eventIdList: 'EventIdList',
      lang: 'Lang',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleConditionList: 'RuleConditionList',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchType: 'string',
      eventId: 'string',
      eventIdList: { 'type': 'array', 'itemType': 'number' },
      lang: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      ruleConditionList: { 'type': 'array', 'itemType': HandleObjectScanEventRequestRuleConditionList },
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.eventIdList)) {
      $dara.Model.validateArray(this.eventIdList);
    }
    if(Array.isArray(this.ruleConditionList)) {
      $dara.Model.validateArray(this.ruleConditionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

