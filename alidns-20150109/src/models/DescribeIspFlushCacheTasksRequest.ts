// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIspFlushCacheTasksRequest extends $dara.Model {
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
   * Filters tasks by the domain name to refresh.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * Filters tasks by the ID of the cache refresh instance.
   * 
   * @example
   * instance-123
   */
  instanceId?: string;
  /**
   * @remarks
   * Filters tasks by Internet service provider (ISP). Valid values: TELECOM (China Telecom).
   * 
   * @example
   * TELECOM
   */
  isp?: string;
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
   * The field by which to sort the task list. Valid values: CREATE_DATE.
   * 
   * @example
   * CREATE_DATE
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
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
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      domainName: 'DomainName',
      instanceId: 'InstanceId',
      isp: 'Isp',
      lang: 'Lang',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      domainName: 'string',
      instanceId: 'string',
      isp: 'string',
      lang: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

