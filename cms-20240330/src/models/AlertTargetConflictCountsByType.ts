// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictCountsByType extends $dara.Model {
  /**
   * @remarks
   * The number of conflicting objects of the ALERT_ROBOT type.
   * 
   * @example
   * 1
   */
  alertRobot?: number;
  /**
   * @remarks
   * The number of conflicting objects of the CONTACT type.
   * 
   * @example
   * 3
   */
  contact?: number;
  /**
   * @remarks
   * The number of conflicting objects of the CONTACT_GROUP type.
   * 
   * @example
   * 2
   */
  contactGroup?: number;
  /**
   * @remarks
   * The number of conflicting objects of the WEBHOOK type.
   * 
   * @example
   * 4
   */
  webhook?: number;
  static names(): { [key: string]: string } {
    return {
      alertRobot: 'alertRobot',
      contact: 'contact',
      contactGroup: 'contactGroup',
      webhook: 'webhook',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRobot: 'number',
      contact: 'number',
      contactGroup: 'number',
      webhook: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

