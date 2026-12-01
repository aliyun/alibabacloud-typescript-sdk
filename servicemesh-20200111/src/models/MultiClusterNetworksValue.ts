// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultiClusterNetworksValue extends $dara.Model {
  /**
   * @remarks
   * The name of the network partition.
   * 
   * @example
   * network1
   */
  network?: string;
  /**
   * @remarks
   * Specifies whether to enable the east-west gateway for the cluster.
   * 
   * - true: The east-west gateway is enabled.
   * - false: The east-west gateway is disabled.
   * 
   * @example
   * true
   */
  enableGateway?: boolean;
  /**
   * @remarks
   * The custom endpoint of the east-west gateway. The value must be in the \`ip:port\` format.
   * 
   * @example
   * 8.16x.1x.1x:15443
   */
  customGatewayAddress?: string;
  /**
   * @remarks
   * The name of the east-west gateway that provides cross-cluster access.
   * 
   * @example
   * asm-cross-network-ccb37ff104***
   */
  gatewayName?: string;
  static names(): { [key: string]: string } {
    return {
      network: 'Network',
      enableGateway: 'EnableGateway',
      customGatewayAddress: 'CustomGatewayAddress',
      gatewayName: 'GatewayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      network: 'string',
      enableGateway: 'boolean',
      customGatewayAddress: 'string',
      gatewayName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

