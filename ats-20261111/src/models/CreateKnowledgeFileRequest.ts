// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKnowledgeFileRequest extends $dara.Model {
  /**
   * @remarks
   * 同一逻辑请求重试保持不变
   * 
   * This parameter is required.
   * 
   * @example
   * login-regression-001
   */
  clientToken?: string;
  /**
   * @remarks
   * 领域返回的不透明标识
   * 
   * This parameter is required.
   * 
   * @example
   * bb8ffd40-5fad-5833-872b-13cd89778b3e
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * 库内相对路径
   * 
   * This parameter is required.
   * 
   * @example
   * regression/login.md
   */
  relativePath?: string;
  /**
   * @remarks
   * 领域返回的不透明标识
   * 
   * This parameter is required.
   * 
   * @example
   * 62911584-31ea-5300-a449-e1d87f2cb843
   */
  uploadId?: string;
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
      clientToken: 'ClientToken',
      knowledgeBaseId: 'KnowledgeBaseId',
      relativePath: 'RelativePath',
      uploadId: 'UploadId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      knowledgeBaseId: 'string',
      relativePath: 'string',
      uploadId: 'string',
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

