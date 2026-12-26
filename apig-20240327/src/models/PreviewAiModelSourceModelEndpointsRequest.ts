// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PreviewAiModelSourceModelEndpointsRequest extends $dara.Model {
  /**
   * @remarks
   * The service address in the draft, excluding credentials.
   * 
   * @example
   * https://ark.cn-beijing.volces.com/api/v3
   */
  address?: string;
  /**
   * @remarks
   * The ID of the gateway used by the wizard.
   * 
   * @example
   * gw-d00000000000000000000
   */
  gatewayId?: string;
  /**
   * @remarks
   * The model card IDs for proactive synchronization. Specify either this parameter or model names.
   */
  modelCardIds?: string[];
  /**
   * @remarks
   * The model names used when creating or appending models. Specify either this parameter or model card IDs.
   */
  modelNames?: string[];
  /**
   * @remarks
   * The ID of the bound model source.
   * 
   * @example
   * ms-d00000000000000000000
   */
  modelSourceId?: string;
  /**
   * @remarks
   * The provider in the draft.
   * 
   * @example
   * doubao
   */
  provider?: string;
  /**
   * @remarks
   * The ID of the existing service.
   * 
   * @example
   * svc-d00000000000000000000
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      gatewayId: 'gatewayId',
      modelCardIds: 'modelCardIds',
      modelNames: 'modelNames',
      modelSourceId: 'modelSourceId',
      provider: 'provider',
      serviceId: 'serviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      gatewayId: 'string',
      modelCardIds: { 'type': 'array', 'itemType': 'string' },
      modelNames: { 'type': 'array', 'itemType': 'string' },
      modelSourceId: 'string',
      provider: 'string',
      serviceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.modelCardIds)) {
      $dara.Model.validateArray(this.modelCardIds);
    }
    if(Array.isArray(this.modelNames)) {
      $dara.Model.validateArray(this.modelNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

