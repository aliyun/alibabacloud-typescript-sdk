// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MetricSetTriggerSimpleExpression } from "./MetricSetTriggerSimpleExpression";


export class MetricSetMultiTrigger extends $dara.Model {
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
  conditions?: MetricSetTriggerSimpleExpression[];
  durationSecs?: number;
  expressionType?: string;
  logicOperator?: string;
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
  severity?: string;
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      absDeviation: 'absDeviation',
      baselinePeriod: 'baselinePeriod',
      conditions: 'conditions',
      durationSecs: 'durationSecs',
      expressionType: 'expressionType',
      logicOperator: 'logicOperator',
      max: 'max',
      min: 'min',
      operator: 'operator',
      queryName: 'queryName',
      sensitivity: 'sensitivity',
      severity: 'severity',
      threshold: 'threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      absDeviation: 'number',
      baselinePeriod: 'string',
      conditions: { 'type': 'array', 'itemType': MetricSetTriggerSimpleExpression },
      durationSecs: 'number',
      expressionType: 'string',
      logicOperator: 'string',
      max: 'number',
      min: 'number',
      operator: 'string',
      queryName: 'string',
      sensitivity: 'string',
      severity: 'string',
      threshold: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

