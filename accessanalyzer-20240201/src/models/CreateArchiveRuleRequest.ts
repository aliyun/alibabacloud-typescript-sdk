// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateArchiveRuleRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The key used for filtering.
   * 
   * This parameter is required.
   * 
   * @example
   * FindingType
   */
  key?: string;
  /**
   * @remarks
   * The match type.
   * 
   * This parameter is required.
   * 
   * @example
   * Contains
   */
  matchType?: string;
  /**
   * @remarks
   * The list of match values. Each filter supports a maximum of 20 values. This parameter is not required when MatchType is set to Exists.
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

export class CreateArchiveRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the analyzer.
   * 
   * This parameter is required.
   * 
   * @example
   * analyzer1
   */
  analyzerName?: string;
  /**
   * @remarks
   * The list of filter conditions.
   * 
   * This parameter is required.
   */
  filter?: CreateArchiveRuleRequestFilter[];
  /**
   * @remarks
   * The name of the archive rule.
   * 
   * This parameter is required.
   * 
   * @example
   * rule1
   */
  ruleName?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      filter: 'Filter',
      ruleName: 'RuleName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      filter: { 'type': 'array', 'itemType': CreateArchiveRuleRequestFilter },
      ruleName: 'string',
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

