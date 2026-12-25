// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayFileSharesRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the file sharing. If this field is empty, the configuration information of all file sharing on the gateway is enumerated.
   * 
   * @example
   * NFSd-million
   */
  indexId?: string;
  /**
   * @remarks
   * Specifies whether the Refresh Cache is forcibly executed. Default value: false.
   * 
   * @example
   * true
   */
  refresh?: boolean;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      refresh: 'Refresh',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      indexId: 'string',
      refresh: 'boolean',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

