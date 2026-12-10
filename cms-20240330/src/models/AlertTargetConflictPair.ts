// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictPair extends $dara.Model {
  /**
   * @remarks
   * The conflict category. SOURCE_SOURCE_DIFFERENCE indicates differences between sources. SOURCE_TARGET_DIFFERENCE indicates differences between the source and OBS. SAME_SOURCE_DIFFERENCE indicates differences between candidates from the same source.
   * 
   * @example
   * SOURCE_SOURCE_DIFFERENCE
   */
  conflictKind?: string;
  /**
   * @remarks
   * The names or paths of the difference fields saved during detection. New detections retain the original text of dynamic keys without masking.
   */
  differenceFields?: string[];
  /**
   * @remarks
   * The CandidateRef in the Candidates array.
   * 
   * @example
   * opaque-cms-1
   */
  leftCandidateRef?: string;
  /**
   * @remarks
   * The opaque identifier of the saved comparison pair, which can be used as the Pair parameter in detail requests. It is valid only within the current result version and ObjectKey.
   * 
   * @example
   * pair-0001
   */
  pair?: string;
  /**
   * @remarks
   * The CandidateRef in the Candidates array.
   * 
   * @example
   * opaque-obs-1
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

