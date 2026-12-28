// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExportAlertRulesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule IDs to be exported. The query parameter uses a JSON array, and each element is a string.
   * 
   * This parameter is required.
   */
  alertRuleIdsShrink?: string;
  /**
   * @remarks
   * The export format of the alert rules. The value is case-insensitive. By default, `json` is used to export rules. If you set this parameter to `yaml`, an empty list is returned. Other values result in a parameter error.
   * 
   * @example
   * json
   */
  format?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleIdsShrink: 'alertRuleIds',
      format: 'format',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleIdsShrink: 'string',
      format: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

