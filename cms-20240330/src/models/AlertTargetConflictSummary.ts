// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictCandidate } from "./AlertTargetConflictCandidate";
import { AlertTargetConflictPrediction } from "./AlertTargetConflictPrediction";


export class AlertTargetConflictSummary extends $dara.Model {
  /**
   * @remarks
   * The complete candidate array saved during detection. Business identifiers and names from new detections are returned as-is without masking. Multiple items from the same source are allowed, and source-to-single-value mapping overrides are not used.
   */
  candidates?: AlertTargetConflictCandidate[];
  /**
   * @remarks
   * The non-mutually exclusive tags, including inter-source, source-to-target, and same-source candidate differences.
   */
  conflictKinds?: string[];
  /**
   * @remarks
   * The CMS, ARMS, and OBS source tags involved in the conflict.
   */
  conflictSources?: string[];
  /**
   * @remarks
   * The difference field names or paths saved during detection. The original text of dynamic keys from new detections is retained without masking.
   */
  differenceFields?: string[];
  /**
   * @remarks
   * The stable and opaque target identity key, which is not a raw identifier, content hash, or authorization credential.
   * 
   * @example
   * opaque-example-contact-key
   */
  objectKey?: string;
  /**
   * @remarks
   * The object type, such as CONTACT, CONTACT_GROUP, ALERT_ROBOT, or WEBHOOK. Schedules are not included.
   * 
   * @example
   * CONTACT
   */
  objectType?: string;
  /**
   * @remarks
   * The observation time in ISO 8601 format with time zone, indicating the last complete evaluation time for this identity.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  observedAt?: string;
  /**
   * @remarks
   * The prediction saved along with the detection. When disabled, the state is NOT_ENABLED.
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

