// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTaskInfoHistoryRequest extends $dara.Model {
  /**
   * @remarks
   * The start time of the creation date range to query. The time is calculated as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Currently, only daily queries are supported.
   * 
   * @example
   * 1522080000000
   */
  beginCreateTime?: number;
  /**
   * @remarks
   * The cursor for the creation date. This is a technical parameter.
   * 
   * @example
   * 1522080000000
   */
  createTimeCursor?: number;
  /**
   * @remarks
   * The end time of the creation date range to query. The time is calculated as the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Currently, only daily queries are supported.
   * 
   * @example
   * 1522080000000
   */
  endCreateTime?: number;
  /**
   * @remarks
   * The language of the error message returned by the API. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  pageSize?: number;
  /**
   * @remarks
   * The task cursor. When you navigate to the next page, pass the task number from the cursor of the corresponding page. This is a technical parameter.
   * 
   * @example
   * aa634d3f-927e-4d17-9d2c-test
   */
  taskNoCursor?: string;
  /**
   * @remarks
   * The IP address of the user. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      beginCreateTime: 'BeginCreateTime',
      createTimeCursor: 'CreateTimeCursor',
      endCreateTime: 'EndCreateTime',
      lang: 'Lang',
      pageSize: 'PageSize',
      taskNoCursor: 'TaskNoCursor',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginCreateTime: 'number',
      createTimeCursor: 'number',
      endCreateTime: 'number',
      lang: 'string',
      pageSize: 'number',
      taskNoCursor: 'string',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

