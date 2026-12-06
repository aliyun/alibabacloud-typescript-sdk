// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppPublishStatusResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The SHA-256 digest of the build artifact for this build. The value starts with sha256:.
   * 
   * @example
   * sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  artifactDigest?: string;
  /**
   * @remarks
   * The review order number returned after WeChat accepts the review submission for this candidate. This field is returned as a string.
   * 
   * @example
   * 123456789
   */
  auditId?: string;
  /**
   * @remarks
   * The ID of the binding record generated after the server associates the upload ticket with the artifact.
   * 
   * @example
   * bind-123e4567-e89b-42d3-a456-426614174000
   */
  bindingId?: string;
  /**
   * @remarks
   * Specifies whether quick rollback is supported.
   * 
   * @example
   * true
   */
  canQuickRevert?: string;
  /**
   * @remarks
   * The candidate version ID of the WeChat mini program bound to the publishing order.
   * 
   * @example
   * cand-123e4567-e89b-42d3-a456-426614174000
   */
  candidateId?: string;
  /**
   * @remarks
   * The current status of the candidate version. A value of PENDING_CONFIRMATION indicates that the version is ready and pending user confirmation.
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
   * The current step number of the task.
   * 
   * @example
   * PRE_CHECK
   */
  currentStep?: string;
  /**
   * @remarks
   * The code of the current publishing step.
   * 
   * @example
   * INIT
   */
  currentStepCode?: string;
  /**
   * @remarks
   * The deployment channel.
   * 
   * @example
   * PC,WEAPP
   */
  deployChannel?: string;
  /**
   * @remarks
   * The application description.
   * 
   * @example
   * /bak->serverless.handler(2020091300200279)
   */
  description?: string;
  /**
   * @remarks
   * The publishing process.
   * 
   * @example
   * abc
   */
  errorStep?: string;
  /**
   * @remarks
   * The code of the publishing step where the error occurred.
   * 
   * @example
   * BUILDING
   */
  errorStepCode?: string;
  /**
   * @remarks
   * Indicates whether the task is completed.
   */
  isFinish?: boolean;
  /**
   * @remarks
   * Indicates whether the call is successful. Valid values:
   * 
   * - `true`: The call is successful.
   * 
   * - `false`: The call failed.
   * 
   * @example
   * True
   */
  isSuccess?: boolean;
  /**
   * @remarks
   * The additional information.
   * 
   * @example
   * common notify successfully.
   */
  msg?: string;
  /**
   * @remarks
   * The sort order.
   * 
   * @example
   * DESC
   */
  orderType?: string;
  /**
   * @remarks
   * The code of the publishing order type.
   * 
   * @example
   * DEPLOY
   */
  orderTypeCode?: string;
  /**
   * @remarks
   * The task completion percentage.
   * 
   * @example
   * 20
   */
  percent?: number;
  /**
   * @remarks
   * The AppID of the WeChat mini program bound to this release.
   * 
   * @example
   * wx0000000000000000
   */
  platformAppid?: string;
  /**
   * @remarks
   * The plugin declaration fingerprint of this candidate, used to verify whether the declaration remains consistent upon confirmation.
   * 
   * @example
   * sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
   */
  pluginDeclarationHash?: string;
  /**
   * @remarks
   * The plugin declaration detection state of this artifact. A value of NO_PLUGINS_CONFIRMED indicates that the detection is completed and no plugin declarations are found.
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
   * The version check value of the current privacy statement, used to check whether the corresponding privacy statement has changed upon confirmation.
   * 
   * @example
   * sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  privacyRevision?: string;
  /**
   * @remarks
   * The structured diagnostics of the publishing process. This field is a JSON string and can be used to display categorized faults and corresponding actions.
   * 
   * @example
   * {"schema":"wxz.weapp-diagnostic/v1","stage":"WECHAT_UPLOAD","reason":"UPLOAD_UNKNOWN","action":"CHECK_STATUS","title":"Upload result pending verification","summary":"Query the status of the original publishing order first."}
   */
  publishDiagnostics?: string;
  /**
   * @remarks
   * The publishing purpose. A value of PREVIEW indicates the WeChat trial version, and PROD indicates the official release.
   * 
   * @example
   * PROD
   */
  publishEnv?: string;
  /**
   * @remarks
   * The publishing number.
   * 
   * @example
   * 123
   */
  publishNumber?: string;
  /**
   * @remarks
   * The publishing order number.
   * 
   * @example
   * 123
   */
  publishOrderId?: number;
  /**
   * @remarks
   * The scheduled publishing time in UTC format yyyy-MM-dd\"T\"HH:mm:ss.SSS\"Z\".
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
   * 
   * @example
   * 123123
   */
  publishTime?: string;
  /**
   * @remarks
   * The readback state of the WeChat privacy statement. A value of READY indicates that the readback is ready.
   * 
   * @example
   * READY
   */
  readbackStatus?: string;
  /**
   * @remarks
   * The site ID.
   * 
   * @example
   * 865181640657408
   */
  siteId?: string;
  /**
   * @remarks
   * The list of publishing step codes.
   */
  stepCodes?: string[];
  /**
   * @remarks
   * The error level. Valid values: FATAL, ERROR, WARNING, and CRITICAL.
   */
  steps?: string[];
  /**
   * @remarks
   * The publishing subchannel.
   * 
   * @example
   * wx0123456789abcdef
   */
  subchannel?: string;
  /**
   * @remarks
   * The processing state of the review submission intent. A value of SUBMITTED indicates that WeChat has accepted the review submission.
   * 
   * @example
   * SUBMITTED
   */
  submitIntentStatus?: string;
  /**
   * @remarks
   * The last update time of the publishing status, in Unix timestamp format and measured in milliseconds.
   * 
   * @example
   * 1795363200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * The ID of the attempt record used to distinguish different upload executions under the same candidate.
   * 
   * @example
   * attempt-123e4567-e89b-42d3-a456-426614174000
   */
  uploadAttemptId?: string;
  /**
   * @remarks
   * The upload lease state for this upload. A value of RELEASED indicates that the lease is released.
   * 
   * @example
   * RELEASED
   */
  uploadLeaseState?: string;
  /**
   * @remarks
   * The sequence number of the upload for the same WeChat mini program, used to verify the upload corresponding to this candidate.
   * 
   * @example
   * 1
   */
  uploadSequence?: number;
  /**
   * @remarks
   * The processing state of the upload ticket for this upload. A value of UPLOADED indicates that the upload corresponding to this ticket is confirmed as completed.
   * 
   * @example
   * UPLOADED
   */
  uploadTicketState?: string;
  static names(): { [key: string]: string } {
    return {
      artifactDigest: 'ArtifactDigest',
      auditId: 'AuditId',
      bindingId: 'BindingId',
      canQuickRevert: 'CanQuickRevert',
      candidateId: 'CandidateId',
      candidateStatus: 'CandidateStatus',
      commitHash: 'CommitHash',
      currentStep: 'CurrentStep',
      currentStepCode: 'CurrentStepCode',
      deployChannel: 'DeployChannel',
      description: 'Description',
      errorStep: 'ErrorStep',
      errorStepCode: 'ErrorStepCode',
      isFinish: 'IsFinish',
      isSuccess: 'IsSuccess',
      msg: 'Msg',
      orderType: 'OrderType',
      orderTypeCode: 'OrderTypeCode',
      percent: 'Percent',
      platformAppid: 'PlatformAppid',
      pluginDeclarationHash: 'PluginDeclarationHash',
      pluginState: 'PluginState',
      privacyDraftId: 'PrivacyDraftId',
      privacyRevision: 'PrivacyRevision',
      publishDiagnostics: 'PublishDiagnostics',
      publishEnv: 'PublishEnv',
      publishNumber: 'PublishNumber',
      publishOrderId: 'PublishOrderId',
      publishTime: 'PublishTime',
      readbackStatus: 'ReadbackStatus',
      siteId: 'SiteId',
      stepCodes: 'StepCodes',
      steps: 'Steps',
      subchannel: 'Subchannel',
      submitIntentStatus: 'SubmitIntentStatus',
      updatedAt: 'UpdatedAt',
      uploadAttemptId: 'UploadAttemptId',
      uploadLeaseState: 'UploadLeaseState',
      uploadSequence: 'UploadSequence',
      uploadTicketState: 'UploadTicketState',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactDigest: 'string',
      auditId: 'string',
      bindingId: 'string',
      canQuickRevert: 'string',
      candidateId: 'string',
      candidateStatus: 'string',
      commitHash: 'string',
      currentStep: 'string',
      currentStepCode: 'string',
      deployChannel: 'string',
      description: 'string',
      errorStep: 'string',
      errorStepCode: 'string',
      isFinish: 'boolean',
      isSuccess: 'boolean',
      msg: 'string',
      orderType: 'string',
      orderTypeCode: 'string',
      percent: 'number',
      platformAppid: 'string',
      pluginDeclarationHash: 'string',
      pluginState: 'string',
      privacyDraftId: 'string',
      privacyRevision: 'string',
      publishDiagnostics: 'string',
      publishEnv: 'string',
      publishNumber: 'string',
      publishOrderId: 'number',
      publishTime: 'string',
      readbackStatus: 'string',
      siteId: 'string',
      stepCodes: { 'type': 'array', 'itemType': 'string' },
      steps: { 'type': 'array', 'itemType': 'string' },
      subchannel: 'string',
      submitIntentStatus: 'string',
      updatedAt: 'number',
      uploadAttemptId: 'string',
      uploadLeaseState: 'string',
      uploadSequence: 'number',
      uploadTicketState: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.stepCodes)) {
      $dara.Model.validateArray(this.stepCodes);
    }
    if(Array.isArray(this.steps)) {
      $dara.Model.validateArray(this.steps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppPublishStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed reasons for access denial.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Indicates whether retries are allowed.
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
   * or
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
   * The dynamic message.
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
  module?: GetAppPublishStatusResponseBodyModule;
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
      module: GetAppPublishStatusResponseBodyModule,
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

