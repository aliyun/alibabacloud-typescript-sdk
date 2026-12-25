// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictPair extends $dara.Model {
  /**
   * @remarks
   * SOURCE_SOURCE_DIFFERENCE：来源之间不同；SOURCE_TARGET_DIFFERENCE：来源与 OBS 不同；SAME_SOURCE_DIFFERENCE：同源候选不同。
   */
  conflictKind?: string;
  /**
   * @remarks
   * 检测时保存的差异字段名或路径；新检测保留动态键原文，不脱敏。
   */
  differenceFields?: string[];
  /**
   * @remarks
   * 对应 Candidates 数组中的 CandidateRef。
   */
  leftCandidateRef?: string;
  /**
   * @remarks
   * 保存的比较对不透明标识，可作为详情请求 Pair；仅在本结果版本和 ObjectKey 内有效。
   */
  pair?: string;
  /**
   * @remarks
   * 对应 Candidates 数组中的 CandidateRef。
   */
  rightCandidateRef?: string;
  static names(): { [key: string]: string } {
    return {
      conflictKind: 'conflictKind',
      differenceFields: 'differenceFields',
      leftCandidateRef: 'leftCandidateRef',
      pair: 'pair',
      rightCandidateRef: 'rightCandidateRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflictKind: 'string',
      differenceFields: { 'type': 'array', 'itemType': 'string' },
      leftCandidateRef: 'string',
      pair: 'string',
      rightCandidateRef: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.differenceFields)) {
      $dara.Model.validateArray(this.differenceFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

