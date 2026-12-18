// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNodeAttributeRequestNetworkOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable jumbo frames for the nodes. Valid values:
   * - false: disables jumbo frames.
   * - true: enables jumbo frames.
   * If the instance type supports jumbo frames, you can choose whether to enable them. If jumbo frames are enabled, the maximum transmission unit (MTU) of all elastic network interfaces (ENIs) on the node, including the primary ENI and secondary ENIs, is set to 8500. If jumbo frames are disabled, the MTU of all ENIs on the node is set to 1500.
   * If the instance type does not support jumbo frames, the request is rejected and a 400 InvalidParameter error is returned regardless of whether you set this parameter to true or false.
   * You can call the ListMachineNetworkInfo operation to check whether the instance type supports jumbo frames.
   * 
   * Note: After you modify the jumbo frame configurations, the MTU of newly attached ENIs on the node takes effect based on the latest configurations. For nodes on which eRDMA is disabled, the modifications take effect immediately. For nodes on which eRDMA is enabled, you must run the following dhclient command to update the MTU of the primary ENI, or restart the system for the modifications to take effect:
   * sudo dhclient -r eth0 && sudo dhclient eth0.
   * 
   * @example
   * true
   */
  enableJumboFrame?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableJumboFrame: 'EnableJumboFrame',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableJumboFrame: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateNodeAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to ignore the nodes that fail to be modified. Valid values:
   * - true: ignores the failed nodes. The task is considered successful as long as at least one node is modified.
   * - false: does not ignore the failed nodes. The task fails if any node fails to be modified.
   * Default value: false. Failed nodes remain in the operating state and require manual intervention.
   * 
   * @example
   * false
   */
  ignoreFailedNodeTasks?: boolean;
  /**
   * @remarks
   * The name of the key pair. A non-empty string replaces the key pair bound to the nodes. An empty string ("") unbinds the key pair from the nodes. If you do not specify this parameter, the current key pair bound to the nodes is not modified.
   * 
   * @example
   * test-keypair
   */
  keyPairName?: string;
  /**
   * @remarks
   * The logon password of the nodes. A non-empty string specifies a new password for the nodes. An empty string ("") clears the password of the nodes. If you do not specify this parameter, the current password of the nodes is not modified.
   * 
   * @example
   * Demo****123!
   */
  loginPassword?: string;
  /**
   * @remarks
   * The network configurations of the nodes. If you do not specify this parameter, the current network configurations of the nodes are not modified.
   */
  networkOptions?: UpdateNodeAttributeRequestNetworkOptions;
  /**
   * @remarks
   * The list of node IDs. The nodes must be Lingjun nodes in the running state. You can call the ListClusterNodes operation to query the nodes. You can specify a maximum of 500 nodes at a time.
   * 
   * This parameter is required.
   * 
   * @example
   * ["e01-cn-067da4ca9c2"]
   */
  nodeIds?: string[];
  static names(): { [key: string]: string } {
    return {
      ignoreFailedNodeTasks: 'IgnoreFailedNodeTasks',
      keyPairName: 'KeyPairName',
      loginPassword: 'LoginPassword',
      networkOptions: 'NetworkOptions',
      nodeIds: 'NodeIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ignoreFailedNodeTasks: 'boolean',
      keyPairName: 'string',
      loginPassword: 'string',
      networkOptions: UpdateNodeAttributeRequestNetworkOptions,
      nodeIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.networkOptions && typeof (this.networkOptions as any).validate === 'function') {
      (this.networkOptions as any).validate();
    }
    if(Array.isArray(this.nodeIds)) {
      $dara.Model.validateArray(this.nodeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

