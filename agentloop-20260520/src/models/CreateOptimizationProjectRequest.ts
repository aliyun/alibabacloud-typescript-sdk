// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOptimizationProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The project configuration. trajectoryFilter is the trajectory filter object, and automation switches take effect independently.
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The description of the optimization project. The maximum length is 256 characters. NUL characters are not allowed.
   * 
   * @example
   * Improve issue troubleshooting and response accuracy
   */
  description?: string;
  /**
   * @remarks
   * The display name of the optimization project. The length is 1 to 128 single-line characters after leading and trailing whitespaces are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * DingTalk Q&A optimization
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the optimization project. The length is 3 to 28 characters after leading and trailing whitespaces are removed. It can contain lowercase letters, digits, hyphens, and underscores, and must start and end with a lowercase letter or a digit.
   * 
   * This parameter is required.
   * 
   * @example
   * dingtalk-qa
   */
  projectName?: string;
  /**
   * @remarks
   * The idempotency token. Use the same value for retries of the same request. The maximum length is 256 UTF-8 bytes after leading and trailing whitespaces are removed. The gateway also accepts values passed in the JSON request body by legacy clients. If the value is passed in both places, the values must be identical.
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
      projectName: 'projectName',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      description: 'string',
      displayName: 'string',
      projectName: 'string',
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

