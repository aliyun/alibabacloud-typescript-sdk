// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class CreateReferenceFileAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The client request identifier.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The name of the reference file in the object, excluding the directory.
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
   * The reference file. The file is uploaded by using POP file transfer. The maximum size is 10 MiB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/knowledge.md
   */
  resourceFileObject?: Readable;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      fileName: 'FileName',
      objectId: 'ObjectId',
      projectId: 'ProjectId',
      resourceFileObject: 'ResourceFile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      fileName: 'string',
      objectId: 'string',
      projectId: 'number',
      resourceFileObject: 'Readable',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

