// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerFieldStatisticsResponseBodyContainerGroupedFieldsVendorSummaries extends $dara.Model {
  /**
   * @remarks
   * The total number of eligible clusters.
   * 
   * @example
   * 3
   */
  clusterCount?: number;
  /**
   * @remarks
   * The number of clusters where no client is explicitly detected. Clusters with unknown status are not included.
   * 
   * @example
   * 1
   */
  pendingInstallCount?: number;
  /**
   * @remarks
   * The cloud vendor ID.
   * 
   * @example
   * 7
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      clusterCount: 'ClusterCount',
      pendingInstallCount: 'PendingInstallCount',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterCount: 'number',
      pendingInstallCount: 'number',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeContainerFieldStatisticsResponseBodyContainerGroupedFields extends $dara.Model {
  /**
   * @remarks
   * The number of applications.
   * 
   * @example
   * 3
   */
  appCount?: number;
  /**
   * @remarks
   * The number of clusters.
   * 
   * @example
   * 1
   */
  clusterCount?: number;
  /**
   * @remarks
   * The number of containers.
   * 
   * @example
   * 1
   */
  containerCount?: number;
  /**
   * @remarks
   * The number of images.
   * 
   * @example
   * 3
   */
  imageCount?: number;
  /**
   * @remarks
   * The new installation policy version allowed by the server.
   * 
   * @example
   * cloud-k8s-install-v2
   */
  installPolicyVersion?: string;
  /**
   * @remarks
   * The number of instances.
   * 
   * @example
   * 1
   */
  instanceCount?: number;
  /**
   * @remarks
   * The number of namespaces.
   * 
   * @example
   * 3
   */
  namespaceCount?: number;
  /**
   * @remarks
   * The number of pods.
   * 
   * @example
   * 1
   */
  podCount?: number;
  /**
   * @remarks
   * The number of at-risk applications.
   * 
   * @example
   * 1
   */
  riskAppCount?: number;
  /**
   * @remarks
   * The number of at-risk clusters calculated based on the existing statistical criteria. Only clusters with a riskLevel of 0 are excluded, and clusters with an empty riskLevel are included. This count does not indicate that clusters with unknown risks have completed risk assessment.
   * 
   * @example
   * 1
   */
  riskClusterCount?: number;
  /**
   * @remarks
   * The number of at-risk containers.
   * 
   * @example
   * 1
   */
  riskContainerCount?: number;
  /**
   * @remarks
   * The number of at-risk images.
   * 
   * @example
   * 1
   */
  riskImageCount?: number;
  /**
   * @remarks
   * The number of at-risk instances.
   * 
   * @example
   * 3
   */
  riskInstanceCount?: number;
  /**
   * @remarks
   * The number of at-risk pods.
   * 
   * @example
   * 2
   */
  riskPodCount?: number;
  /**
   * @remarks
   * Specifies whether the backend structure and unified directory capabilities are ready. If the value is false, the frontend uses the original entry point.
   */
  unifiedListSupported?: boolean;
  /**
   * @remarks
   * The vendor cluster statistics aggregated by the same filter domain, which are not extrapolated from the current page.
   */
  vendorSummaries?: DescribeContainerFieldStatisticsResponseBodyContainerGroupedFieldsVendorSummaries[];
  static names(): { [key: string]: string } {
    return {
      appCount: 'AppCount',
      clusterCount: 'ClusterCount',
      containerCount: 'ContainerCount',
      imageCount: 'ImageCount',
      installPolicyVersion: 'InstallPolicyVersion',
      instanceCount: 'InstanceCount',
      namespaceCount: 'NamespaceCount',
      podCount: 'PodCount',
      riskAppCount: 'RiskAppCount',
      riskClusterCount: 'RiskClusterCount',
      riskContainerCount: 'RiskContainerCount',
      riskImageCount: 'RiskImageCount',
      riskInstanceCount: 'RiskInstanceCount',
      riskPodCount: 'RiskPodCount',
      unifiedListSupported: 'UnifiedListSupported',
      vendorSummaries: 'VendorSummaries',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appCount: 'number',
      clusterCount: 'number',
      containerCount: 'number',
      imageCount: 'number',
      installPolicyVersion: 'string',
      instanceCount: 'number',
      namespaceCount: 'number',
      podCount: 'number',
      riskAppCount: 'number',
      riskClusterCount: 'number',
      riskContainerCount: 'number',
      riskImageCount: 'number',
      riskInstanceCount: 'number',
      riskPodCount: 'number',
      unifiedListSupported: 'boolean',
      vendorSummaries: { 'type': 'array', 'itemType': DescribeContainerFieldStatisticsResponseBodyContainerGroupedFieldsVendorSummaries },
    };
  }

  validate() {
    if(Array.isArray(this.vendorSummaries)) {
      $dara.Model.validateArray(this.vendorSummaries);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeContainerFieldStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The container statistics information.
   */
  containerGroupedFields?: DescribeContainerFieldStatisticsResponseBodyContainerGroupedFields;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      containerGroupedFields: 'ContainerGroupedFields',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerGroupedFields: DescribeContainerFieldStatisticsResponseBodyContainerGroupedFields,
      requestId: 'string',
    };
  }

  validate() {
    if(this.containerGroupedFields && typeof (this.containerGroupedFields as any).validate === 'function') {
      (this.containerGroupedFields as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

