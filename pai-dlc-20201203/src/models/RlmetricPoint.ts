// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLMetricPoint extends $dara.Model {
  /**
   * @remarks
   * The source event time in UTC RFC3339 format with second precision. Aggregation buckets use the time of the last valid source point, which does not indicate when the extreme value occurred.
   * 
   * @example
   * 2026-09-10T06:00:00Z
   */
  gmtTime?: string;
  /**
   * @remarks
   * The number of valid source points after deduplication and the exclusion of non-finite values. The value is a positive integer. This field is returned only for aggregation buckets.
   * 
   * @example
   * 3
   */
  sampleCount?: number;
  /**
   * @remarks
   * The minimum step of valid points within the bucket, inclusive. This field is returned only for aggregation buckets.
   * 
   * @example
   * 1
   */
  startStep?: number;
  /**
   * @remarks
   * The non-negative framework step, where 0 is valid. Aggregation buckets use the step of the last valid source point.
   * 
   * @example
   * 1
   */
  step?: number;
  /**
   * @remarks
   * The raw finite value or bucket aggregation result. Non-finite points are omitted, and missing intervals are not padded with points or filled with zeros.
   * 
   * @example
   * 0.012
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      gmtTime: 'GmtTime',
      sampleCount: 'SampleCount',
      startStep: 'StartStep',
      step: 'Step',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtTime: 'string',
      sampleCount: 'number',
      startStep: 'number',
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

