// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateOptimizationProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The project configuration. trajectoryFilter is the trajectory filtering object, and the automation switch takes effect independently.
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The description can be up to 256 characters in length and cannot contain NUL characters. Pass an empty string to clear the description.
   * 
   * @example
   * Improve issue troubleshooting and answer accuracy
   */
  description?: string;
  /**
   * @remarks
   * The display name must be 1 to 128 single-line characters in length after leading and trailing whitespaces are removed.
   * 
   * @example
   * DingTalk Q&A optimization
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies the idempotency token used for request retries. The maximum length is 256 UTF-8 bytes after leading and trailing whitespaces are removed. The gateway also accepts values passed in the JSON request body by legacy clients. If the value is passed in both places, the values must be identical.
   * 
   * @example
   * a1b2c3d4-1234-5678-90ab-cdef12345678
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      description: 'description',
      displayName: 'displayName',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      description: 'string',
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

