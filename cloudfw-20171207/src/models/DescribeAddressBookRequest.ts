// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAddressBookRequest extends $dara.Model {
  /**
   * @remarks
   * The list of member accounts in the asset address book.
   */
  assetMemberUids?: number[];
  /**
   * @remarks
   * The port contained in the address books to query. This parameter takes effect only when the **GroupType** parameter is set to **port**.
   * 
   * @example
   * 80
   */
  containPort?: string;
  /**
   * @remarks
   * The Settings for the page number of the current page during paging in a paged query.
   * 
   * Default value: 1. This value indicates that data on the first page is returned.
   * 
   * @example
   * 1
   */
  currentPage?: string;
  /**
   * @remarks
   * The type of the address book.
   * 
   * > If you do not specify this parameter, IP address books and ECS tag-based address books are queried.
   * 
   * @example
   * ip
   */
  groupType?: string;
  /**
   * @remarks
   * The unique ID of the address book.
   * 
   * @example
   * f04ac7ce-628b-4cb7-be61-310222b7****
   */
  groupUuid?: string;
  /**
   * @remarks
   * The language of the address book description.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The Settings for the number of address books contained on each page during paging in a paged query.
   * 
   * Default value: 10. This value indicates that 10 results are returned on each page. Maximum value: 50.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The search condition. Enter the information about the address book that you want to query.
   * 
   * @example
   * 192.0.XX.XX
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      assetMemberUids: 'AssetMemberUids',
      containPort: 'ContainPort',
      currentPage: 'CurrentPage',
      groupType: 'GroupType',
      groupUuid: 'GroupUuid',
      lang: 'Lang',
      pageSize: 'PageSize',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetMemberUids: { 'type': 'array', 'itemType': 'number' },
      containPort: 'string',
      currentPage: 'string',
      groupType: 'string',
      groupUuid: 'string',
      lang: 'string',
      pageSize: 'string',
      query: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.assetMemberUids)) {
      $dara.Model.validateArray(this.assetMemberUids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

