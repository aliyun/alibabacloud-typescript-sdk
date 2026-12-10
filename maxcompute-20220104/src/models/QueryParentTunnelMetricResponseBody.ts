// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryParentTunnelMetricResponseBodyDataMetrics extends $dara.Model {
  /**
   * @remarks
   * The dimension label of the time series. The actual key name varies depending on the grouping method.
   * 
   * @example
   * {"quota":"default"}
   */
  metric?: { [key: string]: string };
  /**
   * @remarks
   * The list of time series data points. Each point contains a timestamp and a slot metric value in sequence.
   */
  values?: number[][];
  static names(): { [key: string]: string } {
    return {
      metric: 'metric',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metric: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      values: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': 'number' } },
    };
  }

  validate() {
    if(this.metric) {
      $dara.Model.validateMap(this.metric);
    }
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryParentTunnelMetricResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This field is not populated by this operation.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  category?: string;
  /**
   * @remarks
   * The metric time series grouped by dimension. An empty array is returned if no data is found.
   */
  metrics?: QueryParentTunnelMetricResponseBodyDataMetrics[];
  /**
   * @remarks
   * The name of the requested metric.
   * 
   * @example
   * slot_usage
   */
  name?: string;
  /**
   * @remarks
   * The actual sampling interval used, in seconds.
   * 
   * @example
   * 60
   */
  period?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'category',
      metrics: 'metrics',
      name: 'name',
      period: 'period',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      metrics: { 'type': 'array', 'itemType': QueryParentTunnelMetricResponseBodyDataMetrics },
      name: 'string',
      period: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.metrics)) {
      $dara.Model.validateArray(this.metrics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryParentTunnelMetricResponseBody extends $dara.Model {
  /**
   * @remarks
   * The level-1 Tunnel slot metrics and their time series data.
   */
  data?: QueryParentTunnelMetricResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. You can provide this identifier when troubleshooting call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: QueryParentTunnelMetricResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

