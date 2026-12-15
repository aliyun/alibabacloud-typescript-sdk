// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetArchiveRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the analyzer.
   * 
   * This parameter is required.
   * 
   * @example
   * analyzer-example
   */
  analyzerName?: string;
  /**
   * @remarks
   * The name of the archive rule.
   * 
   * This parameter is required.
   * 
   * @example
   * rule-example
   */
  ruleName?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      ruleName: 'RuleName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      ruleName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

