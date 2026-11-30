// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeQpsResponseBodyItems extends $dara.Model {
  qps?: string[];
  static names(): { [key: string]: string } {
    return {
      qps: 'Qps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      qps: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.qps)) {
      $dara.Model.validateArray(this.qps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeQpsResponseBodyTimeScope extends $dara.Model {
  end?: number;
  start?: number;
  step?: number;
  static names(): { [key: string]: string } {
    return {
      end: 'End',
      start: 'Start',
      step: 'Step',
    };
  }

  static types(): { [key: string]: any } {
    return {
      end: 'number',
      start: 'number',
      step: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeQpsResponseBody extends $dara.Model {
  items?: DescribeQpsResponseBodyItems;
  requestId?: string;
  timeScope?: DescribeQpsResponseBodyTimeScope;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      requestId: 'RequestId',
      timeScope: 'TimeScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: DescribeQpsResponseBodyItems,
      requestId: 'string',
      timeScope: DescribeQpsResponseBodyTimeScope,
    };
  }

  validate() {
    if(this.items && typeof (this.items as any).validate === 'function') {
      (this.items as any).validate();
    }
    if(this.timeScope && typeof (this.timeScope as any).validate === 'function') {
      (this.timeScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

