// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEcsQuotaUsageResponseBodyDataPlot extends $dara.Model {
  /**
   * @remarks
   * The title of the chart.
   * 
   * @example
   * CPU resources
   */
  title?: string;
  /**
   * @remarks
   * The resource type of the chart. Valid values: cpu (CPU) and memory (memory).
   * 
   * @example
   * cpu
   */
  type?: string;
  /**
   * @remarks
   * The name of the metric displayed in the chart.
   */
  yAxis?: string[];
  static names(): { [key: string]: string } {
    return {
      title: 'title',
      type: 'type',
      yAxis: 'yAxis',
    };
  }

  static types(): { [key: string]: any } {
    return {
      title: 'string',
      type: 'string',
      yAxis: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.yAxis)) {
      $dara.Model.validateArray(this.yAxis);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEcsQuotaUsageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time series of ECS quota usage, including the sampling time and the corresponding planned and actual resource usage.
   * 
   * @example
   * {"timestamps":[1726790400000],"planCount":[16],"runningCount":[12],"planCountMem":[64],"runningCountMem":[48]}
   */
  metrics?: { [key: string]: any };
  /**
   * @remarks
   * The chart configurations used to display CPU and memory usage.
   */
  plot?: GetEcsQuotaUsageResponseBodyDataPlot[];
  static names(): { [key: string]: string } {
    return {
      metrics: 'metrics',
      plot: 'plot',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metrics: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      plot: { 'type': 'array', 'itemType': GetEcsQuotaUsageResponseBodyDataPlot },
    };
  }

  validate() {
    if(this.metrics) {
      $dara.Model.validateMap(this.metrics);
    }
    if(Array.isArray(this.plot)) {
      $dara.Model.validateArray(this.plot);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEcsQuotaUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The metric data and chart configurations for ECS quota usage.
   */
  data?: GetEcsQuotaUsageResponseBodyData;
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID. You can use this ID to locate server call logs.
   * 
   * @example
   * EFAB5AA9-394A-5B28-81FB-A32F03C4DD13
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
      data: GetEcsQuotaUsageResponseBodyData,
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

