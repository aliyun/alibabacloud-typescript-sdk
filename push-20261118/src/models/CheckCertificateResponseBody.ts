// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckCertificateResponseBodyDevelopmentCertInfo extends $dara.Model {
  /**
   * @example
   * 1798761600000
   */
  exipreTime?: number;
  /**
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      exipreTime: 'ExipreTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exipreTime: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CheckCertificateResponseBodyProductionCertInfo extends $dara.Model {
  /**
   * @example
   * 1798761600000
   */
  exipreTime?: number;
  /**
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      exipreTime: 'ExipreTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exipreTime: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CheckCertificateResponseBody extends $dara.Model {
  android?: boolean;
  developmentCertInfo?: CheckCertificateResponseBodyDevelopmentCertInfo;
  IOS?: boolean;
  productionCertInfo?: CheckCertificateResponseBodyProductionCertInfo;
  /**
   * @example
   * 9998B3CC-ED9E-4CB3-A8FB-DCC61296BFBC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      android: 'Android',
      developmentCertInfo: 'DevelopmentCertInfo',
      IOS: 'IOS',
      productionCertInfo: 'ProductionCertInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      android: 'boolean',
      developmentCertInfo: CheckCertificateResponseBodyDevelopmentCertInfo,
      IOS: 'boolean',
      productionCertInfo: CheckCertificateResponseBodyProductionCertInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.developmentCertInfo && typeof (this.developmentCertInfo as any).validate === 'function') {
      (this.developmentCertInfo as any).validate();
    }
    if(this.productionCertInfo && typeof (this.productionCertInfo as any).validate === 'function') {
      (this.productionCertInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

