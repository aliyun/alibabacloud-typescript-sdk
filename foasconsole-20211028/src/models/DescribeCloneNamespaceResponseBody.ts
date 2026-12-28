// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CloneNamespacesNamespaceCloneContextRenamedMetaDataValue } from "./CloneNamespacesNamespaceCloneContextRenamedMetaDataValue";


export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneConf extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to clone streaming jobs with state.
   * 
   * @example
   * true
   */
  cloneDeploymentWithState?: boolean;
  /**
   * @remarks
   * The cloning type.
   * 
   * @example
   * PART
   */
  cloneType?: string;
  /**
   * @remarks
   * The version identifier in the cloning configuration.
   * 
   * @example
   * V2
   */
  cloneVersion?: string;
  /**
   * @remarks
   * The error handling policy for cloning failures.
   * 
   * @example
   * SKIP
   */
  errorHandlingMode?: string;
  /**
   * @remarks
   * The list of selected resource types to clone.
   */
  selectedCloneTypes?: string[];
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * OSS
   */
  storageType?: string;
  static names(): { [key: string]: string } {
    return {
      cloneDeploymentWithState: 'CloneDeploymentWithState',
      cloneType: 'CloneType',
      cloneVersion: 'CloneVersion',
      errorHandlingMode: 'ErrorHandlingMode',
      selectedCloneTypes: 'SelectedCloneTypes',
      storageType: 'StorageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloneDeploymentWithState: 'boolean',
      cloneType: 'string',
      cloneVersion: 'string',
      errorHandlingMode: 'string',
      selectedCloneTypes: { 'type': 'array', 'itemType': 'string' },
      storageType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.selectedCloneTypes)) {
      $dara.Model.validateArray(this.selectedCloneTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContextDeploymentsWithState extends $dara.Model {
  /**
   * @remarks
   * The ID of the job in the target project namespace.
   * 
   * @example
   * 58718c99-3b29-4c5e-93bb-c9fc4ec7****
   */
  targetId?: string;
  /**
   * @remarks
   * The name of the job in the target project namespace.
   * 
   * @example
   * flink-stateful-job
   */
  targetName?: string;
  static names(): { [key: string]: string } {
    return {
      targetId: 'TargetId',
      targetName: 'TargetName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetId: 'string',
      targetName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContextDeploymentsWithoutState extends $dara.Model {
  /**
   * @remarks
   * The ID of the job in the target project namespace.
   * 
   * @example
   * 58718c99-3b29-4c5e-93bb-c9fc4ec6****
   */
  targetId?: string;
  /**
   * @remarks
   * The name of the job in the target project namespace.
   * 
   * @example
   * flink-stateless-job
   */
  targetName?: string;
  static names(): { [key: string]: string } {
    return {
      targetId: 'TargetId',
      targetName: 'TargetName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetId: 'string',
      targetName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContext extends $dara.Model {
  /**
   * @remarks
   * The list of jobs cloned with state.
   */
  deploymentsWithState?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContextDeploymentsWithState[];
  /**
   * @remarks
   * The list of jobs cloned without state.
   */
  deploymentsWithoutState?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContextDeploymentsWithoutState[];
  static names(): { [key: string]: string } {
    return {
      deploymentsWithState: 'DeploymentsWithState',
      deploymentsWithoutState: 'DeploymentsWithoutState',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentsWithState: { 'type': 'array', 'itemType': DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContextDeploymentsWithState },
      deploymentsWithoutState: { 'type': 'array', 'itemType': DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContextDeploymentsWithoutState },
    };
  }

  validate() {
    if(Array.isArray(this.deploymentsWithState)) {
      $dara.Model.validateArray(this.deploymentsWithState);
    }
    if(Array.isArray(this.deploymentsWithoutState)) {
      $dara.Model.validateArray(this.deploymentsWithoutState);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContext extends $dara.Model {
  /**
   * @remarks
   * The metadata renaming records.
   * 
   * @example
   * {"CATALOG":[{"OriginalName":"example-catalog","NewName":"example-catalog-copy"}]}
   */
  renamedMetaData?: { [key: string]: CloneNamespacesNamespaceCloneContextRenamedMetaDataValue[] };
  /**
   * @remarks
   * The job information for stateful and stateless cloning.
   */
  stateCloneContext?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContext;
  static names(): { [key: string]: string } {
    return {
      renamedMetaData: 'RenamedMetaData',
      stateCloneContext: 'StateCloneContext',
    };
  }

  static types(): { [key: string]: any } {
    return {
      renamedMetaData: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': CloneNamespacesNamespaceCloneContextRenamedMetaDataValue } },
      stateCloneContext: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContextStateCloneContext,
    };
  }

  validate() {
    if(this.renamedMetaData) {
      $dara.Model.validateMap(this.renamedMetaData);
    }
    if(this.stateCloneContext && typeof (this.stateCloneContext as any).validate === 'function') {
      (this.stateCloneContext as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneProgressCloneProgress extends $dara.Model {
  /**
   * @remarks
   * The resource count of resources that failed to clone.
   * 
   * @example
   * 1
   */
  failed?: number;
  /**
   * @remarks
   * The details of cloning failures.
   * 
   * @example
   * {"catalog-1":"Unexpected error"}
   */
  failures?: { [key: string]: string };
  /**
   * @remarks
   * The resource count of successfully cloned resources.
   * 
   * @example
   * 3
   */
  success?: number;
  /**
   * @remarks
   * The total number of resources for the resource kind.
   * 
   * @example
   * 4
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      failed: 'Failed',
      failures: 'Failures',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failed: 'number',
      failures: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      success: 'number',
      total: 'number',
    };
  }

  validate() {
    if(this.failures) {
      $dara.Model.validateMap(this.failures);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneProgress extends $dara.Model {
  /**
   * @remarks
   * The cloning statistics for the resource kind.
   */
  cloneProgress?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneProgressCloneProgress;
  /**
   * @remarks
   * The resource kind.
   * 
   * @example
   * CATALOG
   */
  resourceKind?: string;
  static names(): { [key: string]: string } {
    return {
      cloneProgress: 'CloneProgress',
      resourceKind: 'ResourceKind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloneProgress: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneProgressCloneProgress,
      resourceKind: 'string',
    };
  }

  validate() {
    if(this.cloneProgress && typeof (this.cloneProgress as any).validate === 'function') {
      (this.cloneProgress as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBodyCloneNamespaces extends $dara.Model {
  /**
   * @remarks
   * The reason for the cloning failure.
   * 
   * @example
   * Unexpected error
   */
  failure?: string;
  /**
   * @remarks
   * The project namespace cloning configuration.
   */
  namespaceCloneConf?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneConf;
  /**
   * @remarks
   * The renaming and job status information during the cloning process.
   */
  namespaceCloneContext?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContext;
  /**
   * @remarks
   * The ID of the project namespace cloning record.
   * 
   * @example
   * 5b95dc6a-4090-40c2-924f-32528197ec8b
   */
  namespaceCloneId?: string;
  /**
   * @remarks
   * The cloning progress for each resource kind.
   */
  namespaceCloneProgress?: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneProgress[];
  /**
   * @remarks
   * The instance ID of the source workspace.
   * 
   * @example
   * f-cn-wwo36qj****
   */
  sourceInstanceId?: string;
  /**
   * @remarks
   * The name of the source workspace.
   * 
   * @example
   * flink-source
   */
  sourceInstanceName?: string;
  /**
   * @remarks
   * The name of the source project namespace.
   * 
   * @example
   * di-59084344584****
   */
  sourceNamespace?: string;
  /**
   * @remarks
   * The ID of the source workspace.
   * 
   * @example
   * edcef******b4f
   */
  sourceWorkspace?: string;
  /**
   * @remarks
   * The expected state.
   * 
   * @example
   * CLONED
   */
  state?: string;
  /**
   * @remarks
   * The current status.
   * 
   * @example
   * INIT
   */
  status?: string;
  /**
   * @remarks
   * The instance ID of the target workspace.
   * 
   * @example
   * f-cn-wwo36qk****
   */
  targetInstanceId?: string;
  /**
   * @remarks
   * The name of the target workspace.
   * 
   * @example
   * flink-target
   */
  targetInstanceName?: string;
  /**
   * @remarks
   * The name of the target project namespace.
   * 
   * @example
   * di-59084344585****
   */
  targetNamespace?: string;
  /**
   * @remarks
   * The ID of the target workspace.
   * 
   * @example
   * f5c23******a9e
   */
  targetWorkspace?: string;
  static names(): { [key: string]: string } {
    return {
      failure: 'Failure',
      namespaceCloneConf: 'NamespaceCloneConf',
      namespaceCloneContext: 'NamespaceCloneContext',
      namespaceCloneId: 'NamespaceCloneId',
      namespaceCloneProgress: 'NamespaceCloneProgress',
      sourceInstanceId: 'SourceInstanceId',
      sourceInstanceName: 'SourceInstanceName',
      sourceNamespace: 'SourceNamespace',
      sourceWorkspace: 'SourceWorkspace',
      state: 'State',
      status: 'Status',
      targetInstanceId: 'TargetInstanceId',
      targetInstanceName: 'TargetInstanceName',
      targetNamespace: 'TargetNamespace',
      targetWorkspace: 'TargetWorkspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failure: 'string',
      namespaceCloneConf: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneConf,
      namespaceCloneContext: DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneContext,
      namespaceCloneId: 'string',
      namespaceCloneProgress: { 'type': 'array', 'itemType': DescribeCloneNamespaceResponseBodyCloneNamespacesNamespaceCloneProgress },
      sourceInstanceId: 'string',
      sourceInstanceName: 'string',
      sourceNamespace: 'string',
      sourceWorkspace: 'string',
      state: 'string',
      status: 'string',
      targetInstanceId: 'string',
      targetInstanceName: 'string',
      targetNamespace: 'string',
      targetWorkspace: 'string',
    };
  }

  validate() {
    if(this.namespaceCloneConf && typeof (this.namespaceCloneConf as any).validate === 'function') {
      (this.namespaceCloneConf as any).validate();
    }
    if(this.namespaceCloneContext && typeof (this.namespaceCloneContext as any).validate === 'function') {
      (this.namespaceCloneContext as any).validate();
    }
    if(Array.isArray(this.namespaceCloneProgress)) {
      $dara.Model.validateArray(this.namespaceCloneProgress);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCloneNamespaceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of project namespace cloning records.
   */
  cloneNamespaces?: DescribeCloneNamespaceResponseBodyCloneNamespaces[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-4718-9012-1234567890AB
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 4
   */
  totalCount?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPage?: number;
  static names(): { [key: string]: string } {
    return {
      cloneNamespaces: 'CloneNamespaces',
      pageIndex: 'PageIndex',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
      totalPage: 'TotalPage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloneNamespaces: { 'type': 'array', 'itemType': DescribeCloneNamespaceResponseBodyCloneNamespaces },
      pageIndex: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
      totalPage: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.cloneNamespaces)) {
      $dara.Model.validateArray(this.cloneNamespaces);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

