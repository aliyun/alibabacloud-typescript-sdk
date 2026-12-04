// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTenantRoleRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body. The name field specifies the name of the new tenant role, and the policy field specifies an optional JSON string for the policy.
   * 
   * @example
   * {"name":"example_reader"}
   */
  body?: string;
  /**
   * @remarks
   * The region ID. If you do not specify this parameter, the region of the current request is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the MaxCompute tenant. If you do not specify this parameter, the tenant to which the current caller belongs is used.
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

