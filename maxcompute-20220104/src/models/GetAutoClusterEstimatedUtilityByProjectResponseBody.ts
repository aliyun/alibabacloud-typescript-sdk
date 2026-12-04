// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterEstimatedUtilityByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of job instances that meet the current conditions and are estimated to benefit from clustering optimization.
   * 
   * @example
   * 12
   */
  benefitJobCount?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 48.5
   * 
   * @deprecated
   */
  cuUsage?: number;
  /**
   * @remarks
   * The actual date of the analysis batch used to aggregate the estimated benefits, in the yyyyMMdd format.
   * 
   * @example
   * 20251123
   */
  date?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 8.5
   * 
   * @deprecated
   */
  savedCu?: number;
  /**
   * @remarks
   * The total estimated volume of saved shuffle data for the job instances that meet the conditions, in GB.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 15.5
   * 
   * @deprecated
   */
  savedTime?: number;
  static names(): { [key: string]: string } {
    return {
      benefitJobCount: 'benefitJobCount',
      cuUsage: 'cuUsage',
      date: 'date',
      savedCu: 'savedCu',
      savedShuffle: 'savedShuffle',
      savedTime: 'savedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      benefitJobCount: 'number',
      cuUsage: 'number',
      date: 'string',
      savedCu: 'number',
      savedShuffle: 'number',
      savedTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAutoClusterEstimatedUtilityByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results for the estimated benefits of automatic clustering for the project.
   */
  data?: GetAutoClusterEstimatedUtilityByProjectResponseBodyData;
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
      data: GetAutoClusterEstimatedUtilityByProjectResponseBodyData,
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

