// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartSessionRunShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 与 Resume 恰选一项，携带用户本轮的新问题。
   */
  messageShrink?: string;
  /**
   * @remarks
   * 本轮使用的工作空间资源引用，可省略。已解析的文档或图片使用 KnowledgeRefs。
   */
  resourcesShrink?: string;
  /**
   * @remarks
   * 与 Message 恰选一项，依据 GetSession 或 STATE_SNAPSHOT 的 PendingInterrupt 回复，使用新的 RunId。
   */
  resumeShrink?: string;
  /**
   * @remarks
   * 调用方为一轮生成并保存的 UUID。按该轮查询、取消或重试时复用。
   * 
   * This parameter is required.
   * 
   * @example
   * 51c15571-98e4-432f-879a-b9a6dd7af590
   */
  runId?: string;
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
      messageShrink: 'Message',
      resourcesShrink: 'Resources',
      resumeShrink: 'Resume',
      runId: 'RunId',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messageShrink: 'string',
      resourcesShrink: 'string',
      resumeShrink: 'string',
      runId: 'string',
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

