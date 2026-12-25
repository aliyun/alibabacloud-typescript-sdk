// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAttestorRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the attester.
   * 
   * This parameter is required. If it is not provided, the service returns InvalidParam (HTTP 400) with the error message The parameter Name should not be empty.
   * 
   * @example
   * attestor
   */
  name?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 221.214.XXX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

