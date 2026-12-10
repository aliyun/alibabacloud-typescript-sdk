// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictQualityIssue extends $dara.Model {
  /**
   * @remarks
   * The security candidate reference where the configuration quality issue occurs.
   * 
   * @example
   * opaque-obs-1
   */
  candidateRef?: string;
  /**
   * @remarks
   * The secure opaque reference to the associated field, which can be empty.
   * 
   * @example
   * name
   */
  fieldRef?: string;
  /**
   * @remarks
   * The business identifier saved and returned as-is by the new detection without masking.
   * 
   * @example
   * obs-contact-2002
   */
  identifier?: string;
  /**
   * @remarks
   * The security configuration quality rule code, which does not include the original configuration or parsing exceptions.
   * 
   * @example
   * MISSING_NAME
   */
  issueCode?: string;
  /**
   * @remarks
   * The opaque quality prompt key bound to the current version.
   * 
   * @example
   * qi-0001
   */
  issueKey?: string;
  /**
   * @remarks
   * The general security description, which does not include URLs, dynamic sensitive keys, credentials, or original configurations.
   * 
   * @example
   * The candidate is missing a name, which may affect O&M identification if retained
   */
  message?: string;
  /**
   * @remarks
   * The object name saved and returned as-is by the new detection without masking and displayed in plain text.
   * 
   * @example
   * oncall-backup
   */
  name?: string;
  /**
   * @remarks
   * The opaque key associated with the target identity, which does not prove that this object simultaneously has content conflicts.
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
   * The complete observation time when this prompt is generated, in ISO 8601 format including the time zone.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  observedAt?: string;
  /**
   * @remarks
   * The security origin type that distinguishes independent objects from contact derivatives.
   * 
   * @example
   * OBS_CONTACT
   */
  originKind?: string;
  /**
   * @remarks
   * The CMS or ARMS source read in the current round or its derivatives, which does not drive OBS-only quality scans.
   * 
   * @example
   * OBS
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      candidateRef: 'candidateRef',
      fieldRef: 'fieldRef',
      identifier: 'identifier',
      issueCode: 'issueCode',
      issueKey: 'issueKey',
      message: 'message',
      name: 'name',
      objectKey: 'objectKey',
      objectType: 'objectType',
      observedAt: 'observedAt',
      originKind: 'originKind',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidateRef: 'string',
      fieldRef: 'string',
      identifier: 'string',
      issueCode: 'string',
      issueKey: 'string',
      message: 'string',
      name: 'string',
      objectKey: 'string',
      objectType: 'string',
      observedAt: 'string',
      originKind: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

