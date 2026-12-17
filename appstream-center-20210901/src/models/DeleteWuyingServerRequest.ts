// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteWuyingServerRequest extends $dara.Model {
  /**
   * @remarks
   * The product type of the workstation. If this parameter is omitted, it is treated as WuyingServer. For an AI model workstation, set this parameter to WuyingModelServer.
   * 
   * @example
   * WuyingModelServer
   */
  productType?: string;
  /**
   * @remarks
   * The ID of the workstation.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-0bw2f11****dial
   */
  wuyingServerId?: string;
  static names(): { [key: string]: string } {
    return {
      productType: 'ProductType',
      wuyingServerId: 'WuyingServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productType: 'string',
      wuyingServerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

