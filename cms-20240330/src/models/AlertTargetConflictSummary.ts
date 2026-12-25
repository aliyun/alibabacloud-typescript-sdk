// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictCandidate } from "./AlertTargetConflictCandidate";
import { AlertTargetConflictPrediction } from "./AlertTargetConflictPrediction";


export class AlertTargetConflictSummary extends $dara.Model {
  /**
   * @remarks
   * 检测时保存的完整候选数组；新检测的业务标识与名称原样返回，不脱敏；同一来源允许多项，不用来源到单值的映射覆盖。
   */
  candidates?: AlertTargetConflictCandidate[];
  /**
   * @remarks
   * 非互斥标签：来源间、来源与目标、同源候选差异。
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
   * 稳定不透明目标身份键；不是裸标识、内容 hash 或授权凭据。
   */
  objectKey?: string;
  /**
   * @remarks
   * CONTACT、CONTACT_GROUP、ALERT_ROBOT 或 WEBHOOK；不包含排班。
   */
  objectType?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本身份最后完整评估的观察时间。
   */
  observedAt?: string;
  /**
   * @remarks
   * 与检测一并保存的预判；未启用时 State 为 NOT_ENABLED。
   */
  prediction?: AlertTargetConflictPrediction;
  static names(): { [key: string]: string } {
    return {
      candidates: 'candidates',
      conflictKinds: 'conflictKinds',
      conflictSources: 'conflictSources',
      differenceFields: 'differenceFields',
      objectKey: 'objectKey',
      objectType: 'objectType',
      observedAt: 'observedAt',
      prediction: 'prediction',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidates: { 'type': 'array', 'itemType': AlertTargetConflictCandidate },
      conflictKinds: { 'type': 'array', 'itemType': 'string' },
      conflictSources: { 'type': 'array', 'itemType': 'string' },
      differenceFields: { 'type': 'array', 'itemType': 'string' },
      objectKey: 'string',
      objectType: 'string',
      observedAt: 'string',
      prediction: AlertTargetConflictPrediction,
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
    if(this.prediction && typeof (this.prediction as any).validate === 'function') {
      (this.prediction as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

