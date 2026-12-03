// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSatelliteRequest extends $dara.Model {
  /**
   * @remarks
   * The new description. If this parameter is not passed, the original value is retained. If an empty string is passed, the description is cleared. It cannot exceed 1,024 bytes in size and does not support 4-byte characters such as emojis.
   * 
   * @example
   * Environment agent in the production network
   */
  description?: string;
  /**
   * @remarks
   * The new name of the environment agent. If this parameter is not passed, the original value is retained. If this parameter is passed, it cannot be empty or contain only whitespace characters, cannot exceed 256 bytes in size, and does not support 4-byte characters such as emojis.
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

