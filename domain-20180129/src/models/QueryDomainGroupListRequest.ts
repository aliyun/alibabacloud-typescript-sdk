// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDomainGroupListRequest extends $dara.Model {
  /**
   * @remarks
   * The custom name of the domain name group.
   * 
   * @example
   * Default group
   */
  domainGroupName?: string;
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
   * The sort order of domain name groups. A value of ASC specifies ascending order, and other values specify descending order.
   * 
   * @example
   * ASC
   */
  orderByType?: string;
  /**
   * @remarks
   * The field by which to sort domain name groups. A value of groupName sorts by group name, updateTime sorts by update time, and other values sort by creation time.
   * 
   * @example
   * groupName
   */
  orderKeyType?: string;
  /**
   * @remarks
   * Specifies whether to display domain name groups that are being deleted. Valid values:
   * 
   * - **false**: No.
   * - **true**: Yes.
   * 
   * Default value: **false**.
   * 
   * @example
   * false
   */
  showDeletingGroup?: boolean;
  /**
   * @remarks
   * The IP address of the client. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      domainGroupName: 'DomainGroupName',
      lang: 'Lang',
      orderByType: 'OrderByType',
      orderKeyType: 'OrderKeyType',
      showDeletingGroup: 'ShowDeletingGroup',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainGroupName: 'string',
      lang: 'string',
      orderByType: 'string',
      orderKeyType: 'string',
      showDeletingGroup: 'boolean',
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

