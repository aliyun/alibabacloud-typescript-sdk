// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCnameResponseBodyCertificate extends $dara.Model {
  /**
   * @remarks
   * The certificate source type. Valid values:
   * 
   * - `CAS`: Alibaba Cloud Certificate Management Service.
   * - `Upload`: Manually uploaded by using OpenAPI.
   * 
   * @example
   * CAS
   */
  type?: string;
  /**
   * @remarks
   * The unique identifier of the certificate in Alibaba Cloud Certificate Management Service. This field is returned only when certificate.type is set to CAS.
   * 
   * @example
   * 12345678-cn-hangzhou
   */
  certIdentifier?: string;
  /**
   * @remarks
   * The status of the hosted certificate. Valid values:
   * 
   * - `Enabled`: Enabled.
   * - `Disabled`: Disabled.
   * - `Review`: Under review.
   * - `Unknown`: Unknown.
   * 
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @remarks
   * The time when the certificate was hosted for the current custom domain name. The value is a string in GMT format.
   * 
   * @example
   * Tue, 08 Dec 2026 04:10:00 GMT
   */
  creationDate?: string;
  /**
   * @remarks
   * The certificate fingerprint. The value is a colon-separated uppercase hexadecimal string.
   * 
   * @example
   * 8C:CD:27:71:22:62:CF:0A:22:3A:2B:14:22:19:9C:19:AF:6A:5F:FE
   */
  fingerprint?: string;
  /**
   * @remarks
   * The start time of the certificate validity period. The value is a string in GMT format.
   * 
   * @example
   * Mar 7 00:00:00 2026 GMT
   */
  validStartDate?: string;
  /**
   * @remarks
   * The end time of the certificate validity period. The value is a string in GMT format.
   * 
   * @example
   * Mar 7 23:59:59 2027 GMT
   */
  validEndDate?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      certIdentifier: 'certIdentifier',
      status: 'status',
      creationDate: 'creationDate',
      fingerprint: 'fingerprint',
      validStartDate: 'validStartDate',
      validEndDate: 'validEndDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      certIdentifier: 'string',
      status: 'string',
      creationDate: 'string',
      fingerprint: 'string',
      validStartDate: 'string',
      validEndDate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCnameResponseBody extends $dara.Model {
  /**
   * @remarks
   * The bound custom domain name.
   * 
   * @example
   * logs.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The last modification time of the custom domain name configuration. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1796702400
   */
  lastModified?: number;
  /**
   * @remarks
   * The domain name binding status. Valid values:
   * 
   * - `Enabled`: Enabled.
   * - `Disabled`: Disabled.
   * - `Blocked`: Blocked.
   * - `Forbidden`: Forbidden.
   * - `Unknown`: Unknown.
   * 
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @remarks
   * The metadata object of the hosted HTTPS certificate. This field is not returned if no HTTPS certificate is hosted for the domain name.
   */
  certificate?: ListCnameResponseBodyCertificate;
  static names(): { [key: string]: string } {
    return {
      domain: 'domain',
      lastModified: 'lastModified',
      status: 'status',
      certificate: 'certificate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      lastModified: 'number',
      status: 'string',
      certificate: ListCnameResponseBodyCertificate,
    };
  }

  validate() {
    if(this.certificate && typeof (this.certificate as any).validate === 'function') {
      (this.certificate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCnameResponse extends $dara.Model {
  headers?: { [key: string]: string };
  statusCode?: number;
  body?: ListCnameResponseBody[];
  static names(): { [key: string]: string } {
    return {
      headers: 'headers',
      statusCode: 'statusCode',
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      statusCode: 'number',
      body: { 'type': 'array', 'itemType': ListCnameResponseBody },
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    if(Array.isArray(this.body)) {
      $dara.Model.validateArray(this.body);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

