// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDwsEventSubscriptionRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * asub_7c8b6e4f574c40acb1be73580cb29041
   */
  subscriptionId?: string;
  static names(): { [key: string]: string } {
    return {
      subscriptionId: 'subscriptionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      subscriptionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

