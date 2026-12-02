// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRcsSignMenuByVersionRequest extends $dara.Model {
  /**
   * @remarks
   * The menu version.
   * 
   * > You can only query the most recently submitted version, as well as versions that are partially or fully effective.
   * 
   * This parameter is required.
   * 
   * @example
   * RCS_MENU_123410123
   */
  rcsMenuVersion?: string;
  /**
   * @remarks
   * The name of the text message signature.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      rcsMenuVersion: 'RcsMenuVersion',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rcsMenuVersion: 'string',
      signName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

