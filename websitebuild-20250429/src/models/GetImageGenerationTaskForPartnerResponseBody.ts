// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageGenerationTaskForPartnerResponseBodyModuleResults extends $dara.Model {
  /**
   * @remarks
   * The image result URL. For non-site scenarios, it is the partner shared image library CDN URL. For site scenarios, the original image link of the model is returned by default, which may have an expiration time. The caller should download and save it promptly, and the query does not refresh the link. After the server-side Diamond material switch is enabled, it is the site material center URL.
   * 
   * @example
   * https://image.example.com/partner/95495b96-6b2c-4ab6-a0a9-0f318d8c7dd7.png
   */
  imageUrl?: string;
  /**
   * @remarks
   * The original input index starting from 0. The index is not renumbered after failed items are filtered out.
   * 
   * @example
   * 2
   */
  index?: number;
  static names(): { [key: string]: string } {
    return {
      imageUrl: 'ImageUrl',
      index: 'Index',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageUrl: 'string',
      index: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageGenerationTaskForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The number of explicitly failed items, including items that failed to save after generation.
   * 
   * @example
   * 1
   */
  failedCount?: number;
  /**
   * @remarks
   * The number of images explicitly generated successfully by the model. This value may be greater than SuccessCount. When metering is required, a failed save after successful generation may still consume inspiration points. This field does not indicate that the deduction is completed.
   * 
   * @example
   * 3
   */
  generatedCount?: number;
  /**
   * @remarks
   * The number of unfinished items. The value is 0 in the final state.
   * 
   * @example
   * 0
   */
  pendingCount?: number;
  /**
   * @remarks
   * The list containing only successful images in ascending order of the original Index. It is an empty list when there are no successful items. For sites, the original image URL of the model is returned by default, and only successfully saved items are returned after the material switch is enabled. No placeholders are used for failed items.
   */
  results?: GetImageGenerationTaskForPartnerResponseBodyModuleResults[];
  /**
   * @remarks
   * The task status. Valid values: PENDING: not started, RUNNING: executing, SUCCEEDED: all completed according to the result policy, PARTIALLY_SUCCEEDED: all finished but partially failed, FAILED: all finished with no successful items. Failed tasks can still be queried successfully.
   * 
   * @example
   * PARTIALLY_SUCCEEDED
   */
  status?: string;
  /**
   * @remarks
   * The number of images generated and completed according to the result policy. This value is consistent with the length of the Results list. For sites, the original image is returned by default, and successful saving is required only when the material switch is enabled.
   * 
   * @example
   * 2
   */
  successCount?: number;
  /**
   * @remarks
   * The UUID of the accepted task.
   * 
   * @example
   * 95495b96-6b2c-4ab6-a0a9-0f318d8c7dd7
   */
  taskId?: string;
  /**
   * @remarks
   * The total number of accepted images. The value ranges from 1 to 10 and equals the sum of the number of successful, failed, and pending images.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'FailedCount',
      generatedCount: 'GeneratedCount',
      pendingCount: 'PendingCount',
      results: 'Results',
      status: 'Status',
      successCount: 'SuccessCount',
      taskId: 'TaskId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      generatedCount: 'number',
      pendingCount: 'number',
      results: { 'type': 'array', 'itemType': GetImageGenerationTaskForPartnerResponseBodyModuleResults },
      status: 'string',
      successCount: 'number',
      taskId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageGenerationTaskForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed cause of access denial. This field is returned only in scenarios such as RAM authentication failures.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Specifies whether the caller is allowed to retry the current request.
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
   * The dynamic error code returned by the platform, which is used to supplement the specific error.
   * 
   * @example
   * ERROR-oo1
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message, which is used to replace parameter placeholders in the error message.
   * 
   * @example
   * SYSTEM_ERROR
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The list of error parameters returned, which is used to describe the parameters involved in the error.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The error code returned when the request fails. This field is empty when the request is successful.
   * 
   * @example
   * PartnerImage.TaskNotFound
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails. This field is empty when the request is successful.
   * 
   * @example
   * The image generation task does not exist
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business response data, which includes the task ID, execution status, quantity statistics, and successful image results.
   */
  module?: GetImageGenerationTaskForPartnerResponseBodyModule;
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
   * The root cause error code, which is used to troubleshoot downstream or internal service exceptions.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The root cause error message, which is used to troubleshoot downstream or internal service exceptions.
   * 
   * @example
   * System exception
   */
  rootErrorMsg?: string;
  /**
   * @remarks
   * Indicates whether the query request is successful. A success only indicates that the query operation is successful. The status and result of the task itself are subject to the Module field.
   */
  success?: boolean;
  /**
   * @remarks
   * The synchronization processing identifier compatible with the existing result structure. It does not indicate that the image generation task synchronization is complete.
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
      module: GetImageGenerationTaskForPartnerResponseBodyModule,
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

