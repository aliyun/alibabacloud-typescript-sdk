// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMeshCRAggregationRequest extends $dara.Model {
  /**
   * @remarks
   * When KubeAPI-based access to Istio resources is enabled, a component is installed in the data plane cluster. This parameter specifies the CPU resource limit for the component. Use the standard Kubernetes format for CPU resources.
   * 
   * @example
   * 1
   */
  CPULimit?: string;
  /**
   * @remarks
   * When KubeAPI-based access to Istio resources is enabled, a component is installed in the data plane cluster. This parameter specifies the CPU resource request for the component. Use the standard Kubernetes format for CPU resources.
   * 
   * @example
   * 1
   */
  CPURequirement?: string;
  /**
   * @remarks
   * Specifies whether the data plane can access Istio resources in ASM using the KubeAPI. Valid values:
   * 
   * - `true`: Enable the feature.
   * 
   * - `false`: Disable the feature.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * When KubeAPI-based access to Istio resources is enabled, a component is installed in the data plane cluster. This parameter specifies the memory resource limit for the component. Use the standard Kubernetes format for memory resources. 1 Mi is equivalent to 1024 KiB.
   * 
   * @example
   * 500Mi
   */
  memoryLimit?: string;
  /**
   * @remarks
   * When KubeAPI-based access to Istio resources is enabled, a component is installed in the data plane cluster. This parameter specifies the memory resource request for the component. Use the standard Kubernetes format for memory resources. 1 Mi is equivalent to 1024 KiB.
   * 
   * @example
   * 500Mi
   */
  memoryRequirement?: string;
  /**
   * @remarks
   * The ID of the ASM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * Specifies whether the data plane uses the public endpoint of the ASM API server to access Istio resources. This parameter applies only when KubeAPI-based access is enabled. Valid values:
   * 
   * - `true`: The data plane uses the public endpoint of the ASM API server to access Istio resources.
   * 
   * - `false`: The data plane uses the private endpoint of the ASM API server to access Istio resources.
   * 
   * The default value is `false`.
   * 
   * @example
   * false
   */
  usePublicApiServer?: boolean;
  static names(): { [key: string]: string } {
    return {
      CPULimit: 'CPULimit',
      CPURequirement: 'CPURequirement',
      enabled: 'Enabled',
      memoryLimit: 'MemoryLimit',
      memoryRequirement: 'MemoryRequirement',
      serviceMeshId: 'ServiceMeshId',
      usePublicApiServer: 'UsePublicApiServer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CPULimit: 'string',
      CPURequirement: 'string',
      enabled: 'boolean',
      memoryLimit: 'string',
      memoryRequirement: 'string',
      serviceMeshId: 'string',
      usePublicApiServer: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

