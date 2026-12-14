// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictCandidate } from "./AlertTargetConflictCandidate";
import { AlertTargetConflictFieldRow } from "./AlertTargetConflictFieldRow";
import { AlertTargetConflictPair } from "./AlertTargetConflictPair";
import { AlertTargetConflictPrediction } from "./AlertTargetConflictPrediction";


export class AlertTargetConflictDetail extends $dara.Model {
  /**
   * @remarks
   * The candidates saved during detection. Business identifiers and names from new detections are returned as-is without masking, preserving multi-values and origins from the same source.
   */
  candidates?: AlertTargetConflictCandidate[];
  /**
   * @remarks
   * The non-mutually exclusive labels for differences between sources, between source and target, and among candidates from the same source.
   */
  conflictKinds?: string[];
  /**
   * @remarks
   * The source labels for CMS, ARMS, and OBS involved in the conflict.
   */
  conflictSources?: string[];
  /**
   * @remarks
   * The difference field names or paths saved during detection. The original text of dynamic keys in new detections is preserved without masking.
   */
  differenceFields?: string[];
  /**
   * @remarks
   * The field rows for this details page. Field values and paths in new detections are not masked, preserving original values and types. The page size and cursor are located at the top level of the response as MaxResults and NextToken. TotalCount is the total number of field rows for the selected comparison pair and view.
   */
  fieldRows?: AlertTargetConflictFieldRow[];
  /**
   * @remarks
   * The stable and opaque target identity key in the current successful result.
   * 
   * @example
   * opaque-example-contact-key
   */
  objectKey?: string;
  /**
   * @remarks
   * The object type. Valid values: CONTACT, CONTACT_GROUP, ALERT_ROBOT, and WEBHOOK.
   * 
   * @example
   * CONTACT
   */
  objectType?: string;
  /**
   * @remarks
   * The last complete observation time for this identity in ISO 8601 format with time zone. This is not the current configuration time.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  observedAt?: string;
  /**
   * @remarks
   * The saved comparison pairs selected by Pair or left and right CandidateRef. References from other objects or versions cannot be selected.
   */
  pairs?: AlertTargetConflictPair[];
  /**
   * @remarks
   * The prediction saved during the detection phase. It is not recalculated during details queries.
   */
  prediction?: AlertTargetConflictPrediction;
  /**
   * @remarks
   * The field view. Valid values: DIFFERENCES for difference fields only, and COMPARED_FIELDS for all compared whitelist fields. Business values in these fields are not masked in new detections. The RAW view is not added or supported.
   * 
   * @example
   * DIFFERENCES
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

