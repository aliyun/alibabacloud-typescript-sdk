// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AsyncTaskEvent extends $dara.Model {
  /**
   * @remarks
   * The event payload content.
   * 
   * @example
   * body
   */
  eventDetail?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 1
   */
  eventId?: number;
  /**
   * @remarks
   * The event execution status. Valid values:
   * 
   * - Enqueued: The asynchronous message is enqueued and waiting to be processed.
   * 
   * - Succeeded: The call succeeded.
   * 
   * - Failed: The call failed.
   * 
   * - Running: The call is running.
   * 
   * - Stopped: The call is stopped.
   * 
   * - Stopping: The execution is stopping.
   * 
   * - Invalid: The execution is in an invalid state because the function was deleted or for other reasons. The task was not executed.
   * 
   * - Expired: A maximum queue waiting period was configured for the task. The task was discarded because it expired. The task was not executed.
   * 
   * - Retrying: The asynchronous call is being retried due to an execution error.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The time when the event occurred, in milliseconds.
   * 
   * @example
   * 1647420449721
   */
  timestamp?: number;
  static names(): { [key: string]: string } {
    return {
      eventDetail: 'eventDetail',
      eventId: 'eventId',
      status: 'status',
      timestamp: 'timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventDetail: 'string',
      eventId: 'number',
      status: 'string',
      timestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

