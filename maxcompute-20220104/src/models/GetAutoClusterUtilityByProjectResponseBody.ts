// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterUtilityByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of benefited jobs in the auto-clustering benefit statistics.
   * 
   * @example
   * 12
   */
  benefitJobCount?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 48.5
   * 
   * @deprecated
   */
  cuUsage?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 20261014
   * 
   * @deprecated
   */
  date?: string;
  /**
   * @remarks
   * The amount of computing resources saved by auto-clustering, in CU hours.
   * 
   * @example
   * 12.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The amount of shuffle data saved by auto-clustering, in GB.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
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

export class GetAutoClusterUtilityByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of querying the actual benefits of auto-clustering for the project.
   */
  data?: GetAutoClusterUtilityByProjectResponseBodyData;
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
   * The unique identifier of the API request. You can provide this identifier to troubleshoot API call issues.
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
      data: GetAutoClusterUtilityByProjectResponseBodyData,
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

