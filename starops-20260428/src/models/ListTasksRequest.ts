// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the blueprint used to exactly filter tasks.
   * 
   * @example
   * cron-daily-check
   */
  blueprintId?: string;
  /**
   * @remarks
   * The end time of the query used to filter tasks by trigger time. The value is a UNIX timestamp in milliseconds, inclusive. If specified along with startTime, it must be greater than or equal to startTime.
   * 
   * @example
   * 1780358400000
   */
  endTime?: number;
  /**
   * @remarks
   * The maximum number of records to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor token. Pass the nextToken value returned from the previous query to retrieve the next page of results.
   * 
   * @example
   * eyJpZCI6MTAwfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * The start time of the query used to filter tasks by trigger time. The value is a UNIX timestamp in milliseconds, inclusive. If you specify startTime, you must also specify endTime, and endTime must be greater than or equal to startTime.
   * 
   * @example
   * 1780272000000
   */
  startTime?: number;
  /**
   * @remarks
   * The task status used for filtering. Valid values:
   * - ready: Pending.
   * - running: Running.
   * - completed: Completed.
   * - failed: Failed.
   * - cancelled: Canceled.
   * - timeout: Timed out.
   * - suspended: Suspended.
   * 
   * @example
   * completed
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      blueprintId: 'blueprintId',
      endTime: 'endTime',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      startTime: 'startTime',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blueprintId: 'string',
      endTime: 'number',
      maxResults: 'number',
      nextToken: 'string',
      startTime: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

