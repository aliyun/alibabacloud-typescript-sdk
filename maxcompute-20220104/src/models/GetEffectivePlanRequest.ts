// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEffectivePlanRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the MaxCompute quota resides. If omitted in the request, the region in the call context is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted in the request, the tenant in the call context is used.
   * 
   * @example
   * 123456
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

