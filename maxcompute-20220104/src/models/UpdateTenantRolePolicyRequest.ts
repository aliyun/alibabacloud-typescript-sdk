// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTenantRolePolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body, which contains the policy field. The value is a JSON string of the policy.
   * 
   * @example
   * {"policy":"{\"Statement\":[],\"Version\":\"1\"}"}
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

