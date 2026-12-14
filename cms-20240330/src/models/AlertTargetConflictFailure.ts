// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictFailure extends $dara.Model {
  /**
   * @remarks
   * The security failure code during the detection phase, which is not an API call error code.
   * 
   * @example
   * DETECTION_READ_TIMEOUT
   */
  code?: string;
  /**
   * @remarks
   * The general security failure description, which does not contain customer configurations, SQL statements, URLs, or credentials.
   * 
   * @example
   * The detection timed out while reading source data. Try again later
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

