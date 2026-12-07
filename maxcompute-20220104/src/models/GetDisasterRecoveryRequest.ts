// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDisasterRecoveryRequest extends $dara.Model {
  /**
   * @remarks
   * Leave this parameter empty. The server determines the tenant based on the identity of the current caller. Specifying this parameter does not change the query scope.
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

