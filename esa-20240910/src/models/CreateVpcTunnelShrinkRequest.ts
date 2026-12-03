// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVpcTunnelShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The description. The description can be up to 512 characters in length.
   * 
   * @example
   * Office VPC back-to-origin tunnel
   */
  description?: string;
  /**
   * @remarks
   * The name of the VPC tunnel. The name must be 1 to 128 characters in length, start with a letter, and contain only letters, digits, underscores, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * my-vpc-tunnel
   */
  name?: string;
  /**
   * @remarks
   * The list of tunnel routes. You can specify 1 to 20 routes.
   * 
   * This parameter is required.
   */
  routesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      routesShrink: 'Routes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      routesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

