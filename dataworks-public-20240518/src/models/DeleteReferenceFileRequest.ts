// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteReferenceFileRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the resource file in the object, excluding the directory.
   * 
   * This parameter is required.
   * 
   * @example
   * knowledge.md
   */
  fileName?: string;
  /**
   * @remarks
   * The ID of the associated node or workflow.
   * 
   * This parameter is required.
   * 
   * @example
   * node-id
   */
  objectId?: string;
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
      fileName: 'FileName',
      objectId: 'ObjectId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      objectId: 'string',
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

