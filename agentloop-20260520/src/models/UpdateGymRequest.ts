// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGymRequest extends $dara.Model {
  /**
   * @remarks
   * The type-specific extended configuration. The configuration is merged by explicit subfields.
   * 
   * @example
   * {}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The description of the gym. The description can be up to 512 characters in length.
   * 
   * @example
   * Linux gym for the Q&A bot
   */
  description?: string;
  /**
   * @remarks
   * The desired O&M state. Valid values: active, draining, and disabled.
   * 
   * @example
   * draining
   */
  desiredState?: string;
  /**
   * @remarks
   * The display name of the gym. The name must be 1 to 128 characters in length.
   * 
   * @example
   * Q&A bot gym
   */
  displayName?: string;
  /**
   * @remarks
   * The optional idempotency token. The token can contain up to 64 ASCII characters.
   * 
   * @example
   * gym-request-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      description: 'description',
      desiredState: 'desiredState',
      displayName: 'displayName',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      description: 'string',
      desiredState: 'string',
      displayName: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

