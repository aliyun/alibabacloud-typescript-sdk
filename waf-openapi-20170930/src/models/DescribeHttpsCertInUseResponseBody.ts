// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHttpsCertInUseResponseBody extends $dara.Model {
  certContent?: string;
  certId?: string;
  certKey?: string;
  certName?: string;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      certContent: 'CertContent',
      certId: 'CertId',
      certKey: 'CertKey',
      certName: 'CertName',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certContent: 'string',
      certId: 'string',
      certKey: 'string',
      certName: 'string',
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

