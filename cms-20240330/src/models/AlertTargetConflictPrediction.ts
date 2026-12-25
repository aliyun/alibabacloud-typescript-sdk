// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictPrediction extends $dara.Model {
  /**
   * @remarks
   * CREATE_OBS、UPDATE_OBS、KEEP_OBS 或 REQUIRES_REVIEW；仅在预判可用时返回。
   */
  action?: string;
  /**
   * @remarks
   * 例如 TARGET_ABSENT、CONTENT_EQUAL、SOURCE_NEWER、TYPE_IMMUTABLE、SAME_SOURCE_TIME_AMBIGUOUS；是安全规则码。
   */
  reason?: string;
  /**
   * @remarks
   * 选定候选的安全引用，未能选定时为空。
   */
  selectedCandidateRef?: string;
  /**
   * @remarks
   * 仅算法确实可选定完整来源时返回，优先级 CMS 高于 ARMS；未决时不以低优先来源兜底。
   */
  selectedSource?: string;
  /**
   * @remarks
   * AVAILABLE：可预判；UNAVAILABLE：同源内容或时间等未决，不任选候选；NOT_ENABLED：能力未启用。
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      reason: 'reason',
      selectedCandidateRef: 'selectedCandidateRef',
      selectedSource: 'selectedSource',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      reason: 'string',
      selectedCandidateRef: 'string',
      selectedSource: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

