// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceAddonReleasesResponseBodyReleasesEntityQueries extends $dara.Model {
  /**
   * @remarks
   * The cloud service entity type corresponding to this query, which is the same as the entity type bound to the add-on in the current environment.
   * 
   * @example
   * acs.ecs.instance
   */
  entityType?: string;
  /**
   * @remarks
   * The Search Processing Language (SPL) query for this entity type. Filter conditions are retained in this statement.
   * 
   * @example
   * .entity with(type=\"acs.ecs.instance\")
   */
  spl?: string;
  static names(): { [key: string]: string } {
    return {
      entityType: 'entityType',
      spl: 'spl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityType: 'string',
      spl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceAddonReleasesResponseBodyReleasesStoragesMetadata extends $dara.Model {
  /**
   * @remarks
   * The name of the storage resource.
   * 
   * @example
   * storage-prometheus
   */
  name?: string;
  /**
   * @remarks
   * The namespace of the storage resource.
   * 
   * @example
   * default
   */
  namespace?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      namespace: 'namespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      namespace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceAddonReleasesResponseBodyReleasesStoragesSpec extends $dara.Model {
  /**
   * @remarks
   * The entity ID when narrowed down to a single entity. This field is empty if no entity is specified.
   * 
   * @example
   * i-bp1example
   */
  entityId?: string;
  /**
   * @remarks
   * The specified storage instance. For the Prometheus type, this is the Prometheus instance ID. For the log type, this is the LogStore name.
   * 
   * @example
   * prom-0123456789abcdef
   */
  instance?: string;
  /**
   * @remarks
   * The display name of the storage instance.
   * 
   * @example
   * workspace-prometheus
   */
  instanceName?: string;
  /**
   * @remarks
   * The project to which the logs or metrics belong.
   * 
   * @example
   * cms-project
   */
  project?: string;
  /**
   * @remarks
   * The region where the storage instance resides.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The sharing scope of the storage. Valid values: Environment, Region, Workspace, and Custom. Policy and Environment are both shared at the environment level.
   * 
   * @example
   * Workspace
   */
  shareScope?: string;
  /**
   * @remarks
   * The storage type. Common values include Prometheus, LogStore, TraceStore, EventStore, EntityStore, ApmStore, and PrometheusCluster.
   * 
   * @example
   * Prometheus
   */
  storageType?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the storage belongs.
   * 
   * @example
   * 1234567890123456
   */
  userId?: string;
  /**
   * @remarks
   * The name of the workspace to which the storage belongs.
   * 
   * @example
   * default
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      entityId: 'entityId',
      instance: 'instance',
      instanceName: 'instanceName',
      project: 'project',
      region: 'region',
      shareScope: 'shareScope',
      storageType: 'storageType',
      userId: 'userId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityId: 'string',
      instance: 'string',
      instanceName: 'string',
      project: 'string',
      region: 'string',
      shareScope: 'string',
      storageType: 'string',
      userId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceAddonReleasesResponseBodyReleasesStoragesStatus extends $dara.Model {
  /**
   * @remarks
   * The actual storage instance ID. For the Prometheus type, this is the Prometheus instance ID.
   * 
   * @example
   * prom-0123456789abcdef
   */
  instanceId?: string;
  /**
   * @remarks
   * The public network access endpoint of the storage instance.
   * 
   * @example
   * https://cn-hangzhou.arms.aliyuncs.com
   */
  interURL?: string;
  /**
   * @remarks
   * The internal network access endpoint of the storage instance.
   * 
   * @example
   * https://cn-hangzhou-intranet.arms.aliyuncs.com
   */
  intraURL?: string;
  /**
   * @remarks
   * The name of the storage status record.
   * 
   * @example
   * storage-prometheus
   */
  name?: string;
  /**
   * @remarks
   * The actual project to which data is written.
   * 
   * @example
   * cms-project
   */
  project?: string;
  /**
   * @remarks
   * The name of the Prometheus metric store. This field is empty for non-Prometheus storage.
   * 
   * @example
   * metricstore-example
   */
  promMetricStore?: string;
  /**
   * @remarks
   * The region where the actual storage instance resides.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The actual storage type, which uses the same set of values as spec.storageType.
   * 
   * @example
   * Prometheus
   */
  storageType?: string;
  /**
   * @remarks
   * The name of the workspace to which the actual storage belongs.
   * 
   * @example
   * default
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      interURL: 'interURL',
      intraURL: 'intraURL',
      name: 'name',
      project: 'project',
      promMetricStore: 'promMetricStore',
      region: 'region',
      storageType: 'storageType',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      interURL: 'string',
      intraURL: 'string',
      name: 'string',
      project: 'string',
      promMetricStore: 'string',
      region: 'string',
      storageType: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceAddonReleasesResponseBodyReleasesStorages extends $dara.Model {
  /**
   * @remarks
   * The API version of the storage resource.
   * 
   * @example
   * o11y.aliyun.dev/v1alpha1
   */
  apiVersion?: string;
  /**
   * @remarks
   * The kind of the storage resource. The value is fixed as StorageRequirement.
   * 
   * @example
   * StorageRequirement
   */
  kind?: string;
  /**
   * @remarks
   * The name and namespace of the storage resource.
   */
  metadata?: ListWorkspaceAddonReleasesResponseBodyReleasesStoragesMetadata;
  /**
   * @remarks
   * The expected storage type, sharing scope, region, and instance.
   */
  spec?: ListWorkspaceAddonReleasesResponseBodyReleasesStoragesSpec;
  /**
   * @remarks
   * The actual status of the storage instance, including the instance ID, project, and access endpoints.
   */
  status?: ListWorkspaceAddonReleasesResponseBodyReleasesStoragesStatus;
  static names(): { [key: string]: string } {
    return {
      apiVersion: 'apiVersion',
      kind: 'kind',
      metadata: 'metadata',
      spec: 'spec',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiVersion: 'string',
      kind: 'string',
      metadata: ListWorkspaceAddonReleasesResponseBodyReleasesStoragesMetadata,
      spec: ListWorkspaceAddonReleasesResponseBodyReleasesStoragesSpec,
      status: ListWorkspaceAddonReleasesResponseBodyReleasesStoragesStatus,
    };
  }

  validate() {
    if(this.metadata && typeof (this.metadata as any).validate === 'function') {
      (this.metadata as any).validate();
    }
    if(this.spec && typeof (this.spec as any).validate === 'function') {
      (this.spec as any).validate();
    }
    if(this.status && typeof (this.status as any).validate === 'function') {
      (this.status as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceAddonReleasesResponseBodyReleases extends $dara.Model {
  /**
   * @remarks
   * The name of the add-on installed by this release.
   * 
   * @example
   * cloud-acs-ecs-monitor
   */
  addonName?: string;
  /**
   * @remarks
   * The ID of the entity group used by this release to deliver data. The primary release and sub-releases installed in the same batch share this entity group.
   * 
   * @example
   * eg-c61103c012345678
   */
  entityGroupId?: string;
  /**
   * @remarks
   * The statements used to query the workspace EntityStore and retrieve connected entities. Only queries that match the entity type bound to the add-on in the current environment are retained. This field is empty if no type is bound or the group does not contain this type.
   */
  entityQueries?: ListWorkspaceAddonReleasesResponseBodyReleasesEntityQueries[];
  /**
   * @remarks
   * The environment type to which this release belongs, which is the same as the envType in the request.
   * 
   * @example
   * Cloud
   */
  envType?: string;
  /**
   * @remarks
   * The ID of the integration policy used to install this release.
   * 
   * @example
   * env-0123456789abcdef
   */
  policyId?: string;
  /**
   * @remarks
   * The region where the release resides, which is the same as the endpoint region of this request.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The unique identifier of the add-on release.
   * 
   * @example
   * a1b2c3d4-e5f6-7890-abcd-ef1234567890
   */
  releaseId?: string;
  /**
   * @remarks
   * The name of the add-on release.
   * 
   * @example
   * cloud-acs-ecs-monitor
   */
  releaseName?: string;
  /**
   * @remarks
   * The installation result. Ready indicates that the release is ready. NotReady indicates that the release is not ready.
   * 
   * @example
   * Ready
   */
  status?: string;
  /**
   * @remarks
   * The storage instances associated with this release.
   */
  storages?: ListWorkspaceAddonReleasesResponseBodyReleasesStorages[];
  /**
   * @remarks
   * The name of the workspace to which this release belongs.
   * 
   * @example
   * default
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      addonName: 'addonName',
      entityGroupId: 'entityGroupId',
      entityQueries: 'entityQueries',
      envType: 'envType',
      policyId: 'policyId',
      regionId: 'regionId',
      releaseId: 'releaseId',
      releaseName: 'releaseName',
      status: 'status',
      storages: 'storages',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addonName: 'string',
      entityGroupId: 'string',
      entityQueries: { 'type': 'array', 'itemType': ListWorkspaceAddonReleasesResponseBodyReleasesEntityQueries },
      envType: 'string',
      policyId: 'string',
      regionId: 'string',
      releaseId: 'string',
      releaseName: 'string',
      status: 'string',
      storages: { 'type': 'array', 'itemType': ListWorkspaceAddonReleasesResponseBodyReleasesStorages },
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entityQueries)) {
      $dara.Model.validateArray(this.entityQueries);
    }
    if(Array.isArray(this.storages)) {
      $dara.Model.validateArray(this.storages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceAddonReleasesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination token for the next page. An empty value indicates that no more pages are available. The example shows only the format. Do not construct the value.
   * 
   * @example
   * MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDowLjE2NS4w
   */
  nextToken?: string;
  /**
   * @remarks
   * The add-on releases on the current page. To query the next page, use the nextToken value in the response.
   */
  releases?: ListWorkspaceAddonReleasesResponseBodyReleases[];
  /**
   * @remarks
   * The unique identifier of the request, which is used to locate server-side requests and troubleshoot issues.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of releases that meet the query conditions, including those on subsequent pages that have not been returned.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      nextToken: 'nextToken',
      releases: 'releases',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextToken: 'string',
      releases: { 'type': 'array', 'itemType': ListWorkspaceAddonReleasesResponseBodyReleases },
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.releases)) {
      $dara.Model.validateArray(this.releases);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

