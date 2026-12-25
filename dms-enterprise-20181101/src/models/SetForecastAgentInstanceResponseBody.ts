// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetForecastAgentInstanceResponseBodyRoot extends $dara.Model {
  /**
   * @remarks
   * The identity identifier of the instance.
   * 
   * @example
   * dcf4bf7c47f011ef800000163e1474a0
   */
  forecastAgentIdentity?: string;
  /**
   * @remarks
   * The instance identity.
   * 
   * @example
   * dcf4bf7c47f011ef800000163e1474a0
   */
  instanceUuid?: string;
  static names(): { [key: string]: string } {
    return {
      forecastAgentIdentity: 'ForecastAgentIdentity',
      instanceUuid: 'InstanceUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      forecastAgentIdentity: 'string',
      instanceUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetForecastAgentInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the operation fails.
   * 
   * @example
   * UnknownError
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7FAD400F-7A5C-4193-8F9A-39D86C4F0231
   */
  requestId?: string;
  /**
   * @remarks
   * The information related to Dify.
   */
  root?: SetForecastAgentInstanceResponseBodyRoot;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      root: 'Root',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      root: SetForecastAgentInstanceResponseBodyRoot,
      success: 'boolean',
    };
  }

  validate() {
    if(this.root && typeof (this.root as any).validate === 'function') {
      (this.root as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

