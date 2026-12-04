// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTenantUsersResponseBodyDataUsers extends $dara.Model {
  /**
   * @remarks
   * The account ID of the user.
   * 
   * @example
   * 1234567890123457
   */
  accountId?: string;
  /**
   * @remarks
   * The full account name used in MaxCompute.
   * 
   * @example
   * RAM$example-owner@example.com:analyst
   */
  accountName?: string;
  /**
   * @remarks
   * The account type, which is determined by the prefix before the first dollar sign in the account name.
   * 
   * @example
   * RAM
   */
  accountType?: string;
  /**
   * @remarks
   * The display name of the user in the console.
   * 
   * @example
   * analyst
   */
  displayName?: string;
  /**
   * @remarks
   * The list of tenant role names granted to the user.
   */
  roles?: string[];
  /**
   * @remarks
   * The MaxCompute tenant ID.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      accountName: 'accountName',
      accountType: 'accountType',
      displayName: 'displayName',
      roles: 'roles',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      accountName: 'string',
      accountType: 'string',
      displayName: 'string',
      roles: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roles)) {
      $dara.Model.validateArray(this.roles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTenantUsersResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The users and roles in the tenant.
   */
  users?: ListTenantUsersResponseBodyDataUsers[];
  static names(): { [key: string]: string } {
    return {
      users: 'users',
    };
  }

  static types(): { [key: string]: any } {
    return {
      users: { 'type': 'array', 'itemType': ListTenantUsersResponseBodyDataUsers },
    };
  }

  validate() {
    if(Array.isArray(this.users)) {
      $dara.Model.validateArray(this.users);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTenantUsersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of tenant users.
   */
  data?: ListTenantUsersResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the API request. Provide this identifier when troubleshooting API call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListTenantUsersResponseBodyData,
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

