// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppServiceForPartnerRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the original Wanxiaozhi design service order. The ID starts with WD. Pass this parameter as an RPC query parameter to query the design service order.
   * 
   * This parameter is required.
   * 
   * @example
   * WD20261218000000000001
   */
  bizId?: string;
  /**
   * @remarks
   * Optional. The ID of the website instance. The ID starts with WS. Pass this parameter as an RPC query parameter. If provided, the instance must match the website attached to the design service order.
   * 
   * @example
   * WS20261218000000000001
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

