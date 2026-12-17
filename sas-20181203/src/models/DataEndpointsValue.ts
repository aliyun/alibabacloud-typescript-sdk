// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataEndpointsValue extends $dara.Model {
  /**
   * @example
   * tds.cn-hangzhou.aliyuncs.com
   */
  shareEndpoint?: string;
  /**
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

