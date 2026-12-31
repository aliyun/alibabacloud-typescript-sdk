// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ComparePipelineVersionsRequestCompareCommand extends $dara.Model {
  /**
   * @remarks
   * The left commit version number, which is obtained from the Version parameter of ListPipelineVersions. If this parameter is omitted, the current draft is used.
   * 
   * @example
   * 7
   */
  leftVersion?: number;
  /**
   * @remarks
   * The pipeline ID of the task.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  pipelineId?: number;
  /**
   * @remarks
   * The right commit version number. If this parameter is omitted, the latest submitted version is used for BASIC projects, and the latest published version is used for dual-environment projects. Specify this parameter when no online version is available.
   * 
   * @example
   * 8
   */
  rightVersion?: number;
  static names(): { [key: string]: string } {
    return {
      leftVersion: 'LeftVersion',
      pipelineId: 'PipelineId',
      rightVersion: 'RightVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      leftVersion: 'number',
      pipelineId: 'number',
      rightVersion: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ComparePipelineVersionsRequestContext extends $dara.Model {
  /**
   * @remarks
   * The current operation environment. DEV indicates the development environment, and PROD indicates the production environment.
   * 
   * This parameter is required.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The ID of the project to which the task to be operated belongs. Workflows support only BASIC projects.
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

export class ComparePipelineVersionsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the pipeline and version numbers to be compared. If only PipelineId is provided, the current draft and the online version are compared.
   * 
   * This parameter is required.
   */
  compareCommand?: ComparePipelineVersionsRequestCompareCommand;
  /**
   * @remarks
   * The request context information.
   * 
   * This parameter is required.
   */
  context?: ComparePipelineVersionsRequestContext;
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
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      compareCommand: 'CompareCommand',
      context: 'Context',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      compareCommand: ComparePipelineVersionsRequestCompareCommand,
      context: ComparePipelineVersionsRequestContext,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.compareCommand && typeof (this.compareCommand as any).validate === 'function') {
      (this.compareCommand as any).validate();
    }
    if(this.context && typeof (this.context as any).validate === 'function') {
      (this.context as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

