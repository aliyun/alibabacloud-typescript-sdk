// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCrossRegionReplicationRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. The server determines the tenant based on the caller identity. Specifying this parameter does not change the tenant to which the operation belongs.
   * 
   * @example
   * 1000000000000000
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

