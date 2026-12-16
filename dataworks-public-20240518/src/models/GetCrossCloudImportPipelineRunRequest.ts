// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCrossCloudImportPipelineRunRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the import pipeline run in the destination workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * d4ac6c7f-bd3a-42a9-8ed1-c17efa3ef656
   */
  importPipelineRunId?: string;
  /**
   * @remarks
   * The ID of the destination workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 20000
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      importPipelineRunId: 'ImportPipelineRunId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      importPipelineRunId: 'string',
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

