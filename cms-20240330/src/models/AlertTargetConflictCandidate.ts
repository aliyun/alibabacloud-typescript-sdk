// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictOrigin } from "./AlertTargetConflictOrigin";


export class AlertTargetConflictCandidate extends $dara.Model {
  /**
   * @remarks
   * The opaque reference that binds the current result version and ObjectKey. It is not a long-term business ID or authorization credential.
   * 
   * @example
   * BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBA
   */
  candidateRef?: string;
  /**
   * @remarks
   * The replica modification time in ISO 8601 format, including the time zone. It is interpreted based on the actual database time zone and precision, is not the DTS catch-up time, and can be empty.
   * 
   * @example
   * 2026-11-17T09:00:02Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The original identifier variant of this candidate saved and returned as-is by the new detection. It is not masked and is not used to replace the opaque ObjectKey.
   * 
   * @example
   * cms-contact-1001
   */
  identifier?: string;
  /**
   * @remarks
   * The candidate name saved and returned as-is by the new detection. It is not masked, is displayed as plain text, and does not execute any embedded HTML.
   * 
   * @example
   * On-call contact
   */
  name?: string;
  /**
   * @remarks
   * The observation time in ISO 8601 format, including the time zone. It indicates the time when this candidate was last fully observed during the current detection.
   * 
   * @example
   * 2026-11-17T09:00:02Z
   */
  observedAt?: string;
  /**
   * @remarks
   * The origin type, such as DIRECT_WEBHOOK or CONTACT_CALLBACK. It distinguishes independent objects from contact-derived artifacts.
   * 
   * @example
   * DIRECT_CONTACT
   */
  originKind?: string;
  /**
   * @remarks
   * The origin summary. Equivalent candidates can retain multiple origins. The business identifiers and names of the origins from the new detection are saved and returned as-is without data masking, and physical row IDs are not returned.
   */
  origins?: AlertTargetConflictOrigin[];
  /**
   * @remarks
   * The source of the candidate, such as CMS, ARMS, or OBS. This is result metadata, not a customer input parameter for selecting the detection scope.
   * 
   * @example
   * CMS
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      candidateRef: 'candidateRef',
      gmtModified: 'gmtModified',
      identifier: 'identifier',
      name: 'name',
      observedAt: 'observedAt',
      originKind: 'originKind',
      origins: 'origins',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidateRef: 'string',
      gmtModified: 'string',
      identifier: 'string',
      name: 'string',
      observedAt: 'string',
      originKind: 'string',
      origins: { 'type': 'array', 'itemType': AlertTargetConflictOrigin },
      source: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.origins)) {
      $dara.Model.validateArray(this.origins);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

