// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyItsmOperatorResponseBodyData extends $dara.Model {
  /**
   * @example
   * 李明
   */
  operator?: string;
  /**
   * @example
   * [REDACTED JWT]
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      operator: 'operator',
      token: 'token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operator: 'string',
      token: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VerifyItsmOperatorResponseBody extends $dara.Model {
  data?: VerifyItsmOperatorResponseBodyData;
  /**
   * @example
   * A1B2C3D4-E5F6-47A8-9B01-C2D3E4F56789
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: VerifyItsmOperatorResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

