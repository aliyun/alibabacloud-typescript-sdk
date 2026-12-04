// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTenantUsersRequest extends $dara.Model {
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant of the current caller is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

