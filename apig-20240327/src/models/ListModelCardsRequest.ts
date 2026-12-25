// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelCardsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the target gateway.
   * 
   * @example
   * gw-example01
   */
  gatewayId?: string;
  /**
   * @remarks
   * The model provider identifier used to filter model cards by provider.
   * 
   * @example
   * provider-xxxxxxxx
   */
  provider?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'gatewayId',
      provider: 'provider',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      provider: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

