// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAllTenantRolesRequest extends $dara.Model {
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
   * The MaxCompute tenant ID. If you do not specify this parameter, the tenant to which the current caller belongs is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

