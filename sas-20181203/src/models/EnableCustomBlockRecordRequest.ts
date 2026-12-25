// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableCustomBlockRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address blocked to prevent brute-force attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * 43.248.XX.XX
   */
  blockIp?: string;
  /**
   * @remarks
   * The direction of the blocked IP address in the server brute-force attacks blocking policy. Valid values:
   * - **in**: Inbound.
   * - **out**: Outbound.
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  bound?: string;
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      blockIp: 'BlockIp',
      bound: 'Bound',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockIp: 'string',
      bound: 'string',
      resourceDirectoryAccountId: 'number',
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

