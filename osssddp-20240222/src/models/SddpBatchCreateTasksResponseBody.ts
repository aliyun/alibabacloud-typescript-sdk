// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class SddpBatchCreateTasksResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The error code returned when the bucket fails to be processed.
   * 
   * @example
   * oss_task_create_failed
   */
  code?: string;
  /**
   * @remarks
   * The error message returned when the bucket fails to be processed.
   * 
   * @example
   * The OSS task could not be created. Please retry.
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the bucket was successfully processed. A value of true indicates that a task ID is returned. A value of false indicates that the processing failed.
   */
  success?: boolean;
  /**
   * @remarks
   * The task ID returned when the processing is successful. You can use it to query or manage the task for the bucket.
   * 
   * @example
   * 452801
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      code: 'Code',
      message: 'Message',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      code: 'string',
      message: 'string',
      success: 'boolean',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpBatchCreateTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of buckets for which task creation failed.
   * 
   * @example
   * 1
   */
  failedCount?: number;
  /**
   * @remarks
   * The processing results of each bucket, returned in the same order as the input in BucketList.
   */
  items?: SddpBatchCreateTasksResponseBodyItems[];
  /**
   * @remarks
   * The unique identifier of the request, which can be used to query the call history.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The number of buckets that were successfully processed, including buckets for which an existing task ID is returned.
   * 
   * @example
   * 1
   */
  successCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'FailedCount',
      items: 'Items',
      requestId: 'RequestId',
      successCount: 'SuccessCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      items: { 'type': 'array', 'itemType': SddpBatchCreateTasksResponseBodyItems },
      requestId: 'string',
      successCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

