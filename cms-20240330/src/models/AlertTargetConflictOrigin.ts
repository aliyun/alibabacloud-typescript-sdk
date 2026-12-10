// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictOrigin extends $dara.Model {
  /**
   * @remarks
   * The modification time in ISO 8601 format, including the time zone. This is not the synchronization completion time and can be empty.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The original business identifier of the origin, which is saved and returned as-is for newly detected objects without masking. The physical row ID is not returned.
   * 
   * @example
   * cms-contact-1001
   */
  identifier?: string;
  /**
   * @remarks
   * The original name of the origin, which is saved and returned as-is for newly detected objects without masking and displayed as plain text.
   * 
   * @example
   * On-call contact
   */
  name?: string;
  /**
   * @remarks
   * The origin type of the independent or derived object, such as DIRECT_WEBHOOK or CONTACT_CALLBACK.
   * 
   * @example
   * CMS_CONTACT
   */
  originKind?: string;
  static names(): { [key: string]: string } {
    return {
      gmtModified: 'gmtModified',
      identifier: 'identifier',
      name: 'name',
      originKind: 'originKind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtModified: 'string',
      identifier: 'string',
      name: 'string',
      originKind: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

