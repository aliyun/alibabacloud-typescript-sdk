// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKnowledgeFileRequest extends $dara.Model {
  /**
   * @remarks
   * 领域返回的不透明标识
   * 
   * This parameter is required.
   * 
   * @example
   * e558484f-2726-5c7c-8d7f-917dec4c80eb
   */
  fileId?: string;
  /**
   * @remarks
   * UUID 标识
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      fileId: 'FileId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

