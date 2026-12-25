// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayBlockVolumesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000dt67z4ijngqvh***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The index ID. If this parameter is left empty, the configurations of all iSCSI gateway volumes on the gateway are enumerated.
   * 
   * @example
   * alex-or2020010816***
   */
  indexId?: string;
  /**
   * @remarks
   * Specifies whether to forcibly refresh the cache. Valid values:
   * 
   * - true (default): yes.
   * - false: no.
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

