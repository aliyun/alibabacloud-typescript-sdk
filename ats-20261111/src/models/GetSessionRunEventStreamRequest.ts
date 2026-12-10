// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSessionRunEventStreamRequest extends $dara.Model {
  /**
   * @remarks
   * 最后成功消费的数据帧 Sequence。省略或 "-1" 表示从本轮开头读。仅接受 "-1" 或无前导零的非负十进制整数字符串，最大 9007199254740991。序号属于会话，严格返回该轮中大于游标的公开帧。游标早于本轮时从本轮首帧读，超过 RequestedRun.LastSequence 时返回 InvalidParameter。请求的历史已超出保留范围时返回 EventCursorExpired，请用 GetSession 恢复。
   * 
   * @example
   * 42
   */
  afterSequence?: string;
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
      afterSequence: 'AfterSequence',
      runId: 'RunId',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterSequence: 'string',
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

