// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePackageResponseBodyRules extends $dara.Model {
  rule?: string[];
  static names(): { [key: string]: string } {
    return {
      rule: 'Rule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rule: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.rule)) {
      $dara.Model.validateArray(this.rule);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePackageResponseBody extends $dara.Model {
  expireTime?: number;
  instanceId?: string;
  requestId?: string;
  rules?: DescribePackageResponseBodyRules;
  version?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      instanceId: 'InstanceId',
      requestId: 'RequestId',
      rules: 'Rules',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'number',
      instanceId: 'string',
      requestId: 'string',
      rules: DescribePackageResponseBodyRules,
      version: 'string',
    };
  }

  validate() {
    if(this.rules && typeof (this.rules as any).validate === 'function') {
      (this.rules as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

