// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddVpcHoneyPotRequest extends $dara.Model {
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the VPC where the cloud honeypot is created.
   * > You can call the [DescribeVpcList](~~DescribeVpcList~~) operation to obtain the VPC ID from the InstanceId response parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-p0w5fgkfsl5a6791q****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

