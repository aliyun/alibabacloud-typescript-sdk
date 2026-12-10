// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictPrediction extends $dara.Model {
  /**
   * @remarks
   * The predicted action. Valid values: CREATE_OBS, UPDATE_OBS, KEEP_OBS, and REQUIRES_REVIEW. This parameter is returned only when the prediction is available.
   * 
   * @example
   * UPDATE_OBS
   */
  action?: string;
  /**
   * @remarks
   * The predicted reason, such as TARGET_ABSENT, CONTENT_EQUAL, SOURCE_NEWER, TYPE_IMMUTABLE, or SAME_SOURCE_TIME_AMBIGUOUS. This is a security rule code.
   * 
   * @example
   * The preferred source CMS for the policy has available candidates
   */
  reason?: string;
  /**
   * @remarks
   * The security reference of the selected candidate. This parameter is empty when no candidate is selected.
   * 
   * @example
   * opaque-cms-1
   */
  selectedCandidateRef?: string;
  /**
   * @remarks
   * The selected source. This parameter is returned only when the algorithm can definitively select a complete source. The priority of CMS is higher than that of ARMS. A lower-priority source is not used as a fallback when the selection is unresolved.
   * 
   * @example
   * CMS
   */
  selectedSource?: string;
  /**
   * @remarks
   * The prediction state. Valid values:
   * - AVAILABLE: Predictable.
   * - UNAVAILABLE: Unresolved due to identical source content or sequence order, and no candidate is selected.
   * - NOT_ENABLED: The capability is not enabled.
   * 
   * @example
   * AVAILABLE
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

