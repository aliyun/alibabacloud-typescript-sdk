// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPrometheusMetricsResponseBodyPrometheusMetrics extends $dara.Model {
  /**
   * @remarks
   * The number of metrics.
   * 
   * @example
   * 14
   */
  count?: string;
  /**
   * @remarks
   * The billing type. Valid values: Basic, Custom.
   * 
   * @example
   * Basic
   */
  feeType?: string;
  /**
   * @remarks
   * The job to which the metric belongs.
   * 
   * @example
   * default
   */
  job?: string;
  /**
   * @remarks
   * The metric name.
   * 
   * @example
   * pg_ms_memusage_mem_usage
   */
  metric?: string;
  /**
   * @remarks
   * The percentage of the metric.
   * 
   * @example
   * 10%
   */
  percent?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
      feeType: 'feeType',
      job: 'job',
      metric: 'metric',
      percent: 'percent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'string',
      feeType: 'string',
      job: 'string',
      metric: 'string',
      percent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPrometheusMetricsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned.
   * 
   * @example
   * 10
   * 
   * **if can be null:**
   * true
   */
  maxResults?: number;
  /**
   * @remarks
   * The list of metrics.
   */
  prometheusMetrics?: ListPrometheusMetricsResponseBodyPrometheusMetrics[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of metrics.
   * 
   * @example
   * 0
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      prometheusMetrics: 'prometheusMetrics',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      prometheusMetrics: { 'type': 'array', 'itemType': ListPrometheusMetricsResponseBodyPrometheusMetrics },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.prometheusMetrics)) {
      $dara.Model.validateArray(this.prometheusMetrics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

