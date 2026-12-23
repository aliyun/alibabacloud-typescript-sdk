// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomAnalysisOutput } from "./CleanRoomAnalysisOutput";
import { CleanRoomAnalysisParameter } from "./CleanRoomAnalysisParameter";
import { CleanRoomReview } from "./CleanRoomReview";


export class CleanRoomAnalysis extends $dara.Model {
  /**
   * @remarks
   * 分析唯一标识，由服务端生成，格式为 cra- 加 UUID。
   * 
   * @example
   * cra-123e4567-e89b-12d3-a456-426614174000
   */
  analysisId?: string;
  /**
   * @remarks
   * 最新版本的审批状态，取值：PENDING_REVIEW（待审批）、APPROVED（已批准）、REJECTED（已拒绝）、SUPERSEDED（已被新版本取代）。
   * 
   * @example
   * APPROVED
   */
  approvalStatus?: string;
  /**
   * @remarks
   * 分析所属 Clean Room 的 ID。
   * 
   * @example
   * cr-123e4567-e89b-12d3-a456-426614174000
   */
  cleanRoomId?: string;
  /**
   * @remarks
   * 最新版本的分析代码内容（敏感字段），仅 GetCleanRoomAnalysis 返回。
   * 
   * @example
   * SELECT a.city, COUNT(*) AS cnt FROM partner_a.users a JOIN partner_b.orders b ON a.uid = b.uid GROUP BY a.city
   */
  content?: string;
  /**
   * @remarks
   * 最新版本分析代码内容的 64 位小写十六进制 SHA-256 校验值。
   * 
   * @example
   * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
   */
  contentSha256?: string;
  /**
   * @remarks
   * 分析创建时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735689600000
   */
  createdAt?: number;
  /**
   * @remarks
   * 创建该分析的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  createdBy?: string;
  /**
   * @remarks
   * 当前最新修订版本号，从 1 开始递增，最多 10 个版本。
   * 
   * @example
   * 1
   */
  latestRevision?: number;
  /**
   * @remarks
   * 分析名称，在同一 Clean Room 内唯一，匹配 [A-Za-z][A-Za-z0-9_]{0,127}。
   * 
   * @example
   * daily_overlap_stats
   */
  name?: string;
  /**
   * @remarks
   * 最新版本声明的输出表定义，SQL 分析必须且仅声明 1 张输出表。
   */
  outputs?: CleanRoomAnalysisOutput[];
  /**
   * @remarks
   * 最新版本声明的可传入运行时参数定义，最多 50 个。
   */
  parameters?: CleanRoomAnalysisParameter[];
  /**
   * @remarks
   * 最新版本代码读取的资产列表，每项格式为 <参与方别名>.<资产别名>。
   */
  referencedAssets?: string[];
  /**
   * @remarks
   * 最新版本收到的各参与方审批记录列表，仅 GetCleanRoomAnalysis 返回。
   */
  reviews?: CleanRoomReview[];
  /**
   * @remarks
   * 最新版本允许发起运行的唯一参与方别名。
   * 
   * @example
   * partner_a
   */
  runnerAlias?: string;
  /**
   * @remarks
   * 最新版本指定的计算运行时类型，当前取值：MANAGED_SANDBOX。
   * 
   * @example
   * MANAGED_SANDBOX
   */
  runtimeType?: string;
  /**
   * @remarks
   * 分析语言类型，当前取值：SQL。
   * 
   * @example
   * SQL
   */
  type?: string;
  /**
   * @remarks
   * 分析最近一次更新时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735693200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * 最近一次更新该分析的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  updatedBy?: string;
  /**
   * @remarks
   * 创建该分析的参与方别名。
   * 
   * @example
   * partner_a
   */
  uploaderAlias?: string;
  static names(): { [key: string]: string } {
    return {
      analysisId: 'analysisId',
      approvalStatus: 'approvalStatus',
      cleanRoomId: 'cleanRoomId',
      content: 'content',
      contentSha256: 'contentSha256',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      latestRevision: 'latestRevision',
      name: 'name',
      outputs: 'outputs',
      parameters: 'parameters',
      referencedAssets: 'referencedAssets',
      reviews: 'reviews',
      runnerAlias: 'runnerAlias',
      runtimeType: 'runtimeType',
      type: 'type',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
      uploaderAlias: 'uploaderAlias',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisId: 'string',
      approvalStatus: 'string',
      cleanRoomId: 'string',
      content: 'string',
      contentSha256: 'string',
      createdAt: 'number',
      createdBy: 'string',
      latestRevision: 'number',
      name: 'string',
      outputs: { 'type': 'array', 'itemType': CleanRoomAnalysisOutput },
      parameters: { 'type': 'array', 'itemType': CleanRoomAnalysisParameter },
      referencedAssets: { 'type': 'array', 'itemType': 'string' },
      reviews: { 'type': 'array', 'itemType': CleanRoomReview },
      runnerAlias: 'string',
      runtimeType: 'string',
      type: 'string',
      updatedAt: 'number',
      updatedBy: 'string',
      uploaderAlias: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.outputs)) {
      $dara.Model.validateArray(this.outputs);
    }
    if(Array.isArray(this.parameters)) {
      $dara.Model.validateArray(this.parameters);
    }
    if(Array.isArray(this.referencedAssets)) {
      $dara.Model.validateArray(this.referencedAssets);
    }
    if(Array.isArray(this.reviews)) {
      $dara.Model.validateArray(this.reviews);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

