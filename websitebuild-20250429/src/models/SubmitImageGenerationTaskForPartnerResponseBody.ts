// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitImageGenerationTaskForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The status is PENDING for initial acceptance. Idempotent replay returns the current execution status of the original task. For images and partial failures, refer to the snapshot from the query API.
   * 
   * @example
   * PENDING
   */
  status?: string;
  /**
   * @remarks
   * The UUID of the persisted task. Idempotent replay uses the original ID for querying.
   * 
   * @example
   * 95495b96-6b2c-4ab6-a0a9-0f318d8c7dd7
   */
  taskId?: string;
  /**
   * @remarks
   * The original total number of accepted images, ranging from 1 to 10. This number does not decrease due to generation failures.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      status: 'Status',
      taskId: 'TaskId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
      taskId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitImageGenerationTaskForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed cause of access denial. This parameter is returned only in scenarios such as RAM authentication failures.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Indicates whether the caller is allowed to retry the current request.
   */
  allowRetry?: boolean;
  /**
   * @remarks
   * The name of the application that generated the error code.
   * 
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code returned by the platform to supplement the specific error.
   * 
   * @example
   * ERROR-oo1
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message used to replace parameter placeholders in the error message.
   * 
   * @example
   * SYSTEM_ERROR
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of error parameters returned to describe the parameters involved in the error.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The error code returned when the request fails. This parameter is empty when the request is successful.
   * 
   * @example
   * PartnerImage.InvalidRequest
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails. This parameter is empty when the request is successful.
   * 
   * @example
   * Invalid image generation parameters. Metering requires a specified site and a maximum of 10 images per batch
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business response data, which includes the ID, status, and total number of accepted images of the accepted task.
   */
  module?: SubmitImageGenerationTaskForPartnerResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the request, which is used to locate and troubleshoot call issues.
   * 
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  /**
   * @remarks
   * The root cause error code used to troubleshoot downstream or internal service exceptions.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The root cause error message used to troubleshoot downstream or internal service exceptions.
   * 
   * @example
   * System exception
   */
  rootErrorMsg?: string;
  /**
   * @remarks
   * Indicates whether the submission request is successful. A success only indicates that the task is persistently accepted, not that the image generation is complete.
   */
  success?: boolean;
  /**
   * @remarks
   * The synchronous processing identifier compatible with the legacy result structure. It does not indicate that the image generation task is synchronously completed.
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
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      module: 'Module',
      requestId: 'RequestId',
      rootErrorCode: 'RootErrorCode',
      rootErrorMsg: 'RootErrorMsg',
      success: 'Success',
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
      errorCode: 'string',
      errorMsg: 'string',
      module: SubmitImageGenerationTaskForPartnerResponseBodyModule,
      requestId: 'string',
      rootErrorCode: 'string',
      rootErrorMsg: 'string',
      success: 'boolean',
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

