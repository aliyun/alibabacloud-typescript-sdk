// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHistogramsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The start time of the subinterval. The value is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * The time interval is left-inclusive and right-exclusive, meaning it includes the start time but excludes the end time. If the values of from and to are the same, the interval is invalid and the function returns an error.
   * 
   * @example
   * 1409529600
   */
  from?: number;
  /**
   * @remarks
   * The end time of the subinterval. The value is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * The time interval is left-inclusive and right-exclusive, meaning it includes the start time but excludes the end time. If the values of from and to are the same, the interval is invalid and the function returns an error.
   * 
   * @example
   * 1409569200
   */
  to?: number;
  /**
   * @remarks
   * The number of queried log entries in the subinterval.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * Indicates whether the query result in the subinterval is complete. Valid values:
   * 
   * - Complete: The query is complete, and the returned result is complete.
   * 
   * - Incomplete: The query is complete, but the returned result is incomplete. Repeat the request to obtain the complete result.
   * 
   * @example
   * Complete
   */
  progress?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      to: 'to',
      count: 'count',
      progress: 'progress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'number',
      to: 'number',
      count: 'number',
      progress: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHistogramsResponse extends $dara.Model {
  headers?: { [key: string]: string };
  statusCode?: number;
  body?: GetHistogramsResponseBody[];
  static names(): { [key: string]: string } {
    return {
      headers: 'headers',
      statusCode: 'statusCode',
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      statusCode: 'number',
      body: { 'type': 'array', 'itemType': GetHistogramsResponseBody },
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    if(Array.isArray(this.body)) {
      $dara.Model.validateArray(this.body);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

