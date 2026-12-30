// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTokenPlanKeyRequest extends $dara.Model {
  /**
   * @remarks
   * The account ID.
   * 
   * This parameter is required.
   * 
   * @example
   * acc_123456789
   */
  accountId?: string;
  /**
   * @remarks
   * The description of the key.
   * 
   * @example
   * API key description
   */
  description?: string;
  /**
   * @remarks
   * The name of the API key. If this parameter is omitted or left blank, the default API key is used.
   * 
   * @example
   * Default API key
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      description: 'Description',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      description: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

