// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RLMetricPoint } from "./RlmetricPoint";


export class RLMetricSeries extends $dara.Model {
  /**
   * @remarks
   * The effective aggregation policy, returned even if no downsampling is applied.
   * 
   * @example
   * Last
   */
  aggregation?: string;
  /**
   * @remarks
   * Specifies whether equal-width step bucketing is applied to meet the maximum number of points.
   * 
   * @example
   * false
   */
  downsampled?: boolean;
  /**
   * @remarks
   * The exact metric key for the current query.
   * 
   * @example
   * actor/ppo_kl
   */
  metricName?: string;
  /**
   * @remarks
   * The finite data points or aggregation buckets sorted by step in ascending order. For the same step, the latest source event is used. Returns [] instead of null when no finite points are available.
   * 
   * @example
   * [{"Step":1,"GmtTime":"2026-09-10T06:00:00Z","Value":0.012}]
   */
  points?: RLMetricPoint[];
  static names(): { [key: string]: string } {
    return {
      aggregation: 'Aggregation',
      downsampled: 'Downsampled',
      metricName: 'MetricName',
      points: 'Points',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregation: 'string',
      downsampled: 'boolean',
      metricName: 'string',
      points: { 'type': 'array', 'itemType': RLMetricPoint },
    };
  }

  validate() {
    if(Array.isArray(this.points)) {
      $dara.Model.validateArray(this.points);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

