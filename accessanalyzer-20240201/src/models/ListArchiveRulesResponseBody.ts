// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArchiveRulesResponseBodyArchiveRulesFilter extends $dara.Model {
  /**
   * @remarks
   * The field name of the filter condition.
   * 
   * @example
   * ResourceType
   */
  key?: string;
  /**
   * @remarks
   * The match type.
   * 
   * @example
   * Equals
   */
  matchType?: string;
  /**
   * @remarks
   * The list of values for the filter condition.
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

export class ListArchiveRulesResponseBodyArchiveRules extends $dara.Model {
  /**
   * @remarks
   * The time when the archive rule was created. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2024-02-01T08:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The list of filter conditions for the rule.
   */
  filter?: ListArchiveRulesResponseBodyArchiveRulesFilter[];
  /**
   * @remarks
   * The name of the archive rule.
   * 
   * @example
   * ArchivePublicAccess
   */
  ruleName?: string;
  /**
   * @remarks
   * The time when the archive rule was last updated. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2024-03-01T10:00:00Z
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
      filter: { 'type': 'array', 'itemType': ListArchiveRulesResponseBodyArchiveRulesFilter },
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

export class ListArchiveRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of archive rules.
   */
  archiveRules?: ListArchiveRulesResponseBodyArchiveRules[];
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      archiveRules: 'ArchiveRules',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archiveRules: { 'type': 'array', 'itemType': ListArchiveRulesResponseBodyArchiveRules },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.archiveRules)) {
      $dara.Model.validateArray(this.archiveRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

