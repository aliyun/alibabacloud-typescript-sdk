// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvUtilityTrendByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The mapping of metrics aggregated by day. The key is the UNIX timestamp in seconds for the statistical day, and the value is the daily metric or cumulative value.
   * 
   * @example
   * {"1767225600":12}
   */
  data?: { [key: string]: number };
  /**
   * @remarks
   * Indicates whether cumulative display is selected for the request. For costStorage, daily values are always returned.
   */
  isAccumulate?: boolean;
  /**
   * @remarks
   * The list of projects. A tenant-level query returns the ranking of projects related to the metrics. If a specific project is specified, only that project is returned.
   */
  projects?: string[];
  /**
   * @remarks
   * The trend metric used for the query.
   * 
   * @example
   * count
   */
  type?: string;
  /**
   * @remarks
   * The unit of the metric value. Capacity units are used for compute and storage volumes, and currency is used for costs. This field may be omitted for other metrics.
   * 
   * @example
   * GB
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      isAccumulate: 'isAccumulate',
      projects: 'projects',
      type: 'type',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      isAccumulate: 'boolean',
      projects: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
      unit: 'string',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    if(Array.isArray(this.projects)) {
      $dara.Model.validateArray(this.projects);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAutoMvUtilityTrendByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The metric time series and related projects.
   */
  data?: GetAutoMvUtilityTrendByProjectResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting API call issues.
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
      data: GetAutoMvUtilityTrendByProjectResponseBodyData,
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

