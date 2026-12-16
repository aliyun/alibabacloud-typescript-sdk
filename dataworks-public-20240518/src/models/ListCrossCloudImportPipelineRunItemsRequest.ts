// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossCloudImportPipelineRunItemsRequest extends $dara.Model {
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
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      importPipelineRunId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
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

