// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateAppInstanceShareUrlForPartnerRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The business ID of the customer website instance, which starts with WS. Pass this parameter as an RPC query parameter. Use the same website ID for subsequent queries as the one used in the initial request.
   * 
   * This parameter is required.
   * 
   * @example
   * WS20261216000000000001
   */
  bizId?: string;
  /**
   * @remarks
   * Optional. Omit this parameter for the initial build. For subsequent queries, pass the Module.PublishOrderId returned in the initial response. This is the PC preview publish order ID for the same website and is a 64-bit integer.
   * 
   * @example
   * 801234567890123456
   */
  publishOrderId?: number;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      publishOrderId: 'PublishOrderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      publishOrderId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

