// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAppPublishHistoryResponseBodyModuleHistory extends $dara.Model {
  /**
   * @remarks
   * The SHA-256 digest of the build artifact, starting with sha256:.
   * 
   * @example
   * sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  artifactDigest?: string;
  /**
   * @remarks
   * The review order ID returned after WeChat accepts the review submission for the candidate. This field is returned as a string.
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
   * Indicates whether quick rollback is supported.
   * 
   * @example
   * true
   */
  canQuickRevert?: string;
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
   * The current status of the candidate version. A value of PENDING_CONFIRMATION indicates that the version is prepared and pending user confirmation.
   * 
   * @example
   * PENDING_CONFIRMATION
   */
  candidateStatus?: string;
  /**
   * @remarks
   * The hash value of the code commit.
   * 
   * @example
   * 890243d5977e74d80eebd4734f7b05f626f84cb1
   */
  commitHash?: string;
  /**
   * @remarks
   * The current step number.
   * 
   * @example
   * PRE_CHECK
   */
  currentStep?: string;
  /**
   * @remarks
   * The code of the current publish step.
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
   * PC
   */
  deployChannel?: string;
  /**
   * @remarks
   * The application description.
   * 
   * @example
   * PSKB
   */
  description?: string;
  /**
   * @remarks
   * The publish process.
   * 
   * @example
   * error
   */
  errorStep?: string;
  /**
   * @remarks
   * The code of the publish step where the error occurred.
   * 
   * @example
   * BUILDING
   */
  errorStepCode?: string;
  /**
   * @remarks
   * Indicates whether the operation is completed.
   */
  isFinish?: boolean;
  /**
   * @remarks
   * Indicates whether the resource allocation for the financial unit is successful. Valid values:
   * - true: The allocation is successful.
   * - false: The allocation fails.
   * 
   * @example
   * True
   */
  isSuccess?: boolean;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @remarks
   * The sort type, such as ASC or DESC.
   * 
   * @example
   * DESC
   */
  orderType?: string;
  /**
   * @remarks
   * The code of the publish order type.
   * 
   * @example
   * DEPLOY
   */
  orderTypeCode?: string;
  /**
   * @remarks
   * The transcoding progress.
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
   * The plugin declaration fingerprint of the candidate, used to verify whether the declaration remains consistent upon confirmation.
   * 
   * @example
   * sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
   */
  pluginDeclarationHash?: string;
  /**
   * @remarks
   * The plugin declaration detection status of the artifact. A value of NO_PLUGINS_CONFIRMED indicates that the detection is completed and no plugin declarations are found.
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
   * The structured diagnostics of the publish process. This field is a JSON string and can be used to display categorized faults and corresponding actions.
   * 
   * @example
   * {"schema":"wxz.weapp-diagnostic/v1","stage":"WECHAT_UPLOAD","reason":"UPLOAD_UNKNOWN","action":"CHECK_STATUS","title":"Upload result pending verification","summary":"Query the status of the original publish order first."}
   */
  publishDiagnostics?: string;
  /**
   * @remarks
   * The publish purpose. A value of PREVIEW indicates the WeChat trial version, and PROD indicates the official release.
   * 
   * @example
   * PROD
   */
  publishEnv?: string;
  /**
   * @remarks
   * The publish number.
   * 
   * @example
   * 123
   */
  publishNumber?: string;
  /**
   * @remarks
   * The publish order ID.
   * 
   * @example
   * 123
   */
  publishOrderId?: number;
  /**
   * @remarks
   * The publish time, in the UTC format yyyy-MM-dd\"T\"HH:mm:ss.SSS\"Z\".
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
   * 
   * @example
   * 2026
   */
  publishTime?: string;
  /**
   * @remarks
   * The readback status of the WeChat privacy statement. A value of READY indicates that the readback is ready.
   * 
   * @example
   * READY
   */
  readbackStatus?: string;
  /**
   * @remarks
   * The list of publish step codes.
   */
  stepCodes?: string[];
  /**
   * @remarks
   * The specific configurations of the component.
   */
  steps?: string[];
  /**
   * @remarks
   * The publish subchannel.
   * 
   * @example
   * wx0123456789abcdef
   */
  subchannel?: string;
  /**
   * @remarks
   * The processing status of the review submission intent. A value of SUBMITTED indicates that WeChat has accepted the review submission.
   * 
   * @example
   * SUBMITTED
   */
  submitIntentStatus?: string;
  /**
   * @remarks
   * The latest update time of the publish status, in the Unix timestamp format in milliseconds.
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
   * The sequence number of the upload for the same WeChat mini program, used to verify the upload corresponding to the candidate.
   * 
   * @example
   * 1
   */
  uploadSequence?: number;
  /**
   * @remarks
   * The processing status of the upload ticket for this upload. A value of UPLOADED indicates that the upload corresponding to the ticket is confirmed as completed.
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

export class ListAppPublishHistoryResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The ID of the current publish order.
   * 
   * @example
   * 123
   */
  currentPublishOrderId?: number;
  /**
   * @remarks
   * Indicates whether to display the history of applying alert templates to application groups. Valid values:
   * 
   * - true: Display.
   * 
   * - false: Do not display. This is the default value.
   */
  history?: ListAppPublishHistoryResponseBodyModuleHistory[];
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 0
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      currentPublishOrderId: 'CurrentPublishOrderId',
      history: 'History',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPublishOrderId: 'number',
      history: { 'type': 'array', 'itemType': ListAppPublishHistoryResponseBodyModuleHistory },
      pageNum: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.history)) {
      $dara.Model.validateArray(this.history);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAppPublishHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed reason for the access denial.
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
   * The name of the frontend application.
   * 
   * @example
   * spring-cloud-b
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
   * The dynamic message. This parameter is currently unused and can be ignored.
   * 
   * @example
   * abc
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The error parameters.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The number of results to return per query. Valid values: 10 to 100. Default value: 20.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The data table module.
   * 
   * - ABTest: experiment data table
   * 
   * - ExperimentTool: experiment tool table
   * 
   * - DataDiagnosis: data diagnostics
   */
  module?: ListAppPublishHistoryResponseBodyModule;
  /**
   * @remarks
   * The token used to start the next query. This parameter is empty if no more results are available.
   * 
   * @example
   * 0l45bkwM022Dt+rOvPi/oQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request.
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
      module: ListAppPublishHistoryResponseBodyModule,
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

