// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteNetworkPeerConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the network peering connection to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * pcc-5rr19av7tkpgi9os52ag1****
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

