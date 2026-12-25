// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStorageBundleRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * The ID of the gateway cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * sb-0007y2889yyxkuqov***
   */
  storageBundleId?: string;
  static names(): { [key: string]: string } {
    return {
      securityToken: 'SecurityToken',
      storageBundleId: 'StorageBundleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityToken: 'string',
      storageBundleId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

