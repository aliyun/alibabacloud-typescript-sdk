// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableBruteForceRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address blocked to prevent brute-force attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * 61.155.XX.XX
   */
  blockIp?: string;
  /**
   * @remarks
   * The direction of the IP address blocked by the brute-force attacks blocking policy for the server. Valid values:
   * - **in**: Inbound.
   * - **out**: Outbound.
   * 
   * @example
   * in
   */
  bound?: string;
  /**
   * @remarks
   * The ID of the blocking record for brute-force attacks to be enabled.
   * > This parameter must be the ID of a system-generated blocking record returned by [DescribeBruteForceRecords](~~DescribeBruteForceRecords~~) and does not apply to custom blocking records returned by [DescribeCustomBlockRecords](~~DescribeCustomBlockRecords~~). For custom blocking records, use the [EnableCustomBlockRecord](~~EnableCustomBlockRecord~~) operation.
   * 
   * @example
   * 116602XX
   */
  id?: number;
  /**
   * @remarks
   * The port number.
   * 
   * @example
   * 22/22
   */
  port?: string;
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The UUID of the server to which the brute-force attacks prevention rule applies.
   * 
   * This parameter is required.
   * 
   * @example
   * 71046acb-8bff-4c3b-9163-24deb007****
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

