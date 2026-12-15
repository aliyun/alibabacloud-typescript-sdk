// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetArchiveRuleResponseBodyArchiveRuleFilter extends $dara.Model {
  /**
   * @remarks
   * The key used by the filter for matching.
   * 
   * @example
   * Finding Type
   */
  key?: string;
  /**
   * @remarks
   * The match type.
   * 
   * @example
   * Contains
   */
  matchType?: string;
  /**
   * @remarks
   * The list of match values. Each filter supports up to 20 values. This parameter is not required when MatchType is set to Exists.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      matchType: 'MatchType',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      matchType: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetArchiveRuleResponseBodyArchiveRule extends $dara.Model {
  /**
   * @remarks
   * The time when the archive rule was created. The time is in ISO 8601 format and in UTC.
   * 
   * @example
   * 2026-05-18T07:56:59Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The list of filter conditions.
   */
  filter?: GetArchiveRuleResponseBodyArchiveRuleFilter[];
  /**
   * @remarks
   * The name of the archive rule.
   * 
   * @example
   * rule-example
   */
  ruleName?: string;
  /**
   * @remarks
   * The time when the archive rule was last updated. The time is in ISO 8601 format and in UTC.
   * 
   * @example
   * 2026-05-18T07:56:59Z
   */
  updatedTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      filter: 'Filter',
      ruleName: 'RuleName',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      filter: { 'type': 'array', 'itemType': GetArchiveRuleResponseBodyArchiveRuleFilter },
      ruleName: 'string',
      updatedTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetArchiveRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The archive rule.
   */
  archiveRule?: GetArchiveRuleResponseBodyArchiveRule;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * B04F3228-49E3-5777-8DC6-91B83A9485D3
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      archiveRule: 'ArchiveRule',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archiveRule: GetArchiveRuleResponseBodyArchiveRule,
      requestId: 'string',
    };
  }

  validate() {
    if(this.archiveRule && typeof (this.archiveRule as any).validate === 'function') {
      (this.archiveRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

