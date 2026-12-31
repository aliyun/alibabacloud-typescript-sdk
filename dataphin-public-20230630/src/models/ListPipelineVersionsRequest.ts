// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelineVersionsRequestContext extends $dara.Model {
  /**
   * @remarks
   * The current operating environment. Valid values: DEV: the development environment. PROD: the production environment.
   * 
   * This parameter is required.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The ID of the project to which the task to be operated belongs. Workflows only support BASIC projects.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPipelineVersionsRequestQueryId extends $dara.Model {
  /**
   * @remarks
   * The file ID corresponding to the task. This parameter is mutually exclusive with the other two task identifiers. Specify only one of the three.
   * 
   * @example
   * 23456
   */
  fileId?: number;
  /**
   * @remarks
   * The scheduling node ID corresponding to the task. This parameter is mutually exclusive with the other two task identifiers. Specify only one of the three.
   * 
   * @example
   * n_12345
   */
  nodeId?: string;
  /**
   * @remarks
   * The pipeline ID of the task. This parameter is mutually exclusive with the other two task identifiers. Specify only one of the three.
   * 
   * @example
   * 12345
   */
  pipelineId?: number;
  static names(): { [key: string]: string } {
    return {
      fileId: 'FileId',
      nodeId: 'NodeId',
      pipelineId: 'PipelineId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileId: 'number',
      nodeId: 'string',
      pipelineId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPipelineVersionsRequest extends $dara.Model {
  /**
   * @remarks
   * The request context information.
   * 
   * This parameter is required.
   */
  context?: ListPipelineVersionsRequestContext;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operating user.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The task identifier used to query submit records. You must specify one and only one of PipelineId, FileId, or NodeId.
   * 
   * This parameter is required.
   */
  queryId?: ListPipelineVersionsRequestQueryId;
  static names(): { [key: string]: string } {
    return {
      context: 'Context',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      queryId: 'QueryId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: ListPipelineVersionsRequestContext,
      opTenantId: 'number',
      opUserId: 'string',
      queryId: ListPipelineVersionsRequestQueryId,
    };
  }

  validate() {
    if(this.context && typeof (this.context as any).validate === 'function') {
      (this.context as any).validate();
    }
    if(this.queryId && typeof (this.queryId as any).validate === 'function') {
      (this.queryId as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

