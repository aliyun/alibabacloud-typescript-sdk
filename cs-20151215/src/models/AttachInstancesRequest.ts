// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Runtime } from "./Runtime";
import { Tag } from "./Tag";


export class AttachInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The CPU management policy for the node. The following two policies are supported when the cluster version is 1.12.6 or later:
   * 
   * - `static`: Allows you to enhance CPU affinity and exclusivity for pods with specific resource characteristics on the node.
   * - `none`: Enables the existing default CPU affinity scheme.
   * 
   * Default value: `none`.
   * 
   * > This parameter is not supported if `nodepool_id` is specified.
   * 
   * @example
   * none
   */
  cpuPolicy?: string;
  /**
   * @remarks
   * **[Deprecated]** Use `format_disk_option` instead.
   * 
   * - `true`: Equivalent to setting `format_disk_option` to `DataDisk`.
   * - `false`: Equivalent to setting `format_disk_option` to `SystemDisk`.
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  formatDisk?: boolean;
  /**
   * @remarks
   * The disk formatting method. This parameter is mutually exclusive with `format_disk` set to `true`. Valid values:
   * 
   * - `SystemDisk`: No additional initialization is performed. Container runtime data is stored on the system cloud disk or any disk that is already mounted to the relevant directory during import.
   * - `DataDisk`: If a data cloud disk or local disk is mounted, the last disk is formatted and mounted to store container runtime data.
   * - `NodePoolDiskConfig`: Initializes data cloud disks based on the configuration of the imported node pool. Cloud disks and elastic ephemeral disks are matched based on the `disk_name` field of the node pool and the `DiskName` field of the block storage. Local disks are matched sequentially based on the PCI address order. Node pool configurations that do not match any disk are ignored. You must specify `nodepool_id` when you use this option.
   * 
   * >Warning: The `DataDisk` option is retained only for historical compatibility and is strongly discouraged.
   * This option uses the last disk in lexicographical order of device names under `/dev` (NVMe is preferred). Note that nvme9 takes precedence over nvme10. Operating systems with newer kernels such as Alinux 4 cannot guarantee a stable device order.
   * 
   * 
   * Disks with recognizable file systems during import skip the formatting step and are directly mounted.
   * 
   * @example
   * NodePoolDiskConfig
   */
  formatDiskOption?: string;
  /**
   * @remarks
   * The custom image ID.
   * 
   * - If you specify a custom image ID, the system cloud disk image of the instance is replaced with the custom image.
   * 
   * - If you do not specify this parameter, the default system image is used.
   * 
   * > This parameter is not supported if `nodepool_id` is specified.
   * 
   * @example
   * aliyun_2_1903_x64_20G_alibase_20200529.vhd
   */
  imageId?: string;
  /**
   * @remarks
   * The list of ECS instances to be added.
   * 
   * This parameter is required.
   */
  instances?: string[];
  /**
   * @remarks
   * Specifies whether the node to be added is an edge node, which is an ENS node. Valid values:
   * 
   * - `true`: The node to be added is an edge node.
   * 
   * - `false`: The node to be added is not an edge node.
   * 
   * Default value: `false`.
   * 
   * > If the node is an edge node, you must set this parameter to `true` to identify the node type as an ENS node.
   * 
   * @example
   * false
   */
  isEdgeWorker?: boolean;
  /**
   * @remarks
   * Specifies whether to retain the original instance name. Valid values:
   * 
   * - `true`: Retains the instance name.
   * 
   * - `false`: Does not retain the instance name.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  keepInstanceName?: boolean;
  /**
   * @remarks
   * The name of the key pair for the instances to be added. You can specify either the key_pair or password parameter, or leave both empty.
   * > This parameter is not supported if `nodepool_id` is specified.
   * 
   * @example
   * security-key
   */
  keyPair?: string;
  /**
   * @remarks
   * The node pool ID. If you do not specify this parameter, the node is added to the default node pool.
   * 
   * @example
   * np615c0e0966124216a0412e10afe0****
   */
  nodepoolId?: string;
  /**
   * @remarks
   * The SSH logon password for the instances to be added. You can specify either the key_pair or password parameter, or leave both empty.
   * 
   * The password must meet the following requirements:
   * - The password is 8 to 30 characters in length.
   * - The password contains uppercase letters, lowercase letters, digits, and special characters.
   * - The password does not contain backslashes (\) or double quotation marks (").
   * 
   * For security purposes, the password is encrypted during transmission.
   * 
   * @example
   * Hello1234
   */
  password?: string;
  /**
   * @remarks
   * The list of RDS instances.
   */
  rdsInstances?: string[];
  /**
   * @remarks
   * The container runtime.
   * > This parameter is not supported if `nodepool_id` is specified.
   * 
   * name: The name of the container runtime. ACK supports the following three container runtimes:
   * 
   * - containerd: Recommended. Supported by all cluster versions.
   * - Sandboxed-Container.runv: Sandboxed containers that provide higher isolation. Supported by clusters runtime version 1.24 and earlier.
   * - docker: Supported by clusters runtime version 1.22 and earlier.
   * 
   * Default value: containerd.
   * 
   * version: The version of the container runtime. The default value is the latest version.
   * 
   * For more information about the changes to the sandboxed container runtime, see [Sandboxed container runtime release notes](https://help.aliyun.com/document_detail/160312.html).
   */
  runtime?: Runtime;
  /**
   * @remarks
   * The node labels. Label definition rules:
   * 
   * - A label is a case-sensitive key-value pair. You can configure up to 20 labels.
   * - Label keys must be unique and can be up to 64 characters in length.
   * - Label values can be empty and can be up to 128 characters in length.
   * - Label keys and values cannot start with `aliyun`, `acs:`, `https://`, or `http://`.
   * 
   * For more information, see [Labels and Selectors](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#syntax-and-character-set).
   * > This parameter is not supported if `nodepool_id` is specified.
   */
  tags?: Tag[];
  /**
   * @remarks
   * The custom data for the node. For more information, see [Generate instance user data](https://help.aliyun.com/document_detail/49121.html).
   * 
   * > This parameter is not supported if `nodepool_id` is specified.
   * 
   * @example
   * IyEvdXNyL2Jpbi9iYXNoCmVjaG8gIkhlbGxvIEFDSyEi
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      cpuPolicy: 'cpu_policy',
      formatDisk: 'format_disk',
      formatDiskOption: 'format_disk_option',
      imageId: 'image_id',
      instances: 'instances',
      isEdgeWorker: 'is_edge_worker',
      keepInstanceName: 'keep_instance_name',
      keyPair: 'key_pair',
      nodepoolId: 'nodepool_id',
      password: 'password',
      rdsInstances: 'rds_instances',
      runtime: 'runtime',
      tags: 'tags',
      userData: 'user_data',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpuPolicy: 'string',
      formatDisk: 'boolean',
      formatDiskOption: 'string',
      imageId: 'string',
      instances: { 'type': 'array', 'itemType': 'string' },
      isEdgeWorker: 'boolean',
      keepInstanceName: 'boolean',
      keyPair: 'string',
      nodepoolId: 'string',
      password: 'string',
      rdsInstances: { 'type': 'array', 'itemType': 'string' },
      runtime: Runtime,
      tags: { 'type': 'array', 'itemType': Tag },
      userData: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    if(Array.isArray(this.rdsInstances)) {
      $dara.Model.validateArray(this.rdsInstances);
    }
    if(this.runtime && typeof (this.runtime as any).validate === 'function') {
      (this.runtime as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

