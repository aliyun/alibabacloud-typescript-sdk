// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";
import { Toleration } from "./Toleration";


/**
 */
export class AckConfigPvcs extends $dara.Model {
  /**
   * @remarks
   * The cloud disk size.
   * 
   * @example
   * 20
   */
  dataDiskSize?: number;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * alicloud-disk-essd
   */
  dataDiskStorageClass?: string;
  /**
   * @remarks
   * The PVC name.
   * 
   * @example
   * disk-essd
   */
  name?: string;
  /**
   * @remarks
   * The mount path.
   * 
   * @example
   * /data
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      dataDiskSize: 'DataDiskSize',
      dataDiskStorageClass: 'DataDiskStorageClass',
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDiskSize: 'number',
      dataDiskStorageClass: 'string',
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AckConfigVolumeMounts extends $dara.Model {
  /**
   * @remarks
   * The volume name.
   * 
   * @example
   * host-cgroup-root
   */
  name?: string;
  /**
   * @remarks
   * The mount path in the container.
   * 
   * @example
   * /sys/fs/cgroup/cpu,cpuacct
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AckConfigVolumes extends $dara.Model {
  /**
   * @remarks
   * The volume name.
   * 
   * @example
   * host-cgroup-root
   */
  name?: string;
  /**
   * @remarks
   * The source path.
   * 
   * @example
   * /sys/fs/cgroup/cpu,cpuacct/offline.slice
   */
  path?: string;
  /**
   * @remarks
   * type
   * 
   * @example
   * Directory
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      path: 'Path',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      path: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AckConfig extends $dara.Model {
  /**
   * @remarks
   * The ACK cluster ID.
   * 
   * @example
   * c82e6987e2961451182edacd74faf****
   */
  ackInstanceId?: string;
  /**
   * @remarks
   * annotations
   */
  customAnnotations?: Tag[];
  /**
   * @remarks
   * label
   */
  customLabels?: Tag[];
  /**
   * @remarks
   * The cloud disk size.
   * 
   * @example
   * 20
   */
  dataDiskSize?: number;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * alicloud-disk-essd
   */
  dataDiskStorageClass?: string;
  /**
   * @remarks
   * The CPU limit for the pod.
   * 
   * @example
   * 1
   */
  limitCpu?: number;
  /**
   * @remarks
   * The memory limit for the pod.
   * 
   * @example
   * 4
   */
  limitMemory?: number;
  /**
   * @remarks
   * Specifies whether to mount the host cgroup.
   */
  mountHostCgroup?: boolean;
  /**
   * @remarks
   * The ACK namespace.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The node affinity.
   * 
   * @example
   * requiredDuringSchedulingIgnoredDuringExecution:
   *   nodeSelectorTerms:
   *   - matchExpressions:
   *     - key: disktype
   *       operator: In
   *       values:
   *       - ssd
   *       - nvme
   */
  nodeAffinity?: string;
  /**
   * @remarks
   * The node selectors for ACK.
   */
  nodeSelectors?: Tag[];
  /**
   * @remarks
   * The pod affinity.
   * 
   * @example
   * requiredDuringSchedulingIgnoredDuringExecution:
   * - labelSelector:
   *     matchExpressions:
   *     - key: app
   *       operator: In
   *       values:
   *       - nginx
   *   topologyKey: kubernetes.io/hostname
   */
  podAffinity?: string;
  /**
   * @remarks
   * The pod anti-affinity.
   * 
   * @example
   * requiredDuringSchedulingIgnoredDuringExecution:
   * - labelSelector:
   *     matchExpressions:
   *     - key: app
   *       operator: In
   *       values:
   *       - nginx
   *   topologyKey: kubernetes.io/hostname
   */
  podAntiAffinity?: string;
  /**
   * @remarks
   * The pre-start command.
   */
  preStartCommand?: string[];
  /**
   * @remarks
   * The cloud storage claims.
   */
  pvcs?: AckConfigPvcs[];
  /**
   * @remarks
   * The CPU request for the pod.
   * 
   * @example
   * 1
   */
  requestCpu?: number;
  /**
   * @remarks
   * The memory request for the pod.
   * 
   * @example
   * 4
   */
  requestMemory?: number;
  /**
   * @remarks
   * The taint tolerations for ACK nodes.
   */
  tolerations?: Toleration[];
  /**
   * @remarks
   * The volume mounts.
   */
  volumeMounts?: AckConfigVolumeMounts[];
  /**
   * @remarks
   * The volume definitions.
   */
  volumes?: AckConfigVolumes[];
  static names(): { [key: string]: string } {
    return {
      ackInstanceId: 'AckInstanceId',
      customAnnotations: 'CustomAnnotations',
      customLabels: 'CustomLabels',
      dataDiskSize: 'DataDiskSize',
      dataDiskStorageClass: 'DataDiskStorageClass',
      limitCpu: 'LimitCpu',
      limitMemory: 'LimitMemory',
      mountHostCgroup: 'MountHostCgroup',
      namespace: 'Namespace',
      nodeAffinity: 'NodeAffinity',
      nodeSelectors: 'NodeSelectors',
      podAffinity: 'PodAffinity',
      podAntiAffinity: 'PodAntiAffinity',
      preStartCommand: 'PreStartCommand',
      pvcs: 'Pvcs',
      requestCpu: 'RequestCpu',
      requestMemory: 'RequestMemory',
      tolerations: 'Tolerations',
      volumeMounts: 'VolumeMounts',
      volumes: 'Volumes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ackInstanceId: 'string',
      customAnnotations: { 'type': 'array', 'itemType': Tag },
      customLabels: { 'type': 'array', 'itemType': Tag },
      dataDiskSize: 'number',
      dataDiskStorageClass: 'string',
      limitCpu: 'number',
      limitMemory: 'number',
      mountHostCgroup: 'boolean',
      namespace: 'string',
      nodeAffinity: 'string',
      nodeSelectors: { 'type': 'array', 'itemType': Tag },
      podAffinity: 'string',
      podAntiAffinity: 'string',
      preStartCommand: { 'type': 'array', 'itemType': 'string' },
      pvcs: { 'type': 'array', 'itemType': AckConfigPvcs },
      requestCpu: 'number',
      requestMemory: 'number',
      tolerations: { 'type': 'array', 'itemType': Toleration },
      volumeMounts: { 'type': 'array', 'itemType': AckConfigVolumeMounts },
      volumes: { 'type': 'array', 'itemType': AckConfigVolumes },
    };
  }

  validate() {
    if(Array.isArray(this.customAnnotations)) {
      $dara.Model.validateArray(this.customAnnotations);
    }
    if(Array.isArray(this.customLabels)) {
      $dara.Model.validateArray(this.customLabels);
    }
    if(Array.isArray(this.nodeSelectors)) {
      $dara.Model.validateArray(this.nodeSelectors);
    }
    if(Array.isArray(this.preStartCommand)) {
      $dara.Model.validateArray(this.preStartCommand);
    }
    if(Array.isArray(this.pvcs)) {
      $dara.Model.validateArray(this.pvcs);
    }
    if(Array.isArray(this.tolerations)) {
      $dara.Model.validateArray(this.tolerations);
    }
    if(Array.isArray(this.volumeMounts)) {
      $dara.Model.validateArray(this.volumeMounts);
    }
    if(Array.isArray(this.volumes)) {
      $dara.Model.validateArray(this.volumes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

