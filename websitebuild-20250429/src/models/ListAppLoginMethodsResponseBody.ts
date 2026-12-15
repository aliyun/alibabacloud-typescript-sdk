// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAppLoginMethodsResponseBodyModuleLoginMethods extends $dara.Model {
  /**
   * @remarks
   * The time when the logon method was added, in ISO 8601 format.
   * 
   * @example
   * 2026-12-06T08:40:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The application logon method ID, which can be passed to RemoveAppLoginMethod.
   * 
   * @example
   * 45d2f3e5-e67c-4fa9-81b4-b475cb9e843e
   */
  loginMethodId?: string;
  /**
   * @remarks
   * The masked logon identifier. For phone numbers, only the first three and last four digits are displayed.
   * 
   * @example
   * 138****0000
   */
  maskedIdentifier?: string;
  /**
   * @remarks
   * The logon method type. The initial version supports PHONE_OTP.
   * 
   * @example
   * PHONE_OTP
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'CreatedAt',
      loginMethodId: 'LoginMethodId',
      maskedIdentifier: 'MaskedIdentifier',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      loginMethodId: 'string',
      maskedIdentifier: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAppLoginMethodsResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The list of valid logon methods. An empty array is returned if no methods are currently available.
   */
  loginMethods?: ListAppLoginMethodsResponseBodyModuleLoginMethods[];
  /**
   * @remarks
   * The registration types allowed for the instance. The formal logon mode supports PHONE_OTP.
   */
  supportedTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      loginMethods: 'LoginMethods',
      supportedTypes: 'SupportedTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loginMethods: { 'type': 'array', 'itemType': ListAppLoginMethodsResponseBodyModuleLoginMethods },
      supportedTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.loginMethods)) {
      $dara.Model.validateArray(this.loginMethods);
    }
    if(Array.isArray(this.supportedTypes)) {
      $dara.Model.validateArray(this.supportedTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAppLoginMethodsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denial details returned by the gateway, typically a JSON string. This field is used only when authentication fails and the gateway provides details.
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
   * Invalid BizId parameter
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of parameters for the error message. This field is returned only when the error response contains parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The reserved pagination field. The current implementation does not return results by page, so this field is typically not returned.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The list of currently valid logon methods and allowed registration types for the instance.
   */
  module?: ListAppLoginMethodsResponseBodyModule;
  /**
   * @remarks
   * The reserved pagination cursor field. The current implementation does not have subsequent pages, so this field is typically not returned.
   * 
   * @example
   * page-cursor-example-001
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the API request, which is used to associate request logs and troubleshoot issues.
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
   * System error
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
      maxResults: 'MaxResults',
      module: 'Module',
      nextToken: 'NextToken',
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
      maxResults: 'number',
      module: ListAppLoginMethodsResponseBodyModule,
      nextToken: 'string',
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

