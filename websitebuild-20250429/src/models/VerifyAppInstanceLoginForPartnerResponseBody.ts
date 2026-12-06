// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AppLoginFlow } from "./AppLoginFlow";


export class VerifyAppInstanceLoginForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The member authorization revision number at the time of issuance. This is returned only upon successful verification.
   * 
   * @example
   * 1
   */
  authRevision?: number;
  /**
   * @remarks
   * The expiration time in ISO 8601 UTC format. The latest possible time is when the instance expires. This is returned only upon successful verification.
   * 
   * @example
   * 2026-12-06T16:40:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The login flow returned when the v2 status is CONTINUE.
   */
  flow?: AppLoginFlow;
  /**
   * @remarks
   * The scope. The current value is CHAT_WORKBENCH. This is returned only upon successful verification.
   * 
   * @example
   * CHAT_WORKBENCH
   */
  scope?: string;
  /**
   * @remarks
   * The session reference for the current site returned upon successful verification. Keep this reference secure.
   * 
   * @example
   * ws2.bm90LWEtcmVhbC1zZXNzaW9uLXRva2VuLWV4YW1wbGU
   */
  sessionRef?: string;
  /**
   * @remarks
   * Returns CONTINUE when sending or resending the code, and returns AUTHENTICATED when the verification succeeds.
   * 
   * @example
   * AUTHENTICATED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      authRevision: 'AuthRevision',
      expiresAt: 'ExpiresAt',
      flow: 'Flow',
      scope: 'Scope',
      sessionRef: 'SessionRef',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authRevision: 'number',
      expiresAt: 'string',
      flow: AppLoginFlow,
      scope: 'string',
      sessionRef: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.flow && typeof (this.flow as any).validate === 'function') {
      (this.flow as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VerifyAppInstanceLoginForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denial details returned by the gateway, typically a JSON string. This is used only when authentication fails and the gateway provides details.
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
   * The application name returned in the response. It is used to locate the service that generated the response.
   * 
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code returned in the response. It is used to supplement error diagnostics.
   * 
   * @example
   * INVALID_ARGUMENT
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message returned in the response. It is used to supplement the error context.
   * 
   * @example
   * Invalid BizId parameter
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of parameters for the error message. This is returned only when the error response contains parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The result of the login step. Returns Flow when sending or resending the code, and returns session information when the verification succeeds.
   */
  module?: VerifyAppInstanceLoginForPartnerResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the API request. It is used to correlate request logs and troubleshoot issues.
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
   * The synchronous execution flag in the common response. Refer to Module for the business processing result.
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
      module: VerifyAppInstanceLoginForPartnerResponseBodyModule,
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

