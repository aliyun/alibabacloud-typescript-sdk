// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateOptimizeTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The version number and update time returned when saving managed backtesting configurations. Idempotent replays return the original receipt from the first save.
   * 
   * @example
   * {"revision":19,"updateTime":"2026-12-15T06:00:00.123456Z"}
   */
  extra?: { [key: string]: any };
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6G-7H8I9J0K1L2M
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      extra: 'extra',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extra: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      requestId: 'string',
    };
  }

  validate() {
    if(this.extra) {
      $dara.Model.validateMap(this.extra);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

