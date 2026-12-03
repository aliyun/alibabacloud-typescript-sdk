// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpPoolListRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to query all data.
   * 
   * @example
   * false
   */
  all?: boolean;
  /**
   * @remarks
   * The keyword used to search by name.
   * 
   * @example
   * demo
   */
  keyword?: string;
  /**
   * @remarks
   * The page number, starting from 1.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the IP pool.
   * 
   * @example
   * 44fb3ec8-1f87-42e4-866d-e23dad9e7c9a
   */
  poolId?: string;
  static names(): { [key: string]: string } {
    return {
      all: 'All',
      keyword: 'Keyword',
      pageIndex: 'PageIndex',
      pageSize: 'PageSize',
      poolId: 'PoolId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      keyword: 'string',
      pageIndex: 'number',
      pageSize: 'number',
      poolId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

