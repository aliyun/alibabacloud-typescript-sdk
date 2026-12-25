// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExpandGatewayFileShareRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * gw-000eg44nmxbsfwbv****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the share. You can call the DescribeGatewayFileShares operation to query the share ID.
   * 
   * @example
   * SMBpapcn
   */
  indexId?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      indexId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

