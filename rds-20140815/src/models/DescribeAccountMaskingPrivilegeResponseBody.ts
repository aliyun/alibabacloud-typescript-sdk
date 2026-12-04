// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAccountMaskingPrivilegeResponseBodyDataUserPrivilege extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the permission, in UTC format.
   * 
   * @example
   * 2026-01-22T02:01:20Z
   */
  expireTime?: string;
  /**
   * @remarks
   * The permission type. A value of restrictedAccess indicates restricted access, which requires data masking.
   * 
   * @example
   * restrictedAccess
   */
  privilege?: string;
  /**
   * @remarks
   * The name of the account.
   * 
   * @example
   * rds
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      privilege: 'Privilege',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'string',
      privilege: 'string',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAccountMaskingPrivilegeResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of encryption or data masking permissions for the user.
   */
  userPrivilege?: DescribeAccountMaskingPrivilegeResponseBodyDataUserPrivilege[];
  static names(): { [key: string]: string } {
    return {
      userPrivilege: 'UserPrivilege',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userPrivilege: { 'type': 'array', 'itemType': DescribeAccountMaskingPrivilegeResponseBodyDataUserPrivilege },
    };
  }

  validate() {
    if(Array.isArray(this.userPrivilege)) {
      $dara.Model.validateArray(this.userPrivilege);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAccountMaskingPrivilegeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeAccountMaskingPrivilegeResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D0073A98-52F1-3075-8256-394**********
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeAccountMaskingPrivilegeResponseBodyData,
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

