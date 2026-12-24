// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AsyncTaskEvent } from "./AsyncTaskEvent";


export class AsyncTask extends $dara.Model {
  /**
   * @remarks
   * The number of retries after the asynchronous task fails.
   * 
   * @example
   * 3
   */
  alreadyRetriedTimes?: number;
  /**
   * @remarks
   * The final status of the asynchronous task.
   * 
   * @example
   * Succeeded
   */
  destinationStatus?: string;
  /**
   * @remarks
   * The execution duration of the asynchronous task.
   * 
   * @example
   * 1000
   */
  durationMs?: number;
  /**
   * @remarks
   * The end time of the asynchronous task, in milliseconds.
   * 
   * @example
   * 1633449590000
   */
  endTime?: number;
  /**
   * @remarks
   * The list of asynchronous task events.
   */
  events?: AsyncTaskEvent[];
  /**
   * @remarks
   * The function resource identifier.
   * 
   * @example
   * acs:fc:cn-shanghai:1234/functions/my-func
   */
  functionArn?: string;
  /**
   * @remarks
   * The ID of the instance corresponding to the asynchronous task.
   * 
   * @example
   * D4-*******9FD1-882707E
   */
  instanceId?: string;
  /**
   * @remarks
   * The version or alias of the function.
   * 
   * @example
   * prod
   */
  qualifier?: string;
  /**
   * @remarks
   * The request ID corresponding to the asynchronous task.
   * 
   * @example
   * e026ae92-61e5-472f-b32d-1c9e3c4e****
   */
  requestId?: string;
  /**
   * @remarks
   * The response content after the asynchronous task execution is complete. The size limit is 1 MB. This field is currently in closed beta. To use it, [contact us](https://help.aliyun.com/document_detail/2513733.html) to request access.
   * 
   * @example
   * result
   */
  returnPayload?: string;
  /**
   * @remarks
   * The start time of the asynchronous task, in milliseconds.
   * 
   * @example
   * 1633449590000
   */
  startedTime?: number;
  /**
   * @remarks
   * The execution status of the asynchronous task. Valid values:
   * - Enqueued: The asynchronous message is enqueued and waiting to be processed.
   * - Succeeded: The invocation succeeded.
   * - Failed: The invocation failed.
   * - Running: The invocation is running.
   * - Stopped: The invocation was stopped.
   * - Stopping: The invocation is being stopped.
   * - Invalid: The invocation is in an invalid state because the function was deleted or for other reasons. The task was not executed.
   * - Expired: A maximum queue waiting period was configured for the task, and the task was discarded due to expiration. The task was not executed.
   * - Retrying: The asynchronous invocation is being retried due to an execution error.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The error message for the asynchronous task failure.
   * 
   * @example
   * UnhandledInvocationError
   */
  taskErrorMessage?: string;
  /**
   * @remarks
   * The ID of the asynchronous task.
   * 
   * @example
   * e026ae92-61e5-472f-b32d-1c9e3c4e****
   */
  taskId?: string;
  /**
   * @remarks
   * The input payload during the execution of the asynchronous task.
   * 
   * @example
   * body
   */
  taskPayload?: string;
  static names(): { [key: string]: string } {
    return {
      alreadyRetriedTimes: 'alreadyRetriedTimes',
      destinationStatus: 'destinationStatus',
      durationMs: 'durationMs',
      endTime: 'endTime',
      events: 'events',
      functionArn: 'functionArn',
      instanceId: 'instanceId',
      qualifier: 'qualifier',
      requestId: 'requestId',
      returnPayload: 'returnPayload',
      startedTime: 'startedTime',
      status: 'status',
      taskErrorMessage: 'taskErrorMessage',
      taskId: 'taskId',
      taskPayload: 'taskPayload',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alreadyRetriedTimes: 'number',
      destinationStatus: 'string',
      durationMs: 'number',
      endTime: 'number',
      events: { 'type': 'array', 'itemType': AsyncTaskEvent },
      functionArn: 'string',
      instanceId: 'string',
      qualifier: 'string',
      requestId: 'string',
      returnPayload: 'string',
      startedTime: 'number',
      status: 'string',
      taskErrorMessage: 'string',
      taskId: 'string',
      taskPayload: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

