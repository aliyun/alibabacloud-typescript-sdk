// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUsersBasicInfoByWyIdResponseBodyUsersBasicInfo extends $dara.Model {
  /**
   * @remarks
   * The account type of the user.
   * 
   * @example
   * Simple
   */
  accountType?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID to which the account belongs.
   * 
   * @example
   * 176839936483****
   */
  aliUid?: number;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * ad.example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The username of the Wuying account.
   * 
   * @example
   * alice
   */
  endUserId?: string;
  /**
   * @remarks
   * The globally unique ID of the Wuying account.
   * 
   * @example
   * 41fd1254d8f7****
   */
  wyId?: string;
  static names(): { [key: string]: string } {
    return {
      accountType: 'AccountType',
      aliUid: 'AliUid',
      domainName: 'DomainName',
      endUserId: 'EndUserId',
      wyId: 'WyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountType: 'string',
      aliUid: 'number',
      domainName: 'string',
      endUserId: 'string',
      wyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeUsersBasicInfoByWyIdResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of basic user information.
   */
  usersBasicInfo?: DescribeUsersBasicInfoByWyIdResponseBodyUsersBasicInfo[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      usersBasicInfo: 'UsersBasicInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      usersBasicInfo: { 'type': 'array', 'itemType': DescribeUsersBasicInfoByWyIdResponseBodyUsersBasicInfo },
    };
  }

  validate() {
    if(Array.isArray(this.usersBasicInfo)) {
      $dara.Model.validateArray(this.usersBasicInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

