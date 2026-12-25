// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictCountsByType extends $dara.Model {
  /**
   * @remarks
   * ALERT_ROBOT 类型的冲突对象数。
   */
  alertRobot?: number;
  /**
   * @remarks
   * CONTACT 类型的冲突对象数。
   */
  contact?: number;
  /**
   * @remarks
   * CONTACT_GROUP 类型的冲突对象数。
   */
  contactGroup?: number;
  /**
   * @remarks
   * WEBHOOK 类型的冲突对象数。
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

