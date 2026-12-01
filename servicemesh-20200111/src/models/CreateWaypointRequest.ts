// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWaypointRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data plane cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  clusterId?: string;
  /**
   * @remarks
   * Specifies whether to enable Horizontal Pod Autoscaling (HPA).
   * 
   * @example
   * false
   */
  HPAEnabled?: boolean;
  /**
   * @remarks
   * The maximum number of replicas for HPA.
   * 
   * @example
   * 4
   */
  HPAMaxReplicas?: number;
  /**
   * @remarks
   * The minimum number of replicas for HPA.
   * 
   * @example
   * 2
   */
  HPAMinReplicas?: number;
  /**
   * @remarks
   * The target CPU utilization for HPA.
   * 
   * @example
   * 93
   */
  HPATargetCPU?: number;
  /**
   * @remarks
   * The target memory usage for HPA.
   * 
   * @example
   * 91
   */
  HPATargetMemory?: number;
  /**
   * @remarks
   * The CPU limit for the waypoint pod.
   * 
   * @example
   * 2000m
   */
  limitCPU?: string;
  /**
   * @remarks
   * The memory limit for the waypoint pod.
   * 
   * @example
   * 1024Mi
   */
  limitMemory?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * Specifies whether to preferentially schedule the waypoint to Elastic Container Instance (ECI) nodes.
   * 
   * @example
   * false
   */
  preferECI?: boolean;
  /**
   * @remarks
   * The number of replicas for the waypoint pod.
   * 
   * @example
   * 1
   */
  replicas?: number;
  /**
   * @remarks
   * The CPU resources requested for the waypoint pod.
   * 
   * @example
   * 100m
   */
  requestCPU?: string;
  /**
   * @remarks
   * The memory resources requested for the waypoint pod.
   * 
   * @example
   * 128Mi
   */
  requestMemory?: string;
  /**
   * @remarks
   * The service account for the waypoint. If this parameter is empty, the waypoint applies to the entire namespace.
   * 
   * @example
   * bookinfo-productpage
   */
  serviceAccount?: string;
  /**
   * @remarks
   * The ID of the Service Mesh (ASM) instance.
   * 
   * This parameter is required.
   * 
   * @example
   * ce134b0727aa2492db69f6c3880e****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      HPAEnabled: 'HPAEnabled',
      HPAMaxReplicas: 'HPAMaxReplicas',
      HPAMinReplicas: 'HPAMinReplicas',
      HPATargetCPU: 'HPATargetCPU',
      HPATargetMemory: 'HPATargetMemory',
      limitCPU: 'LimitCPU',
      limitMemory: 'LimitMemory',
      namespace: 'Namespace',
      preferECI: 'PreferECI',
      replicas: 'Replicas',
      requestCPU: 'RequestCPU',
      requestMemory: 'RequestMemory',
      serviceAccount: 'ServiceAccount',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      HPAEnabled: 'boolean',
      HPAMaxReplicas: 'number',
      HPAMinReplicas: 'number',
      HPATargetCPU: 'number',
      HPATargetMemory: 'number',
      limitCPU: 'string',
      limitMemory: 'string',
      namespace: 'string',
      preferECI: 'boolean',
      replicas: 'number',
      requestCPU: 'string',
      requestMemory: 'string',
      serviceAccount: 'string',
      serviceMeshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

