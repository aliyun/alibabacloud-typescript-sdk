// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictPolicyPreview extends $dara.Model {
  /**
   * @remarks
   * The expected action. Valid values: CREATE_OBS, UPDATE_OBS, KEEP_OBS, and REQUIRES_REVIEW. The value is null when the action cannot be determined. An approved branch with an unmodifiable type is KEEP_OBS, accompanied by a TYPE_IMMUTABLE_KEEP_OBS warning.
   * 
   * @example
   * UPDATE_OBS
   * 
   * **if can be null:**
   * true
   */
  action?: string;
  /**
   * @remarks
   * The desired policy candidate references. This is an array of actual strings that completely retains the equivalent candidate references of the desired configuration, bound to the same object in the current version. The value can be null when it cannot be determined. It is not stringified or replaced with actual retained references.
   * 
   * **if can be null:**
   * true
   */
  desiredCandidateRefs?: string[];
  /**
   * @remarks
   * The desired configuration source that can be determined, such as CMS, ARMS, or OBS. This is used to distinguish from the actual result where content equivalence prevents writing or type constraints retain OBS. The value is null when it is not determined.
   * 
   * @example
   * OBS
   * 
   * **if can be null:**
   * true
   */
  desiredSource?: string;
  /**
   * @remarks
   * The fallback policy. The value is KEEP_LATEST when the fallback is used. The value is null when no fallback is used. Default values are not added to mask pending states.
   * 
   * @example
   * KEEP_LATEST
   * 
   * **if can be null:**
   * true
   */
  fallbackPolicy?: string;
  /**
   * @remarks
   * Specifies whether the fallback for a missing preferred source is used. This is a Boolean value. The value is true only when the complete input confirms that the preferred source is missing. If the preferred source exists but is contradictory, fails to parse, or is unwritable, it is not treated as a missing fallback.
   * 
   * @example
   * false
   */
  fallbackUsed?: boolean;
  /**
   * @remarks
   * The opaque target identity key in the current result, which is associated with the object from the original List or Get operation. It is not a bare identifier, physical row ID, or authorization credential.
   * 
   * @example
   * opaque-example-contact-key
   */
  objectKey?: string;
  /**
   * @remarks
   * The object type, such as CONTACT, CONTACT_GROUP, ALERT_ROBOT, or WEBHOOK. Schedules are not included. The same identifier with different types or custom types are treated as independent identities.
   * 
   * @example
   * CONTACT
   */
  objectType?: string;
  /**
   * @remarks
   * The observation time in ISO 8601 format, including the time zone. This is the last complete evaluation time for this identity. Switching policies does not update this time.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  observedAt?: string;
  /**
   * @remarks
   * The preferred policy source, which corresponds to CMS, ARMS, or OBS. The value is null when KEEP_LATEST has no single preference or cannot be determined. The CMS source enumeration is not changed to CMS1.0.
   * 
   * @example
   * CMS
   * 
   * **if can be null:**
   * true
   */
  preferredSource?: string;
  /**
   * @remarks
   * The configuration quality warning. This is the security warning code, such as CONFIG_QUALITY or TYPE_IMMUTABLE_KEEP_OBS. The value is null when there is no warning. A determinable retention policy does not imply that quality issues are resolved.
   * 
   * @example
   * The OBS candidate lacks a name, which may affect O&M identification after retention
   * 
   * **if can be null:**
   * true
   */
  qualityWarning?: string;
  /**
   * @remarks
   * The preview reason. This is the security decision code saved by the backend, such as PREFERRED_SOURCE_PRESENT, PREFERRED_SOURCE_ABSENT, CONTENT_EQUAL, DIRECT_ROBOT_PREFERRED, SAME_SOURCE_DIFFERENCE, SAME_SOURCE_TIME_AMBIGUOUS, or RESULT_REDETECTION_REQUIRED. The replication policy algorithm is not executed on the page.
   * 
   * @example
   * The Webhook URLs of the CMS and OBS candidates are inconsistent. CMS is retained according to the policy
   */
  reason?: string;
  /**
   * @remarks
   * The expected retained candidate references. This is an array of actual strings that retains all equivalent origins. The references must belong to the same object candidate set in the current result. The value can be null when it cannot be determined. An empty array does not indicate successful deletion and is not converted to a JSON string.
   * 
   * **if can be null:**
   * true
   */
  retainedCandidateRefs?: string[];
  /**
   * @remarks
   * The expected actual retained configuration source, such as CMS, ARMS, or OBS. KEEP_OBS points to the OBS that is actually kept without being written. This indicates the configuration source rather than the physical authoritative table. The value is null when it cannot be determined.
   * 
   * @example
   * CMS
   * 
   * **if can be null:**
   * true
   */
  retainedSource?: string;
  /**
   * @remarks
   * The preview state. Valid values: AVAILABLE: The decision can be accurately expressed. UNAVAILABLE: The basis is missing or the candidate is pending, and the first one is not arbitrarily selected. NOT_ENABLED: The capability is not enabled. AVAILABLE does not imply that the entire account is migrated or that VERIFY has passed.
   * 
   * @example
   * AVAILABLE
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      desiredCandidateRefs: 'desiredCandidateRefs',
      desiredSource: 'desiredSource',
      fallbackPolicy: 'fallbackPolicy',
      fallbackUsed: 'fallbackUsed',
      objectKey: 'objectKey',
      objectType: 'objectType',
      observedAt: 'observedAt',
      preferredSource: 'preferredSource',
      qualityWarning: 'qualityWarning',
      reason: 'reason',
      retainedCandidateRefs: 'retainedCandidateRefs',
      retainedSource: 'retainedSource',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      desiredCandidateRefs: { 'type': 'array', 'itemType': 'string' },
      desiredSource: 'string',
      fallbackPolicy: 'string',
      fallbackUsed: 'boolean',
      objectKey: 'string',
      objectType: 'string',
      observedAt: 'string',
      preferredSource: 'string',
      qualityWarning: 'string',
      reason: 'string',
      retainedCandidateRefs: { 'type': 'array', 'itemType': 'string' },
      retainedSource: 'string',
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.desiredCandidateRefs)) {
      $dara.Model.validateArray(this.desiredCandidateRefs);
    }
    if(Array.isArray(this.retainedCandidateRefs)) {
      $dara.Model.validateArray(this.retainedCandidateRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

