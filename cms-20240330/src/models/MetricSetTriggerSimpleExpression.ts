// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MetricSetTriggerSimpleExpression extends $dara.Model {
  /**
   * @example
   * 0.0
   */
  absDeviation?: number;
  /**
   * @example
   * AUTO
   */
  baselinePeriod?: string;
  expressionType?: string;
  max?: number;
  min?: number;
  /**
   * @example
   * OUT_OF_BAND
   */
  operator?: string;
  queryName?: string;
  /**
   * @example
   * MEDIUM
   */
  sensitivity?: string;
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      absDeviation: 'absDeviation',
      baselinePeriod: 'baselinePeriod',
      expressionType: 'expressionType',
      max: 'max',
      min: 'min',
      operator: 'operator',
      queryName: 'queryName',
      sensitivity: 'sensitivity',
      threshold: 'threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      absDeviation: 'number',
      baselinePeriod: 'string',
      expressionType: 'string',
      max: 'number',
      min: 'number',
      operator: 'string',
      queryName: 'string',
      sensitivity: 'string',
      threshold: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

