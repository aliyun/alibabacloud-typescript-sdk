// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableBruteForceRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address blocked for brute-force attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * 8.210.XX.XX
   */
  blockIp?: string;
  /**
   * @remarks
   * The direction of the IP address blocked by the blocking policy against brute-force attacks for the server. Valid values:
   * - **in**: inbound
   * - **out**: outbound
   * 
   * @example
   * in
   */
  bound?: string;
  /**
   * @remarks
   * The ID of the IP blocking record for brute-force attacks.
   * > Call the [DescribeBruteForceRecords](~~DescribeBruteForceRecords~~) operation to obtain this parameter.
   * 
   * @example
   * 114166XX
   */
  id?: number;
  /**
   * @remarks
   * The port number.
   */
  port?: string;
  /**
   * @remarks
   * The ID of the member account in the Resource Directory (Alibaba Cloud account).
   * > Call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * This parameter is required.
   * 
   * @example
   * cbb9aa80-a8d1-443c-9ff0-2c36cd39****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      blockIp: 'BlockIp',
      bound: 'Bound',
      id: 'Id',
      port: 'Port',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockIp: 'string',
      bound: 'string',
      id: 'number',
      port: 'string',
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

