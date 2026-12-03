// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListKnowledgeFilesRequest extends $dara.Model {
  /**
   * @remarks
   * 目录路径
   * 
   * @example
   * regression/login
   */
  directoryPath?: string;
  /**
   * @remarks
   * 关键词
   * 
   * @example
   * 登录
   */
  keyword?: string;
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
   * 每页条数
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * 服务端生成的分页游标
   * 
   * @example
   * eyJwYWdlIjoyfQ
   */
  nextToken?: string;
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
      directoryPath: 'DirectoryPath',
      keyword: 'Keyword',
      knowledgeBaseId: 'KnowledgeBaseId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directoryPath: 'string',
      keyword: 'string',
      knowledgeBaseId: 'string',
      maxResults: 'number',
      nextToken: 'string',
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

