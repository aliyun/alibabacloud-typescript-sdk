// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AppLoginFlow } from "./AppLoginFlow";


export class StartAppInstanceLoginForPartnerResponseBodyModuleChallenge extends $dara.Model {
  /**
   * @remarks
   * The logon challenge ID.
   * 
   * @example
   * 3ef1fb5b-ddcf-4050-b3e2-294cc8fa4538
   */
  challengeId?: string;
  /**
   * @remarks
   * The validity period of the challenge in seconds.
   * 
   * @example
   * 300
   */
  expiresIn?: number;
  /**
   * @remarks
   * The number of seconds to wait before resending the verification code.
   * 
   * @example
   * 60
   */
  resendAfterSeconds?: number;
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
      challengeId: 'ChallengeId',
      expiresIn: 'ExpiresIn',
      resendAfterSeconds: 'ResendAfterSeconds',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      challengeId: 'string',
      expiresIn: 'number',
      resendAfterSeconds: 'number',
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

export class StartAppInstanceLoginForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The instance logon challenge.
   */
  challenge?: StartAppInstanceLoginForPartnerResponseBodyModuleChallenge;
  /**
   * @remarks
   * The logon flow returned when the v2 status is CONTINUE.
   */
  flow?: AppLoginFlow;
  /**
   * @remarks
   * Returns CONTINUE for v2, and CHALLENGE_REQUIRED upon success in legacy mode.
   * 
   * @example
   * CONTINUE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      challenge: 'Challenge',
      flow: 'Flow',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      challenge: StartAppInstanceLoginForPartnerResponseBodyModuleChallenge,
      flow: AppLoginFlow,
      status: 'string',
    };
  }

  validate() {
    if(this.challenge && typeof (this.challenge as any).validate === 'function') {
      (this.challenge as any).validate();
    }
    if(this.flow && typeof (this.flow as any).validate === 'function') {
      (this.flow as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartAppInstanceLoginForPartnerResponseBody extends $dara.Model {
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
   * Specifies whether the error response allows retries. If true is returned, you can determine whether to retry based on the error message.
   */
  allowRetry?: boolean;
  /**
   * @remarks
   * The application name carried in the response, used to locate the service that generated the response.
   * 
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code carried in the response, used to supplement error diagnostics.
   * 
   * @example
   * INVALID_ARGUMENT
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message carried in the response, used to supplement the error context.
   * 
   * @example
   * The BizId parameter is invalid
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of parameters for the error message. Returned only when the error response carries parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The logon initiation result, which returns a flow or a challenge based on the selected mode.
   */
  module?: StartAppInstanceLoginForPartnerResponseBodyModule;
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
      module: StartAppInstanceLoginForPartnerResponseBodyModule,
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

