// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveAppLoginMethodResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The logon method ID in lowercase UUID format. You can obtain the ID from the registration result or list.
   * 
   * @example
   * 45d2f3e5-e67c-4fa9-81b4-b475cb9e843e
   */
  loginMethodId?: string;
  /**
   * @remarks
   * true indicates that a valid record is removed, and false indicates that the instance does not have the valid record. Retrying the same request returns the original response.
   */
  removed?: boolean;
  static names(): { [key: string]: string } {
    return {
      loginMethodId: 'LoginMethodId',
      removed: 'Removed',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loginMethodId: 'string',
      removed: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RemoveAppLoginMethodResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denial details returned by the gateway, typically a JSON string. Used only when authentication fails and the gateway provides details.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Specifies whether retries are allowed for error responses. If true is returned, you can determine whether to retry based on the error message.
   */
  allowRetry?: boolean;
  /**
   * @remarks
   * The application name returned in the response, used to locate the service that generated the response.
   * 
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code returned in the response, used to supplement error diagnostics.
   * 
   * @example
   * INVALID_ARGUMENT
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message returned in the response, used to supplement the error context.
   * 
   * @example
   * Invalid BizId parameter
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of parameters for the error message. Returned only when the error response carries parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The logon method removal result, including the operated logon method ID and the removal status.
   */
  module?: RemoveAppLoginMethodResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the API request, used to correlate request logs and troubleshoot issues.
   * 
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  /**
   * @remarks
   * The root cause error code returned in the response for issue troubleshooting.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The root cause error description returned in the response for issue troubleshooting.
   * 
   * @example
   * System exception
   */
  rootErrorMsg?: string;
  /**
   * @remarks
   * The synchronous execution flag in the common response. For the business processing result, see Module.
   */
  synchro?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      allowRetry: 'AllowRetry',
      appName: 'AppName',
      dynamicCode: 'DynamicCode',
      dynamicMessage: 'DynamicMessage',
      errorArgs: 'ErrorArgs',
      module: 'Module',
      requestId: 'RequestId',
      rootErrorCode: 'RootErrorCode',
      rootErrorMsg: 'RootErrorMsg',
      synchro: 'Synchro',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      allowRetry: 'boolean',
      appName: 'string',
      dynamicCode: 'string',
      dynamicMessage: 'string',
      errorArgs: { 'type': 'array', 'itemType': 'any' },
      module: RemoveAppLoginMethodResponseBodyModule,
      requestId: 'string',
      rootErrorCode: 'string',
      rootErrorMsg: 'string',
      synchro: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.errorArgs)) {
      $dara.Model.validateArray(this.errorArgs);
    }
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

