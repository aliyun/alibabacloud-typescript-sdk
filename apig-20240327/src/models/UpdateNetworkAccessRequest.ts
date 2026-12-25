// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNetworkAccessRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the unmanaged security group required when adding a private network endpoint. The security group must belong to the original user VPC. The security group is not changed for other directions. For explicit retries, use the original operation parameters.
   * 
   * @example
   * sg-bp1abc1234567890****
   */
  endpointSecurityGroupId?: string;
  /**
   * @remarks
   * The ID of the original operation for explicit retry. The ID must match the current incomplete operation or the most recently completed operation that What to do next does not override. The target and security group parameters must be consistent. An old ID with an override returns a conflict.
   * 
   * @example
   * b6324124-9abd-4166-845a-332e7730a141
   */
  expectedOperationId?: string;
  /**
   * @remarks
   * The expected network access type after the change. For example, if you add public network access to a private network gateway, set this parameter to private&pubnet. If you remove private network access from a gateway that supports both public and private network access, set this parameter to pubnet.
   * 
   * This parameter is required.
   * 
   * @example
   * private&pubnet
   */
  networkAccessType?: string;
  static names(): { [key: string]: string } {
    return {
      endpointSecurityGroupId: 'endpointSecurityGroupId',
      expectedOperationId: 'expectedOperationId',
      networkAccessType: 'networkAccessType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointSecurityGroupId: 'string',
      expectedOperationId: 'string',
      networkAccessType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

