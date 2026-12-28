// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableCustomBlockRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address for preventing brute-force attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * 43.248.XX.XX
   */
  blockIp?: string;
  /**
   * @remarks
   * The direction in which IP addresses are blocked by the server brute-force attacks blocking policy. Valid values:
   * - **in**: inbound
   * - **out**: outbound
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  bound?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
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

