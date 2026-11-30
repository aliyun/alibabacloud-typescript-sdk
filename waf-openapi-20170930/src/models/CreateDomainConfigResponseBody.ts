// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDomainConfigResponseBody extends $dara.Model {
  cname?: string;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      cname: 'Cname',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cname: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

