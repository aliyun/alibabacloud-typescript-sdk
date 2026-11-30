// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class DescribeDomainNamesResponseBodyDomainNames extends $dara.Model {
  domainName?: string[];
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.domainName)) {
      $dara.Model.validateArray(this.domainName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainNamesResponseBody extends $dara.Model {
  domainNames?: DescribeDomainNamesResponseBodyDomainNames;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      domainNames: 'DomainNames',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainNames: DescribeDomainNamesResponseBodyDomainNames,
      requestId: 'string',
    };
  }

  validate() {
    if(this.domainNames && typeof (this.domainNames as any).validate === 'function') {
      (this.domainNames as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

