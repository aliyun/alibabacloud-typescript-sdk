// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyVpcHoneyPotRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the action to perform on the cloud honeypot instance. Valid values:
   * 
   * - **disable**: Suspends the instance.
   * - **enable**: Starts the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * disable
   */
  honeyPotAction?: string;
  /**
   * @remarks
   * The VPC ID of the cloud honeypot instance to take effect.
   * 
   * > You can call the [DescribeVpcHoneyPotList](~~DescribeVpcHoneyPotList~~) operation to obtain the VPC ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-d7o009q63fqy21r8u****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      honeyPotAction: 'HoneyPotAction',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeyPotAction: 'string',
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

