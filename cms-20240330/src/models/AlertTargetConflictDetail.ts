// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictCandidate } from "./AlertTargetConflictCandidate";
import { AlertTargetConflictFieldRow } from "./AlertTargetConflictFieldRow";
import { AlertTargetConflictPair } from "./AlertTargetConflictPair";
import { AlertTargetConflictPrediction } from "./AlertTargetConflictPrediction";


export class AlertTargetConflictDetail extends $dara.Model {
  /**
   * @remarks
   * 所有检测时保存的候选；新检测的业务标识与名称原样返回，不脱敏，保留同源多值与原点。
   */
  candidates?: AlertTargetConflictCandidate[];
  /**
   * @remarks
   * 来源间、来源与目标、同源候选差异的非互斥标签。
   */
  conflictKinds?: string[];
  /**
   * @remarks
   * 参与冲突的 CMS、ARMS、OBS 来源标签。
   */
  conflictSources?: string[];
  /**
   * @remarks
   * 检测时保存的差异字段名或路径；新检测保留动态键原文，不脱敏。
   */
  differenceFields?: string[];
  /**
   * @remarks
   * 本次详情页的字段行；新检测的字段值与路径不脱敏，保留原值及类型；页大小及游标在响应顶层 MaxResults、NextToken，TotalCount 是所选比较对和视图的字段行总数。
   */
  fieldRows?: AlertTargetConflictFieldRow[];
  /**
   * @remarks
   * 当前成功结果中的稳定不透明目标身份键。
   */
  objectKey?: string;
  /**
   * @remarks
   * CONTACT、CONTACT_GROUP、ALERT_ROBOT 或 WEBHOOK。
   */
  objectType?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本身份最后完整观察时间，不是当前配置时间。
   */
  observedAt?: string;
  /**
   * @remarks
   * 通过 Pair 或左右 CandidateRef 选择已保存比较对，不能选择其他对象或版本中的引用。
   */
  pairs?: AlertTargetConflictPair[];
  /**
   * @remarks
   * 检测阶段保存的预判，不在详情查询时重新计算。
   */
  prediction?: AlertTargetConflictPrediction;
  /**
   * @remarks
   * DIFFERENCES 仅差异字段；COMPARED_FIELDS 全部比较白名单字段；新检测不屏蔽这些字段中的业务值，不新增或支持 RAW 视图。
   */
  view?: string;
  static names(): { [key: string]: string } {
    return {
      candidates: 'candidates',
      conflictKinds: 'conflictKinds',
      conflictSources: 'conflictSources',
      differenceFields: 'differenceFields',
      fieldRows: 'fieldRows',
      objectKey: 'objectKey',
      objectType: 'objectType',
      observedAt: 'observedAt',
      pairs: 'pairs',
      prediction: 'prediction',
      view: 'view',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidates: { 'type': 'array', 'itemType': AlertTargetConflictCandidate },
      conflictKinds: { 'type': 'array', 'itemType': 'string' },
      conflictSources: { 'type': 'array', 'itemType': 'string' },
      differenceFields: { 'type': 'array', 'itemType': 'string' },
      fieldRows: { 'type': 'array', 'itemType': AlertTargetConflictFieldRow },
      objectKey: 'string',
      objectType: 'string',
      observedAt: 'string',
      pairs: { 'type': 'array', 'itemType': AlertTargetConflictPair },
      prediction: AlertTargetConflictPrediction,
      view: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.candidates)) {
      $dara.Model.validateArray(this.candidates);
    }
    if(Array.isArray(this.conflictKinds)) {
      $dara.Model.validateArray(this.conflictKinds);
    }
    if(Array.isArray(this.conflictSources)) {
      $dara.Model.validateArray(this.conflictSources);
    }
    if(Array.isArray(this.differenceFields)) {
      $dara.Model.validateArray(this.differenceFields);
    }
    if(Array.isArray(this.fieldRows)) {
      $dara.Model.validateArray(this.fieldRows);
    }
    if(Array.isArray(this.pairs)) {
      $dara.Model.validateArray(this.pairs);
    }
    if(this.prediction && typeof (this.prediction as any).validate === 'function') {
      (this.prediction as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

