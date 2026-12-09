// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ResourceConfig } from "./ResourceConfig";


export class RLJobSpec extends $dara.Model {
  /**
   * @remarks
   * The image used by the resource pool. Accepts a tag or a SHA-256 digest. If no recipe is specified and the required resource pool is provided, the image can be omitted and the default image configured by the platform for the resource pool is used. If there is no unique default image, it must be explicitly specified.
   * 
   * @example
   * registry.example.com/rls/verl@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  image?: string;
  /**
   * @remarks
   * The number of worker nodes for the resource entry. Default value: 1. The value must be a positive integer. Auxiliary nodes managed by the platform are not included.
   * 
   * @example
   * 1
   */
  podCount?: number;
  /**
   * @remarks
   * The resource pool quota ID. If omitted, the job-level ResourceId is used. Different resource pools can specify different quotas. When multiple quotas are used, each pool must explicitly specify a quota, and the quota of the train pool is the primary quota for the job. Each quota must be authorized in the job workspace and belong to the same VPC.
   * 
   * @example
   * quotag2uo09dyp40
   */
  quotaId?: string;
  /**
   * @remarks
   * The resource specifications for each pod. All values are strings. CPU and Memory must be positive values. If GPU is omitted, it indicates a CPU resource pool. If provided, it must be a positive integer. GPUType can be omitted and can be determined from the parsed job or quota information. If the quota has multiple GPU types and the target type is not yet determined, it must be explicitly specified. SharedMemory is optional. The final resource combination must also meet the topology constraints of the selected framework, entry point, and TrainerMode.
   * 
   * This parameter is required.
   */
  resourceConfig?: ResourceConfig;
  /**
   * @remarks
   * The resource role. This parameter is required. Use the lowercase train or rollout. The value must be unique within JobSpecs. The rollout/train in the documentation indicates a choice between the two and is not a literal value that can be directly submitted.
   * 
   * This parameter is required.
   * 
   * @example
   * train
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      image: 'Image',
      podCount: 'PodCount',
      quotaId: 'QuotaId',
      resourceConfig: 'ResourceConfig',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      image: 'string',
      podCount: 'number',
      quotaId: 'string',
      resourceConfig: ResourceConfig,
      type: 'string',
    };
  }

  validate() {
    if(this.resourceConfig && typeof (this.resourceConfig as any).validate === 'function') {
      (this.resourceConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

