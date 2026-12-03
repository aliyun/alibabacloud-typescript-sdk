// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddIpfilterRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address, IP address range, or CIDR block.
   * 
   * This parameter is required.
   * 
   * @example
   * Single IP: xxx.xxx.xxx.xxx
   * IP range: xxx.xxx.xxx.xxx-xxx.xxx.xxx.xxx
   * CIDR: xxx.xxx.xxx.xxx/xxx
   */
  ipAddress?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      ipAddress: 'IpAddress',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipAddress: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

