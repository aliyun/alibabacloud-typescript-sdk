// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class JuiceFsMountConfig extends $dara.Model {
  /**
   * @remarks
   * The additional JuiceFS mount parameters.
   */
  args?: string[];
  /**
   * @remarks
   * The directory mounted to the function.
   * 
   * @example
   * /mnt/dir
   */
  mountDir?: string;
  /**
   * @remarks
   * The JuiceFS remote directory.
   * 
   * @example
   * /share
   */
  remoteDir?: string;
  /**
   * @remarks
   * The token information.
   * 
   * @example
   * example-juicefs-token
   */
  token?: string;
  /**
   * @remarks
   * The JuiceFS name.
   * 
   * @example
   * my-juicefs
   */
  volumeName?: string;
  static names(): { [key: string]: string } {
    return {
      args: 'args',
      mountDir: 'mountDir',
      remoteDir: 'remoteDir',
      token: 'token',
      volumeName: 'volumeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      args: { 'type': 'array', 'itemType': 'string' },
      mountDir: 'string',
      remoteDir: 'string',
      token: 'string',
      volumeName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.args)) {
      $dara.Model.validateArray(this.args);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

