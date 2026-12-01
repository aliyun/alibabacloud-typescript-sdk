// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWaypointRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data plane cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * ce3c25e247da24f3aab9b7edfae83****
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
   * 91
   */
  HPATargetCPU?: number;
  /**
   * @remarks
   * The target memory usage for HPA.
   * 
   * @example
   * 89
   */
  HPATargetMemory?: number;
  /**
   * @remarks
   * The CPU resource limit for the Waypoint pod.
   * 
   * @example
   * 2000m
   */
  limitCPU?: string;
  /**
   * @remarks
   * The memory resource limit for the Waypoint pod.
   * 
   * @example
   * 1024Mi
   */
  limitMemory?: string;
  /**
   * @remarks
   * The name of the Waypoint.
   * 
   * This parameter is required.
   * 
   * @example
   * bookinfo-reviews
   */
  name?: string;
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
   * Specifies whether to preferentially schedule pods to Elastic Container Instance (ECI) nodes.
   * 
   * @example
   * false
   */
  preferECI?: boolean;
  /**
   * @remarks
   * The number of replicas for the Waypoint pod.
   * 
   * @example
   * 1
   */
  replicas?: number;
  /**
   * @remarks
   * The CPU resources requested by the Waypoint pod.
   * 
   * @example
   * 100m
   */
  requestCPU?: string;
  /**
   * @remarks
   * The memory resources requested by the Waypoint pod.
   * 
   * @example
   * 128Mi
   */
  requestMemory?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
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
      name: 'Name',
      namespace: 'Namespace',
      preferECI: 'PreferECI',
      replicas: 'Replicas',
      requestCPU: 'RequestCPU',
      requestMemory: 'RequestMemory',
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
      name: 'string',
      namespace: 'string',
      preferECI: 'boolean',
      replicas: 'number',
      requestCPU: 'string',
      requestMemory: 'string',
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

