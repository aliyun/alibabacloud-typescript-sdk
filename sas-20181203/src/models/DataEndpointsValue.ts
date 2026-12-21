// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataEndpointsValue extends $dara.Model {
  /**
   * @remarks
   * The shared public network access endpoint domain name, which is used to call the service API of the management center over the Internet.
   * 
   * @example
   * tds.cn-hangzhou.aliyuncs.com
   */
  shareEndpoint?: string;
  /**
   * @remarks
   * The VPC internal network access endpoint domain name, which is used to call the service API of the management center from the VPC internal network. This endpoint is paired with the ShareEndpoint.
   * 
   * @example
   * vpc-endpoint.example.com
   */
  vpcEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      shareEndpoint: 'ShareEndpoint',
      vpcEndpoint: 'VpcEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      shareEndpoint: 'string',
      vpcEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

