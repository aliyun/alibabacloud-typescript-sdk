// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUserClawResponseBodyData extends $dara.Model {
  /**
   * @example
   * b7e2f9a4c1d84e6f9a0b3c5d7e8f1a2b
   */
  clawId?: string;
  static names(): { [key: string]: string } {
    return {
      clawId: 'ClawId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clawId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteUserClawResponseBody extends $dara.Model {
  data?: DeleteUserClawResponseBodyData;
  /**
   * @example
   * 32A73759-4C0F-4801-BE98-901223ACEE9A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DeleteUserClawResponseBodyData,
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

