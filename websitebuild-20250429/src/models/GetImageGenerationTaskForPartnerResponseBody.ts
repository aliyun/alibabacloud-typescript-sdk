// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageGenerationTaskForPartnerResponseBodyModuleResults extends $dara.Model {
  /**
   * @example
   * https://image.example.com/partner/95495b96-6b2c-4ab6-a0a9-0f318d8c7dd7.png
   */
  imageUrl?: string;
  /**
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
   * @example
   * 1
   */
  failedCount?: number;
  /**
   * @example
   * 3
   */
  generatedCount?: number;
  /**
   * @example
   * 0
   */
  pendingCount?: number;
  results?: GetImageGenerationTaskForPartnerResponseBodyModuleResults[];
  /**
   * @example
   * PARTIALLY_SUCCEEDED
   */
  status?: string;
  /**
   * @example
   * 2
   */
  successCount?: number;
  /**
   * @example
   * 95495b96-6b2c-4ab6-a0a9-0f318d8c7dd7
   */
  taskId?: string;
  /**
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
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  allowRetry?: boolean;
  /**
   * @example
   * msea-app-builder
   */
  appName?: string;
  /**
   * @example
   * ERROR-oo1
   */
  dynamicCode?: string;
  /**
   * @example
   * SYSTEM_ERROR
   */
  dynamicMessage?: string;
  errorArgs?: any[];
  /**
   * @example
   * PartnerImage.TaskNotFound
   */
  errorCode?: string;
  /**
   * @example
   * 生图任务不存在
   */
  errorMsg?: string;
  module?: GetImageGenerationTaskForPartnerResponseBodyModule;
  /**
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  /**
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @example
   * 系统异常
   */
  rootErrorMsg?: string;
  success?: boolean;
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

