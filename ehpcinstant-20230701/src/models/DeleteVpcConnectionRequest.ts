// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteVpcConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The network connectivity ID.
   * 
   * @example
   * vc-xxx
   */
  vpcConnectionId?: string;
  static names(): { [key: string]: string } {
    return {
      vpcConnectionId: 'VpcConnectionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpcConnectionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

