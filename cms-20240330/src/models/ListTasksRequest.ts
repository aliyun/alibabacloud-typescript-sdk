// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the blueprint used to filter tasks. Specify the ID of a blueprint in the mission to query the execution tasks of the blueprint.
   * 
   * @example
   * ca
   */
  blueprintId?: string;
  /**
   * @remarks
   * The upper limit of the task trigger time, inclusive. Use a UNIX timestamp in milliseconds. You can set the upper limit separately. When specified together with startTime, the value must be greater than or equal to startTime.
   * 
   * @example
   * 1769904000000
   */
  endTime?: number;
  /**
   * @remarks
   * The maximum number of tasks to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. You can leave this parameter empty when you query the first page. To query the next page, pass the nextToken value returned in the previous response as is.
   * 
   * @example
   * cmF3LW90cy1uZXh0LXRva2Vu
   */
  nextToken?: string;
  /**
   * @remarks
   * The lower limit of the task trigger time, inclusive. Use a UNIX timestamp in milliseconds. When you set a positive lower limit, you must also specify an endTime that is greater than or equal to it.
   * 
   * @example
   * 1767225600000
   */
  startTime?: number;
  /**
   * @remarks
   * The single status used to filter tasks. Common values include `ready` (pending), `running` (running), `completed` (completed), `failed` (failed), `cancelled` (cancelled), `timeout` (timed out), and `suspended` (suspended).
   * 
   * @example
   * failed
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

