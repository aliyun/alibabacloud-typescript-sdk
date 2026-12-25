// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeForecastAgentResponseBodyRoot extends $dara.Model {
  /**
   * @remarks
   * The current step of the task (PRE_CHECK, TRANSFER_PRECHECK, PREPARE, STRUCT_TRANSFER, STRUCT_MIGRATION, INDEX_MIGRATION, INDEX_TRANSFER, STRUCT_SYNC, FULL_MIGRATION, FULL_TRANSFER, APP_SWITCH, TRANSFER_APP_SWITCH, REVERSE_INCR_SYNC, REVERSE_INCR_TRANSFER, FULL_VALIDATION, FULL_VERIFIER, INCR_LOG_PULL, TRANSFER_INCR_LOG_PULL, INCR_SYNC, INCR_TRANSFER, INCR_VERIFIER, SYNC_PREPARE, TRANSFER_PREPARE, SYNC_INCR_LOG_PULL, CONNECTOR_FULL_SYNC, CONNECTOR_INCR_SYNC).
   * 
   * @example
   * PRE_CHECK
   */
  currentStep?: string;
  /**
   * @remarks
   * The failure message. This field is returned if the creation fails.
   * 
   * @example
   * missing parameter: aliyunParentUid
   */
  failureMessage?: string;
  /**
   * @remarks
   * The image version.
   * 
   * @example
   * 1.0.0
   */
  imageVersion?: string;
  /**
   * @remarks
   * The unique identifier of the database backup client on the server.
   * 
   * @example
   * 1f12594c-c0bf-65d0-bc6a-8d79caeaddb4
   */
  instanceUuid?: string;
  /**
   * @remarks
   * The region ID of the DMS service used to invoke this operation. For more information, see [RegionID parameter description](https://help.aliyun.com/document_detail/198107.html).
   * > Select the region closest to your application.
   * 
   * @example
   * cn-chengdu
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the Dify instance, such as DEPLOYED (running) or unconfigured.
   * 
   * @example
   * DEPLOYED
   */
  status?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 238079357365760
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      currentStep: 'CurrentStep',
      failureMessage: 'FailureMessage',
      imageVersion: 'ImageVersion',
      instanceUuid: 'InstanceUuid',
      regionId: 'RegionId',
      status: 'Status',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentStep: 'string',
      failureMessage: 'string',
      imageVersion: 'string',
      instanceUuid: 'string',
      regionId: 'string',
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeForecastAgentResponseBody extends $dara.Model {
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
   * The error message returned if the request failed.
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
   * EE214ECD-4330-503A-82F0-FFB039757DC8
   */
  requestId?: string;
  /**
   * @remarks
   * The Dify-related information.
   */
  root?: DescribeForecastAgentResponseBodyRoot;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * 
   * - **false**: The request failed.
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
      root: DescribeForecastAgentResponseBodyRoot,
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

