// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetDeleteRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the configuration sets. Separate multiple IDs with commas. Required.
   * 
   * @example
   * a3xxxfee-f95e-459c-a15e-fd5xxxxxx1ba
   */
  ids?: string;
  /**
   * @remarks
   * Specifies whether to force delete the sender address associate.
   * 
   * @example
   * true
   */
  isForce?: boolean;
  static names(): { [key: string]: string } {
    return {
      ids: 'Ids',
      isForce: 'IsForce',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ids: 'string',
      isForce: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

