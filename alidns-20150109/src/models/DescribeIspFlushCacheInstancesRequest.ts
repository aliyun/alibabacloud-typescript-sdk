// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIspFlushCacheInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order. Valid values: ASC for ascending order and DESC for descending order.
   * 
   * @example
   * DESC
   */
  direction?: string;
  /**
   * @remarks
   * The Internet service provider (ISP) to filter by. Valid values: TELECOM.
   * 
   * @example
   * TELECOM
   */
  isp?: string;
  /**
   * @remarks
   * The keyword used to query by instance ID or name.
   * 
   * @example
   * instance-123
   */
  keyword?: string;
  /**
   * @remarks
   * The language of the returned information. Valid values: zh for Chinese and en for English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The field used to sort the instance list. Valid values: EXPIRE_DATE.
   * 
   * @example
   * EXPIRE_DATE
   */
  orderBy?: string;
  /**
   * @remarks
   * The number of the page to return. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The keyword type. Valid values: INSTANCE_ID for instance ID and INSTANCE_NAME for instance name.
   * 
   * @example
   * INSTANCE_ID
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      isp: 'Isp',
      keyword: 'Keyword',
      lang: 'Lang',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      isp: 'string',
      keyword: 'string',
      lang: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

