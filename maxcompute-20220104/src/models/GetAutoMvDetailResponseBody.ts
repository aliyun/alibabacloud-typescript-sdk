// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the view was created, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1764547200
   */
  createTime?: number;
  /**
   * @remarks
   * The date of the detail statistics, in the yyyyMMdd format.
   * 
   * @example
   * 20260101
   */
  date?: string;
  /**
   * @remarks
   * The name of the automatic materialized view.
   * 
   * @example
   * mv_sales_daily
   */
  name?: string;
  /**
   * @remarks
   * The owner of the automatic materialized view.
   * 
   * @example
   * example_owner
   */
  owner?: string;
  /**
   * @remarks
   * The query statement that defines the automatic materialized view.
   * 
   * @example
   * SELECT sales_date, SUM(amount) AS amount FROM sales GROUP BY sales_date
   */
  query?: string;
  /**
   * @remarks
   * The number of rows recorded in the view.
   * 
   * @example
   * 1024
   */
  rowCount?: number;
  /**
   * @remarks
   * The amount of storage occupied by the view. For the unit, see unit.
   * 
   * @example
   * 5
   */
  size?: number;
  /**
   * @remarks
   * The unit of the storage occupied by the view.
   * 
   * @example
   * GB
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      date: 'date',
      name: 'name',
      owner: 'owner',
      query: 'query',
      rowCount: 'rowCount',
      size: 'size',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      date: 'string',
      name: 'string',
      owner: 'string',
      query: 'string',
      rowCount: 'number',
      size: 'number',
      unit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAutoMvDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The latest details of the specified automatic materialized view.
   */
  data?: GetAutoMvDetailResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. Provide this identifier when troubleshooting call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetAutoMvDetailResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

