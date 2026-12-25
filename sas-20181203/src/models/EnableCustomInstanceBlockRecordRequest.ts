// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableCustomInstanceBlockRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address for which to enable protection against brute-force attacks on the server.
   * 
   * This parameter is required.
   * 
   * @example
   * 192.168.xx.xx
   */
  blockIp?: string;
  /**
   * @remarks
   * The direction of the IP address blocked by the blocking policy for brute-force attacks on the server. Valid values:
   * - **in**: Inbound.
   * - **out**: Outbound.
   * 
   * @example
   * in
   */
  bound?: string;
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * This parameter is required.
   * 
   * @example
   * 50d213b4-3a35-427a-b8a5-04b0c7e1****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      blockIp: 'BlockIp',
      bound: 'Bound',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockIp: 'string',
      bound: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

