// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class DescribeCertificatesResponseBodyCertificates extends $dara.Model {
  /**
   * @remarks
   * The ID of the certificate.
   * 
   * @example
   * 2329260
   */
  certificateId?: number;
  /**
   * @remarks
   * The name of the certificate.
   * 
   * @example
   * *.aliyundoc.com
   */
  certificateName?: string;
  /**
   * @remarks
   * The domain name bound to the certificate.
   * 
   * @example
   * *.aliyundoc.com
   */
  commonName?: string;
  /**
   * @remarks
   * The expiration time of the certificate. The value is a UNIX timestamp in milliseconds. The time is displayed in UTC.
   * 
   * @example
   * 1971273600000
   */
  endTime?: number;
  /**
   * @remarks
   * Specifies whether the certificate is currently used by the domain name. Valid values:
   * 
   * - **true**: yes.
   * - **false**: no.
   * 
   * @example
   * false
   */
  isUsing?: boolean;
  /**
   * @remarks
   * The list of SAN extension attributes of the certificate.
   */
  sans?: string[];
  static names(): { [key: string]: string } {
    return {
      certificateId: 'CertificateId',
      certificateName: 'CertificateName',
      commonName: 'CommonName',
      endTime: 'EndTime',
      isUsing: 'IsUsing',
      sans: 'Sans',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateId: 'number',
      certificateName: 'string',
      commonName: 'string',
      endTime: 'number',
      isUsing: 'boolean',
      sans: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.sans)) {
      $dara.Model.validateArray(this.sans);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCertificatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the SSL certificates associated with the domain name.
   */
  certificates?: DescribeCertificatesResponseBodyCertificates[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * ECF65091-3704-55D5-BC88-EC208B0E238C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      certificates: 'Certificates',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificates: { 'type': 'array', 'itemType': DescribeCertificatesResponseBodyCertificates },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.certificates)) {
      $dara.Model.validateArray(this.certificates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

