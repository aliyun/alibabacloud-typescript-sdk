// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { FlussInstance } from "./FlussInstance";


export class DescribeFlussInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of Fluss instances returned in this query.
   */
  instances?: FlussInstance[];
  /**
   * @remarks
   * The page number returned in this query.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The maximum number of records returned in this request.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 67F33190-946B-1105-B6A1-E2DF0426DD51
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the query was successful. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of data records that meet the request conditions. This parameter is optional and is not returned by default.
   * 
   * @example
   * 15
   */
  totalCount?: number;
  /**
   * @remarks
   * The total number of pages that meet the query conditions.
   * 
   * @example
   * 2
   */
  totalPage?: number;
  static names(): { [key: string]: string } {
    return {
      instances: 'Instances',
      pageIndex: 'PageIndex',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
      totalPage: 'TotalPage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instances: { 'type': 'array', 'itemType': FlussInstance },
      pageIndex: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
      totalPage: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

