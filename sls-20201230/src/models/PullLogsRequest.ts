// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PullLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of log groups to return. Minimum value: 1. Maximum value: 1000.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000
   */
  count?: number;
  /**
   * @remarks
   * The cursor that indicates the start position from which to read data.
   * 
   * This parameter is required.
   * 
   * @example
   * MTQ0NzMyOTQwMTEwMjEzMDkwNA
   */
  cursor?: string;
  /**
   * @remarks
   * The end cursor that indicates the position at which to stop reading data. The data at this position is not included.
   * 
   * @example
   * MTU1NzA1NzQwMTEwMjEzMDkwCg
   */
  endCursor?: string;
  /**
   * @remarks
   * The filter statement in SPL syntax. For more information, see [SPL instructions](https://help.aliyun.com/document_detail/2536530.html).
   * 
   * @example
   * * | where userId=\"123\"
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
      cursor: 'cursor',
      endCursor: 'end_cursor',
      query: 'query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      cursor: 'string',
      endCursor: 'string',
      query: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

