// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateNetTestTaskShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * i119982311660892626523
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * Eflo-YJ-Test-Cluster
   */
  clusterName?: string;
  /**
   * @remarks
   * The communication test configurations. This field is required when the network test type is communication library testing.
   */
  commTestShrink?: string;
  /**
   * @remarks
   * The delay test configurations. This field is required when the network test type is latency testing.
   */
  delayTestShrink?: string;
  /**
   * @remarks
   * The network test type. Examples: DelayTest for latency testing, TrafficTest for traffic testing, and CommTest for communication library testing.
   * 
   * @example
   * DelayTest
   */
  netTestType?: string;
  /**
   * @remarks
   * The network mode. This parameter is required. If you do not specify this parameter, the API returns a 400 error and prompts that the field is missing (NetworkMode field required).
   * 
   * @example
   * 2
   */
  networkMode?: string;
  /**
   * @remarks
   * The test port number. This parameter is required. If you do not specify this parameter, the API returns a 400 error and prompts that the field is missing (Port field required).
   * 
   * @example
   * 23604
   */
  port?: string;
  /**
   * @remarks
   * The traffic test configurations. If the traffic model TrafficModel is Fullmesh, leave this field empty.
   */
  trafficTestShrink?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      commTestShrink: 'CommTest',
      delayTestShrink: 'DelayTest',
      netTestType: 'NetTestType',
      networkMode: 'NetworkMode',
      port: 'Port',
      trafficTestShrink: 'TrafficTest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      commTestShrink: 'string',
      delayTestShrink: 'string',
      netTestType: 'string',
      networkMode: 'string',
      port: 'string',
      trafficTestShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

