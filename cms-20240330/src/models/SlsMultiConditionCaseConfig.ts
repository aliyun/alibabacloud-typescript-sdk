// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SlsMultiConditionCaseConfig extends $dara.Model {
  condition?: string;
  countCondition?: string;
  /**
   * @deprecated
   */
  countOperator?: string;
  /**
   * @deprecated
   */
  countThreshold?: number;
  /**
   * @deprecated
   */
  matchField?: string;
  /**
   * @deprecated
   */
  matchOperator?: string;
  /**
   * @deprecated
   */
  matchValue?: string;
  /**
   * @example
   * HAS_DATA
   */
  operator?: string;
  /**
   * @deprecated
   */
  rawCondition?: string;
  severity?: string;
  static names(): { [key: string]: string } {
    return {
      condition: 'condition',
      countCondition: 'countCondition',
      countOperator: 'countOperator',
      countThreshold: 'countThreshold',
      matchField: 'matchField',
      matchOperator: 'matchOperator',
      matchValue: 'matchValue',
      operator: 'operator',
      rawCondition: 'rawCondition',
      severity: 'severity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: 'string',
      countCondition: 'string',
      countOperator: 'string',
      countThreshold: 'number',
      matchField: 'string',
      matchOperator: 'string',
      matchValue: 'string',
      operator: 'string',
      rawCondition: 'string',
      severity: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

