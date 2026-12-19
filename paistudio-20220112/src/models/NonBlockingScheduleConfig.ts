// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NonBlockingScheduleConfig extends $dara.Model {
  /**
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @example
   * quota12344
   */
  enabledBy?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      enabledBy: 'EnabledBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      enabledBy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

