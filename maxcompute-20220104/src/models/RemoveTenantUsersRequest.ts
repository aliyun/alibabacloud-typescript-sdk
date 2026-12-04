// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveTenantUsersRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body. The users field is a list of account ID strings for the users to remove. You can obtain the account IDs by calling ListTenantUsers.
   * 
   * @example
   * {"users":["1234567890123457"]}
   */
  body?: string;
  /**
   * @remarks
   * The region ID. If omitted, the region of the current request is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant to which the current caller belongs is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

