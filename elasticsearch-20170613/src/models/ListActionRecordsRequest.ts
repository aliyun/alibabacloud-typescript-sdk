// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListActionRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters records by the names of change operations. Separate multiple names with commas.
   * 
   * @example
   * RestartInstance
   */
  actionNames?: string;
  /**
   * @remarks
   * The upper bound of the change start time for the query. The value is a UNIX timestamp in milliseconds. If you do not specify this parameter, the current time is used.
   * 
   * @example
   * 1767312000000
   */
  endTime?: number;
  /**
   * @remarks
   * The display type of change records. Default value: ACTION_RECORD.
   * 
   * @example
   * ACTION_RECORD
   */
  filter?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * Filters records by the ID of the request that triggered the change.
   * 
   * @example
   * request-123
   */
  requestId?: string;
  /**
   * @remarks
   * The number of records returned per page.
   * 
   * @example
   * 10
   */
  size?: number;
  /**
   * @remarks
   * The lower bound of the change start time for the query. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1767225600000
   */
  startTime?: number;
  /**
   * @remarks
   * Filters records by the ID of the user that triggered the change.
   * 
   * @example
   * user-123
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      actionNames: 'actionNames',
      endTime: 'endTime',
      filter: 'filter',
      page: 'page',
      requestId: 'requestId',
      size: 'size',
      startTime: 'startTime',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionNames: 'string',
      endTime: 'number',
      filter: 'string',
      page: 'number',
      requestId: 'string',
      size: 'number',
      startTime: 'number',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

