// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AppLoginFlow } from "./AppLoginFlow";


export class VerifyAppInstanceLoginForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The member authorization revision number at the time of issuance. This parameter is returned only upon successful verification.
   * 
   * @example
   * 1
   */
  authRevision?: number;
  /**
   * @remarks
   * The expiration time in ISO 8601 UTC format. The latest expiration time is the time when the instance expires. This parameter is returned only upon successful verification.
   * 
   * @example
   * 2026-12-06T16:40:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The logon flow returned when the status is CONTINUE in v2.
   */
  flow?: AppLoginFlow;
  /**
   * @remarks
   * The scope. The current value is CHAT_WORKBENCH. This parameter is returned only upon successful verification.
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
   * The status. CONTINUE is returned when a code is sent or resent. AUTHENTICATED is returned when the code is successfully verified.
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
   * The access denial details returned by the gateway, typically a JSON string. This parameter is used only when authentication fails and the gateway provides details.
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
   * The application name carried in the response, which is used to locate the service that generated the response.
   * 
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code carried in the response, which is used to supplement error diagnostics.
   * 
   * @example
   * INVALID_ARGUMENT
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message carried in the response, which is used to supplement the error context.
   * 
   * @example
   * The BizId parameter is invalid
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of parameters for the error message. This parameter is returned only when the error response carries parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The logon step result. Flow is returned when a code is sent or resent. Session information is returned when the code is verified.
   */
  module?: VerifyAppInstanceLoginForPartnerResponseBodyModule;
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
   * The root cause error code carried in the response for issue troubleshooting.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The root cause error description carried in the response for issue troubleshooting.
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

