// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestartLogstashRequest extends $dara.Model {
  /**
   * @remarks
   * The concurrency of forced restarts. This parameter is not required for blue-green restarts because forced restarts are not supported.
   * 
   * @example
   * 20
   */
  batchCount?: number;
  /**
   * @remarks
   * Specifies whether to perform a blue-green restart. Default value: false.
   * 
   * @example
   * false
   */
  blueGreenDep?: boolean;
  /**
   * @remarks
   * The role node types to be restarted. This parameter is not supported.
   */
  nodeTypes?: string[];
  /**
   * @remarks
   * The information about the nodes selected for restart.
   */
  nodes?: string[];
  /**
   * @remarks
   * The restart type. Valid values:
   * 
   * - instance: restarts the instance.
   * - nodeIp: restarts a node.
   * 
   * @example
   * instance
   */
  restartType?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF****
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to forcibly restart the instance. Valid values:
   * 
   * - true: Yes.
   * - false: No. This is the default value.
   * 
   * @example
   * true
   */
  force?: boolean;
  static names(): { [key: string]: string } {
    return {
      batchCount: 'batchCount',
      blueGreenDep: 'blueGreenDep',
      nodeTypes: 'nodeTypes',
      nodes: 'nodes',
      restartType: 'restartType',
      clientToken: 'clientToken',
      force: 'force',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchCount: 'number',
      blueGreenDep: 'boolean',
      nodeTypes: { 'type': 'array', 'itemType': 'string' },
      nodes: { 'type': 'array', 'itemType': 'string' },
      restartType: 'string',
      clientToken: 'string',
      force: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.nodeTypes)) {
      $dara.Model.validateArray(this.nodeTypes);
    }
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

