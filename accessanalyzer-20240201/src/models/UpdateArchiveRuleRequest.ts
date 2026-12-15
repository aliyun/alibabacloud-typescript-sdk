// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateArchiveRuleRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The field name of the filter condition.
   * 
   * This parameter is required.
   * 
   * @example
   * ResourceType
   */
  key?: string;
  /**
   * @remarks
   * The match type of the filter condition.
   * 
   * This parameter is required.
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

export class UpdateArchiveRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the analyzer to which the archive rule belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * MyAnalyzer
   */
  analyzerName?: string;
  /**
   * @remarks
   * The list of filter conditions.
   * 
   * This parameter is required.
   */
  filter?: UpdateArchiveRuleRequestFilter[];
  /**
   * @remarks
   * The name of the archive rule to update.
   * 
   * This parameter is required.
   * 
   * @example
   * ArchivePublicAccess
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
      filter: { 'type': 'array', 'itemType': UpdateArchiveRuleRequestFilter },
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

