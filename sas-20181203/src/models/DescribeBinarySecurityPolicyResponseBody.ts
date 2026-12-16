// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBinarySecurityPolicyResponseBodyBinarySecurityPolicy extends $dara.Model {
  name?: string;
  namespaces?: string[];
  policy?: { [key: string]: any };
  remark?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      namespaces: 'Namespaces',
      policy: 'Policy',
      remark: 'Remark',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      namespaces: { 'type': 'array', 'itemType': 'string' },
      policy: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      remark: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.namespaces)) {
      $dara.Model.validateArray(this.namespaces);
    }
    if(this.policy) {
      $dara.Model.validateMap(this.policy);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBinarySecurityPolicyResponseBody extends $dara.Model {
  binarySecurityPolicy?: DescribeBinarySecurityPolicyResponseBodyBinarySecurityPolicy;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      binarySecurityPolicy: 'BinarySecurityPolicy',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      binarySecurityPolicy: DescribeBinarySecurityPolicyResponseBodyBinarySecurityPolicy,
      requestId: 'string',
    };
  }

  validate() {
    if(this.binarySecurityPolicy && typeof (this.binarySecurityPolicy as any).validate === 'function') {
      (this.binarySecurityPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

