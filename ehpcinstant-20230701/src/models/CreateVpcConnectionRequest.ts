// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVpcConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the network connectivity.
   * 
   * @example
   * connection1
   */
  description?: string;
  /**
   * @remarks
   * The name of the network connectivity.
   * 
   * @example
   * connection1
   */
  name?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-xxx
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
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

