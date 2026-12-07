// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateThirdAppSecretsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The third-party application key returned by this operation.
   * 
   * @example
   * a1B2************************z9Y8
   */
  secret?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      secret: 'Secret',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      secret: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

