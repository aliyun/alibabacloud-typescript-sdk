// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteBinarySecurityPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the binary policy.
   * 
   * This parameter is required. If this parameter is not specified, the service returns InvalidParam (HTTP 400) with the error message The parameter Name should not be empty.
   * 
   * @example
   * policy-auto-bfu7pm
   */
  name?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource directory folder. This is an Alibaba Cloud account.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
   * 42.120.XXX.XXX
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

