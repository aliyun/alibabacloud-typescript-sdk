// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInterceptionRuleRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * This parameter must be from an ACK cluster. You can query existing clusters by calling the DescribeClustersV1 operation of Container Service, or create a cluster by calling the CreateCluster operation, and then call the DescribeGroupedContainerInstances operation of Security Center to obtain the ID of the managed cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * c35xxxa416
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * sas-test-cnnf
   */
  clusterName?: string;
  /**
   * @remarks
   * The list of destination objects. The included metric descriptions are as follows:
   * 
   * - targetId: the ID of the destination object. You can invoke the [ListInterceptionTargetPage](~~ListInterceptionTargetPage~~) operation to obtain this parameter.
   * - ports: the list of destination port ranges.
   * 
   * The value of this parameter is a JSON array character string.
   * 
   * @example
   * [
   *       {
   *             "targetId": 600036,
   *             "ports": [
   *                   "1/65535"
   *             ]
   *       }
   * ]
   */
  dstTargetList?: { [key: string]: any };
  /**
   * @remarks
   * The interception mode. Valid values:
   * - **1**: Block mode.
   * - **2**: Alert mode.
   * - **3**: Allow mode.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  interceptType?: number;
  /**
   * @remarks
   * The priority of the rule. Valid values: 1 to 1000. A smaller value indicates a higher priority.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  orderIndex?: number;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * test-rule-1
   */
  ruleName?: string;
  /**
   * @remarks
   * Specifies whether to enable the rule. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  ruleSwitch?: number;
  /**
   * @remarks
   * The type of the rule. Valid values:
   * - customize: custom rule.
   * 
   * @example
   * customize
   */
  ruleType?: string;
  /**
   * @remarks
   * The source object. The included metric descriptions are as follows:
   * 
   * - targetId: the ID of the source object. You can invoke the [ListInterceptionTargetPage](~~ListInterceptionTargetPage~~) operation to obtain this parameter.
   * 
   * @example
   * {"targetId":301940}
   */
  srcTarget?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      dstTargetList: 'DstTargetList',
      interceptType: 'InterceptType',
      orderIndex: 'OrderIndex',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleName: 'RuleName',
      ruleSwitch: 'RuleSwitch',
      ruleType: 'RuleType',
      srcTarget: 'SrcTarget',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      dstTargetList: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      interceptType: 'number',
      orderIndex: 'number',
      resourceDirectoryAccountId: 'number',
      ruleName: 'string',
      ruleSwitch: 'number',
      ruleType: 'string',
      srcTarget: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.dstTargetList) {
      $dara.Model.validateMap(this.dstTargetList);
    }
    if(this.srcTarget) {
      $dara.Model.validateMap(this.srcTarget);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

