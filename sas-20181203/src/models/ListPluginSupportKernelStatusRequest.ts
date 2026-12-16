// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPluginSupportKernelStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The kernel version of the operating system.
   * 
   * @example
   * 4.18.0-553.34.1.el8_10.x86_64
   */
  kernel?: string;
  /**
   * @remarks
   * The operating system.
   * 
   * @example
   * rocky_linux
   */
  os?: string;
  static names(): { [key: string]: string } {
    return {
      kernel: 'Kernel',
      os: 'Os',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kernel: 'string',
      os: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

