// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomRunAsset } from "./CleanRoomRunAsset";
import { CleanRoomRunOutput } from "./CleanRoomRunOutput";


export class CleanRoomRun extends $dara.Model {
  /**
   * @remarks
   * 本次运行所执行的分析名称。
   * 
   * @example
   * daily_overlap_stats
   */
  analysisName?: string;
  /**
   * @remarks
   * 启动运行时冻结的各引用资产版本与 Paimon Snapshot ID，仅 GetCleanRoomRun 返回。
   */
  assets?: CleanRoomRunAsset[];
  /**
   * @remarks
   * 本次运行所属 Clean Room 的 ID。
   * 
   * @example
   * cr-123e4567-e89b-12d3-a456-426614174000
   */
  cleanRoomId?: string;
  /**
   * @remarks
   * 本次运行冻结的分析代码 64 位小写十六进制 SHA-256 校验值。
   * 
   * @example
   * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
   */
  contentSha256?: string;
  /**
   * @remarks
   * 运行记录提交时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735689600000
   */
  createdAt?: number;
  /**
   * @remarks
   * 运行失败时的脱敏错误摘要（最长 2048 个字符），运行未失败时为空。
   * 
   * @example
   * Output table overlap_summary exceeded maxRows limit 10000.
   */
  errorMessage?: string;
  /**
   * @remarks
   * 运行进入终态（SUCCEEDED 或 FAILED）的时间，Unix 毫秒时间戳，未结束时为空。
   * 
   * @example
   * 1735689720000
   */
  finishedAt?: number;
  /**
   * @remarks
   * 本次运行产生的输出表状态与交付信息，仅 GetCleanRoomRun 返回。
   */
  outputs?: CleanRoomRunOutput[];
  /**
   * @remarks
   * 本次运行解析生效的参数键值映射（包含显式传入值及补齐的默认值）。
   */
  parameters?: { [key: string]: string };
  /**
   * @remarks
   * 本次运行所执行的已批准分析版本号。
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 运行唯一标识，由服务端生成，格式为 crr- 加 UUID。
   * 
   * @example
   * crr-123e4567-e89b-12d3-a456-426614174000
   */
  runId?: string;
  /**
   * @remarks
   * 发起本次运行的参与方别名。
   * 
   * @example
   * partner_a
   */
  runnerAlias?: string;
  /**
   * @remarks
   * 本次运行使用的计算运行时类型，当前取值：MANAGED_SANDBOX。
   * 
   * @example
   * MANAGED_SANDBOX
   */
  runtimeType?: string;
  /**
   * @remarks
   * 运行时开始执行作业的时间，Unix 毫秒时间戳，尚未开始时为空。
   * 
   * @example
   * 1735689615000
   */
  startedAt?: number;
  /**
   * @remarks
   * 当前执行状态，取值：PENDING（待调度）、DISPATCHING（派发中）、RUNNING（运行中）、SUCCEEDED（成功）、FAILED（失败）。
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      analysisName: 'analysisName',
      assets: 'assets',
      cleanRoomId: 'cleanRoomId',
      contentSha256: 'contentSha256',
      createdAt: 'createdAt',
      errorMessage: 'errorMessage',
      finishedAt: 'finishedAt',
      outputs: 'outputs',
      parameters: 'parameters',
      revision: 'revision',
      runId: 'runId',
      runnerAlias: 'runnerAlias',
      runtimeType: 'runtimeType',
      startedAt: 'startedAt',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisName: 'string',
      assets: { 'type': 'array', 'itemType': CleanRoomRunAsset },
      cleanRoomId: 'string',
      contentSha256: 'string',
      createdAt: 'number',
      errorMessage: 'string',
      finishedAt: 'number',
      outputs: { 'type': 'array', 'itemType': CleanRoomRunOutput },
      parameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      revision: 'number',
      runId: 'string',
      runnerAlias: 'string',
      runtimeType: 'string',
      startedAt: 'number',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.assets)) {
      $dara.Model.validateArray(this.assets);
    }
    if(Array.isArray(this.outputs)) {
      $dara.Model.validateArray(this.outputs);
    }
    if(this.parameters) {
      $dara.Model.validateMap(this.parameters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

