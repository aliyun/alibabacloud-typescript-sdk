// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobAgentServiceEnvVar extends $dara.Model {
  /**
   * @remarks
   * 环境变量名，非空且在列表内唯一
   * 
   * This parameter is required.
   * 
   * @example
   * E2B_DOMAIN
   */
  name?: string;
  /**
   * @remarks
   * 环境变量值
   * 
   * @example
   * example.com
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

