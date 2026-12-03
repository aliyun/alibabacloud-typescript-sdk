// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionMessagesRequest extends $dara.Model {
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
   * 首页省略。传当前会话的 GetSession 或 ListSessionMessages 返回的 NextToken 读取更早一页。
   * 
   * @example
   * eyJwYWdlIjoyfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * CreateSession 返回的 Data.SessionId。
   * 
   * This parameter is required.
   * 
   * @example
   * 65b027f1-b896-4ca8-aabb-0c97be3592df
   */
  sessionId?: string;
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
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      sessionId: 'string',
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

