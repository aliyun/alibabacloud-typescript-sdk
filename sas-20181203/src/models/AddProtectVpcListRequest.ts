// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddProtectVpcListRequest extends $dara.Model {
  /**
   * @remarks
   * The list of VPC-connected instance IDs to add.
   * > Call the [DescribeVpcList](~~DescribeVpcList~~) operation to obtain this parameter.
   * 
   * @example
   * ["vpc-bp1vnpgotyzay6p5i****","vpc-bp1vnpgotyzay6p5i****"]
   */
  addVpcInstanceIdList?: string;
  /**
   * @remarks
   * The list of VPC-connected instance IDs to delete.
   * > Call the [DescribeVpcList](~~DescribeVpcList~~) operation to obtain this parameter.
   * 
   * @example
   * ["vpc-bp1vnpgotyzay6p5i****","vpc-bp1vnpgotyzay6p5i****"]
   */
  delVpcInstanceIdList?: string;
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * > Call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      addVpcInstanceIdList: 'AddVpcInstanceIdList',
      delVpcInstanceIdList: 'DelVpcInstanceIdList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addVpcInstanceIdList: 'string',
      delVpcInstanceIdList: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

