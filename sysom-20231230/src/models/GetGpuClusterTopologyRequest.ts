// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGpuClusterTopologyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the channel. This parameter is used to view the collective communication topology for a specified channel ID under a communication group, such as the tree or ring communication topology among ranks within a communication group. This parameter must be used together with communication_id and topo_type. ⚠️ You can use the channel filter parameter in the GetGpuClusterArgsOptions operation to obtain the list of channel IDs under a specified communication ID.
   * 
   * @example
   * communicationId =0x412523235123
   * channelId=1
   * topoType=ring
   */
  channelId?: string;
  /**
   * @remarks
   * The name of the cluster. You can select a cluster from the cluster list obtained by calling the GetListGpuCluster operation.
   * 
   * This parameter is required.
   * 
   * @example
   * "cluster1"
   */
  clusterId?: string;
  /**
   * @remarks
   * The ID of the communication group. This parameter is used to view the collective communication topology, such as the tree or ring communication topology among ranks within a specific communication group. This parameter must be used together with channel_id and topo_type. ⚠️ You can call the GetGpuClusterArgsOptions operation with the communication filter type to obtain the list of communication IDs.
   * 
   * @example
   * communicationId =0x412523235123
   * channelId=1
   * topoType=ring
   */
  communicationId?: string;
  /**
   * @remarks
   * The list of instances for which to query GPU topology information.
   * 
   * @example
   * ["instance1", "instance2","instance3"]
   */
  instanceIdList?: any;
  /**
   * @remarks
   * The list of pods for which to query GPU topology information.
   * 
   * @example
   * ["pod1", "pod2","pod3"]
   */
  podList?: any;
  /**
   * @remarks
   * The timestamp for the query. Default value: the current time. The timestamp must be accurate to seconds.
   * 
   * @example
   * 1709740800
   */
  startTime?: string;
  /**
   * @remarks
   * The list of tasks for which to query GPU topology information.
   * 
   * @example
   * ["task1", "task2"]
   */
  taskIdList?: any;
  /**
   * @remarks
   * The type of the topology. This parameter is used to view the collective communication topology for a specified topology type under a communication group and channel ID, such as the tree or ring communication topology among ranks within a communication group. This parameter must be used together with communication_id and channel_id. ⚠️ You can use the topoType filter parameter in the GetGpuClusterArgsOptions operation to obtain the list of topology types for a specified communication ID and channel ID.
   * 
   * @example
   * communicationId =0x412523235123
   * channelId=1
   * topoType=ring
   */
  topoType?: string;
  static names(): { [key: string]: string } {
    return {
      channelId: 'channelId',
      clusterId: 'clusterId',
      communicationId: 'communicationId',
      instanceIdList: 'instanceIdList',
      podList: 'podList',
      startTime: 'startTime',
      taskIdList: 'taskIdList',
      topoType: 'topoType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelId: 'string',
      clusterId: 'string',
      communicationId: 'string',
      instanceIdList: 'any',
      podList: 'any',
      startTime: 'string',
      taskIdList: 'any',
      topoType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

