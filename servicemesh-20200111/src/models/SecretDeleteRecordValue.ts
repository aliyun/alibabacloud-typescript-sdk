// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SecretDeleteRecordValue extends $dara.Model {
  /**
   * @remarks
   * The status of the key deletion. Valid values:
   * 
   * - `success`: The key was deleted.
   * 
   * - `fail`: The deletion failed.
   * 
   * @example
   * success
   */
  state?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * BD65C0AD-D3C6-48D3-8D93-38D2015C****
   */
  clusterId?: string;
  /**
   * @remarks
   * The error message that is returned if an error occurs. This parameter is empty if the operation is successful.
   * 
   * @example
   * timeout
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      state: 'State',
      clusterId: 'ClusterId',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      state: 'string',
      clusterId: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

