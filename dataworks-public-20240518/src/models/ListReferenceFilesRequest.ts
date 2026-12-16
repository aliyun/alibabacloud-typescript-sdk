// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListReferenceFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the node or workflow.
   * 
   * This parameter is required.
   * 
   * @example
   * node-id
   */
  objectId?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 23620
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      objectId: 'ObjectId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectId: 'string',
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

