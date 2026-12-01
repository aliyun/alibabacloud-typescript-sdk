// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeClustersInServiceMeshResponseBodyClustersAccessLogDashboards extends $dara.Model {
  /**
   * @remarks
   * The title of the access log.
   * 
   * @example
   * mesh-access-log_details_cn
   */
  title?: string;
  /**
   * @remarks
   * The URL of the access log.
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      title: 'Title',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      title: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClustersInServiceMeshResponseBodyClustersGuestClusterConfigSMC extends $dara.Model {
  /**
   * @remarks
   * Indicates whether SMC-R optimization is enabled.
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClustersInServiceMeshResponseBodyClustersGuestClusterConfig extends $dara.Model {
  /**
   * @remarks
   * The SMC-R optimization configuration.
   */
  SMC?: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterConfigSMC;
  static names(): { [key: string]: string } {
    return {
      SMC: 'SMC',
    };
  }

  static types(): { [key: string]: any } {
    return {
      SMC: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterConfigSMC,
    };
  }

  validate() {
    if(this.SMC && typeof (this.SMC as any).validate === 'function') {
      (this.SMC as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClustersInServiceMeshResponseBodyClustersGuestClusterEndpointsLoadBalancers extends $dara.Model {
  /**
   * @remarks
   * The address used to access the API server of the ACK cluster through load balancing.
   * 
   * @example
   * https://nlb-bp1example123456789.cn-hangzhou.nlb.aliyuncsslb.com:6443
   */
  endpoint?: string;
  /**
   * @remarks
   * The endpoint type of the API server. private indicates the private network, and public indicates the public network.
   * 
   * @example
   * private
   */
  endpointType?: string;
  /**
   * @remarks
   * The ID of the load balancing instance.
   * 
   * @example
   * nlb-bp1example123456789
   */
  loadBalancerId?: string;
  static names(): { [key: string]: string } {
    return {
      endpoint: 'Endpoint',
      endpointType: 'EndpointType',
      loadBalancerId: 'LoadBalancerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
      endpointType: 'string',
      loadBalancerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClustersInServiceMeshResponseBodyClustersGuestClusterEndpoints extends $dara.Model {
  /**
   * @remarks
   * The API server address of the ACK cluster currently used by ASM.
   * 
   * @example
   * https://192.0.2.10:6443
   */
  currentServer?: string;
  /**
   * @remarks
   * The list of load balancing instances attached to the API server of the ACK cluster.
   */
  loadBalancers?: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterEndpointsLoadBalancers[];
  /**
   * @remarks
   * Indicates whether the system failed to read the current API server address. true indicates that the read operation failed.
   */
  loadFailed?: boolean;
  static names(): { [key: string]: string } {
    return {
      currentServer: 'CurrentServer',
      loadBalancers: 'LoadBalancers',
      loadFailed: 'LoadFailed',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentServer: 'string',
      loadBalancers: { 'type': 'array', 'itemType': DescribeClustersInServiceMeshResponseBodyClustersGuestClusterEndpointsLoadBalancers },
      loadFailed: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.loadBalancers)) {
      $dara.Model.validateArray(this.loadBalancers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClustersInServiceMeshResponseBodyClusters extends $dara.Model {
  /**
   * @remarks
   * The list of access log configurations.
   */
  accessLogDashboards?: DescribeClustersInServiceMeshResponseBodyClustersAccessLogDashboards[];
  /**
   * @remarks
   * The domain name of the cluster.
   * 
   * @example
   * example.com
   */
  clusterDomain?: string;
  /**
   * @remarks
   * The ID of the cluster.
   * 
   * @example
   * c80f45444b3da447da60a911390c2****
   */
  clusterId?: string;
  /**
   * @remarks
   * The type of the cluster.
   * 
   * @example
   * Ask
   */
  clusterType?: string;
  /**
   * @remarks
   * The time when the cluster was created.
   * 
   * @example
   * 2020-05-12T15:38:16+08:00
   */
  creationTime?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * ,
   */
  errorMessage?: string;
  /**
   * @remarks
   * The guest cluster configuration, including SMC-R optimization settings.
   */
  guestClusterConfig?: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterConfig;
  /**
   * @remarks
   * The API server address of the ACK cluster currently used by ASM and the load balancing attach information for the cluster.
   */
  guestClusterEndpoints?: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterEndpoints;
  /**
   * @remarks
   * The installation state of the Logtail component in the cluster. Valid values:
   * 
   * - `logtail_installed`: The Logtail component is installed.
   * 
   * - `logtail_uninstalled`: The Logtail component is not installed.
   * 
   * - `logtail_state_get_error`: The installation of the Logtail component failed.
   * 
   * @example
   * logtail_installed
   */
  logtailInstalledState?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * @example
   * ask1
   */
  name?: string;
  /**
   * @remarks
   * The ID of the region where the cluster resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the security group.
   * 
   * @example
   * sg-bp197668l6iupljy****
   */
  sgId?: string;
  /**
   * @remarks
   * The state of the cluster.
   * 
   * @example
   * running
   */
  state?: string;
  /**
   * @remarks
   * The time when the cluster was last updated.
   * 
   * @example
   * 2020-05-12T15:38:16+08:00
   */
  updateTime?: string;
  /**
   * @remarks
   * The version of the cluster.
   * 
   * @example
   * v1.16.6-aliyun.1
   */
  version?: string;
  /**
   * @remarks
   * The ID of the VPC.
   * 
   * @example
   * vpc-2zew0rajjkmxy2369****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      accessLogDashboards: 'AccessLogDashboards',
      clusterDomain: 'ClusterDomain',
      clusterId: 'ClusterId',
      clusterType: 'ClusterType',
      creationTime: 'CreationTime',
      errorMessage: 'ErrorMessage',
      guestClusterConfig: 'GuestClusterConfig',
      guestClusterEndpoints: 'GuestClusterEndpoints',
      logtailInstalledState: 'LogtailInstalledState',
      name: 'Name',
      regionId: 'RegionId',
      sgId: 'SgId',
      state: 'State',
      updateTime: 'UpdateTime',
      version: 'Version',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLogDashboards: { 'type': 'array', 'itemType': DescribeClustersInServiceMeshResponseBodyClustersAccessLogDashboards },
      clusterDomain: 'string',
      clusterId: 'string',
      clusterType: 'string',
      creationTime: 'string',
      errorMessage: 'string',
      guestClusterConfig: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterConfig,
      guestClusterEndpoints: DescribeClustersInServiceMeshResponseBodyClustersGuestClusterEndpoints,
      logtailInstalledState: 'string',
      name: 'string',
      regionId: 'string',
      sgId: 'string',
      state: 'string',
      updateTime: 'string',
      version: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.accessLogDashboards)) {
      $dara.Model.validateArray(this.accessLogDashboards);
    }
    if(this.guestClusterConfig && typeof (this.guestClusterConfig as any).validate === 'function') {
      (this.guestClusterConfig as any).validate();
    }
    if(this.guestClusterEndpoints && typeof (this.guestClusterEndpoints as any).validate === 'function') {
      (this.guestClusterEndpoints as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClustersInServiceMeshResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of clusters.
   */
  clusters?: DescribeClustersInServiceMeshResponseBodyClusters[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 31d3a0f0-07ed-4f6e-9004-1804498c****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      clusters: 'Clusters',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusters: { 'type': 'array', 'itemType': DescribeClustersInServiceMeshResponseBodyClusters },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.clusters)) {
      $dara.Model.validateArray(this.clusters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

