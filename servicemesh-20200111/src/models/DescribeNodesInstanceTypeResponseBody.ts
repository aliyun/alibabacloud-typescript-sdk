// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNodesInstanceTypeResponseBodyInstanceTypes extends $dara.Model {
  /**
   * @remarks
   * The key of the node label that supports MultiBuffer optimization. If you specify this parameter, MultiBuffer optimization is enabled only when a pod is scheduled to a node that has this label key and a label value that matches the \`Value\` parameter.
   * 
   * @example
   * feature.node.kubernetes.io/mb-feature-enable
   */
  key?: string;
  /**
   * @remarks
   * Indicates whether the MultiBuffer acceleration feature is supported. Valid values:
   * 
   * - `true`: The MultiBuffer acceleration feature is supported.
   * 
   * - `false`: The MultiBuffer acceleration feature is not supported.
   * 
   * @example
   * true
   */
  multiBufferEnabled?: boolean;
  /**
   * @remarks
   * The instance type of the node.
   * 
   * @example
   * ecs.g7.xlarge
   */
  nodeType?: string;
  /**
   * @remarks
   * The value of the node label that supports MultiBuffer optimization. If you specify this parameter, MultiBuffer optimization is enabled only when a pod is scheduled to a node that has the specified \`Key\` and a label value that matches this parameter.
   * 
   * @example
   * true
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      multiBufferEnabled: 'MultiBufferEnabled',
      nodeType: 'NodeType',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      multiBufferEnabled: 'boolean',
      nodeType: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNodesInstanceTypeResponseBody extends $dara.Model {
  /**
   * @remarks
   * A list of node type information.
   */
  instanceTypes?: DescribeNodesInstanceTypeResponseBodyInstanceTypes[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * BD65C0AD-D3C6-48D3-8D93-38D2015C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceTypes: 'InstanceTypes',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceTypes: { 'type': 'array', 'itemType': DescribeNodesInstanceTypeResponseBodyInstanceTypes },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

