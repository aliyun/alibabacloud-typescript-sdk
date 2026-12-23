// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkItemRunSummariesResponseBodyItemsRunSummaryFile extends $dara.Model {
  /**
   * @remarks
   * 工作项文件 ID
   * 
   * @example
   * art_1
   */
  artifactId?: string;
  /**
   * @remarks
   * 文件内容类型
   * 
   * @example
   * text/markdown
   */
  contentType?: string;
  /**
   * @remarks
   * 是否支持下载
   * 
   * @example
   * true
   */
  downloadable?: boolean;
  /**
   * @remarks
   * 报告文件名
   * 
   * @example
   * 运行总结.md
   */
  fileName?: string;
  /**
   * @remarks
   * 是否支持在线预览
   * 
   * @example
   * true
   */
  previewable?: boolean;
  /**
   * @remarks
   * 需重新鉴权的文件访问入口
   * 
   * @example
   * /api/v1/collaboration-groups/work-items/artifacts/access
   */
  refUrl?: string;
  static names(): { [key: string]: string } {
    return {
      artifactId: 'artifactId',
      contentType: 'contentType',
      downloadable: 'downloadable',
      fileName: 'fileName',
      previewable: 'previewable',
      refUrl: 'refUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactId: 'string',
      contentType: 'string',
      downloadable: 'boolean',
      fileName: 'string',
      previewable: 'boolean',
      refUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkItemRunSummariesResponseBodyItemsRunSummaryTools extends $dara.Model {
  /**
   * @remarks
   * The tool name.
   * 
   * @example
   * Sales Analysis Assistant
   */
  name?: string;
  /**
   * @remarks
   * The tool type, such as SKILL or MCP.
   * 
   * @example
   * AGENT
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkItemRunSummariesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The node attempt ID.
   * 
   * @example
   * attempt_1
   */
  attemptId?: string;
  /**
   * @remarks
   * The node attempt sequence number, starting from 1.
   * 
   * @example
   * 1
   */
  attemptSeq?: number;
  /**
   * @remarks
   * The executor ID.
   * 
   * @example
   * agent_1001
   */
  executorId?: string;
  /**
   * @remarks
   * The executor name.
   * 
   * @example
   * Sales Analysis Assistant
   */
  executorName?: string;
  /**
   * @remarks
   * The executor type, such as AGENT or HUMAN.
   * 
   * @example
   * AGENT
   */
  executorType?: string;
  /**
   * @remarks
   * The end time of the node, in ISO8601 format.
   * 
   * @example
   * 2026-11-05T08:05:00Z
   */
  finishedAt?: string;
  /**
   * @remarks
   * The node key.
   * 
   * @example
   * query.amount
   */
  nodeKey?: string;
  /**
   * @remarks
   * The node name.
   * 
   * @example
   * Query sales amount
   */
  nodeName?: string;
  /**
   * @remarks
   * The node status, such as COMPLETED or FAILED.
   * 
   * @example
   * COMPLETED
   */
  nodeStatus?: string;
  /**
   * @remarks
   * The ID of the associated physical plan.
   * 
   * @example
   * plan_v3
   */
  planId?: string;
  /**
   * @remarks
   * The node execution result, as a JSON object.
   * 
   * @example
   * {"rows":3}
   */
  result?: any;
  /**
   * @remarks
   * The body of the run summary. This field is empty if the summary is not generated.
   * 
   * @example
   * Sales amount query completed, returning 3 rows of data
   */
  runSummary?: any;
  /**
   * @remarks
   * The reason for the run summary failure. This field is empty if the generation is successful.
   * 
   * @example
   * Model invocation timed out
   */
  runSummaryError?: string;
  /**
   * @remarks
   * 运行总结报告文件；历史文本总结或文件尚未生成时为空
   * 
   * @example
   * {"artifactId":"art_1","fileName":"运行总结.md","contentType":"text/markdown","refUrl":"/api/v1/collaboration-groups/work-items/artifacts/access?...","previewable":true,"downloadable":true}
   */
  runSummaryFile?: GetWorkItemRunSummariesResponseBodyItemsRunSummaryFile;
  /**
   * @remarks
   * The generation time of the run summary, in ISO8601 format.
   * 
   * @example
   * 2026-11-05T08:06:00Z
   */
  runSummaryGeneratedAt?: string;
  /**
   * @remarks
   * The list of data sources referenced by the run summary.
   * 
   * @example
   * [{"name":"report.md"}]
   */
  runSummarySources?: any[];
  /**
   * @remarks
   * The generation status of the run summary, such as COMPLETED, FAILED, or PROCESSING.
   * 
   * @example
   * COMPLETED
   */
  runSummaryStatus?: string;
  /**
   * @remarks
   * The list of tools used by the run summary.
   * 
   * @example
   * [{"type":"SKILL","name":"sql_query"}]
   */
  runSummaryTools?: GetWorkItemRunSummariesResponseBodyItemsRunSummaryTools[];
  /**
   * @remarks
   * The start time of the node, in ISO8601 format.
   * 
   * @example
   * 2026-11-05T08:00:00Z
   */
  startedAt?: string;
  /**
   * @remarks
   * The node turn sequence number, starting from 1.
   * 
   * @example
   * 1
   */
  turnSeq?: number;
  static names(): { [key: string]: string } {
    return {
      attemptId: 'attemptId',
      attemptSeq: 'attemptSeq',
      executorId: 'executorId',
      executorName: 'executorName',
      executorType: 'executorType',
      finishedAt: 'finishedAt',
      nodeKey: 'nodeKey',
      nodeName: 'nodeName',
      nodeStatus: 'nodeStatus',
      planId: 'planId',
      result: 'result',
      runSummary: 'runSummary',
      runSummaryError: 'runSummaryError',
      runSummaryFile: 'runSummaryFile',
      runSummaryGeneratedAt: 'runSummaryGeneratedAt',
      runSummarySources: 'runSummarySources',
      runSummaryStatus: 'runSummaryStatus',
      runSummaryTools: 'runSummaryTools',
      startedAt: 'startedAt',
      turnSeq: 'turnSeq',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attemptId: 'string',
      attemptSeq: 'number',
      executorId: 'string',
      executorName: 'string',
      executorType: 'string',
      finishedAt: 'string',
      nodeKey: 'string',
      nodeName: 'string',
      nodeStatus: 'string',
      planId: 'string',
      result: 'any',
      runSummary: 'any',
      runSummaryError: 'string',
      runSummaryFile: GetWorkItemRunSummariesResponseBodyItemsRunSummaryFile,
      runSummaryGeneratedAt: 'string',
      runSummarySources: { 'type': 'array', 'itemType': 'any' },
      runSummaryStatus: 'string',
      runSummaryTools: { 'type': 'array', 'itemType': GetWorkItemRunSummariesResponseBodyItemsRunSummaryTools },
      startedAt: 'string',
      turnSeq: 'number',
    };
  }

  validate() {
    if(this.runSummaryFile && typeof (this.runSummaryFile as any).validate === 'function') {
      (this.runSummaryFile as any).validate();
    }
    if(Array.isArray(this.runSummarySources)) {
      $dara.Model.validateArray(this.runSummarySources);
    }
    if(Array.isArray(this.runSummaryTools)) {
      $dara.Model.validateArray(this.runSummaryTools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkItemRunSummariesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The common business status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The run summaries generated for the current plan and current turn. Old summaries are not returned until new summaries are generated for rerun affected nodes.
   * 
   * @example
   * [{"attemptId":"attempt_1","planId":"plan_v3","nodeKey":"query.amount","nodeStatus":"COMPLETED"}]
   */
  items?: GetWorkItemRunSummariesResponseBodyItems[];
  /**
   * @remarks
   * The common error description.
   * 
   * @example
   * The requested resource does not exist
   */
  message?: string;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      items: 'items',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      items: { 'type': 'array', 'itemType': GetWorkItemRunSummariesResponseBodyItems },
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

