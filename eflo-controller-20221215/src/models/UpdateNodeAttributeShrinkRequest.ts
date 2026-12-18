// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNodeAttributeShrinkRequest extends $dara.Model {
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
  networkOptionsShrink?: string;
  /**
   * @remarks
   * The list of node IDs. The nodes must be Lingjun nodes in the running state. You can call the ListClusterNodes operation to query the nodes. You can specify a maximum of 500 nodes at a time.
   * 
   * This parameter is required.
   * 
   * @example
   * ["e01-cn-067da4ca9c2"]
   */
  nodeIdsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      ignoreFailedNodeTasks: 'IgnoreFailedNodeTasks',
      keyPairName: 'KeyPairName',
      loginPassword: 'LoginPassword',
      networkOptionsShrink: 'NetworkOptions',
      nodeIdsShrink: 'NodeIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ignoreFailedNodeTasks: 'boolean',
      keyPairName: 'string',
      loginPassword: 'string',
      networkOptionsShrink: 'string',
      nodeIdsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

