// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulAiAssessmentResultsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of vulnerability names.
   */
  ruleNameList?: string[];
  /**
   * @remarks
   * The list of vulnerability types.
   */
  typeList?: string[];
  static names(): { [key: string]: string } {
    return {
      ruleNameList: 'RuleNameList',
      typeList: 'TypeList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ruleNameList: { 'type': 'array', 'itemType': 'string' },
      typeList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.ruleNameList)) {
      $dara.Model.validateArray(this.ruleNameList);
    }
    if(Array.isArray(this.typeList)) {
      $dara.Model.validateArray(this.typeList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

