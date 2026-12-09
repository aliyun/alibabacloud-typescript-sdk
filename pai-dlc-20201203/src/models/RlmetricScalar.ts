// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLMetricScalar extends $dara.Model {
  /**
   * @remarks
   * The source event time of this scalar in UTC RFC3339 format with second precision.
   * 
   * @example
   * 2026-09-10T06:00:00Z
   */
  gmtTime?: string;
  /**
   * @remarks
   * The exact and case-sensitive native metric key.
   * 
   * @example
   * actor/ppo_kl
   */
  metricName?: string;
  /**
   * @remarks
   * The highest observed step for this metric within the effective log window, where 0 is valid. Steps for sparse metrics may vary.
   * 
   * @example
   * 5
   */
  step?: number;
  /**
   * @remarks
   * The latest observed value. Null or non-finite values are null, without falling back to earlier finite values or defaulting to 0. The status is Available for complete reads, and a null value itself does not generate a reason code. The status remains Partial when the query is restricted or the record is corrupted.
   * 
   * @example
   * 0.012
   * 
   * **if can be null:**
   * true
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      gmtTime: 'GmtTime',
      metricName: 'MetricName',
      step: 'Step',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtTime: 'string',
      metricName: 'string',
      step: 'number',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

