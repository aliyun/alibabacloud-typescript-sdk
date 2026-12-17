// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVodDomainCertificateInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The accelerated domain name for ApsaraVideo VOD.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The internal version control parameter.
   * 
   * @example
   * 15682584300
   */
  heraApiAutoVersion?: string;
  ownerId?: number;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      heraApiAutoVersion: 'HeraApiAutoVersion',
      ownerId: 'OwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      heraApiAutoVersion: 'string',
      ownerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

