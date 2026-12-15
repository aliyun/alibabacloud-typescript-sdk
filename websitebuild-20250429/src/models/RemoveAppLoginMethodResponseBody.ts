// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveAppLoginMethodResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The ID of the logon method in lowercase UUID format. You can obtain the ID from the registration result or the list.
   * 
   * @example
   * 45d2f3e5-e67c-4fa9-81b4-b475cb9e843e
   */
  loginMethodId?: string;
  /**
   * @remarks
   * Indicates whether a valid record was removed. A value of true indicates that a valid record was removed. A value of false indicates that the instance does not have the valid record. If you retry the same request, the original receipt is returned.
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
   * The details of the access denial returned by the gateway, typically a JSON string. This parameter is used only when authentication fails and the gateway provides details.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Indicates whether retries are allowed for error responses. If true is returned, you can determine whether to retry based on the error message.
   */
  allowRetry?: boolean;
  /**
   * @remarks
   * The application name returned in the response, which is used to locate the service that generated the response.
   * 
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code returned in the response, which is used to supplement error diagnostics.
   * 
   * @example
   * INVALID_ARGUMENT
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message returned in the response, which is used to supplement the error context.
   * 
   * @example
   * The BizId parameter is invalid
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of parameters for the error message. This parameter is returned only when the error response contains parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The logon method removal result, which includes the ID of the operated logon method and the removal status.
   */
  module?: RemoveAppLoginMethodResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the API request, which is used to correlate request logs and troubleshoot issues.
   * 
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  /**
   * @remarks
   * The root cause error code returned in the response for troubleshooting.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The root cause error message returned in the response for troubleshooting.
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

