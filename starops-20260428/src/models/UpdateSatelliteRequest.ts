// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSatelliteRequest extends $dara.Model {
  /**
   * @remarks
   * The new description. If this field is not specified, the original value is retained. If an empty string is specified, the description is cleared. The description cannot exceed 1,024 bytes in length and must not contain 4-byte characters such as emojis.
   * 
   * @example
   * Environment agent in the production network
   */
  description?: string;
  /**
   * @remarks
   * The new name of the environment agent. If this field is not specified, the original value is retained. If this field is specified, it cannot be empty or contain only whitespace characters, cannot exceed 256 bytes in length, and must not contain 4-byte characters such as emojis.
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

