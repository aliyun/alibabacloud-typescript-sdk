// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServersRequest extends $dara.Model {
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  securityToken?: string;
  /**
   * @remarks
   * The IDs of the protected servers.
   * 
   * @example
   * "[\"sr-0005qxusucbi38lqfc2q\",\"sr-0005qxusucbi38lqfc2r\"]"
   */
  serverIds?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-0007rvzart0u501t4e5r
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      securityToken: 'SecurityToken',
      serverIds: 'ServerIds',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      securityToken: 'string',
      serverIds: 'string',
      sitePairId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

