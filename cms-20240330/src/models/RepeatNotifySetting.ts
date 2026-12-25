// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RepeatNotifySetting extends $dara.Model {
  /**
   * @remarks
   * The end incident state.
   * 
   * @example
   * "Resolved"
   */
  endIncidentState?: string;
  /**
   * @remarks
   * The interval for recurring notifications.
   * 
   * @example
   * 5
   */
  repeatInterval?: string;
  static names(): { [key: string]: string } {
    return {
      endIncidentState: 'endIncidentState',
      repeatInterval: 'repeatInterval',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endIncidentState: 'string',
      repeatInterval: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

