// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateReferenceFileRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the resource file in the object, excluding the directory path.
   * 
   * This parameter is required.
   * 
   * @example
   * knowledge.md
   */
  fileName?: string;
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
   * The ID of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 23620
   */
  projectId?: number;
  /**
   * @remarks
   * The resource file. The file is uploaded by using POP file transfer. The maximum size is 10 MiB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/knowledge.md
   */
  resourceFile?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      objectId: 'ObjectId',
      projectId: 'ProjectId',
      resourceFile: 'ResourceFile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      objectId: 'string',
      projectId: 'number',
      resourceFile: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

