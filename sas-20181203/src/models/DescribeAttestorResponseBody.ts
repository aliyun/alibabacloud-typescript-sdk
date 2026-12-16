// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAttestorResponseBodyAttestor extends $dara.Model {
  keyId?: string;
  keyRegionId?: string;
  keyVersionId?: string;
  name?: string;
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      keyId: 'KeyId',
      keyRegionId: 'KeyRegionId',
      keyVersionId: 'KeyVersionId',
      name: 'Name',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyId: 'string',
      keyRegionId: 'string',
      keyVersionId: 'string',
      name: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAttestorResponseBody extends $dara.Model {
  attestor?: DescribeAttestorResponseBodyAttestor;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attestor: 'Attestor',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attestor: DescribeAttestorResponseBodyAttestor,
      requestId: 'string',
    };
  }

  validate() {
    if(this.attestor && typeof (this.attestor as any).validate === 'function') {
      (this.attestor as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

