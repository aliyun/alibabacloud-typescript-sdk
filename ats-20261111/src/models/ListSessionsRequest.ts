// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionsRequest extends $dara.Model {
  /**
   * @remarks
   * false 列出未归档会话。true 列出归档会话。后续页沿用原筛选条件。
   * 
   * @example
   * true
   */
  archived?: boolean;
  /**
   * @remarks
   * 按用户提供的标题关键字筛选，最多 255 个字符。
   * 
   * @example
   * 登录
   */
  keyword?: string;
  /**
   * @remarks
   * 调用方希望读取的单页条数，1–100，默认为 20。
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * 上一页返回的不透明游标。首页省略，翻页时原样传回。
   * 
   * @example
   * eyJwYWdlIjoyfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * 从授权工作空间配置或 ListWorkspaces 取得的 UUID。
   * 
   * This parameter is required.
   * 
   * @example
   * 10508330-906a-4b02-94e8-665fe94085a1
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      archived: 'Archived',
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archived: 'boolean',
      keyword: 'string',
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

