// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCrossCloudExportPipelineRunRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the export run in the source workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 91bcd889-589a-4b97-94d0-5ec2c204b47c
   */
  exportPipelineRunId?: string;
  /**
   * @remarks
   * The ID of the source workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      exportPipelineRunId: 'ExportPipelineRunId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exportPipelineRunId: 'string',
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

