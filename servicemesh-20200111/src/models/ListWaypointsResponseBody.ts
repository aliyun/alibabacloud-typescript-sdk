// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWaypointsResponseBodyWaypoints extends $dara.Model {
  /**
   * @remarks
   * Indicates whether Horizontal Pod Autoscaling (HPA) is enabled.
   * 
   * @example
   * false
   */
  HPAEnabled?: string;
  /**
   * @remarks
   * The maximum number of replicas for HPA.
   * 
   * @example
   * 4
   */
  HPAMaxReplicas?: string;
  /**
   * @remarks
   * The minimum number of replicas for HPA.
   * 
   * @example
   * 2
   */
  HPAMinReplicas?: string;
  /**
   * @remarks
   * The target CPU utilization for HPA.
   * 
   * @example
   * 93
   */
  HPATargetCPU?: string;
  /**
   * @remarks
   * The target memory usage for HPA.
   * 
   * @example
   * 91
   */
  HPATargetMemory?: string;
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
   * The name of the Gateway resource for the Waypoint. If the Waypoint applies to a service account, this value is the same as the service account name. If the Waypoint applies to a namespace, the name is `namespace`.
   * 
   * @example
   * namespace
   */
  name?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * Indicates whether the Waypoint is preferentially scheduled to Elastic Container Instance (ECI) nodes.
   * 
   * @example
   * false
   */
  preferECI?: string;
  /**
   * @remarks
   * The number of replicas for the Waypoint pod.
   * 
   * @example
   * 1
   */
  replicas?: string;
  /**
   * @remarks
   * The CPU resources requested for the Waypoint pod.
   * 
   * @example
   * 100m
   */
  requestCPU?: string;
  /**
   * @remarks
   * The memory resources requested for the Waypoint pod.
   * 
   * @example
   * 128Mi
   */
  requestMemory?: string;
  /**
   * @remarks
   * The service account for which the Waypoint is effective. If this parameter is empty, the Waypoint applies to the entire namespace.
   * 
   * @example
   * bookinfo-productpage
   */
  serviceAccount?: string;
  static names(): { [key: string]: string } {
    return {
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
      serviceAccount: 'ServiceAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      HPAEnabled: 'string',
      HPAMaxReplicas: 'string',
      HPAMinReplicas: 'string',
      HPATargetCPU: 'string',
      HPATargetMemory: 'string',
      limitCPU: 'string',
      limitMemory: 'string',
      name: 'string',
      namespace: 'string',
      preferECI: 'string',
      replicas: 'string',
      requestCPU: 'string',
      requestMemory: 'string',
      serviceAccount: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWaypointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * A Base64-encoded string. If this parameter is empty, all waypoints have been returned. If this parameter is not empty, include it in your next request to retrieve the next page of results.
   * 
   * @example
   * eyJ2IjoibWV0YS5rOHMuaW8vdjEiLCJydiI6MjY4Njc5Miwic3RhcnQiOiJkZWZhdWx0L2Jvb2tpbmZvLXByb2R1Y3RwYWdlXHUwMDAwIn0
   */
  continue?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * BD65C0AD-D3C6-48D3-8D93-38D2015C****
   */
  requestId?: string;
  /**
   * @remarks
   * A list of Waypoint configurations.
   */
  waypoints?: ListWaypointsResponseBodyWaypoints[];
  static names(): { [key: string]: string } {
    return {
      continue: 'Continue',
      requestId: 'RequestId',
      waypoints: 'Waypoints',
    };
  }

  static types(): { [key: string]: any } {
    return {
      continue: 'string',
      requestId: 'string',
      waypoints: { 'type': 'array', 'itemType': ListWaypointsResponseBodyWaypoints },
    };
  }

  validate() {
    if(Array.isArray(this.waypoints)) {
      $dara.Model.validateArray(this.waypoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

