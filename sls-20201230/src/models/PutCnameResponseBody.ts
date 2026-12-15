// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutCnameResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the associated certificate in Alibaba Cloud Certificate Management Service. This parameter is returned only when the managed certificate is associated through `certIdentifier` in the current request. In other modes, an empty JSON object `{}` is returned.
   * 
   * @example
   * 12345678-cn-hangzhou
   */
  certIdentifier?: string;
  static names(): { [key: string]: string } {
    return {
      certIdentifier: 'certIdentifier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certIdentifier: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

