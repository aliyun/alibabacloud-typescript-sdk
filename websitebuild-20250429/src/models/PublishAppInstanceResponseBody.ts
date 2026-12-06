// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishAppInstanceResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The SHA-256 digest of the build artifact for this release. The value starts with sha256:.
   * 
   * @example
   * sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  artifactDigest?: string;
  /**
   * @remarks
   * The audit order ID returned after WeChat accepts the submission for this candidate. This field is returned as a string.
   * 
   * @example
   * 123456789
   */
  auditId?: string;
  /**
   * @remarks
   * The ID of the WeChat mini program candidate version bound to the publish order.
   * 
   * @example
   * cand-123e4567-e89b-42d3-a456-426614174000
   */
  candidateId?: string;
  /**
   * @remarks
   * The current status of the candidate version. PENDING_CONFIRMATION indicates that the version is prepared and pending user confirmation.
   * 
   * @example
   * PENDING_CONFIRMATION
   */
  candidateStatus?: string;
  /**
   * @remarks
   * The Git commit hash used for this build.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef01234567
   */
  commitHash?: string;
  /**
   * @remarks
   * The WeChat mini program AppID bound to this release.
   * 
   * @example
   * wx0000000000000000
   */
  platformAppid?: string;
  /**
   * @remarks
   * The plugin declaration fingerprint of this candidate, used to verify whether the declarations remain consistent upon confirmation.
   * 
   * @example
   * sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
   */
  pluginDeclarationHash?: string;
  /**
   * @remarks
   * The plugin declaration detection status of this artifact. NO_PLUGINS_CONFIRMED indicates that the detection is complete and no plugin declarations are found.
   * 
   * @example
   * NO_PLUGINS_CONFIRMED
   */
  pluginState?: string;
  /**
   * @remarks
   * The ID of the privacy statement draft associated with the current candidate.
   * 
   * @example
   * draft-123e4567-e89b-42d3-a456-426614174000
   */
  privacyDraftId?: string;
  /**
   * @remarks
   * The version check value of the current privacy statement, used to verify whether the corresponding privacy statement has changed upon confirmation.
   * 
   * @example
   * sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  privacyRevision?: string;
  /**
   * @remarks
   * The publish environment. PREVIEW indicates the WeChat trial version, and PROD indicates the official release.
   * 
   * @example
   * PROD
   */
  publishEnv?: string;
  /**
   * @remarks
   * The version number used for this publish task.
   * 
   * @example
   * v1.0.0
   */
  publishNumber?: string;
  /**
   * @remarks
   * The publish order ID.
   * 
   * @example
   * 231
   */
  publishOrderId?: number;
  /**
   * @remarks
   * The readback status of the WeChat privacy statement. READY indicates that the readback is ready.
   * 
   * @example
   * READY
   */
  readbackStatus?: string;
  /**
   * @remarks
   * The processing status of the submission intent. SUBMITTED indicates that WeChat has accepted the submission for review.
   * 
   * @example
   * SUBMITTED
   */
  submitIntentStatus?: string;
  /**
   * @remarks
   * The last update time of the publish status, in UNIX timestamp format and measured in milliseconds.
   * 
   * @example
   * 1795363200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * The sequence number of uploads for the same WeChat mini program, used to verify the upload corresponding to this candidate.
   * 
   * @example
   * 1
   */
  uploadSequence?: number;
  static names(): { [key: string]: string } {
    return {
      artifactDigest: 'ArtifactDigest',
      auditId: 'AuditId',
      candidateId: 'CandidateId',
      candidateStatus: 'CandidateStatus',
      commitHash: 'CommitHash',
      platformAppid: 'PlatformAppid',
      pluginDeclarationHash: 'PluginDeclarationHash',
      pluginState: 'PluginState',
      privacyDraftId: 'PrivacyDraftId',
      privacyRevision: 'PrivacyRevision',
      publishEnv: 'PublishEnv',
      publishNumber: 'PublishNumber',
      publishOrderId: 'PublishOrderId',
      readbackStatus: 'ReadbackStatus',
      submitIntentStatus: 'SubmitIntentStatus',
      updatedAt: 'UpdatedAt',
      uploadSequence: 'UploadSequence',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactDigest: 'string',
      auditId: 'string',
      candidateId: 'string',
      candidateStatus: 'string',
      commitHash: 'string',
      platformAppid: 'string',
      pluginDeclarationHash: 'string',
      pluginState: 'string',
      privacyDraftId: 'string',
      privacyRevision: 'string',
      publishEnv: 'string',
      publishNumber: 'string',
      publishOrderId: 'number',
      readbackStatus: 'string',
      submitIntentStatus: 'string',
      updatedAt: 'number',
      uploadSequence: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PublishAppInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denied details.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Specifies whether retries are allowed.
   * 
   * @example
   * False
   */
  allowRetry?: boolean;
  /**
   * @remarks
   * The application name.
   * 
   * @example
   * dewuApp
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code.
   * 
   * @example
   * ERROR-oo1
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic message. This parameter is not used and can be ignored.
   * 
   * @example
   * SYSTEM_ERROR
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The returned error parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The response data.
   */
  module?: PublishAppInstanceResponseBodyModule;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The exception message.
   * 
   * @example
   * System exception
   */
  rootErrorMsg?: string;
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * True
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
      module: PublishAppInstanceResponseBodyModule,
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

