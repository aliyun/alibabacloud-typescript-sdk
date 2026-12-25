// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadGatewayProgramRequest extends $dara.Model {
  /**
   * @remarks
   * The DG version.
   * 
   * @example
   * 3.0
   */
  dgVersion?: string;
  /**
   * @remarks
   * The operating system of the user.
   * 
   * @example
   * LINUX
   */
  userOS?: string;
  static names(): { [key: string]: string } {
    return {
      dgVersion: 'DgVersion',
      userOS: 'UserOS',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dgVersion: 'string',
      userOS: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

