// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSatelliteRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the environment agent. It can be up to 1024 bytes in length and does not support 4-byte characters such as emojis. Default value: an empty string.
   * 
   * @example
   * Environment agent in the production network
   */
  description?: string;
  /**
   * @remarks
   * The name of the environment agent. It cannot be empty or contain only whitespace characters. It can be up to 256 bytes in length and does not support 4-byte characters such as emojis.
   * 
   * This parameter is required.
   * 
   * @example
   * prod-network
   */
  satelliteName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      satelliteName: 'satelliteName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      satelliteName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

